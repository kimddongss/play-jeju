// Anonymous app callers use the existing Supabase JWT gateway. No trip or device data is accepted.
const origin = 'https://kimddongss.github.io'
const endpoint = 'https://www.jejunolda.com/api/event/'
const headers = {'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods':'GET, OPTIONS','Content-Type':'application/json; charset=utf-8','Vary':'Origin'}
const day = (t:number) => Number.isSafeInteger(t)&&t>0&&t<4102444800000 ? new Date(t+32400000).toISOString().slice(0,10) : ''
const text = (s:unknown,n=140) => typeof s==='string'?s.replace(/&amp;/g,'&').replace(/(&#39;|&apos;)/g,"'").replace(/&quot;/g,'"')
  .replace(/&lt;/g,'‹').replace(/&gt;/g,'›').replace(/</g,'‹').replace(/>/g,'›').replace(/[\s\u200b]+/g,' ').trim().slice(0,n):''
export function event(r:Record<string,unknown>,today:string) {
  if(!r||typeof r!=='object')return
  const title=text(r.name),hours=text(r.time,180),address=text(r.addr1),kind=text(r.category),id=Number(r.seq)
  const from=day(Number(r.start)), to=day(Number(r.end))
  if(!Number.isSafeInteger(id)||id<=0||!from||!to||to<from||to<today||!hours||!title||
    !['010','009','012','001'].includes(kind)||r.locTag!=='IN'||r.payTag!=='FREE'||
    !/^(제주특별자치도\s+|제주도\s+)?(제주시|서귀포시)\s/.test(address)||
    /대관|미정|예정$|작품\s*공모|공모전|모집|오디션|연기|취소|접수마감|참가자|양성\s*과정/.test(title))return
  let lat=Number(r.y),lng=Number(r.x)
  if(lat>125&&lng<35)[lat,lng]=[lng,lat]
  if(!(lat>=33.17&&lat<=33.59&&lng>=126.14&&lng<=126.97))return
  return {id,title,kind,from,to,hours,address,xy:[lat,lng]}
}
type Show=NonNullable<ReturnType<typeof event>>
type Batch={asOf:string,shows:Show[],partial:boolean}
let cache:Batch|undefined,pending:Promise<Batch>|undefined,until=0
async function page(cat:string,n:number){
  const res=await fetch(endpoint+'?page='+n+'&category='+cat+'&pay=FREE&loc=IN',{
    headers:{accept:'application/json'},signal:AbortSignal.timeout(4500),redirect:'error'})
  if(!res.ok)throw Error('http')
  const data=await res.json()
  if(String(data?.resultCode)!=='00'||!Array.isArray(data.items)||Number(data?.query?.page)!==n)throw Error('invalid')
  return {pages:Math.min(10,Number(data.query.pages)||1),items:data.items as Record<string,unknown>[]}
}
async function refresh(){
  const today=day(Date.now()),shows=new Map<number,Show>()
  let ok=0,errors=0
  const untilTime=Date.now()+6800
  async function add(cat:string,n=1){
    if(Date.now()>untilTime){errors++;return 0}
    try{
      const {items,pages}=await page(cat,n)
      for(const raw of items){const v=event(raw,today);if(v&&v.kind===cat)shows.set(v.id,v)}
      ok++;return pages
    }catch{errors++;return 0}
  }
  const counts=await Promise.all(['010','009','012','001'].map(k=>add(k)))
  // Page through exhibitions first. Bound work per isolate and keep any verified partial results.
  for(let i=2;i<=counts[0];i+=3){
    await Promise.all([i,i+1,i+2].filter(n=>n<=counts[0]).map(n=>add('010',n)))
  }
  console.log('culture-feed',JSON.stringify({ok,errors,matched:shows.size}))
  if(!ok||!shows.size&&errors)throw Error('unavailable')
  return {asOf:today,shows:[...shows.values()],partial:!!errors||counts.slice(1).some(n=>n>1)}
}
export async function handler(req:Request){
  const reply=(o:object,status=200)=>new Response(JSON.stringify(o),{headers:{...headers,'Cache-Control':status===200?'private, max-age=900':'no-store'},status})
  if(req.headers.get('origin')&&req.headers.get('origin')!==origin)return reply({error:'origin'},403)
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers})
  if(req.method!=='GET'||new URL(req.url).search)return reply({error:'request'},400)
  if(Date.now()>=until){
    pending??=refresh().then(result=>{cache=result;until=Date.now()+3600000;return result})
      .finally(()=>{pending=undefined})
    try{await pending}catch{until=Date.now()+180000}
  }
  if(!cache||cache.asOf!==day(Date.now()))return reply({error:'unavailable'},503)
  return reply(cache)
}
if(typeof Deno!=='undefined')Deno.serve(handler)
