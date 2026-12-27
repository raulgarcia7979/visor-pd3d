// Foto lista: guarda la app para abrirla sin internet. Nunca guarda fotos del usuario.
const V='fotolista-4',IA='fotolista-ia-1',A=['./','recorte.js?4','logo.png','muestra.jpg','manifest.webmanifest','icono-180.png','icono-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(a=>new Request(a,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fotolista-')&&n!==V&&n!==IA).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!(u.origin===location.origin||/^fonts\.g/.test(u.hostname)))return;
  /* el modelo de recorte no cambia: se baja una vez */
  if(u.pathname.includes('/ia/')){e.respondWith(caches.open(IA).then(k=>k.match(e.request.url).then(r=>r||fetch(e.request.url).then(n=>{if(n.ok)k.put(e.request.url,n.clone());return n}))));return}
  e.respondWith(fetch(u.origin===location.origin?new Request(e.request.url,{cache:'no-cache'}):e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(V).then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
