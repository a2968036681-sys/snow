// Resumable downloads, revision 2
const name='winter-snow-33fd233abcf6';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(name);
 await c.add(new Request('./index.html',{cache:'reload'}));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.mode==='navigate'&&u.origin===location.origin&&['./','./index.html'].some(p=>new URL(p,location.href).pathname===u.pathname)){
  e.respondWith(fetch(e.request).catch(async()=> (await caches.open(name)).match('./index.html')))
 }
});