const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const env=vm.createContext({URL,Number,Intl});
for(const f of ['words92.js','island92.js','field94.js','pay94.js'])vm.runInContext(read(f),env);
const [island,field,pay]=vm.runInContext('[PJNearby92,PJField94,PJPay94]',env);
const directory=JSON.parse(read('data/jeju-wifi-20261220.json'));
const stops=JSON.parse(read('transit/stops.json'));
test('regional search aliases return the appropriate airport, market, beach and access point',()=>{
 for(const name of ['제주공항','제주 공항','CJU','Jeju Airport','済州空港','濟州機場','济州机场','สนามบินเชจู','Sân bay Jeju','Aeropuerto de Jeju','Aéroport de Jeju'])
  assert.equal(island.search(directory,name)[0]?.[0],'제주국제공항',name);
 for(const q of ['동문재래시장','함덕해수욕장','城山日出峰','Woljeong Beach showers','bus stop','버스정류장'])assert.ok(island.search(directory,q).length,q);
 assert.equal(field.group(island.search(directory,'城山日出峰'),1).filter(x=>x.ko==='성산일출봉').length,1);
 assert.equal(field.group(island.search(directory,'Woljeong Beach showers'),1)[0].ap,true);
});
test('linked stop IDs refer to the correct position, name and onward stop',()=>{
 const lookup=new Map(stops.map(s=>[s[0],s]));
 const linked=directory.venues.filter(v=>v[6]);
 assert.ok(linked.length>=508);
 for(const v of linked){
  const s=lookup.get(v[6]);assert.ok(s);assert.equal(s[1],v[10]);assert.equal(s[5],v[7]);
  assert.equal(s[6],v[4]);assert.equal(s[7],v[5]);assert.ok(island.coord(v.slice(4,6)))
 }
});
test('proximity uses current coordinates, groups repeats and does not list drop-off-only stops for boarding',()=>{
 const a=[33.507,126.493];
 for(let i=0;i<9;i++){
  const rows=field.nearestWifi(directory,i,a);
  assert.ok(rows.length<=3);assert.equal(rows[0].ko,'제주국제공항');assert.equal(rows[0].ap,false);
  assert.ok(rows.every((x,n)=>!n||rows[n-1].d<=x.d));
  const b=field.nearestStops(stops,a,i);
  assert.ok(b.length===3&&b.every(x=>x.next&&!x.ko.includes('하차전용')));
  assert.doesNotMatch(field.guide(i),/undefined/);assert.match(field.guide(i),/Jeju Free Bus WiFi/);
  assert.match(field.guide(i),/와이파이 이용하기/);
  assert.equal(field.nearestWifi(directory,i,[33.556705,126.795104])[0].ap,true)
 }
 assert.equal(field.nearestWifi(directory,0,[37.5,127]).length,0);
 assert.match(field.locationText({xy:a,acc:25},stops),/정류장/);
 assert.doesNotMatch(field.locationText({xy:a,acc:500},stops),/정류장/);
});
test('no anonymous checkout for food, stays, rejected, waiting or unrelated orders',()=>{
 const b={st:'ok',n:2,i:2,guest:'g'};
 assert.equal(pay.eligible(b,'g'),true);
 for(const st of ['wait','cancel','no'])assert.equal(pay.eligible({...b,st},'g'),false);
 for(const cat of ['숙소','음식점','카페','전통시장'])assert.equal(pay.eligible({...b,i:500},'g',cat),false);
 assert.equal(pay.eligible({...b,i:500},'g','해양레저'),true);
 assert.equal(pay.eligible(b,'other'),false)
});
test('a redirect cannot approve an order and foreign card requests use KRW with supported languages',()=>{
 const b={id:'id',i:2,n:2,d:'2026-12-21',at:900};
 const order={amount:10000,orderId:'pj_test_00000000-0000-0000-0000-000000000000',currency:'KRW'};
 const st={...order,id:b.id,qty:2,item:2,ref:'ref',day:b.d,at:b.at};
 const back={orderId:st.orderId,result:'ok',amount:'10000',paymentKey:'fixture_test_key'};
 assert.ok(pay.verify(b,st,back,'ref'));
 for(const bad of [{orderId:'other'},{amount:'5000'},{result:'fail'},{paymentKey:''}])assert.equal(pay.verify(b,st,{...back,...bad},'ref'),false);
 assert.equal(pay.verify({...b,n:3},st,back,'ref'),false);
 assert.equal(pay.verify(b,st,back,'bad'),false);
 for(let i=0;i<9;i++){
  const opts=pay.options(b,i,order,'https://example.org/play-jeju/?tab=my');
  assert.equal(opts.amount.currency,'KRW');assert.equal(opts.card.useInternationalCardOnly,true);
  assert.ok(['KO','EN','JA','ZH'].includes(opts.card.language));
  assert.equal(opts.successUrl,'https://example.org/play-jeju/return94.html?result=ok')
 }
});
test('offline cache is scoped to the guide and static directory and never caches order returns',()=>{
 const s=read('offline94.js');
 assert.match(s,/checkout/);assert.doesNotMatch(s,/\.put\(/);
 for(const f of s.match(/const guide=.*?;/)[0].matchAll(/'\.\/([^'?]+)(?:\?[^']+)?'/g))assert.ok(read(f[1]).length>0);
 assert.doesNotMatch(read('index.html'),/data-sites=|data-a="compare"/)
});
