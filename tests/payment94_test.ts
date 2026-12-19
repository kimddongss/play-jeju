import {endpoint} from '../supabase/functions/jeju-activity-pay-test/handler.ts'
const cfg={db:'https://db.invalid',service:'fixture',client:'test_ck_fixture',secret:'test_sk_fixture'};
const req=(data:object)=>new Request('https://play.invalid',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)});
const check=(b:boolean)=>{if(!b)throw Error('check failed')};
Deno.test('Absent or live credentials never enable test checkout',async()=>{
 for(const secret of ['','live_sk_fixture']){
  const handle=endpoint({...cfg,secret},()=>{throw Error('unexpected request')});
  const res=await handle(req({action:'methods'}));const m=await res.json();
  check(m.international===false&&m.tamna===false);
  check((await handle(req({action:'prepare'}))).status===503)
 }
});
Deno.test('Only quoted activities can reach the PG. Wrong totals, replay and bogus success cannot unlock an order',async()=>{
 let row:Record<string,unknown>|undefined,confirmed=0,paid=false;
 const fake:typeof fetch=(url,init)=>{
  const opts=init as RequestInit;
  const json=(x:unknown)=>Promise.resolve(Response.json(x));
  const body=JSON.parse(String(opts?.body||'{}'));
  if(String(url).startsWith(cfg.db)){
   if(opts?.method==='POST'){
    if(row)return json([]);
    row={...body,id:crypto.randomUUID(),state:'ready',created_at:new Date().toISOString()}
   }
   if(opts?.method==='PATCH')row={...row,...body};
   return json(row?[row]:[])
  }
  check(String(url)==='https://api.tosspayments.com/v1/payments/confirm');
  check(new Headers(opts?.headers).get('Idempotency-Key')===body.orderId);confirmed++;
  return json({...body,status:'DONE',currency:'KRW',card:{},totalAmount:paid?body.amount:1,balanceAmount:body.amount})
 };
 const handle=endpoint(cfg,fake);
 const q={action:'prepare',ref:crypto.randomUUID(),item:2,qty:3,amount:15000};
 for(const bad of [{amount:1},{item:3},{qty:1.5},{item:1000},{qty:-1}]){
  check((await handle(req({...q,...bad}))).status===400)
 }
 check(!row);
 const quote=await (await handle(req(q))).json();
 check(quote.amount===15000&&quote.state==='ready'&&quote.currency==='KRW');
 check((await handle(req({...q,qty:2,amount:10000}))).status===409);
 const data={action:'confirm',ref:q.ref,paymentKey:'example_test_000',amount:15000,orderId:quote.orderId};
 check((await handle(req({...data,amount:1}))).status===409);
 check((await handle(req({...data,orderId:'other'}))).status===409);
 check(confirmed===0);
 check((await handle(req(data))).status===409);
 check((await handle(req({...data,paymentKey:'changed_123'}))).status===409);
 paid=true;
 for(let n=0;n<2;n++)check((await (await handle(req(data))).json()).state==='approved');
 check(confirmed===2);
});
