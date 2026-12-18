// CSV-backed lodging directory for the PLAY JEJU demo.
'use strict';
window.createStayDirectory = function createStayDirectory({lang,area,select,getPlace,clearLabel,ready,esc}){
 const labels={
  "find": "숙소 찾기|Find a stay|ค้นหาที่พัก|宿を探す|查找住宿|尋找住宿|Tìm chỗ ở|Buscar alojamiento|Trouver un hébergement",
  "near": "주변 숙소|Nearby stays|ที่พักใกล้เคียง|周辺の宿|附近住宿|附近住宿|Chỗ ở gần đây|Alojamientos cercanos|Hébergements proches",
  "search": "숙소명 또는 주소 검색|Search name or address|ค้นหาชื่อหรือที่อยู่|宿名・住所で検索|搜索名称或地址|搜尋名稱或地址|Tên hoặc địa chỉ|Nombre o dirección|Nom ou adresse",
  "all": "제주 전 지역|All Jeju|ทุกพื้นที่|済州全域|全济州|全濟州|Toàn Jeju|Todo Jeju|Tout Jeju",
  "kinds": "모든 숙소|All types|ทุกประเภท|すべての宿|全部住宿|所有住宿|Tất cả loại|Todo tipo|Tous types",
  "hotel": "호텔|Hotel|โรงแรม|ホテル|酒店|飯店|Khách sạn|Hotel|Hôtel",
  "motel": "모텔·여관|Motel / inn|โมเทล|モーテル・旅館|汽车旅馆|汽車旅館|Nhà nghỉ|Motel|Motel",
  "resort": "리조트·콘도|Resort / condo|รีสอร์ต|リゾート|度假村|度假村|Khu nghỉ dưỡng|Complejo turístico|Résidence de vacances",
  "house": "펜션·민박|Pension / homestay|โฮมสเตย์|ペンション・民宿|民宿|民宿|Homestay|Casa rural|Pension / gîte",
  "guest": "게스트하우스·호스텔|Guesthouse / hostel|เกสต์เฮาส์|ゲストハウス|青旅|青年旅館|Hostel|Albergue|Auberge de jeunesse",
  "other": "기타 숙소|Other stays|อื่น ๆ|その他の宿|其他住宿|其他住宿|Khác|Otros|Autres",
  "set": "내 숙소로 설정|Set as my stay|ตั้งเป็นที่พัก|宿に設定|设为我的住宿|設為我的住宿|Chọn chỗ ở|Elegir alojamiento|Choisir ce lieu",
  "reset": "선택 해제|Clear selection|ล้างการเลือก|選択を解除|取消选择|取消選擇|Bỏ chọn|Quitar|Effacer",
  "current": "내 숙소|My stay|ที่พักของฉัน|選択中の宿|我的住宿|我的住宿|Chỗ ở của tôi|Mi alojamiento|Mon hébergement",
  "map": "지도|Map|แผนที่|地図|地图|地圖|Bản đồ|Mapa|Carte",
  "source": "출처|Source|ที่มา|出典|来源|來源|Nguồn|Fuente|Source",
  "data": "공공데이터 출처|Public data sources|แหล่งข้อมูลสาธารณะ|公共データの出典|公共数据来源|公共資料來源|Nguồn dữ liệu công|Fuentes públicas|Sources publiques",
  "note": "숙소를 선택하면 일정의 출발·복귀 지점이 바뀝니다. 영업 여부와 빈방은 숙소에 확인하세요.|Your stay sets the start and return point. Confirm opening and availability directly.|ที่พักเป็นจุดเริ่มต้นและกลับ โปรดตรวจสอบห้องว่างกับที่พัก|旅程の出発・帰着地点に設定します。営業・空室は宿にご確認ください。|设为行程的出发地和返回地。请向住宿方确认营业和空房情况。|設為行程的出發地和返回地。請向住宿方確認營業和空房情況。|Đặt điểm đi và về. Hãy xác nhận phòng trống với chỗ ở.|Define tu salida y regreso. Consulta la disponibilidad con el alojamiento.|Définit le départ et le retour. Vérifiez les disponibilités auprès de l’hébergement.",
  "sourcesNote": "연계 검토 자료입니다. 실시간 수신 목록은 아닙니다.|Reference catalogue. These are not live feeds.|แคตตาล็อกอ้างอิง ไม่ใช่ข้อมูลสด|連携候補の一覧です。リアルタイム情報ではありません。|参考目录，非实时数据。|參考目錄，非即時資料。|Danh mục tham khảo, không phải dữ liệu trực tiếp.|Fuentes de referencia, sin conexión en vivo.|Catalogue de référence, sans flux en direct.",
  "straight": "직선거리 · 3km 이내|Straight-line distance · within 3 km|ระยะทางตรง 3 กม.|直線距離3km以内|直线距离3公里内|直線距離3公里內|Đường thẳng trong 3 km|En línea recta · 3 km|À vol d’oiseau · 3 km",
  "empty": "조건에 맞는 숙소가 없습니다.|No matching stays.|ไม่พบที่พัก|該当する宿はありません。|未找到匹配住宿。|找不到符合的住宿。|Không tìm thấy chỗ ở.|Sin resultados.|Aucun résultat.",
  "more": "더 보기|Show more|ดูเพิ่ม|もっと見る|查看更多|顯示更多|Xem thêm|Ver más|Voir plus",
  "retry": "다시 시도|Try again|ลองอีกครั้ง|再試行|重试|重試|Thử lại|Reintentar|Réessayer",
  "error": "숙소 정보를 불러오지 못했습니다.|Could not load stays.|โหลดที่พักไม่ได้|宿情報を読み込めません。|无法加载住宿。|無法載入住宿。|Không tải được dữ liệu.|No se pudo cargar.|Chargement impossible.",
  "loading": "불러오는 중…|Loading…|กำลังโหลด…|読込中…|加载中…|載入中…|Đang tải…|Cargando…|Chargement…",
  "ferry": "여객선 운항 확인 필요 · 지도에서 보기|Check ferry service · map only|ตรวจสอบเรือ · ดูแผนที่|船便要確認・地図のみ|请确认渡轮 · 仅地图|請確認渡輪 · 僅地圖|Kiểm tra phà · chỉ bản đồ|Verificar ferry · solo mapa|Vérifier le ferry · carte uniquement",
  "chuja": "추자면|Chuja Islands|เกาะชูจา|楸子島|楸子岛|楸子島|Quần đảo Chuja|Islas Chuja|Îles Chuja"
};
 const tr=k=>labels[k].split('|')[lang()]||labels[k].split('|')[1];
 const types=['hotel','motel','resort','house','guest','other'];
 const name=h=>lang()&&h.name_en?h.name_en:h.name_ko;
 const region=k=>k==='chuja'?tr('chuja'):area(k);
 const normalized=v=>String(v).normalize('NFKC').toLowerCase().replace(/[\s.,()·'’_-]+/g,'');
 const link=(u,t)=>/^https:\/\/(?:www\.visitjeju\.net|www\.data\.go\.kr|db114\.kr|www\.google\.com)\//.test(u)?`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)} ↗</a>`:'';
 const eligible=h=>['제주 본섬','우도'].includes(h?.island);
 const key='pj-selected-stay-v1';
 let saved='',chosen=null,request;
 try{saved=sessionStorage.getItem(key)||''}catch{}
 // CSV exports have one record per line. Quoted commas and doubled quotes are allowed.
 async function read(file){
   const response=await fetch(`./data/PLAY_JEJU_${file}.csv?v=st1`,{signal:AbortSignal.timeout(15000)});
   if(!response.ok)throw Error('CSV '+response.status);
   const lines=(await response.text()).replace(/^\uFEFF/,'').trimEnd().split(/\r?\n/);
   const fields=lines.shift().split(',');
   if(!lines.length||new Set(fields).size!==fields.length)throw Error('CSV header');
   return lines.map(line=>{
     const values=[];let s='',q=false;
     for(let i=0;i<line.length;i++){
       const c=line[i];
       if(c==='"'){
         if(q&&line[i+1]==='"'){s+='"';i++}else q=!q;
       }else if(c===','&&!q){values.push(s);s=''}else s+=c;
     }
     values.push(s);
     if(q||values.length!==fields.length)throw Error('CSV row');
     return Object.fromEntries(fields.map((k,i)=>[k,values[i]]));
   });
 }
 function load(){
   if(!request)request=Promise.all(['Stays','Place_Links','Public_Data'].map(read)).then(([stays,places,sources])=>{
     const byId=new Map();
     for(const h of stays){
       if(!/^ps_[a-f0-9]+$/.test(h.id)||byId.has(h.id)||!(+h.lat>33&&+h.lat<34.1&&+h.lng>126&&+h.lng<127.1))throw Error('Stay key or location');
       h.type=types.find(k=>labels[k].split('|')[0]===h.subcategory)||'other';
       h.words=normalized([h.name_ko,h.name_en,h.area_ko,h.area,h.address_ko,h.subcategory,labels[h.type].split('|')[1]].join(' '));
       byId.set(h.id,h);
     }
     const byUrl=new Map(places.map(x=>[x.source_url,x]));
     if(!byUrl.size||!sources[0]?.official_url)throw Error('Sources');
     return {stays,byId,byUrl,sources};
   }).catch(e=>{request=null;throw e});
   return request;
 }
 function clear(){chosen=null;saved='';try{sessionStorage.removeItem(key)}catch{}}
 async function restore(){
   if(!saved)return;
   const id=saved;
   try{const h=(await load()).byId.get(id);if(id!==saved)return;if(!eligible(h)){clear();return}chosen=h;ready(h)}catch{}
 }
 function trigger(i,full=false){
   const near=Number.isInteger(i);
   const label=near?tr('near'):chosen?tr('current'):tr('find');
   const detail=chosen&&!near&&full?`<b>${esc(name(chosen))}</b>`:'';
   return `<button class="st-launch${full?' st-wide':''}" type="button" data-stays="${near?i:''}"><svg viewBox="0 0 24 24" aria-hidden="true" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M2 5v15m20-4v4M2 16h20v-4a3 3 0 0 0-3-3h-7v7M2 12h10"/><circle cx="7" cy="9" r="2.1"/></svg><span>${esc(label)}${detail}</span><span aria-hidden="true">›</span></button>`;
 }
 function open(i){
   if(document.querySelector('dialog.st-panel[open]'))return;
   const place=Number.isInteger(i)?getPlace(i):null;
   const dialog=document.createElement('dialog');
   dialog.className='st-panel';dialog.setAttribute('aria-labelledby','st-title');
   document.body.append(dialog);
   dialog.innerHTML=`<div class="st-top"><h2 id="st-title">${tr(place?'near':'find')}</h2><button type="button" aria-label="${esc(clearLabel())}" autofocus>×</button></div><div class="st-body"></div>`;
   const body=dialog.querySelector('.st-body');
   dialog.querySelector('button').onclick=()=>dialog.close();
   dialog.addEventListener('close',()=>dialog.remove(),{once:true});
   dialog.addEventListener('click',e=>{
     e.stopPropagation();
     if(e.target===dialog){
       const r=dialog.getBoundingClientRect();
       if(e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom||e.clientY<r.top)dialog.close();
     }
   });
   dialog.showModal();
   async function fill(){
     body.innerHTML=`<p role="status">${tr('loading')}</p>`;
     let data;
     try{data=await load()}catch{
       body.innerHTML=`<p role="alert">${tr('error')}</p><button class="st-action">${tr('retry')}</button>`;
       body.querySelector('button').onclick=fill;return;
     }
     if(!dialog.open)return;
     const row=data.byUrl.get(place?.url);
     const near=row?[1,2,3].map(n=>({h:data.byId.get(row['stay_id_'+n]),m:Number(row['straight_m_'+n])})).filter(x=>x.h):[];
     const options=(list,first)=>`<option value="">${esc(first)}</option>`+list.map(([k,v])=>`<option value="${esc(k)}">${esc(v)}</option>`).join('');
     const regions=[...new Set(data.stays.map(h=>h.area))].map(k=>[k,region(k)]);
     function card(h,m){
       const active=h===chosen;
       const dist=m==null?'':`<strong>${m<1000?m+' m':(m/1000).toFixed(1)+' km'}</strong>`;
       const use=eligible(h)?`<button type="button" class="st-action" data-use="${active?'':h.id}">${tr(active?'reset':'set')}</button>`:`<small>${tr('ferry')}</small>`;
       return `<article class="st-item${active?' is-current':''}"><div class="st-meta">${esc(region(h.area))} · ${tr(h.type)}${dist}</div><h4>${esc(name(h))}</h4><p lang="ko">${lang()&&h.name_en?esc(h.name_ko)+' · ':''}${esc(h.address_ko)}</p><div class="st-actions">${use}${link(h.map_url,tr('map'))}${link(h.source_url,tr('source'))}</div></article>`;
     }
     body.innerHTML=`<p class="st-note">${tr('note')}</p>
       ${chosen?`<h3>${tr('current')}</h3>${card(chosen)}`:''}
       ${place?`<section class="st-local"><h3>${esc(place.name)}</h3><p>${tr('straight')}</p>${near.map(x=>card(x.h,x.m)).join('')||`<p>${tr('empty')}</p>`}</section>`:''}
       <section class="st-directory"><div class="st-controls">
        <h3>${tr(place?'find':'kinds')} <span role="status" id="st-count"></span></h3>
        <input type="search" maxlength="80" placeholder="${esc(tr('search'))}" aria-label="${esc(tr('search'))}" autocomplete="off">
        <div><select aria-label="${tr('all')}">${options(regions,tr('all'))}</select><select aria-label="${tr('kinds')}">${options(types.map(k=>[k,tr(k)]),tr('kinds'))}</select></div>
       </div><div class="st-results"></div></section>
       <details class="st-sources"><summary>${tr('data')} (${data.sources.length})</summary><p>${tr('sourcesNote')}</p>${data.sources.map(a=>link(a.official_url,a.provider+' · '+a.name_ko)).join('')}</details>`;
     const search=body.querySelector('input'),[regionPick,kind]=body.querySelectorAll('select'),results=body.querySelector('.st-results');
     let count=10;
     function render(more=false){
       if(!more)count=10;
       const words=search.value.trim().split(/\s+/).map(normalized).filter(Boolean);
       const hits=data.stays.filter(h=>(!kind.value||h.type===kind.value)&&(!regionPick.value||regionPick.value===h.area)&&words.every(w=>h.words.includes(w)||normalized(region(h.area)).includes(w)||normalized(tr(h.type)).includes(w)));
       body.querySelector('#st-count').textContent=hits.length.toLocaleString();
       results.innerHTML=hits.slice(0,count).map(h=>card(h)).join('')||`<p class="st-note">${tr('empty')}</p>`;
       if(hits.length>count)results.insertAdjacentHTML('beforeend',`<button type="button" class="st-more">${tr('more')} (${hits.length-count})</button>`);
     }
     search.oninput=regionPick.onchange=kind.onchange=()=>render();
     body.onclick=e=>{
       const button=e.target.closest('button');if(!button)return;
       if(button.matches('.st-more')){count+=20;render(true);return}
       if(button.hasAttribute('data-use')){
         const h=data.byId.get(button.dataset.use);
         if(h&&!eligible(h))return;
         dialog.close();clear();
         if(h){chosen=h;saved=h.id;try{sessionStorage.setItem(key,saved)}catch{}}
         select(h);
       }
     };
     render();
   }
   fill();
 }
 document.addEventListener('click',event=>{
   const b=event.target.closest?.('button[data-stays]');
   if(b){event.preventDefault();open(b.dataset.stays===''?null:Number(b.dataset.stays))}
 });
 return {restore,open,trigger,clear,id:()=>chosen?.id||'',spot:()=>chosen?{name:esc(name(chosen)),ko:chosen.name_ko,addr:chosen.address_ko,xy:[+chosen.lat,+chosen.lng]}:null};
};

function mountStayDirectory(){
 const root=document.getElementById('root');
 if(!root || !document.getElementById('me-stay')||typeof RM==='undefined')return;
 const lang=()=>Math.max(0,['ko','en','th','ja','zh-Hans','zh-Hant','vi','es','fr'].indexOf(document.documentElement.lang));
 const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 const byUrl=new Map();
 RM.forEach((r,i)=>{if(r?.url)byUrl.set(r.url,i)});
 const getPlace=i=>({url:RM[i].url,name:PLACES[i][0][lang()]||PLACES[i][0][0]});
 const index=()=>byUrl.get(root.querySelector('#pv-info a[href^="https://"]:last-child')?.href)??Array.from(root.querySelectorAll('#pv-info a[href]'),a=>byUrl.get(a.getAttribute('href'))).find(Number.isInteger);
 let active=null,slot=0;
 function setOrigin(h){
   const picker=document.getElementById('me-stay');
   if(!picker)return;
   const place=index(),pv=root.querySelector('.pv'),side=root.querySelector('#pv-side'),keep=[side?.scrollTop||0,pv?.scrollTop||0];
   let region=h?.area||active?.area||picker.value;
   if(h){
     slot=1-slot;
     const id='lodging_'+region+'_'+slot;
     if(!Object.hasOwn(AREA,id))return;
     AREA[id]=[AREA[region][0],[+h.lat,+h.lng]];
     picker.add(new Option(h.name_ko,id));
     region=id;
   }
   active=h||null;
   picker.value=region;
   picker.dispatchEvent(new Event('change',{bubbles:true}));
   if(Number.isInteger(place)&&!root.querySelector('.pv')){
     if(typeof window.detail==='function')window.detail(place,keep);
     else{
       const button=document.createElement('button');
       button.type='button';button.dataset.pl=String(place);
       root.append(button);button.click();button.remove();
     }
   }
   paint();
 }
 const dir=window.createStayDirectory({
   lang,esc,select:setOrigin,ready:setOrigin,getPlace,
   area:k=>AREA[k]?.[0]?.[lang()]||AREA[k]?.[0]?.[1]||k,
   clearLabel:()=>['닫기','Close','ปิด','閉じる','关闭','關閉','Đóng','Cerrar','Fermer'][lang()]
 });
 function paint(){
   const base=active?.area;
   if(base)for(const select of document.querySelectorAll('select[data-me="stay"]')){
     if(select.querySelector(`option[value="${base}"]`)&&select.value!==base)select.value=base;
   }
   const attach=(host,i,wide)=>{
     if(!host||host.querySelector('.st-launch'))return;
     host.insertAdjacentHTML('beforeend',dir.trigger(i,wide));
   };
   attach(root.querySelector('.my-trip'),null,true);
   attach(root.querySelector('.jh>div:first-child'),null,false);
   const near=root.querySelector('#pv-near');
   if(near&&!near.querySelector('.st-launch')){
     const i=index();
     if(Number.isInteger(i))near.insertAdjacentHTML('afterbegin',dir.trigger(i,true));
   }
   if(active){
     const coords=active.lat+','+active.lng;
     for(const a of root.querySelectorAll('a[href^="https://map.kakao.com/link/from/"]')){
       const base='https://map.kakao.com/link/from/'+encodeURIComponent('숙소')+','+coords+'/';
       if(a.href.startsWith(base))a.href=a.href.replace(encodeURIComponent('숙소'),encodeURIComponent(active.name_ko));
     }
   }
 }
 const observer=new MutationObserver(paint);
 observer.observe(root,{childList:true,subtree:true});
 document.addEventListener('change',e=>{
   if(e.target.matches?.('select[data-me="stay"]')&&!e.target.value.startsWith('lodging_')){
     active=null;dir.clear();
   }
 },true);
 document.addEventListener('click',e=>{
   if(active&&e.target.closest?.('button[data-a="reset"]')){
     const base=active.area;AREA['lodging_'+base+'_'+slot]=AREA[base];active=null;dir.clear();
   }
 },true);
 window.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&document.querySelector('dialog.st-panel[open]'))e.stopImmediatePropagation();
 },true);
 paint();
 dir.restore();
 const url=new URL(location.href);
 if(url.searchParams.get('stays')==='1'){
   url.searchParams.delete('stays');history.replaceState(history.state,'',url);
   dir.open(index());
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountStayDirectory,{once:true});else mountStayDirectory();
