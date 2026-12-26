import webpush from 'npm:web-push@3.6.7';
import { createECDH } from 'node:crypto';
import { Buffer } from 'node:buffer';
import { adminClient } from './manual.ts';
import { proofNotification, type PushPayload } from './push-content.ts';

const SUBJECT = 'https://participe-angola.lovable.app';
export interface PushResult { sent: number; failed: number; removed: number }

function privateKey(): string {
  const key = Deno.env.get('VAPID_PRIVATE_KEY');
  if (!key) throw new Error('VAPID_PRIVATE_KEY em falta');
  return key;
}

/** The public half is derived from the private key, which never leaves the server. */
export function vapidPublicKey(): string {
  const ecdh = createECDH('prime256v1');
  ecdh.setPrivateKey(Buffer.from(privateKey(), 'base64url'));
  return ecdh.getPublicKey().toString('base64url');
}

/**
 * Sends to the devices of current administrators only. The role is re-read on every send,
 * so a device whose owner lost the role stops receiving at once.
 */
export async function sendToAdmins(payload: PushPayload, only?: { endpoint: string; userId: string }): Promise<PushResult> {
  const db = adminClient(); const result: PushResult = { sent: 0, failed: 0, removed: 0 };
  const roles = await db.from('user_roles').select('user_id').eq('role', 'admin');
  if (roles.error) throw roles.error;
  const admins = (roles.data ?? []).map(r => r.user_id as string);
  if (!admins.length) return result;
  let query = db.from('admin_push_subscriptions').select('id,endpoint,p256dh,auth,failure_count').in('user_id', admins);
  if (only) query = query.eq('endpoint', only.endpoint).eq('user_id', only.userId);
  const subs = await query; if (subs.error) throw subs.error;
  const vapidDetails = { subject: SUBJECT, publicKey: vapidPublicKey(), privateKey: privateKey() };
  await Promise.all((subs.data ?? []).map(async s => {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(payload), { vapidDetails, TTL: 86400, urgency: 'high', timeout: 10000 });
      result.sent++;
      await db.from('admin_push_subscriptions').update({ failure_count: 0, last_success_at: new Date().toISOString(), updated_at: new Date().toISOString() }).eq('id', s.id);
    } catch (e) {
      const status = (e as { statusCode?: number }).statusCode;
      if (status === 404 || status === 410) {
        // The browser withdrew this subscription; it can never be delivered again.
        result.removed++; await db.from('admin_push_subscriptions').delete().eq('id', s.id);
      } else {
        result.failed++; console.error('push send failed', status ?? (e as Error).message);
        await db.from('admin_push_subscriptions').update({ failure_count: s.failure_count + 1, updated_at: new Date().toISOString() }).eq('id', s.id);
      }
    }
  }));
  return result;
}

/**
 * Announces one saved proof at most once: the proof row is claimed atomically before sending.
 * It reads the order and writes nothing to it: status, paid_at and Meta events are untouched.
 */
export async function notifyProof(proofId: string): Promise<PushResult | null> {
  const db = adminClient();
  const claim = await db.from('order_payment_proofs').update({ push_notified_at: new Date().toISOString() }).eq('id', proofId).is('push_notified_at', null).select('id,order_id');
  if (claim.error) throw claim.error;
  if (!claim.data?.length) return null;
  const order = await db.from('orders').select('id,total_cents').eq('id', claim.data[0].order_id).single();
  if (order.error) throw order.error;
  const result = await sendToAdmins(proofNotification(proofId, order.data));
  console.log('proof push', JSON.stringify(result));
  return result;
}
