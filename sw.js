// بيخلي السيستم يفتح من غير نت. غيّر الرقم مع كل تعديل.
const V='rm-22',A=['./','index.html','config.js','trends.js','cloud.js','app.js','shop.html','shop.js','manifest.webmanifest','icon-180.png','icon-192.png','lib/firebase-app-compat.js','lib/firebase-auth-compat.js','lib/firebase-firestore-compat.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const hit=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):undefined)),net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();return caches.open(V).then(x=>x.put(e.request,c)).then(()=>r,()=>r)}return r});e.waitUntil(net.catch(()=>{}));
 e.respondWith(u.pathname.includes('/lib/')?hit().then(r=>r||net):Promise.race([net,new Promise((_,n)=>setTimeout(n,3000))]).catch(()=>hit().then(r=>r||net)))});
