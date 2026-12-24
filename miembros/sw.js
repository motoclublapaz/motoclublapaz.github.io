/* Guarda la última página de miembros (sigue cifrada) para abrirla en la ruta sin señal.
   Con internet siempre se usa la versión nueva; la copia solo entra si la red falla o tarda. */
const CACHE='mclp-miembros',PAG='./',ESPERA=2500;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.add(PAG)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  const red=fetch(e.request).then(async r=>{if(r.ok)await(await caches.open(CACHE)).put(PAG,r.clone());return r});
  e.waitUntil(red.catch(()=>{}));
  e.respondWith((async()=>{
    const copia=await(await caches.open(CACHE)).match(PAG);
    if(!copia)return red;
    return Promise.race([red.catch(()=>copia),new Promise(ok=>setTimeout(ok,ESPERA,copia))]);
  })());
});
