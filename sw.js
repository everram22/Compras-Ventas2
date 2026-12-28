const C='cv-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icono-192.png','icono-512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(async()=>await caches.match(e.request)||(e.request.mode==='navigate'?caches.match('./'):Response.error())))});
