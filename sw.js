/* Keeps the game on the device so it runs without internet. Uses the newest copy when online. */
const V='vf-f0107571bf',F=['./','index.html','play.html','site.js','data.js','manifest.webmanifest','img/app180.png','img/app192.png','img/app512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(q=>q.startsWith('vf-')&&q!==V).map(q=>caches.delete(q)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/downloads/'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&r.status===200){const c=r.clone();e.waitUntil(caches.open(V).then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('play.html'))))});
