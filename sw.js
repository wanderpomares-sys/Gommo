const CACHE='gemmo-v14';
const FILES=['./','index.html','assets.js','sounds.js','i18n.js','music.mp3?v=72','music-menu.mp3?v=80','manifest.webmanifest','privacidade.html','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
/* resposta parcial (Range) a partir do arquivo em cache: o navegador pede a música em pedaços e precisa de 206 */
function rangeResp(req,res){
  const h=req.headers.get('range'); if(!h)return res;
  return res.arrayBuffer().then(buf=>{
    const m=/bytes=(\d*)-(\d*)/.exec(h)||[]; const n=buf.byteLength; let a=m[1]?+m[1]:0, b=m[2]?+m[2]:n-1;
    if(!m[1]&&m[2]){a=Math.max(0,n-(+m[2])); b=n-1;} b=Math.min(b,n-1); if(a>b)a=0;
    return new Response(buf.slice(a,b+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':'bytes '+a+'-'+b+'/'+n,'Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}});
  });
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  /* músicas: primeiro do cache (já baixadas na instalação), assim começam na hora */
  if(u.origin===location.origin&&/\.mp3$/.test(u.pathname)){
    e.respondWith(caches.open(CACHE).then(c=>c.match(u.pathname.split('/').pop()+u.search).then(m=>m||c.match(e.request.url)).then(m=>m||fetch(u.href).then(r=>{if(r.ok&&r.status===200)c.put(u.href,r.clone()); return r;}))).then(r=>rangeResp(e.request,r)));
    return;
  }
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&r.status===200){const cp=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,cp)).catch(()=>{});} return r;}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))));
});
