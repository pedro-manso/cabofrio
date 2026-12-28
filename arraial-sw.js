'use strict';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil((async()=>{
  const msg=e.data?.json();
  if(!msg||!['payment','expense','review','packing'].includes(msg.kind))return;
  const store=await caches.open('arraial-push-v1');
  const profile=await store.match(new URL('push-owner',self.registration.scope));
  if(!profile||await profile.text()!==msg.who)return;
  await self.registration.showNotification(msg.title,{body:msg.body,tag:'arraial-'+msg.id,
    icon:new URL('arraial-192.png',self.registration.scope).href,data:{kind:msg.kind}});
})()));
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const kind=e.notification.data.kind;
  e.waitUntil((async()=>{
    const url=new URL('./',self.registration.scope);
    url.searchParams.set('aviso',kind);
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const active=windows.find(c=>c.url.startsWith(self.registration.scope)&&c.focused);
    if(active){await active.focus();active.postMessage({type:'arraial-open',kind});return;}
    await self.clients.openWindow(url.href);
  })());
});