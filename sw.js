const V="zs-v10";const F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||!q.url.startsWith(self.location.origin))return;
  const old=()=>caches.match(q).then(m=>m||(q.mode==="navigate"?caches.match("./"):undefined));
  const net=fetch(q.url,{cache:"no-cache"}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(q,c)))}return r});
  const slow=new Promise(r=>setTimeout(r,3500)).then(old).then(m=>m||net);
  e.respondWith(Promise.race([net,slow]).catch(()=>old().then(m=>m||Response.error())));
});
