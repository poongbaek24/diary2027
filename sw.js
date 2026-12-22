// 인터넷이 되면 새 파일을 받고, 안 되면 저장해 둔 것을 씀
const C='diary2027';
const FILES=['./','index.html','html2canvas.min.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(r.method!=='GET'||(u.origin!==location.origin&&!font))return;
  const keep=res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res};
  e.respondWith(font?caches.match(r).then(h=>h||fetch(r).then(keep)):fetch(r,{cache:'no-cache'}).then(keep).catch(()=>caches.match(r,{ignoreSearch:true})));
});
