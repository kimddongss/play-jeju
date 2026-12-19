// Live arrival records are deliberately separate from the booking ledger.
const PJFlight90=(()=>{
 const clean=x=>String(x??'').trim().toUpperCase().replace(/[\s-]+/g,'');
 const valid=no=>/^[A-Z\d]{2}\d{1,4}[A-Z]?$/.test(no)&&/[A-Z]/.test(no.slice(0,2));
 const hold=f=>['waiting','cancelled','diverted','overnight','tight'].includes(f?.status);
 const hmOK=n=>Number.isInteger(n)&&n>=0&&n<1440;
 function checked(f,no,date){
  if(!f||typeof no!=='string'||!valid(no)||f.no!==no||f.date!==date||!Number.isSafeInteger(f.checked)||f.checked<0||f.checked>Date.now()+120000||
     new Date(f.checked+32400000).toISOString().slice(0,10)!==date)return;
  const {status,at,scheduled}=f;
  if(hold(f)&&status!=='tight'?at!==null:(!['landed','delayed','eta','tight'].includes(status)||!hmOK(at)||!hmOK(scheduled)))return;
  return {no,date,status,at,scheduled:hmOK(scheduled)?scheduled:null,checked:f.checked}
 }
 function restore(t){
  const f=t.flight90;if(!f||f.date!==t.a||typeof f.no!=='string'||!valid(f.no))return;
  if(f.status==='pending')return {no:f.no,date:t.a,status:'pending'};
  if(f.at!==null&&f.at!==t.at)return;
  return checked(f,f.no,t.a)
 }
 function request(api,key,payload){
  return Promise.resolve().then(()=>fetch(api.replace(/\/harubang$/,'/jeju-arrivals'),{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},
    signal:AbortSignal.timeout(9500),body:JSON.stringify(payload)})).then(r=>r.ok?r.json():null).catch(()=>null)
 }
 return {clean,valid,hold,checked,restore,request}
})();

// Both the map label and the panorama point use the same catalogue coordinates.
const PJView90=(()=>{
 let sdk,dispose=()=>{};
 const safe=xy=>Array.isArray(xy)&&xy.length===2&&xy.every(Number.isFinite)&&xy[0]>32&&xy[0]<35&&xy[1]>125&&xy[1]<128;
 function loadSdk(key){
  if(window.kakao?.maps?.Roadview)return Promise.resolve(window.kakao.maps);
  if(!sdk)sdk=new Promise((resolve,reject)=>{
   const s=document.createElement('script'),t=setTimeout(reject,8500);
   s.onerror=()=>{clearTimeout(t);reject()};
   s.onload=()=>{try{window.kakao.maps.load(()=>{clearTimeout(t);resolve(window.kakao.maps)})}catch{s.onerror()}};
   s.src='https://dapi.kakao.com/v2/maps/sdk.js?autoload=false&appkey='+encodeURIComponent(key);
   document.head.appendChild(s)
  }).catch(e=>{sdk=null;throw e});
  return sdk
 }
 function badge(p){
  const el=document.createElement('div');el.className='pinLabel90';
  if(p.time){const time=document.createElement('time');time.textContent=p.time;el.appendChild(time)}
  const label=document.createElement('b');label.textContent=p.name;el.appendChild(label);
  return el
 }
 function mount(container,p,config,ux){
  dispose();
  if(!container||!safe(p.xy))return;
  const mapEl=container.querySelector('.mapPane90'),rvEl=container.querySelector('.panoPane90');
  const status=container.querySelector('.mapStatus90'),btn=container.querySelector('.switch90');
  let alive=true,map,rv,marker,timeout,failed=false,tileOK=false,onStreet=false,ready=false;
  const active=()=>alive&&container.isConnected;
  const label=()=>{btn.textContent=onStreet?ux('map'):ux('street90');btn.setAttribute('aria-pressed',String(onStreet))};
  const normal=err=>{
   if(!active())return;
   clearTimeout(timeout);onStreet=false;rvEl.hidden=true;mapEl.hidden=false;
   btn.disabled=false;label();map?.invalidateSize();
   status.textContent=failed?ux('noMap90'):err?ux('noView90'):ux('pin90');
   if(err)btn.hidden=true
  };
  dispose=()=>{alive=false;clearTimeout(timeout);marker?.setMap(null);map?.remove();rvEl.replaceChildren?.()};
  try{
   const L=window.L;
   map=L.map(mapEl,{scrollWheelZoom:false,zoomControl:false,attributionControl:true}).setView(p.xy,16);
   map.attributionControl.setPrefix('');
   L.control.zoom({position:'bottomright'}).addTo(map);
   L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'})
    .on('tileload',()=>{tileOK=true;if(failed){failed=false;if(!onStreet)status.textContent=ux('pin90')}})
    .on('load',()=>{if(!tileOK){failed=true;if(!onStreet)status.textContent=ux('noMap90')}}).addTo(map);
   L.marker(p.xy,{title:p.name,icon:L.divIcon({html:badge(p),className:'pinHost90',iconSize:[0,0],iconAnchor:[0,0]})}).addTo(map);
   requestAnimationFrame(()=>{if(active())map.invalidateSize()})
  }catch{failed=true;status.textContent=ux('noMap90')}
  config().then(data=>{
   if(!active()||!/^[a-f0-9]{32}$/i.test(data?.jsKey))return;
   btn.hidden=false;label();
   btn.onclick=async()=>{
    if(onStreet)return normal(false);
    onStreet=true;label();
    if(ready){rvEl.hidden=false;mapEl.hidden=true;rv.relayout?.();status.textContent=ux('pin90');return}
    btn.disabled=true;status.textContent=ux('busy90');timeout=setTimeout(()=>normal(true),12500);
    try{
     const k=await loadSdk(data.jsKey);if(!active()||!onStreet)return;
     const point=new k.LatLng(...p.xy);
     new k.RoadviewClient().getNearestPanoId(point,50,id=>{
      if(!active()||!onStreet)return;
      if(!id)return normal(true);
      try{
       rvEl.hidden=false;mapEl.hidden=true;
       rv=new k.Roadview(rvEl);
       k.event.addListener(rv,'init',()=>{
        if(!active()||!onStreet)return;
        try{
         marker=new k.CustomOverlay({position:point,content:badge(p),xAnchor:0.5,yAnchor:1});
         marker.setMap(rv);
         const view=rv.getProjection().viewpointFromCoords(point,marker.getAltitude());
         if(view)rv.setViewpoint(view);
         clearTimeout(timeout);ready=true;btn.disabled=false;status.textContent=ux('pin90')
        }catch{normal(true)}
       });
       rv.setPanoId(id,point)
      }catch{normal(true)}
     })
    }catch{normal(true)}
   }
  }).catch(()=>{})
 }
 return {safe,mount,close:()=>{dispose();dispose=()=>{}}}
})();
