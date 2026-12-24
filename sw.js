const C='levantamientos-v12';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','letras/Barlow-Regular.woff2','letras/Barlow-SemiBold.woff2','letras/BarlowCondensed-Bold.woff2','lib/jspdf.umd.min.js','lib/xlsx.full.min.js','lib/jszip.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* red primero para recibir actualizaciones; con mala señal (más de 2.5 s) abre lo guardado */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const red=fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r});
  e.waitUntil(red.then(()=>{},()=>{}));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(g=>g?Promise.race([red.then(r=>r.ok?r:g),new Promise(s=>setTimeout(()=>s(g),2500))]).catch(()=>g):red.catch(err=>e.request.mode==='navigate'?caches.match('index.html'):Promise.reject(err))))});
