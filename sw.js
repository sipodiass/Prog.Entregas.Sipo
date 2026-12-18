const C='sipo-v2-20261218',A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sipo-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;const u=new URL(e.request.url),d=u.pathname.endsWith('/dados.json'),k=d?new Request(u.origin+u.pathname):e.request;
e.respondWith(fetch(e.request.mode=='navigate'?e.request.url:e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(k,x))}return r}).catch(()=>caches.match(k,{ignoreSearch:true})))});
