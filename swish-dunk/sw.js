const C='v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 const page=q.mode==='navigate'||/\/$|\.html$|\.webmanifest$/.test(new URL(q.url).pathname);
 const put=res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(q,cp))}return res};
 if(page){e.respondWith(fetch(q).then(put).catch(()=>caches.match(q).then(r=>r||caches.match('./index.html'))));return}
 e.respondWith(caches.match(q).then(r=>r||fetch(q).then(put)))});
