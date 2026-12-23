self.addEventListener('install',e=>e.waitUntil(caches.open('v1').then(c=>c.addAll(['./','index.html']))));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||q.url.includes('huggingface'))return;
e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();caches.open('v1').then(c=>c.put(q,k))}return r}).catch(()=>caches.match(q)))});
