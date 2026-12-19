// One booking ledger for the demo, kept in this browser. The traveller app asks, the shop app answers.
window.PJBook=(()=>{
 const K='pj-bookings',Q='pj-asks',I='pj-info',C='pj-chat',R='pj-rules',X='pj-shut',WEEK=6048e5;
 const obj=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return{}}},keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
 const read=k=>{try{const a=JSON.parse(localStorage.getItem(k));return Array.isArray(a)?a:[]}catch{return[]}};
 const write=(k,a)=>{try{localStorage.setItem(k,JSON.stringify(a.slice(-200)))}catch{}};
 let transient;
 const guestId=()=>{try{let id=localStorage.getItem('pj-guest');if(!id){id=crypto.randomUUID();localStorage.setItem('pj-guest',id)}return id}catch{return transient??=(Date.now().toString(36)+Math.random().toString(36).slice(2))}};
 const thread=m=>m.guest||'legacy-'+(m.from==='shop'?m.to:m.lang);
 const all=()=>read(K),get=id=>all().find(b=>b.id===id);
 return{
  all,get,guestId,thread,
  ask(b){const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);write(K,[...all(),{guest:guestId(),...b,id,st:'wait',ts:Date.now()}]);return id},
  set(id,v){write(K,all().map(b=>b.id===id?{...b,...v}:b))},
  asks:()=>read(Q),note(a){write(Q,[...read(Q),{...a,ts:Date.now()}])},
  // What a shop has linked itself: {items:[{name,won}],open,close}, kept by place.
  infos(){try{return JSON.parse(localStorage.getItem(I))||{}}catch{return{}}},
  setInfo(i,v){const a=this.infos();if(v)a[i]=v;else delete a[i];try{localStorage.setItem(I,JSON.stringify(a))}catch{}},
  // How a shop takes bookings: {off, teams, rest:[from,to]}. Nothing set means the usual.
  rules:()=>obj(R),setRule(i,v){const a=obj(R);a[i]={...a[i],...v};keep(R,a)},
  // Messages between one guest and a shop. They are dropped after seven days.
  chats(i){const a=read(C).filter(m=>Date.now()-m.ts<WEEK);return i===undefined?a:a.filter(m=>m.i===i)},
  tell(m){const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);write(C,[...this.chats(),{guest:guestId(),...m,id,ts:Date.now()}]);return id},
  setMsg(id,v){write(C,this.chats().map(m=>m.id===id?{...m,...v}:m))},
  seen(i,from,guest){const a=this.chats().filter(m=>!guest||thread(m)===guest);if(a.some(m=>m.i===i&&m.from===from&&!m.read))write(C,this.chats().map(m=>m.i===i&&m.from===from&&(!guest||thread(m)===guest)?{...m,read:1}:m))},
  dropChat(i,guest=guestId()){write(C,this.chats().filter(m=>m.i!==i||thread(m)!==guest))},
  shut:i=>!!obj(X)[i],setShut(i,on){const a=obj(X);if(on)a[i]=1;else delete a[i];keep(X,a)},
  clear(){try{localStorage.removeItem(K);localStorage.removeItem(Q);localStorage.removeItem(C)}catch{}},
  watch(f){addEventListener('storage',e=>{if(e.key===null||e.key===K||e.key===Q||[I,C,R,X].includes(e.key))f()})}
 }
})();
