/* Service worker — rede primeiro, cache como reserva (funciona offline).
   Não precisa mais trocar número de versão: cada acesso busca os arquivos novos na rede
   e atualiza o cache; o cache só é usado quando não há internet. */
const CACHE='hello-english-cache';
const FILES=['./','./index.html','./style.css','./v2.css','./js/curso.js','js/curso2.js','js/curso3.js','js/curso4.js','./js/app-v2.js','./js/patch-color.js','./manifest.json','./icon.svg','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(r&&r.ok)return c.put(u,r);}).catch(()=>{})))).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==self.location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r&&r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
    return r;
  }).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):null))));
});
