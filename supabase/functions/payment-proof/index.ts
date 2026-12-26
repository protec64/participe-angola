import { z } from 'npm:zod@3';
import { adminClient, corsHeaders, response, hash } from '../_shared/manual.ts';
import { notifyProof } from '../_shared/push.ts';
import { MAX_PROOF_BYTES, proofType, acceptsProof } from './validation.ts';
const BUCKET = 'angola-payment-proofs';
const capabilitySchema = z.string().uuid();

/** Bound the entire multipart request, even when Content-Length is absent. */
async function boundedForm(req: Request): Promise<FormData> {
  const limit = MAX_PROOF_BYTES + 65536;
  if (Number(req.headers.get('content-length')) > limit || !req.body) throw new Error('Ficheiro demasiado grande');
  const reader = req.body.getReader(); const chunks: Uint8Array[] = []; let length = 0;
  while (true) {
    const part = await reader.read(); if (part.done) break;
    length += part.value.length;
    if (length > limit) { await reader.cancel(); throw new Error('Ficheiro demasiado grande'); }
    chunks.push(part.value);
  }
  const bytes = new Uint8Array(length); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return new Response(bytes, { headers: { 'Content-Type': req.headers.get('content-type') ?? '' } }).formData();
}
Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return response({ error: 'Método não permitido' }, 405);
  try {
    if (!req.headers.get('content-type')?.startsWith('multipart/form-data')) return response({ error: 'Envie um ficheiro JPG, PNG ou PDF' }, 400);
    const form = await boundedForm(req); const cap = capabilitySchema.safeParse(form.get('capability')); const file = form.get('file');
    if (!cap.success || !(file instanceof File)) return response({ error: 'Encomenda ou ficheiro inválido' }, 400);
    if (file.size < 1 || file.size > MAX_PROOF_BYTES) return response({ error: 'O ficheiro deve ter até 5 MB' }, 400);
    const bytes = new Uint8Array(await file.arrayBuffer()); const type = proofType(bytes);
    if (!type || (file.type && file.type !== type.mime)) return response({ error: 'Apenas são aceites ficheiros JPG, PNG e PDF válidos' }, 400);
    // The opaque guest capability, not a client-provided order ID, authorises this upload.
    const db = adminClient(); const { data: order, error } = await db.from('orders').select('id,currency,status,paid_at,deleted_at').eq('capability_hash', await hash(cap.data)).maybeSingle();
    if (error) throw error;
    if (!order || !acceptsProof(order)) return response({ error: 'Esta encomenda não aceita comprovativos' }, 400);
    const digest = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))).map(n => n.toString(16).padStart(2, '0')).join('');
    const existing = await db.from('order_payment_proofs').select('id').eq('order_id', order.id).eq('sha256', digest).maybeSingle();
    if (existing.error) throw existing.error;
    if (existing.data) return response({ ok: true });
    const path = `${order.id}/${crypto.randomUUID()}.${type.extension}`;
    const uploaded = await db.storage.from(BUCKET).upload(path, bytes, { contentType: type.mime, upsert: false });
    if (uploaded.error) throw uploaded.error;
    const saved = await db.from('order_payment_proofs').insert({ order_id: order.id, storage_path: path, file_name: file.name.replace(/[\x00-\x1f]/g, '').slice(0, 150) || `comprovativo.${type.extension}`, mime_type: type.mime, size_bytes: file.size, sha256: digest }).select('id').single();
    if (saved.error) {
      await db.storage.from(BUCKET).remove([path]);
      if (saved.error.code === '23505') return response({ ok: true });
      return response({ error: 'Não foi possível associar o comprovativo. Actualize a encomenda e tente novamente.' }, 400);
    }
    // Insertion records a history entry only; it never changes status, paid_at or Meta events.
    // Administrators are told at once; a notification problem must never fail the customer's upload.
    const notice = notifyProof(saved.data.id).catch(e => { console.error('proof push failed', (e as Error)?.message); });
    const runtime = (globalThis as { EdgeRuntime?: { waitUntil(p: Promise<unknown>): void } }).EdgeRuntime;
    if (runtime) runtime.waitUntil(notice); else await notice;
    return response({ ok: true });
  } catch { return response({ error: 'Não foi possível enviar o comprovativo. Verifique o ficheiro (até 5 MB) e tente novamente.' }, 400); }
});
