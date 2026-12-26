import { createClient } from 'npm:@supabase/supabase-js@2';
import { z } from 'npm:zod@3';
import { adminClient, corsHeaders, response } from '../_shared/manual.ts';
import { sendToAdmins, vapidPublicKey } from '../_shared/push.ts';
import { allowedPushEndpoint, testNotification } from '../_shared/push-content.ts';
import { ORDER_EVENTS, sendMeta, sendSiteEvents, processDueMetaEvents, testMetaConnection } from '../_shared/meta.ts';

const statuses = ['awaiting_payment', 'in_service', 'paid', 'preparing', 'shipped', 'delivered', 'cancelled'] as const;
const methods = ['Multicaixa Express', 'Unitel Money', 'Afrimoney', 'Transferência bancária', 'Outro'] as const;
const schema = z.discriminatedUnion('action', [
  z.object({ action: z.literal('status'), order_id: z.string().uuid(), status: z.enum(statuses), confirm: z.boolean().default(false) }),
  z.object({ action: z.literal('confirm_payment'), order_id: z.string().uuid(), expected_total: z.number().int().min(0), method: z.enum(methods).optional(), reference: z.string().trim().max(100).optional() }),
  z.object({ action: z.literal('retry'), order_id: z.string().uuid(), event_name: z.enum(ORDER_EVENTS) }),
  z.object({ action: z.literal('retry_site'), event_row_id: z.string().uuid() }),
  z.object({ action: z.literal('proof_url'), proof_id: z.string().uuid() }),
  z.object({ action: z.literal('push_key') }),
  z.object({ action: z.literal('push_subscribe'), endpoint: z.string().url().max(2000).refine(allowedPushEndpoint), p256dh: z.string().regex(/^[A-Za-z0-9_-]{40,200}$/), auth: z.string().regex(/^[A-Za-z0-9_-]{16,100}$/), user_agent: z.string().max(500).default('') }),
  z.object({ action: z.literal('push_unsubscribe'), endpoint: z.string().url().max(2000) }),
  z.object({ action: z.literal('push_test'), endpoint: z.string().url().max(2000) }),
  z.object({ action: z.literal('test_connection') }),
  z.object({ action: z.literal('process_queue') }),
]);

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return response({ error: 'Método não permitido' }, 405);
  try {
    // Every action here is reserved to signed-in administrators, checked against the protected roles table.
    const authorization = req.headers.get('Authorization') ?? ''; if (!authorization.startsWith('Bearer ')) return response({ error: 'Inicie sessão' }, 401);
    const client = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: authorization } }, auth: { persistSession: false } });
    const { data: { user }, error: authError } = await client.auth.getUser(); if (authError || !user) return response({ error: 'Sessão inválida' }, 401);
    const { data: allowed, error: roleError } = await client.rpc('has_role', { _user_id: user.id, _role: 'admin' }); if (roleError || !allowed) return response({ error: 'Acesso reservado a administradores' }, 403);
    const parsed = schema.safeParse(await req.json()); if (!parsed.success) return response({ error: 'Dados inválidos' }, 400); const b = parsed.data;

    if (b.action === 'status') {
      const { data: o, error } = await client.rpc('change_order_status', { p_order: b.order_id, p_status: b.status, p_confirm: b.confirm }); if (error) return response({ error: error.message }, 400);
      return response({ ok: true, meta: b.status === 'paid' ? await sendMeta(o.id, 'Purchase') : null });
    }
    if (b.action === 'confirm_payment') {
      // The payment and its pending Purchase event are committed together in the database; the send comes after.
      const { data: o, error } = await client.rpc('confirm_order_payment', { p_order: b.order_id, p_expected_total: b.expected_total, p_method: b.method ?? null, p_reference: b.reference ?? null });
      if (error) return response({ error: error.message }, 400);
      return response({ ok: true, order: { id: o.id, paid_at: o.paid_at, status: o.status }, meta: await sendMeta(o.id, 'Purchase') });
    }
    if (b.action === 'retry') return response({ ok: true, meta: await sendMeta(b.order_id, b.event_name) });
    if (b.action === 'retry_site') {
      const { data: row } = await adminClient().from('meta_site_events').select('id,state').eq('id', b.event_row_id).maybeSingle();
      if (!row || !['pending', 'failed'].includes(row.state)) return response({ error: 'Este evento não pode ser reenviado' }, 400);
      return response({ ok: true, meta: await sendSiteEvents([row.id]) });
    }
    if (b.action === 'proof_url') {
      const db = adminClient();
      const { data: proof, error } = await db.from('order_payment_proofs').select('storage_path').eq('id', b.proof_id).is('deleted_at', null).maybeSingle();
      if (error || !proof) return response({ error: 'Comprovativo não encontrado' }, 404);
      const signed = await db.storage.from('angola-payment-proofs').createSignedUrl(proof.storage_path, 60);
      if (signed.error) throw signed.error;
      return response({ url: signed.data.signedUrl });
    }
    if (b.action === 'push_key') return response({ key: vapidPublicKey() });
    if (b.action === 'push_subscribe') {
      // A device belongs to the administrator who last enabled it there.
      const { error } = await adminClient().from('admin_push_subscriptions').upsert({ user_id: user.id, endpoint: b.endpoint, p256dh: b.p256dh, auth: b.auth, user_agent: b.user_agent, failure_count: 0, updated_at: new Date().toISOString() }, { onConflict: 'endpoint' });
      if (error) throw error;
      return response({ ok: true });
    }
    if (b.action === 'push_unsubscribe') {
      const { error } = await adminClient().from('admin_push_subscriptions').delete().eq('endpoint', b.endpoint).eq('user_id', user.id);
      if (error) throw error;
      return response({ ok: true });
    }
    if (b.action === 'push_test') {
      const result = await sendToAdmins(testNotification(), { endpoint: b.endpoint, userId: user.id });
      if (!result.sent) return response({ error: result.removed ? 'Este dispositivo deixou de aceitar notificações. Ative-as novamente.' : 'Não foi possível enviar a notificação de teste.' }, 400);
      return response({ ok: true });
    }
    if (b.action === 'test_connection') return response({ ok: true, connection: await testMetaConnection() });
    return response({ ok: true, queue: await processDueMetaEvents(25) });
  } catch { return response({ error: 'Não foi possível concluir a operação' }, 500); }
});
