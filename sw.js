const CACHE='gemmo-v8';
const FILES=['./','index.html','assets.js','sounds.js','i18n.js','music.mp3','music-menu.mp3','manifest.webmanifest','privacidade.html','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&r.status===200){const cp=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,cp)).catch(()=>{});} return r;}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))));
});
