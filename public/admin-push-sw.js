// Messaging-only worker for the administration panel: it shows push notifications and opens
// the matching order. It has no fetch handler and caches nothing, so it never serves stale pages.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = {}; }
  const tag = typeof data.tag === 'string' && data.tag ? data.tag : 'admin';
  event.waitUntil(self.registration.showNotification(data.title || 'Painel de encomendas', {
    body: data.body || '',
    icon: '/admin-icon-192.png',
    badge: '/admin-badge-96.png',
    tag,
    renotify: true, // alert again (sound and vibration) even when it replaces the same tag
    vibrate: [200, 100, 200, 100, 200],
    data: { url: typeof data.url === 'string' ? data.url : '/admin' },
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  // Only ever open the panel of this site, whatever the payload says.
  let target = new URL('/admin', self.location.origin);
  try {
    const wanted = new URL((event.notification.data && event.notification.data.url) || '/admin', self.location.origin);
    if (wanted.origin === self.location.origin && wanted.pathname === '/admin') target = wanted;
  } catch (e) { /* keep the default */ }
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const open = windows.find(client => new URL(client.url).pathname === '/admin');
    if (open) {
      try { const moved = await open.navigate(target.href); await (moved || open).focus(); return; } catch (e) { /* open a new window instead */ }
    }
    await self.clients.openWindow(target.href);
  })());
});
