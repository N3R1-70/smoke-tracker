const PREFIX='smoke-tracker-shell-';
const CACHE=PREFIX+'v11';
const ASSETS=['./index.html','./manifest.webmanifest','./smoke-tracker.svg','./smoke-tracker-192.png','./smoke-tracker-512.png','./smoke-tracker-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Elimina solo le vecchie cache di questa app: le altre app su github.io condividono lo stesso spazio.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const nav=e.request.mode==='navigate',key=nav?'./index.html':e.request;
  const net=()=>fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(key,copy)))}return r});
  const cached=()=>caches.open(CACHE).then(c=>c.match(key));
  // Pagina: prima la rete, poi la copia salvata. Resto: il contrario.
  e.respondWith(nav?net().catch(()=>cached().then(r=>r||Response.error())):cached().then(r=>r||net()));
});
