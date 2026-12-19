// The live map and the handset demo use the same pickup control.
// Search is local. Never save a visitor's coordinates to storage.
const PJPickup = (() => {
 const labels = {
  title:'출발지 설정|Set pickup|เลือกจุดรับ|乗車地を設定|设置上车点|設定上車地點|Chọn điểm đón|Lugar de recogida|Point de départ',
  search:'장소나 버스 정류장 검색|Search places or bus stops|ค้นหาสถานที่หรือป้ายรถบัส|場所・バス停を検索|搜索地点或公交站|搜尋地點或公車站|Tìm địa điểm, trạm xe buýt|Busca un lugar o parada|Rechercher un lieu ou un arrêt',
  current:'현재 위치|My location|ตำแหน่งของฉัน|現在地|我的位置|目前位置|Vị trí của tôi|Mi ubicación|Ma position',
  hint:'지도를 움직여 탈 곳에 핀을 맞춰 주세요.|Move the map to set your pickup point.|เลื่อนแผนที่เพื่อเลือกจุดรับ|地図を動かして乗車位置を選択|移动地图设置上车点|移動地圖選擇上車點|Di chuyển bản đồ để chọn điểm đón.|Mueve el mapa para marcar la recogida.|Déplacez la carte pour placer le repère.',
  set:'여기서 출발|Set pickup|ขึ้นรถที่นี่|ここから出発|在此上车|在此上車|Đón tại đây|Salir de aquí|Partir d’ici',
  change:'변경|Edit|แก้ไข|変更|更改|變更|Sửa|Cambiar|Modifier',
  pin:'지도에서 선택한 위치|Dropped pin|ตำแหน่งที่เลือก|指定した位置|地图选点|地圖選點|Vị trí đã chọn|Punto marcado|Point sélectionné',
  near:'{n} 근처|Near {n}|ใกล้ {n}|{n} 付近|{n}附近|{n}附近|Gần {n}|Cerca de {n}|Près de {n}',
  stop:'정류장|Bus stop|ป้ายรถบัส|バス停|公交站|公車站|Trạm xe buýt|Parada|Arrêt de bus',
  place:'경기장·체험|Venue or activity|สนามหรือกิจกรรม|会場・体験|场馆或体验|場館或體驗|Địa điểm|Lugar|Lieu',
  empty:'검색 결과가 없어요. 지도를 움직여 선택해 주세요.|No results. Move the map to pick a spot.|ไม่พบผลลัพธ์ เลือกบนแผนที่|候補がありません。地図から選んでください。|未找到结果，请在地图上选择|沒有結果，請在地圖選擇|Không tìm thấy. Chọn trên bản đồ.|Sin resultados. Elige en el mapa.|Aucun résultat. Choisissez sur la carte.',
  locating:'위치를 찾고 있어요…|Locating…|กำลังค้นหา…|取得中…|定位中…|定位中…|Đang định vị…|Localizando…|Localisation…',
  unavailable:'현재 위치를 확인할 수 없어요. 지도에서 선택해 주세요.|Location unavailable. Choose on the map.|ไม่พบตำแหน่ง โปรดเลือกบนแผนที่|現在地を確認できません。地図で選んでください。|无法定位，请在地图选择|無法定位，請在地圖選擇|Hãy chọn vị trí trên bản đồ.|Sin ubicación. Usa el mapa.|Position indisponible. Utilisez la carte.',
  outside:'제주 안에서 출발지를 선택해 주세요.|Choose a pickup in Jeju.|เลือกจุดรับในเชจู|済州島内で選んでください。|请选择济州岛内的上车点|請選濟州島內的上車點|Chọn điểm đón tại Jeju.|Elige un punto en Jeju.|Choisissez un point à Jeju.',
  offline:'지도를 불러오지 못했어요. 위에서 장소를 검색해 주세요.|Map unavailable. Search for a place above.|ไม่พบแผนที่ โปรดค้นหาสถานที่|地図を表示できません。場所を検索してください。|地图不可用，请搜索地点|無法載入地圖，請搜尋地點|Hãy tìm địa điểm ở trên.|Mapa no disponible. Busca arriba.|Carte indisponible. Recherchez un lieu.',
  loading:'장소를 찾고 있어요…|Searching…|กำลังค้นหา…|検索中…|搜索中…|搜尋中…|Đang tìm…|Buscando…|Recherche…',
  retry:'다시 시도|Retry|ลองอีกครั้ง|再試行|重试|重試|Thử lại|Reintentar|Réessayer',
  close:'닫기|Close|ปิด|閉じる|关闭|關閉|Đóng|Cerrar|Fermer'
 };
 const word=(lang,key)=>labels[key].split('|')[lang];
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s.,()·\[\]_-]/g,'').replace(/제주공항/g,'제주국제공항').replace(/jejuairport/g,'jejuinternationalairport');
 const inside=([lat,lng])=>Number.isFinite(lat)&&Number.isFinite(lng)&&lat>=33.08&&lat<=33.63&&lng>=126.1&&lng<=127.02;
 const fmt=xy=>xy.map(n=>n.toFixed(6)).join(', ');
 const metres=(a,b)=>Math.hypot((a[0]-b[0])*111100,(a[1]-b[1])*93000);
 let catalog;
 function loadStops(){
  if(!catalog)catalog=fetch('./transit/stops.json?v=79-trip').then(r=>{
   if(!r.ok)throw Error('stops');
   return r.json()
  }).then(data=>data.filter(s=>inside([s[6],s[7]]))).catch(e=>{catalog=null;throw e});
  return catalog
 }
 function mount({root,lang,initial,venues,to,launch,accept,esc,moved,action}){
  const w=k=>word(lang,k);
  let point=initial, items=venues.slice(), map, watcher, resizing=false, live=true, request=0, pending=true, failed=false, pickList=[];
  const glass='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg>';
  const locate='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/></svg>';
  const mark='<svg viewBox="0 0 36 46" aria-hidden="true"><path fill="currentColor" stroke="#fff" stroke-width="2" d="M18 44C14 37 2 29 2 18a16 16 0 0 1 32 0c0 11-12 19-16 26Z"/><circle cx="18" cy="18" r="6" fill="white"/></svg>';
  root.innerHTML=`<div class="pick-search">
   <form role="search">${glass}<input autocomplete="off" type="search" enterkeyhint="search" aria-controls="pick-results" aria-label="${w('search')}" placeholder="${w('search')}">
    <button class="pick-clear" type="button" hidden aria-label="${w('close')}">×</button></form>
   <div id="pick-results" hidden></div>
  </div>
  <div class="pick-area">
   <div class="pick-map" role="region" aria-label="${w('hint')}"></div>
   <span class="pick-marker" aria-hidden="true">${mark}</span>
   <button type="button" class="pick-locate" aria-label="${w('current')}" title="${w('current')}">${locate}</button>
   <div class="pick-fail" hidden>${w('offline')}</div>
  </div>
  <div class="pick-info">
   <p class="pick-hint" role="status"></p>
   <div class="pick-name"><b></b><small dir="ltr"></small></div>
   ${to?'<div class="pick-to">'+esc(to)+'</div>':''}
   ${launch?`<a class="cab-open" target="_blank" rel="noopener noreferrer">${w('set')} · ${esc(launch.text)}</a>`:`<button type="button" class="cab-open">${w('set')}${action?' · '+esc(action):''}</button>`}
  </div>`;
  const get=s=>root.querySelector(s), area=get('.pick-map'), input=get('input'), list=get('#pick-results'), cta=get('.cab-open');
  const gps=get('.pick-locate'), hint=get('.pick-hint'), clear=get('.pick-clear');
  function show(next){
   point=next;moved?.(next);
   cta.hidden=!!next.unset;
   get('.pick-name').hidden=!!next.unset;
   if(next.unset){hint.textContent=PJField94.word(lang,'pickup');cta.removeAttribute('href');return}
   get('.pick-name b').textContent=point.name;
   get('.pick-name small').textContent=fmt(point.xy);
   if(launch)cta.href=launch.url(point.xy)
  }
  function cancelLocation(){
   request++;gps.disabled=false;hint.textContent=w('hint')
  }
  function nearest(xy){
   let near=null,best=350;
   for(const item of items){
    const dist=metres(item.xy,xy);
    if(dist<best){near=item;best=dist}
   }
   return {xy,name:near?w('near').replace('{n}',near.name):w('pin'),pin:true}
  }
  function readPin(){
   const {lat,lng}=map.getCenter(),xy=[lat,lng].map(n=>+n.toFixed(6));
   // Rounding to whole tiles/pixels on zoom must not rename a selected place.
   const delta=map.latLngToContainerPoint(point.xy).distanceTo(map.getSize().divideBy(2));
   if(delta>1.5){cancelLocation();show(nearest(xy))}
  }
  function hideResults(){
   list.hidden=true;input.value='';clear.hidden=true;pickList=[];input.blur()
  }
  function choose(next){
   cancelLocation();hideResults();
   if(map)map.setView(next.xy,17,{animate:false});
   show(next)
  }
  function results(){
   const q=norm(input.value);
   clear.hidden=!q;list.hidden=!q;
   if(!q){pickList=[];return}
   const ranked=[];
   for(const item of items){
    const i=item.tokens.findIndex(s=>s.includes(q));
    if(i<0)continue;
    ranked.push({item,score:item.tokens.includes(q)?0:item.tokens.some(s=>s.startsWith(q))?1:2,d:metres(item.xy,point.xy)})
   }
   ranked.sort((a,b)=>a.score-b.score||a.d-b.d);
   pickList=ranked.slice(0,18).map(r=>r.item);
   list.innerHTML=pickList.map((r,i)=>`<button type="button" data-choice="${i}"><b>${esc(r.name)}</b><small>${r.id?w('stop')+' · '+r.id:w('place')}</small></button>`).join('')||
    `<p role="status">${pending?w('loading'):w('empty')}</p>`;
   if(failed)list.innerHTML+='<button type="button" data-retry>'+w('retry')+'</button>';
   list.scrollTop=0
  }
  async function index(){
   pending=true;failed=false;results();
   try{
    const stops=await loadStops();
    if(!live)return;
    const field=[1,2,2,3,4,4,2,2,2][lang];
    for(const s of stops)items.push({name:s[field]||s[1],id:s[0],xy:[s[6],s[7]],tokens:s.slice(0,5).map(t=>norm(String(t||'')))});
    if(point.pin)show(nearest(point.xy))
   }catch{failed=true}
   if(live){pending=false;results()}
  }
  items=items.map(item=>({...item,tokens:[item.name,...item.alias].map(norm)}));
  input.oninput=results;
  input.onkeydown=e=>{
   if(e.key==='ArrowDown'&&!list.hidden){e.preventDefault();list.querySelector('button')?.focus()}
  };
  get('form').onsubmit=e=>{e.preventDefault();if(pickList.length)choose(pickList[0])};
  list.onclick=e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.hasAttribute('data-retry'))index();else choose(pickList[Number(b.dataset.choice)])
  };
  clear.onclick=hideResults;
  const dismiss=e=>{if(!e.target.closest('.pick-search,.cab-open')&&!list.hidden)hideResults()};
  root.addEventListener('pointerdown',dismiss);
  const dialog=root.closest('dialog');
  const cancel=e=>{if(!list.hidden){e.preventDefault();hideResults()}};
  dialog.addEventListener('cancel',cancel);
  gps.onclick=()=>{
   hideResults();
   const ticket=++request;gps.disabled=true;hint.textContent=w('locating');
   const valid=()=>live&&ticket===request&&dialog.open;
   const error=(key='unavailable')=>{if(valid()){gps.disabled=false;hint.textContent=w(key)}};
   if(!navigator.geolocation)return error();
   navigator.geolocation.getCurrentPosition(pos=>{
    if(!valid())return;
    const xy=[pos.coords.latitude,pos.coords.longitude].map(n=>+n.toFixed(6));
    if(!inside(xy))return error('outside');
    if(!Number.isFinite(pos.coords.accuracy)||pos.coords.accuracy>150)return error();
    choose({name:w('current')+' ±'+Math.ceil(pos.coords.accuracy)+' m',xy})
   },()=>error(),{timeout:8500,maximumAge:30000,enableHighAccuracy:true})
  };
  cancelLocation();show(initial);index();
  const fail=()=>{get('.pick-fail').hidden=false;get('.pick-marker').hidden=true};
  if(window.L?.map){
   map=window.L.map(area,{trackResize:false,zoomControl:false,attributionControl:true,scrollWheelZoom:true,zoomAnimation:false,
    inertia:false,minZoom:10,maxZoom:18,maxBounds:[[33.08,126.1],[33.63,127.02]],maxBoundsViscosity:1});
   map.attributionControl.setPrefix('');
   map.setView(initial.xy,16,{animate:false});
   window.L.control.zoom({position:'topleft',zoomInTitle:'+',zoomOutTitle:'−'}).addTo(map);
   const tiles=window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'});
   let loaded=0;
   tiles.on('loading',()=>{loaded=0}).on('tileload',()=>{loaded++;get('.pick-fail').hidden=true;get('.pick-marker').hidden=false})
    .on('load',()=>{if(!loaded&&!area.querySelector('.leaflet-tile-loaded'))fail()}).addTo(map);
   map.on('click',e=>{cancelLocation();map.panTo(e.latlng,{animate:false})});
   map.on('movestart',()=>{if(!resizing){cancelLocation();root.classList.add('panning')}});
   map.on('moveend',()=>{root.classList.remove('panning');if(!resizing)readPin()});
   // A virtual keyboard or a wrapped place name can resize the map.
   // Keep the exact selected coordinates when the viewport changes.
   watcher=new ResizeObserver(()=>{
    if(!map)return;
    resizing=true;
    try{
     map.invalidateSize({animate:false});
     map.setView(point.xy,map.getZoom(),{reset:true,animate:false})
    }finally{resizing=false}
   });
   watcher.observe(area)
  }else fail();
  cta.onclick=e=>{
   if(point.unset||!list.hidden){e.preventDefault();input.focus();return}
   if(!launch)accept(point)
  };
  return ()=>{
   live=false;request++;watcher?.disconnect();map?.remove();map=null;
   root.classList.remove('panning');root.removeEventListener('pointerdown',dismiss);
   dialog.removeEventListener('cancel',cancel)
  }
 }
 return {mount,word}
})();
