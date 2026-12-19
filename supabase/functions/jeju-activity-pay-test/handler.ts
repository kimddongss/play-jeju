// Sandbox only. The browser's shop approvals cannot authorize a live charge.
// Both endpoints bind the same random per-request client_ref to one server order.
type Settings = {db:string, service:string, client:string, secret:string}
type Item = {created_at:string,id:string,client_ref:string,item:number,qty:number,amount:number,state:string,payment_ref:string|null}
const sites=['https://kimddongss.github.io'];
const prices=[10000,12000,5000];
const uuid=(s:unknown)=>typeof s==='string'&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(s);
const idFor=(r:Item)=>'pj_test_'+r.id;
const quote=(r:Item)=>({orderId:idFor(r),amount:r.amount,state:r.state,currency:'KRW'});
export function endpoint(cfg: Settings, send:typeof fetch=fetch) {
 return async function handle(req:Request):Promise<Response>{
  const origin=req.headers.get('Origin')||'';
  const headers={
   'Access-Control-Allow-Origin':sites.includes(origin)?origin:sites[0],
   'Access-Control-Allow-Methods':'POST, OPTIONS',
   'Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info',
   'Vary':'Origin','Cache-Control':'no-store'
  };
  const reply=(data:object,status=200)=>Response.json(data,{status,headers});
  if(origin&&!sites.includes(origin))return reply({},403);
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
  if(req.method!=='POST')return reply({},405);
  if(!req.headers.get('content-type')?.includes('application/json')||Number(req.headers.get('content-length'))>1500)return reply({},400);
  const input=await req.json().catch(()=>null);
  if(!input||typeof input!=='object')return reply({},400);
  const {action,ref,item,qty,amount,orderId,paymentKey}=input;
  const enabled=!!(cfg.db&&cfg.service&&/^test_ck_[a-zA-Z0-9]+$/.test(cfg.client)&&/^test_sk_[a-zA-Z0-9]+$/.test(cfg.secret));
  // Never advertise a regional-currency method until merchant & provider eligibility can be checked.
  if(action==='methods')return reply({test:true,international:enabled,tamna:false});
  if(!enabled)return reply({error:'NOT_CONFIGURED'},503);
  if(!uuid(ref)||!['prepare','confirm'].includes(action))return reply({},400);
  const table=cfg.db+'/rest/v1/pj_activity_test_orders';
  const db=async(query:string,method='GET',body?:object):Promise<Item|undefined>=>{
   const res=await send(table+'?'+query,{method,headers:{'Content-Type':'application/json',
    'apikey':cfg.service,Authorization:'Bearer '+cfg.service,Prefer:'return=representation,resolution=ignore-duplicates'},
    signal:AbortSignal.timeout(5500),body:body?JSON.stringify(body):undefined});
   if(!res.ok)throw Error('storage');
   return (await res.json())[0]
  };
  try{
   const byRef='client_ref=eq.'+ref;
   if(action==='prepare'){
    if(!Number.isInteger(item)||item<0||item>=prices.length||!Number.isInteger(qty)||qty<1||qty>100||amount!==qty*prices[item])return reply({},400);
    const row=await db('on_conflict=client_ref','POST',{client_ref:ref,item,qty,amount})||await db(byRef);
    if(!row||row.qty!==qty||row.item!==item||row.amount!==amount)return reply({},409);
    return reply({...quote(row),clientKey:cfg.client})
   }
   if(typeof paymentKey!=='string'||!/^[A-Za-z0-9_-]{8,200}$/.test(paymentKey))return reply({},400);
   let row=await db(byRef);
   if(!row||orderId!==idFor(row)||amount!==row.amount||amount!==prices[row.item]*row.qty)return reply({},409);
   if(row.state==='ready'){
    if(Date.now()-Date.parse(row.created_at)>1800000)return reply({error:'EXPIRED'},409);
    row=await db(byRef+'&state=eq.ready','PATCH',{state:'checking',payment_ref:paymentKey});
   }
   if(!row||row.payment_ref!==paymentKey)return reply({},409);
   if(row.state==='approved')return reply(quote(row));
   const auth='Basic '+btoa(cfg.secret+':');
   const gateway='https://api.tosspayments.com/v1/payments/';
   const opts={method:'POST',headers:{Authorization:auth,'Content-Type':'application/json','Idempotency-Key':orderId},
    body:JSON.stringify({orderId,amount,paymentKey}),signal:AbortSignal.timeout(10000)};
   const confirmed=await send(gateway+'confirm',opts);
   // Recover when a prior successful response was lost. Never infer success from the redirect.
   const response=confirmed.ok?confirmed:await send(gateway+encodeURIComponent(paymentKey),{
    headers:{Authorization:auth},signal:AbortSignal.timeout(6500)});
   if(!response.ok)return reply({error:'UNVERIFIED'},409);
   const pay=await response.json();
   if(pay.orderId!==orderId||pay.paymentKey!==paymentKey||pay.status!=='DONE'||pay.currency!=='KRW'||pay.totalAmount!==amount||
     pay.balanceAmount!==amount||!pay.card)return reply({error:'UNVERIFIED'},409);
   const saved=await db(byRef+'&state=eq.checking','PATCH',{state:'approved'})||await db(byRef);
   if(saved?.state!=='approved'||saved.payment_ref!==paymentKey)return reply({},503);
   return reply(quote(saved))
  }catch{return reply({error:'CHECK_AGAIN'},503)}
 }
}
