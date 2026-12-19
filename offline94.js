// Offline help only. Never cache a trip page, map tiles, API replies, or checkout redirects.
const bucket='pj-field94-1';
const guide='./guide94.html',files=[guide,'./words92.js?v=94-field.1','./field94.js?v=94-field.1','./field94.css?v=94-field.1','./island92.js?v=94-field.1','./data/jeju-wifi-20261220.json?v=94'];
const canonical=p=>new URL(p,self.registration.scope).href;
const allowed=files.map(canonical);
self.addEventListener('install',e=>e.waitUntil(caches.open(bucket).then(c=>c.addAll(files))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(/^pj-field94-\d+$/.test(k)&&k!==bucket)await caches.delete(k)
})()));
self.addEventListener('fetch',event=>{
 const r=event.request;if(r.method!=='GET')return;
 const url=new URL(r.url);
 const home=r.mode==='navigate'&&['./','./index.html','./start.html'].some(p=>canonical(p)===url.origin+url.pathname);
 if(!home&&!allowed.includes(url.href))return;
 if(url.searchParams.has('paymentKey')||url.searchParams.has('orderId')||url.searchParams.has('checkout'))return;
 event.respondWith(fetch(r).catch(async()=>{
  const res=await (await caches.open(bucket)).match(home?canonical(guide):url.href);
  return res||Response.error()
 }))
});
