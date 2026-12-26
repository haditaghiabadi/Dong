const C='dong-1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* اول شبکه، اگر نبود حافظه */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
e.respondWith(fetch(r.mode=='navigate'?r.url:r,{cache:'no-cache'}).then(x=>{if(x.ok||x.type=='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode=='navigate'?caches.match('index.html'):Response.error()))))});
