/* Guarda el juego en el equipo del jugador: abre rápido y sin internet.
   Siempre busca primero la versión nueva; si la red tarda o falla, usa la guardada.
   No toca las partidas guardadas. */
const N='barricada';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||e.request.mode!=='navigate')return;
  e.respondWith((async()=>{
    const c=await caches.open(N),k=self.registration.scope,g=await c.match(k);
    const red=fetch(e.request).then(async r=>{if(r.ok)await c.put(k,r.clone());return r});
    if(!g)return red;
    e.waitUntil(red.catch(()=>{}));
    return Promise.race([red.catch(()=>g),new Promise(r=>setTimeout(r,3000,g))]);
  })());
});
