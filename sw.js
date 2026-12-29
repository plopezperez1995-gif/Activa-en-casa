const C='activa-casa-v2-0',F=['/','/index.html','/styles.css','/app.js','/manifest.webmanifest','/assets/pepe-maripaz.png','/assets/icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(v=>{if(v.ok){let q=v.clone();caches.open(C).then(c=>c.put(e.request,q))}return v}).catch(()=>caches.match('/'))))});
