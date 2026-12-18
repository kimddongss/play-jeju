// One booking ledger for the demo, kept in this browser. The traveller app asks, the shop app answers.
window.PJBook=(()=>{
 const K='pj-bookings',Q='pj-asks';
 const read=k=>{try{const a=JSON.parse(localStorage.getItem(k));return Array.isArray(a)?a:[]}catch{return[]}};
 const write=(k,a)=>{try{localStorage.setItem(k,JSON.stringify(a.slice(-200)))}catch{}};
 const all=()=>read(K),get=id=>all().find(b=>b.id===id);
 return{
  all,get,
  ask(b){const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);write(K,[...all(),{...b,id,st:'wait',ts:Date.now()}]);return id},
  set(id,v){write(K,all().map(b=>b.id===id?{...b,...v}:b))},
  asks:()=>read(Q),note(a){write(Q,[...read(Q),{...a,ts:Date.now()}])},
  clear(){try{localStorage.removeItem(K);localStorage.removeItem(Q)}catch{}},
  watch(f){addEventListener('storage',e=>{if(e.key===null||e.key===K||e.key===Q)f()})}
 }
})();
