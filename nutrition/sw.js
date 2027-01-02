const C='nutri-v27';
const F=['./','index.html','manifest.json','dishes.js','icon-192.png','icon-512.png','../fx.js','../marble-tile.jpg',...[...'fm'].flatMap(n=>[0,1,2,3,4,5,6,7,8].map(i=>'img/'+n+i+'.jpg'))];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('nutri-')).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET') return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{ const cp=r.clone(); caches.open(C).then(c=>c.put(e.request,cp)); return r; }).catch(()=>caches.match(e.request,{ignoreSearch:true}))); });
