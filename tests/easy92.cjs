// Run with node --test tests/easy92.cjs (Node 24+).
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),test=require('node:test');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const load=fetch=>vm.runInNewContext(read('island92.js')+'\nPJNearby92',{fetch,AbortSignal});
const app=load(),d=JSON.parse(read('data/jeju-wifi-20261220.json'));
const today='2026-12-20',e=app.sample[0],dist=(a,b)=>Math.hypot((a[0]-b[0])*111,(a[1]-b[1])*93);
test('three destinations, category routes and nine complete translations',()=>{
 const h=read('index.html'),nav=h.split('const navItems=()=>')[1].split(';')[0];
 assert.deepEqual([...nav.matchAll(/\['(\w+)'/g)].map(m=>m[1]),['home','jeju','my']);
 assert.match(h,/if\(\['jeju','food','stay'\]\.includes\(tab\)\)return browse92\(\)/);
 assert.doesNotMatch(h,/PJOpening\.begin/);
 const words=vm.runInNewContext(read('words92.js')+'\nPJWords92');
 for(const [key,list] of Object.entries(words)){
  assert.equal(list.length,9,key);
  assert.ok(list.every(s=>!!s.trim()&&s.includes('{0}')===list[0].includes('{0}')),key)
 }
});
test('dated exhibitions exclude closures, expired events and invalid coordinates',()=>{
 assert.equal(app.sample.filter(app.valid).length,4);
 for(const a of app.sample)assert.equal(app.windowFor(a,'2026-12-21'),null);
 assert.equal(app.active(e,'2026-12-18'),false);
 assert.equal(app.active(e,'2027-02-01'),false);
 assert.equal(app.valid({...e,from:'2026-02-30'}),false);
 assert.equal(app.valid({...e,xy:[126.5,33.5]}),false);
 assert.equal(app.windowFor({...e,kind:'009'},today).length,0);
 assert.equal(app.windowFor({...e,hours:'13:00, 16:00'},today).length,0)
});
test('the visit and both drives fit with time to spare before closing and the next stop',()=>{
 const gap={start:700,end:790,prev:e.xy,next:e.xy};
 const fit=(change={},ev=e)=>app.fit(ev,today,[{...gap,...change}],()=>15,dist,5);
 assert.equal(fit().at,720);assert.equal(fit().end,765);
 assert.equal(fit({end:789}),undefined);
 assert.equal(fit({prev:[33.25,126.3],next:[33.25,126.3]}),undefined);
 assert.equal(fit({start:1001,end:1300}),undefined);
 assert.equal(fit({},{...e,hours:'예약제'}),undefined)
});
test('verified local copy expires, and the live request contains no coordinates or trip dates',async()=>{
 let called=0;
 const instance=load(async(url,init)=>{
  assert.equal(url,'https://example.test/jeju-culture');assert.equal(init.body,undefined);
  called++;throw Error('offline')
 });
 const p=()=>instance.shows('https://example.test/harubang','demo',today);
 const [a,b]=await Promise.all([p(),p()]);
 assert.ok(a.saved&&a.shows.length===4);assert.equal(a,b);assert.equal(called,1);
 assert.equal((await instance.shows('https://example.test/harubang','demo','2027-01-10')).shows.length,0);
 const ok=load(async()=>({ok:true,json:async()=>({asOf:today,shows:[e,e,{...e,id:-3}]})}));
 const batch=await ok.shows('https://example.test/harubang','demo',today);
 assert.equal(batch.saved,false);assert.equal(batch.shows.length,1)
});
test('Wi-Fi lookup works locally and never invents coordinates or a signal',()=>{
 assert.equal(d.count,3141);assert.equal(d.venues.length,2020);
 assert.equal(app.search(d,'CJU')[0][0],'제주국제공항');
 assert.ok(app.search(d,'월정').length);assert.equal(app.search(d,'').length,0);
 assert.equal(app.nearby(d,'',[0,0],dist),undefined);
 assert.equal(app.nearby(d,'',[33.31,126.15],()=>.501),undefined);
 const a=app.nearby(d,'',[33.5567,126.7951],dist);
 assert.equal(a.ko,'월정해수욕장 샤워탈의장');assert.ok(a.ap&&a.distance<.5)
});
test('long event names stay intact and a name shared by multiple Wi-Fi sites keeps each address',()=>{
 const h=read('index.html');
 assert.match(h,/n:e\.title,at,len:45/);
 assert.match(h,/n:n\.slice\(0,e\.eid92\?199:40\)/);
 const sites={venues:[['공원','제주시 A'],['공원','제주시 A'],['공원','제주시 B']]};
 assert.equal(app.search(sites,'공원').length,2)
});
test('feed normalizes Korean dates and rejects unrelated, paid and malformed records',async()=>{
 const {event,handler}=await import('../supabase/functions/jeju-culture/index.ts');
 const input={name:'전시',time:'11:00~15:00',addr1:e.address,category:'010',seq:'7',start:Date.parse('2026-12-19T15:00:00Z'),end:Date.parse('2026-12-31T14:00:00Z'),x:33.5,y:126.4,locTag:'IN',payTag:'FREE'};
 assert.deepEqual(event(input,today).xy,[33.5,126.4]);assert.equal(event(input,today).from,today);
 for(const bad of [{locTag:'OUT'},{payTag:'PAID'},{addr1:'서울'},{name:'작품 공모'},{end:1},{y:0},{time:''}])assert.equal(event({...input,...bad},today),undefined);
 assert.equal((await handler(new Request('https://example.test/?lat=0'))).status,400);
 assert.equal((await handler(new Request('https://example.test/',{headers:{Origin:'https://example.test'}}))).status,403)
});
