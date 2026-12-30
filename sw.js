const C='activa-casa-v10';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(v=>{if(v.ok){const q=v.clone();caches.open(C).then(c=>c.put(e.request,q))}return v}).catch(()=>caches.match(e.request).then(r=>r||caches.match('/'))))});
