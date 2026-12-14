// Matchup offline cache. Bump VERSION after you change any file so phones pick up the update.
const VERSION='matchup-v1';
const FILES=['./',"./bg.jpg","./fonts/Artesana-Lino-Regular.otf","./fonts/Artesana-Sans-Regular.otf","./icons/apple-touch-icon.png","./icons/favicon-32.png","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./index.html","./mana/b.png","./mana/g.png","./mana/r.png","./mana/u.png","./mana/w.png","./manifest.webmanifest"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('./index.html'):null);
    const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>null);
    return hit||await net||new Response('Offline',{status:503});
  }));
});
