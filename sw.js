// Gallego Gestión: recibe los avisos aunque la app esté cerrada
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (x) { d = {b: e.data ? e.data.text() : ''}; }
  e.waitUntil(self.registration.showNotification(d.t || 'Gallego Gestión', {body: d.b || '', icon: 'icono.svg', tag: d.id || undefined, data: {u: d.u || 'avisos'}}));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const url = self.registration.scope + '#' + ((e.notification.data && e.notification.data.u) || 'avisos');
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(L => {
    for (const c of L) if (c.url.startsWith(self.registration.scope)) { c.navigate(url); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
