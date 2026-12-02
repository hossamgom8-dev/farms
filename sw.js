const C="farms-v14";
const CORE=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
const EXT=["https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js","https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js","https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js","https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js","https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js"];
const HOSTS=["www.gstatic.com","cdnjs.cloudflare.com","fonts.googleapis.com","fonts.gstatic.com"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(C).then(async c=>{await c.addAll(CORE);await Promise.all(EXT.map(u=>c.add(u).catch(()=>{})))}));
  self.skipWaiting();
});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const save=async(r,res)=>{if(res.ok||res.type==="opaque"){const c=await caches.open(C);c.put(r,res.clone())}return res};
const netFirst=r=>Promise.race([fetch(r).then(res=>save(r,res)),new Promise((_,j)=>setTimeout(j,4000))])
  .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("index.html"):Response.error())));
const cacheFirst=async r=>(await caches.match(r))||save(r,await fetch(r));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url),same=u.origin===location.origin;
  if(r.method!=="GET"||(!same&&!HOSTS.includes(u.hostname)))return;
  e.respondWith(same?netFirst(r):cacheFirst(r));
});
