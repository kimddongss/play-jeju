// The Korea Airports Corporation daily board has HHmm values but no service date.
// Match only today's CJU arrivals in Korea time, never tomorrow's flight with the same number.
type Row = Record<string,unknown>
const endpoint = "https://apis.data.go.kr/B551178/flight-search/info"
const origin = "https://kimddongss.github.io"
const day = (now:number) => new Date(now + 32400000).toISOString().slice(0,10)
const norm = (v:unknown) => String(v ?? "").trim().toUpperCase().replace(/[\s-]+/g,"")
const number = (s:string) => /^[A-Z\d]{2}\d{1,4}[A-Z]?$/.test(s) && /[A-Z]/.test(s.slice(0,2))
const comparable = (s:string) => s.slice(0,2)+s.slice(2).replace(/^0+(?=\d)/,"")
function minutes(raw:unknown){
  const s = String(raw ?? "").trim().replace(/^(\d{1,2}):(\d\d)$/,"$1$2")
  if(!/^\d{1,4}$/.test(s)) return null
  const h = Math.floor(+s/100), m = +s%100
  return h<24 && m<60 ? h*60+m : null
}
function parseBoard(raw:any,no:string,date:string,checked:number) {
  const data = raw?.response ?? raw
  const code = data?.header?.resultCode
  if(code != null && !/^0+$/.test(String(code).trim()))return {error:"provider"}
  const body = data?.body ?? data
  const items = body?.items?.item ?? body?.items ?? body?.item
  if(items == null && Number(body?.totalCount)!==0) return {error:"provider"}
  const rows:Row[] = Array.isArray(items) ? items : items ? [items] : []
  const match = rows.filter(r => r && norm(r.airport)==="CJU" && norm(r.io)==="I" &&
    comparable(norm(r.airFln))===comparable(no) &&
    (!r.arrivedEng || /^(JEJU|CHEJU|CJU)(INTL|INTERNATIONAL|AIRPORT)*$/.test(norm(r.arrivedEng)) || r.arrivedKor==="제주"))
  if(match.length!==1) return {error:match.length?"ambiguous":"missing"}
  const r=match[0], scheduled=minutes(r.std), changed=minutes(r.etd)
  const note=norm(r.rmkKor)+" "+norm(r.rmkEng)
  const status = /결항|취소|CANCEL/.test(note) ? "cancelled" :
    /회항|대체착륙|DIVERT|RETURN/.test(note) ? "diverted" :
    /도착|ARRIVED|LANDED/.test(note) ? "landed" :
    /지연|DELAY/.test(note) ? "delayed" : "eta"
  const base={no,date,checked,scheduled}
  if(status==="cancelled" || status==="diverted")return {...base,status,at:null}
  if (scheduled===null || (norm(r.etd) && changed===null))return {error:"time"}
  const at = changed ?? scheduled
  // A day boundary cannot be inferred reliably from this feed.
  if(Math.abs(at-scheduled)>720) return {...base,status:"overnight",at:null}
  if(status==="delayed" && at<=scheduled)return {...base,status:"waiting",at:null}
  return {...base,status:status==="eta" && at>scheduled?"delayed":status,at}
}
const cache = new Map<string,{until:number,answer:object}>()
async function lookup(no:string,date:string,key:string){
  const id = date+":"+no
  const hit=cache.get(id)
  if(hit && hit.until>Date.now())return hit.answer
  const url = new URL(endpoint)
  url.search=new URLSearchParams({serviceKey:key.includes("%")?decodeURIComponent(key):key,
    schAirCode:"CJU",schIOType:"I",schFln:no,schStTime:"0000",schEdTime:"2359",type:"json"}).toString()
  const res=await fetch(url,{signal:AbortSignal.timeout(6500),redirect:"error"})
  if(!res.ok) return {error:"provider"}
  const json=await res.json(), checked=Date.now()
  if(day(checked)!==date)return {error:"date"}
  const answer=parseBoard(json,no,date,checked)
  if(cache.size>=400)cache.clear()
  cache.set(id,{until:checked+60000,answer})
  return answer
}
Deno.serve(async (req:Request) => {
  const headers = {"Access-Control-Allow-Origin":origin, "Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods":"POST, OPTIONS","Cache-Control":"no-store","Content-Type":"application/json; charset=utf-8","Vary":"Origin"}
  const reply=(v:object,status=200)=>new Response(JSON.stringify(v),{status,headers})
  if(req.headers.get("origin") && req.headers.get("origin")!==origin)return reply({error:"origin"},403)
  if(req.method==="OPTIONS")return new Response(null,{headers,status:204})
  if(req.method!=="POST")return reply({error:"method"},405)
  if(Number(req.headers.get("content-length"))>512)return reply({error:"size"},413)
  const data=await req.json().catch(()=>null)
  if(data?.action==="map"){
    // A domain-limited JavaScript SDK app key is public. No REST/admin keys here.
    const jsKey=Deno.env.get("KAKAO_MAP_JS_KEY")?.trim()
    return reply(jsKey && /^[a-f0-9]{32}$/i.test(jsKey)?{jsKey}:{error:"config"})
  }
  const no=norm(data?.no), date=data?.date
  if(data?.action!=="flight" || !number(no) || !/^\d{4}-\d\d-\d\d$/.test(date))return reply({error:"invalid"},400)
  if(date!==day(Date.now()))return reply({error:"date"})
  const key=Deno.env.get("KAC_SERVICE_KEY")?.trim()
  if(!key)return reply({error:"config"})
  try{return reply(await lookup(no,date,key))}
  catch{return reply({error:"provider"})}
})
