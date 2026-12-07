// DiyetTakip service worker: sadece bildirim (push) icin
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', event => {
  let veri = {};
  try { veri = event.data ? event.data.json() : {}; } catch (e) { veri = { govde: event.data ? event.data.text() : '' }; }
  const baslik = veri.baslik || 'Diyetisyen Hatice Lale TEMUR';
  event.waitUntil(self.registration.showNotification(baslik, {
    body: veri.govde || '',
    icon: 'apple-touch-icon.png',
    badge: 'apple-touch-icon.png',
    data: { url: veri.url || './' }
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const hedef = new URL((event.notification.data && event.notification.data.url) || './', self.registration.scope).href;
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if (c.url.startsWith(self.registration.scope) && 'focus' in c) return c.focus(); }
    return self.clients.openWindow(hedef);
  }));
});
