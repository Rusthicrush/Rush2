self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',()=>{});
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./RushChat-V13-2.html')))});
self.addEventListener('push',e=>{const d=e.data?e.data.json():{};
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    if(l.some(c=>c.visibilityState==='visible'))return;
    return self.registration.showNotification(d.title||'RushChat',{body:d.body,tag:d.tag,renotify:!!d.tag,icon:'icon-192.png',requireInteraction:!!d.call,vibrate:d.call?[500,300,500,300,500]:[200]})}))});
