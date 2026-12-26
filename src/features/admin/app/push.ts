import { invoke } from '@/features/checkout/api';

const WORKER = '/admin-push-sw.js';
const SCOPE = '/admin';
/** unsupported: browser cannot do it · framed: editor preview · blocked: refused in the browser. */
export type PushState = 'unsupported' | 'framed' | 'blocked' | 'off' | 'on';

function framed(): boolean { try { return window.self !== window.top; } catch { return true; } }
export function pushSupported(): boolean { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; }

/** VAPID keys travel as URL-safe base64; the browser wants raw bytes. */
export function keyBytes(key: string): Uint8Array<ArrayBuffer> {
  const base64 = (key + '='.repeat((4 - key.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(base64), char => char.charCodeAt(0));
}
function keyText(buffer: ArrayBuffer | null): string {
  if (!buffer) return '';
  return btoa(String.fromCharCode(...new Uint8Array(buffer))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function current(): Promise<PushSubscription | null> {
  const registration = await navigator.serviceWorker.getRegistration(SCOPE);
  return registration ? registration.pushManager.getSubscription() : null;
}
async function save(subscription: PushSubscription): Promise<void> {
  const json = subscription.toJSON();
  if (!json.endpoint || !json.keys?.p256dh || !json.keys?.auth) throw new Error('O navegador não devolveu uma inscrição válida.');
  await invoke('manual-admin', { action: 'push_subscribe', endpoint: json.endpoint, p256dh: json.keys.p256dh, auth: json.keys.auth, user_agent: navigator.userAgent.slice(0, 500) });
}
/** A subscription needs an active worker; a fresh registration is still installing. */
function activated(registration: ServiceWorkerRegistration): Promise<void> {
  if (registration.active) return Promise.resolve();
  const worker = registration.installing ?? registration.waiting;
  if (!worker) return Promise.reject(new Error('Não foi possível preparar as notificações.'));
  return new Promise((resolve, reject) => worker.addEventListener('statechange', () => {
    if (worker.state === 'activated') resolve();
    if (worker.state === 'redundant') reject(new Error('Não foi possível preparar as notificações.'));
  }));
}

export async function readPushState(): Promise<PushState> {
  if (!pushSupported()) return 'unsupported';
  if (framed()) return 'framed';
  if (Notification.permission === 'denied') return 'blocked';
  const subscription = Notification.permission === 'granted' ? await current() : null;
  if (!subscription) return 'off';
  // Re-attach the device to whoever is signed in now, so it follows the current administrator.
  await save(subscription);
  return 'on';
}

export async function enablePush(): Promise<void> {
  if ((await Notification.requestPermission()) !== 'granted') throw new Error('As notificações estão bloqueadas. Permita-as nas definições do navegador para este site.');
  const registration = await navigator.serviceWorker.register(WORKER, { scope: SCOPE });
  await activated(registration);
  const { key } = await invoke<{ key: string }>('manual-admin', { action: 'push_key' });
  let subscription = await registration.pushManager.getSubscription();
  if (subscription && keyText(subscription.options.applicationServerKey) !== key) { await subscription.unsubscribe(); subscription = null; }
  subscription ??= await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(key) });
  await save(subscription);
}

export async function testPush(): Promise<void> {
  const subscription = await current();
  if (!subscription) throw new Error('Ative as notificações neste dispositivo primeiro.');
  await invoke('manual-admin', { action: 'push_test', endpoint: subscription.endpoint });
}

/** Stops this device from receiving; also used on sign-out so only signed-in administrators are notified. */
export async function disablePush(): Promise<void> {
  if (!pushSupported()) return;
  const subscription = await current();
  if (!subscription) return;
  await invoke('manual-admin', { action: 'push_unsubscribe', endpoint: subscription.endpoint }).catch(() => undefined);
  await subscription.unsubscribe();
}
