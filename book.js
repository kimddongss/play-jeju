// One booking ledger for the demo, kept in this browser. The traveller app asks, the shop app answers.
window.PJBook=(()=>{
 const K='pj-bookings',Q='pj-asks',I='pj-info',C='pj-chat',R='pj-rules',X='pj-shut',WEEK=6048e5;
 const object=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
 const obj=k=>{try{const a=JSON.parse(localStorage.getItem(k));return object(a)?a:{}}catch{return{}}};
 function keep(k,v){try{const raw=JSON.stringify(v);localStorage.setItem(k,raw);return localStorage.getItem(k)===raw}catch{return false}}
 const shopKey=i=>Number.isInteger(+i)&&+i>=0&&+i<REAL_FROM&&!!PLACES[i];
 const okPlace=b=>object(b)&&Number.isInteger(b.i)&&!!PLACES[b.i];
 const clock=t=>Number.isInteger(t)&&t>=0&&t<1440;
 const validID=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(id);
 const valid=b=>okPlace(b)&&validID(b.id)&&clock(b.at)&&Number.isInteger(b.n)&&b.n>0&&b.n<=100&&
  ['ko','en','th','ja','zh-Hans','zh-Hant','vi','es','fr'].includes(b.lang)&&['wait','ok','no','cancel'].includes(b.st)&&
  (b.d==null||typeof b.d==='string'&&/^\d{4}-\d\d-\d\d$/.test(b.d)&&Number.isFinite(Date.parse(b.d)))&&
  ['no','allergies'].every(k=>b[k]==null||Array.isArray(b[k])&&b[k].every(v=>typeof v==='string'))&&
  (!b.times||Array.isArray(b.times)&&b.times.every(clock))&&(!b.noText||typeof b.noText==='string')&&
  (b.took===undefined||Number.isInteger(b.took)&&!!PLACES[b.took])&&(!b.why||Object.hasOwn(WHY,b.why))&&(!b.msg||Object.hasOwn(SHOPMSG,b.msg));
 const read=k=>{try{const a=JSON.parse(localStorage.getItem(k));return Array.isArray(a)?a.filter(k===K?valid:k===C?m=>okPlace(m)&&validID(m.id)&&typeof m.text==='string'&&typeof m.lang==='string':okPlace):[]}catch{return[]}};
 const write=(k,a)=>keep(k,k===K?a:a.slice(-200));
 // Short synchronous commit for the local demo. Restore the previous values if any write fails.
 function commit(values){
  const before=new Map();
  try{
   for(const [k,v] of Object.entries(values)){
    const raw=JSON.stringify(v),old=localStorage.getItem(k);
    if(old===raw)continue;
    before.set(k,old);localStorage.setItem(k,raw);
    if(localStorage.getItem(k)!==raw)throw Error('storage')
   }
   return true
  }catch{
   for(const [k,raw] of [...before].reverse())try{if(raw===null)localStorage.removeItem(k);else localStorage.setItem(k,raw)}catch{}
   return false
  }
 }
 const demoData=(key,validate)=>Object.fromEntries(Object.entries(obj(key)).filter(([k,v])=>shopKey(k)&&object(v)&&validate(v)));
 let transient;
 const guestId=()=>{try{let id=localStorage.getItem('pj-guest');if(!id){id=crypto.randomUUID();localStorage.setItem('pj-guest',id)}return id}catch{return transient??=(Date.now().toString(36)+Math.random().toString(36).slice(2))}};
 const thread=m=>m.guest||'legacy-'+(m.from==='shop'?m.to:m.lang);
 const all=()=>read(K),get=id=>all().find(b=>b.id===id);
 return{
  all,get,guestId,thread,commit,valid,
  ask(b){const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);if(!write(K,[...all(),{guest:guestId(),...b,id,st:'wait',ts:Date.now()}]))return null;return get(id)?id:null},
  set(id,v){return !!get(id)&&write(K,all().map(b=>b.id===id?{...b,...v}:b))},
  asks:()=>read(Q),note(a){write(Q,[...read(Q),{...a,ts:Date.now()}])},
  // What a shop has linked itself: {items:[{name,won}],open,close}, kept by place.
  infos(){return demoData(I,v=>Array.isArray(v.items)&&v.items.length>0&&v.items.every(m=>typeof m?.name==='string'&&Number.isFinite(m.won))&&Number.isFinite(v.open)&&Number.isFinite(v.close))},
  setInfo(i,v){if(!shopKey(i))return false;const a=this.infos();if(v)a[i]=v;else delete a[i];return keep(I,a)},
  // How a shop takes bookings: {off, teams, rest:[from,to]}. Nothing set means the usual.
  rules:()=>demoData(R,v=>!v.rest||Array.isArray(v.rest)&&v.rest.every(clock)),setRule(i,v){if(!shopKey(i))return false;const a=obj(R);a[i]={...a[i],...v};return keep(R,a)},
  // Messages between one guest and a shop. They are dropped after seven days.
  chats(i){const a=read(C).filter(m=>Date.now()-m.ts<WEEK);return i===undefined?a:a.filter(m=>m.i===i)},
  tell(m){if(this.shut(m.i,m.guest||guestId()))return null;const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);write(C,[...this.chats(),{guest:guestId(),...m,id,ts:Date.now()}]);return id},
  setMsg(id,v){write(C,this.chats().map(m=>m.id===id?{...m,...v}:m))},
  seen(i,from,guest){const a=this.chats().filter(m=>!guest||thread(m)===guest);if(a.some(m=>m.i===i&&m.from===from&&!m.read))write(C,this.chats().map(m=>m.i===i&&m.from===from&&(!guest||thread(m)===guest)?{...m,read:1}:m))},
  dropChat(i,guest=guestId()){write(C,this.chats().filter(m=>m.i!==i||thread(m)!==guest))},
  // Only block this conversation. Legacy store-wide flags cannot identify an individual.
  shut(i,guest=guestId()){return !!guest&&!!obj(X)[i+':'+guest]},
  setShut(i,on,guest){if(!okPlace({i})||!guest)return false;const a=obj(X),key=i+':'+guest;delete a[i];if(on)a[key]=1;else delete a[key];return keep(X,a)},
  clear(){try{localStorage.removeItem(K);localStorage.removeItem(Q);localStorage.removeItem(C)}catch{}},
  watch(f){addEventListener('storage',e=>{if(e.key===null||e.key===K||e.key===Q||[I,C,R,X].includes(e.key))f()})}
 }
})();
