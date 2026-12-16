// TechFace incoming-call notification actions: 📹 Accept / ✕ Decline on the notification itself.
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(clients.claim()); });
self.addEventListener('notificationclick', e => {
  const action = e.action || 'open';
  e.notification.close();
  e.waitUntil((async () => {
    const list = await clients.matchAll({type:'window', includeUncontrolled:true});
    const data = e.notification.data || {};
    const target = list.find(c => c.url.includes('techface')) || list[0];
    if (target) {
      target.postMessage({type:'techface-notif-action', action, data});
      if (action !== 'decline' && target.focus) await target.focus();
    } else if (action === 'accept') {
      await clients.openWindow(data.url || 'techface.html');
    }
  })());
});
