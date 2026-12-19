// A public schedule and a local installation directory. No trip data is sent to either provider.
const PJNearby92=(()=>{
 const sampleDay='2026-12-20';
 // Dated records from Jeju in Nolda. The fallback expires and never claims live availability.
 const sample=[
  [17524,'기억 감각','제주특별자치도 제주시 거로남6길 13','2026-12-19','2027-01-31','목~일 12:00~18:00, 월~수 예약 관람',33.509268064450644,126.56177497847088],
  [17479,'소암기념관 · 이응노, 미친 그리움','제주특별자치도 서귀포시 소암로 15','2026-10-08','2027-01-10','09:00~18:00',33.24512278183551,126.56741989432041],
  [17478,'기당미술관 · 무제, 의도적 부재','제주특별자치도 서귀포시 남성중로153번길 15','2026-11-24','2027-02-21','09:00~18:00',33.24484891011709,126.5511972567507],
  [17344,'생약누리 · 제주에서 찾는 백두산호랑이의 발자국','제주특별자치도 서귀포시 돈내코로 260','2026-12-01','2027-08-31','10:00 ~ 17:00',33.3073668528579,126.571689587159]
 ].map(([id,title,address,from,to,hours,y,x])=>({id,title,address,from,to,hours,xy:[y,x],kind:'010'}));
 const coord=a=>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite)&&a[0]>33.15&&a[0]<33.6&&a[1]>126.13&&a[1]<126.98;
 const dayOf=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d+'T00:00Z').toISOString().slice(0,10)===d;
 const valid=e=>e&&Number.isSafeInteger(e.id)&&e.id>0&&coord(e.xy)&&dayOf(e.from)&&dayOf(e.to)&&e.from<=e.to&&
   ['010','009','012','001'].includes(e.kind)&&[e.title,e.hours,e.address].every(s=>typeof s==='string'&&s.trim()&&s.length<200)&&
   /^(제주특별자치도\s+|제주도\s+)?(제주시|서귀포시)\s/.test(e.address);
 const link=id=>'https://www.jejunolda.com/2020/nolda/all.htm?act=view&seq='+id;
 const dayms=86400000,active=(e,date)=>valid(e)&&date>=e.from&&date<=e.to;
 let flight,cache,expires=0,db;
 const dedupe=l=>[...new Map(l.filter(valid).map(x=>[x.id,x])).values()];
 function shows(api,auth,today){
  if(cache&&Date.now()<expires&&cache.day===today)return Promise.resolve(cache);
  if(flight)return flight;
  const fallback=()=>({day:today,asOf:sampleDay,saved:true,shows:Math.abs(Date.parse(today)-Date.parse(sampleDay))<=14*dayms?sample:[]});
  flight=Promise.resolve().then(()=>fetch(api.replace(/\/harubang$/,'/jeju-culture'),{
    headers:{Authorization:'Bearer '+auth},signal:AbortSignal.timeout(12000)
  })).then(r=>r.ok?r.json():null).then(r=>{
    if(!Array.isArray(r?.shows)||r.asOf!==today)throw Error('stale');
    return {day:today,asOf:r.asOf,shows:dedupe(r.shows),saved:false}
  }).catch(fallback).then(x=>{cache=x;expires=Date.now()+(x.saved?120000:1800000);return x}).finally(()=>{flight=null});
  return flight
 }
 const minutes=(a,b)=>Number(a)*60+Number(b);
 // Only a simple exhibition window is flexible. A concert or a workshop may have fixed sessions.
 function windowFor(e,date){
  if(!active(e,date))return null;
  const dow=new Date(date+'T00:00:00Z').getUTCDay(),h=e.hours.trim();
  if(e.id===17524&&[1,2,3].includes(dow))return null;
  if([17479,17478,17344].includes(e.id)&&(dow===1||date.endsWith('-01-01')||/^2027-02-0[6789]$/.test(date)))return null;
  if(/휴관|휴무/.test(h)&&h.includes('일월화수목금토'[dow]+'요일 휴'))return null;
  const clean=e.id===17524?h.replace(/^목~일\s*([^,]*),\s*월~수 예약 관람$/,'$1'):h;
  const m=/^([01]?\d|2[0-3]):([0-5]\d)\s*[~–-]\s*([01]?\d|2[0-3]):([0-5]\d)(?:\s*(?:전시중\s*)?무휴)?$/.exec(clean);
  if(!m||e.kind!=='010')return [];
  const start=minutes(m[1],m[2]),end=minutes(m[3],m[4]);
  return end>start?[start,end]:[]
 }
 function fit(e,date,gaps,ride,km,limit){
  const win=windowFor(e,date);if(!win?.length)return;
  for(const gap of gaps){
   const {start,end,prev,next}=gap;if(!coord(prev)||!coord(next))continue;
   const distance=Math.min(km(prev,e.xy),km(e.xy,next));
   if(distance>limit)continue;
   const go=ride(prev,e.xy),back=ride(e.xy,next);
   const at=Math.ceil(Math.max(start+go+5,win[0])/10)*10;
   // A 45-minute visit with margin before closing, plus travel both ways.
   if(at+45<=win[1]-15&&at+45+back+10<=end)return {at,end:at+45,go,back,distance}
  }
 }
 function wifi(){
  if(!db)db=Promise.resolve().then(()=>fetch('./data/jeju-wifi-20261220.json?v=94',{signal:AbortSignal.timeout(7000)}))
   .then(r=>{if(!r.ok)throw Error('directory');return r.json()})
   .then(data=>{if(!Array.isArray(data.venues)||!Array.isArray(data.ap))throw Error('format');return data})
   .catch(()=>{db=null;return null});
  return db
 }
 const simplify=v=>String(v||'').normalize('NFKC').toLowerCase().replace(/[\s\-·_]/g,'').replace(/해수욕장$/,'해변').replace(/리해변$/,'해변');
 function nearby(d,name,xy,km){
  if(!d||!coord(xy))return;
  const options=[];
  for(const [ko,en,y,x] of d.ap){
   if(/회관|센터/.test(ko))continue;
   const distance=km([y,x],xy);
   if(distance<=.5)options.push({ko,en,xy:[y,x],distance,ap:true})
  }
  for(const [ko,addr,cat,en,y,x] of d.venues){
   if(!coord([y,x])||/주민센터|관공서|청사|휴업|폐장/.test(ko))continue;
   const distance=km([y,x],xy);
   if(distance<=.5)options.push({ko,en,addr,xy:[y,x],distance,ap:false,same:simplify(ko)===simplify(name)})
  }
  return options.sort((a,b)=>Number(!!b.same)-Number(!!a.same)||Number(b.ap)-Number(a.ap)||a.distance-b.distance)[0]
 }
 // Keep all source addresses. Only the presentation groups duplicate map coordinates.
 const aliases={
  제주국제공항:'제주공항 CJU Jeju Airport 済州空港 済州国際空港 济州机场 濟州機場 济州国际机场 濟州國際機場 สนามบินเชจู Sân bay Jeju Aeropuerto de Jeju Aéroport de Jeju',
  성산일출봉:'城山日出峰 ソンサンイルチュルボン Seongsan Ilchulbong Sunrise Peak',
  제주동문시장:'동문재래시장 동문시장 Dongmun Market 東門市場 东门市场 Dongmun Traditional Market',
  함덕서우봉해변:'함덕해변 함덕해수욕장 Hamdeok Beach 咸德海水浴場 咸德海水浴场',
  월정리해변:'월정해수욕장 월정리해수욕장 Woljeong Beach 月汀里海水浴場 月汀里海水浴场'
 };
 const stops92='버스정류장 bus stop バス停 公交站 公車站 ป้ายรถเมล์ trạm xe buýt parada de autobús arrêt de bus';
 function search(d,term){
  const q=simplify(term);
  if(!d||!q)return [];
  const seen=new Set(),points=(d.ap||[]).map(([n,en,y,x])=>[n,'','ap',en,y,x]);
  return [...points,...d.venues].filter(row=>{
   const [n,a,c,en,y,x,id,next,ja,zh,ko]=row;
   const k=simplify(n)+'|'+simplify(a)+(c==='ap'?'|'+y+','+x:'');
   if(seen.has(k))return false;
   const alias=aliases[simplify(n).replace(/#\d+$/,'')];
   if(![n,a,c,en,id,next,ja,zh,ko,alias,c==='버스정류소'?stops92:''].some(v=>simplify(v).includes(q)))return false;
   seen.add(k);return true
  }).sort((a,b)=>Number(simplify(b[0])===q)-Number(simplify(a[0])===q)||Number(coord(b.slice(4,6)))-Number(coord(a.slice(4,6))))
 }
 return {sample,coord,valid,link,active,shows,windowFor,fit,wifi,nearby,search}
})();
