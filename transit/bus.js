// Transport search is local. Live results and original workbooks come from Jeju BIS.
(() => {
'use strict';
const host='https://bus.jeju.go.kr';
const general='/publicTrafficInformation/generalBusSchedule?viewtype=';
const locale=['ko','en','th','ja','zh-Hans','zh-Hant','vi','es','fr'];
const labels={
 bus:'제주 버스|Jeju buses|รถบัสเชจู|済州バス|济州公交|濟州公車|Xe buýt Jeju|Autobuses de Jeju|Bus de Jeju',
 search:'노선·정류소|Routes & stops|สายและป้าย|路線・停留所|线路与车站|路線與車站|Tuyến và trạm|Líneas y paradas|Lignes et arrêts',
 plan:'길찾기|Directions|เส้นทาง|経路検索|路线规划|路線規劃|Chỉ đường|Cómo llegar|Itinéraire',
 prompt:'버스 번호, 정류소 이름 또는 번호|Bus number, stop name or ID|สายรถ ชื่อหรือเลขป้าย|路線番号・停留所名・番号|公交线路、车站名或编号|公車路線、站名或編號|Số tuyến, tên hoặc mã trạm|Línea, parada o código|Ligne, arrêt ou numéro',
 hint:'버스 번호, 정류소명·번호|Bus number or stop|สายรถหรือป้าย|路線番号・停留所|线路或车站|路線或車站|Tuyến hoặc trạm|Línea o parada|Ligne ou arrêt',
 find:'검색|Search|ค้นหา|検索|搜索|搜尋|Tìm|Buscar|Rechercher',
 airport:'제주공항|Airport|สนามบิน|済州空港|济州机场|濟州機場|Sân bay|Aeropuerto|Aéroport',
 stadium:'월드컵경기장|World Cup Stadium|สนามฟุตบอลโลก|W杯競技場|世界杯体育场|世界盃球場|Sân World Cup|Estadio Mundialista|Stade de la Coupe du monde',
 start:'출발지|From|ต้นทาง|出発地|出发地|出發地|Điểm đi|Origen|Départ',
 end:'도착지|To|ปลายทาง|目的地|目的地|目的地|Điểm đến|Destino|Arrivée',
 more:'더 보기|Show more|เพิ่มเติม|もっと見る|查看更多|顯示更多|Xem thêm|Ver más|Voir plus',
 live:'실시간 버스 위치|Live bus map|ตำแหน่งรถ|バスの現在地|实时位置|即時位置|Vị trí xe|Mapa en vivo|Bus en direct',
 cancel:'버스 결행 안내|Cancellations|ยกเลิกเที่ยวรถ|運休情報|停运信息|停駛資訊|Hủy chuyến|Cancelaciones|Annulations',
 notice:'운행 공지|Service updates|ประกาศ|お知らせ|运营公告|行車公告|Thông báo|Avisos|Actualités',
 similar:'유사 노선 검색|Similar routes|สายที่คล้ายกัน|類似路線|相似线路|相似路線|Tuyến tương tự|Líneas similares|Lignes similaires',
 all:'전체|All|ทั้งหมด|すべて|全部|全部|Tất cả|Todos|Tout',
 stops:'정류소|Stops|ป้ายรถ|停留所|车站|車站|Trạm|Paradas|Arrêts',
 lines:'노선·시간표|Timetables|ตารางเวลา|路線・時刻表|线路与时刻表|路線與時刻表|Lịch chạy|Horarios|Horaires',
 arrival:'도착 예정 시간|Live arrivals|เวลาถึง|到着予定|到站时间|到站時間|Giờ xe đến|Llegadas|Arrivées',
 fare:'요금·환승|Fares & transfers|ค่าโดยสาร|運賃・乗換|票价与换乘|票價與轉乘|Giá vé|Tarifas|Tarifs',
 limo:'공항 리무진|Airport buses|รถสนามบิน|空港バス|机场巴士|機場巴士|Xe sân bay|Bus del aeropuerto|Bus aéroport',
 company:'운수업체·연락처|Bus operators|บริษัทรถบัส|運行会社|运营公司|客運公司|Nhà xe|Operadores|Exploitants',
 official:'제주버스정보시스템|Jeju Bus Information System|ข้อมูลรถบัสเชจู|済州バス情報|济州公交信息|濟州公車資訊|Thông tin xe buýt Jeju|Información de autobuses de Jeju|Réseau de bus de Jeju',
 download:'시간표 원본|Original timetable|ตารางต้นฉบับ|時刻表原本|原始时刻表|原始時刻表|Lịch gốc|Horario original|Horaire original',
 close:'닫기|Close|ปิด|閉じる|关闭|關閉|Đóng|Cerrar|Fermer',
 back:'검색 결과|Results|ผลลัพธ์|検索結果|搜索结果|搜尋結果|Kết quả|Resultados|Résultats',
 none:'검색 결과가 없어요. 다른 이름이나 번호로 검색해 보세요.|No results. Try a different name or number.',
 retry:'다시 시도|Retry',fail:'자료를 불러오지 못했어요. 공식 사이트에서도 확인할 수 있어요.|Could not load the data. You can check the official website.',
 stop:'시간을 확인할 정류소|Timetable stop',trip:'회차|Trip',next:'다음 정류소|Next stop',dir:'운행 방향|Direction',switch:'출발지와 도착지 바꾸기|Swap origin and destination',
 choose:'정류소명을 입력하고 목록에서 선택하세요.|Type a stop name and select it from the list.',
 liveLine:'노선도·실시간 위치|Route map & live buses',map:'지도|Map',book:'노선 책자|Route book',meta:'자료 기준일|Data as of',guide:'이용 방법·자료실|Guides & resources',
 noticeAll:'전체 공지 보기|All service updates',wait:'불러오는 중…|Loading…',empty:'이 자료에는 시간표가 없어요. 공식 노선 검색을 확인해 주세요.|No timetable supplied. Check the official route search.',
 closed:'운행 종료 안내가 있는 노선입니다. 현재 운행 여부를 확인하세요.|Limited service period has ended. Check current availability.',
 via:'경유지·운행 안내|Stops & service notes', check:'예정 시간표예요. 운행 변경과 결행은 출발 전에 확인하세요.|Scheduled times only. Check for changes and cancellations before travel.',
 original:'공식 사이트에서 열기|Open official site',jump:'제주버스정보시스템에서 길찾기|Plan on Jeju BIS',hist:'노선 안내표|Route guide',lookup:'정류소 검색|Stop search',
};
const modes=['마을버스|Village','시내 간선|Urban trunk','시내 지선|Local','일반간선|Intercity','급행|Express','읍면지선|Rural','리무진|Limousine','시티투어|City tour','관광지순환|Tourist','심야|Night'];
const paths={
 bus:'M5 16h14V5c0-3-14-3-14 0v11Zm0-6h14M7 16v3m10-3v3M8 13h.01m7.99 0h.01',
 live:'M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12Zm2.5-12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
 cancel:'M12 3 2 20h20L12 3Zm0 6v4m0 3h.01',
 notice:'M3 9v6h5l12 5V4L8 9H3Zm5 0v6m-3 0 2 5h3l-2-5',
 similar:'M3 7h18m-4-4 4 4-4 4m4 6H3m4-4-4 4 4 4',
 arrow:'M5 12h14m-6-6 6 6-6 6',external:'M6 18 18 6M6 6h12v12',down:'M6 9l6 6 6-6',
 find:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
 fare:'M3 5h18v14H3zM3 10h18M7 15h4',
 limo:'M3 12 21 3l-8 18-2-7z',company:'M5 21V4h14v17M3 21h18M9 8h1m4 0h1M9 12h1m4 0h1m-5 9v-5h4v5',
 guide:'M12 6Q9 3 2 5v14q6-2 10 1 4-3 10-1V5q-7-2-10 1v14',
 lines:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-12 4h2m4 0h2m-8 3h2'
};
const icon=k=>`<svg width="22" height="22" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${paths[k]}"/></svg>`;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const norm=v=>String(v).normalize('NFKC').toLowerCase().replace(/[\s·,()[\]]/g,'').replace(/국제공항/g,'공항');
const tel=v=>esc(v).replace(/☏(064-\d{3}-\d{4})/g,'<a href="tel:$1">$1</a>');
const enc=v=>encodeURIComponent(encodeURIComponent(v));
const cache=new Map();
function data(file){
 if(!cache.has(file))cache.set(file,fetch('./transit/'+file+'.json?v=78-diet').then(r=>{
   if(!r.ok)throw Error('BIS '+r.status);
   return r.json()
 }).catch(e=>{cache.delete(file);throw e}));
 return cache.get(file)
}
const external=(path,text,cl='')=>`<a class="${cl}" href="${esc(path.startsWith('/')?host+path:path)}" target="_blank" rel="noopener noreferrer">${text}${icon('external')}</a>`;
const btn=(act,body,val='',cl='')=>`<button type="button" class="${cl}" data-bus="${act}" data-value="${esc(val)}">${body}</button>`;
const plainTable=(headers,rows)=>`<table><thead><tr>${headers.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map((x,i)=>i?'<td>'+esc(x)+'</td>':'<th scope="row">'+esc(x)+'</th>').join('')+'</tr>').join('')}</tbody></table>`;
// The combined airport workbook repeats the longer route's name on 601.
const routeTitle=title=>title.startsWith('601 ')?title.replace('서귀포칼호텔','제주국제컨벤션센터'):title;
const direction=(title,label)=>title.startsWith('601 ')?(title.startsWith('601 제주공항')?'제주공항 → 제주국제컨벤션센터':'제주국제컨벤션센터 → 제주공항'):label||title;
const fields=[1,2,2,3,4,4,2,2,2];
class JejuTransit extends HTMLElement{
 connectedCallback(){
  if(this.booted)return;
  this.booted=true;
  this.langIndex=Math.max(0,locale.indexOf(this.lang));
  this.t=key=>{const words=(labels[key]||key).split('|');return words[this.langIndex]||words[1]||words[0]};
  this.langSuffix=['ko','en','en','jp','ch','ch','en','en','en'][this.langIndex];
  this.official=(path,label,cl='')=>external(path+(path.includes('?')?'&':'?')+'lang='+this.langSuffix,label,cl);
  this.addEventListener('click',e=>this.clickBus(e));
  this.addEventListener('input',e=>this.onInput(e));
  this.addEventListener('change',e=>this.onSelect(e));
  this.addEventListener('submit',e=>{e.preventDefault();e.stopPropagation();this.showAll=true;this.results(true);if(this.net)this.reveal()});
  this.query='';this.mode='search';this.scope='all';this.cat=-1;
  this.start()
 }
 getEl(s){return this.querySelector(s)}
 get out(){return this.getEl('.bis-results')}
 async start(){
  this.failed=false;
  const t=this.t;
  this.innerHTML=`<div class="bis-main">
   <div class="bis-search">
    <div class="bis-heading"><h2>${icon('bus')}${t('bus')}</h2><div class="bis-switch">${['search','plan'].map(k=>btn('mode',t(k),k)).join('')}</div></div>
    <div class="bis-fields"></div>
   </div>
   <div class="bis-links">${[['live','/search/realTimeBusLocation'],['cancel','/busCancellationInfo/cancellationList'],['notice','/notice/list'],['similar','/search/similarLine']].map(([k,u])=>this.official(u,icon(k)+'<span>'+t(k)+'</span>')).join('')}</div>
  </div>
  <div class="bis-results" hidden></div>
  <div class="bis-info"><p role="status">${t('wait')}</p></div>`;
  this.fields();
  try{
   const [net,stops]=await Promise.all([data('network'),data('stops')]);
   if(!this.isConnected)return;
   this.net=net;
   this.allStops=stops.map(s=>({s,index:norm(s.slice(0,5).join(' '))}));
   this.routes=net.routes.map(([id,k,name,dirs])=>({id,k,name,dirs,keys:[...new Set([...(name.match(/\d+(?:-\d+)?/g)||[]),...dirs.map(d=>d[0].match(/^\d+(?:-\d+)?/)?.[0]).filter(Boolean)])],index:norm(dirs.flat().join(' '))}));
   this.getEl('.bis-info').innerHTML=this.information();
   if(this.mode==='plan')this.planLink();else if(this.query||this.showAll)this.results()
  }catch(e){this.failed=true;this.getEl('.bis-info').innerHTML=this.error();this.out.hidden=true}
 }
 error(){return `<div class="bis-actions" role="alert">${this.t('fail')}${btn('reload',this.t('retry'))}${this.official('/',this.t('official'))}</div>`}
 fields(){
  const t=this.t;
  this.querySelectorAll('[data-bus=mode]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.value===this.mode)));
  this.request=null;this.out.hidden=true;
  const el=this.getEl('.bis-fields');
  if(this.mode==='search'){
   el.innerHTML=`<form role="search"><input type="search" enterkeyhint="search" maxlength="80" autocomplete="off" placeholder="${t('hint')}" aria-label="${t('prompt')}" value="${esc(this.query)}"><button type="submit" aria-label="${t('find')}">${icon('find')}<span>${t('find')}</span></button></form>
   <div class="bis-quick">${btn('quick',t('airport'),'제주공항')}${btn('quick',t('stadium'),'월드컵경기장')}${btn('quick','600','600')}${btn('quick',t('all')+' '+icon('arrow'),'')}</div>`;
   if(this.query||this.showAll)this.results()
  }else{
   el.innerHTML=`<div class="bis-pair"><input aria-label="${t('start')}" placeholder="${t('start')}" maxlength="60" data-endpoint="0" list="bis-from" autocomplete="off">${btn('swap',icon('similar')+'<span>'+t('switch')+'</span>')}<input aria-label="${t('end')}" placeholder="${t('end')}" maxlength="60" data-endpoint="1" list="bis-to" autocomplete="off"></div><datalist id="bis-from"></datalist><datalist id="bis-to"></datalist><div class="bis-directions"></div>`;
   this.planLink()
  }
 }
 planLink(){
  const [a,b]=Array.from(this.querySelectorAll('[data-endpoint]'),x=>x.value.trim());
  const t=this.t;
  this.getEl('.bis-directions').innerHTML=a&&b&&a!==b?this.official('/search/route?startRouteText='+enc(a)+'&endRouteText='+enc(b),t('jump')):'<p>'+t('choose')+'</p>'
 }
 onInput(e){
  const el=e.target;
  if(el.type==='search'){this.query=el.value.trim();this.scope='all';this.cat=-1;this.showAll=false;this.results()}
  if(el.hasAttribute('data-endpoint')){
   let q=norm(el.value);
   this.getEl('#'+el.getAttribute('list')).innerHTML=q&&this.allStops?this.allStops.filter(x=>x.index.includes(q)).slice(0,20).map(({s})=>`<option value="${esc(s[1])}">${esc(s[fields[this.langIndex]])}</option>`).join(''):'';
   this.planLink()
  }
 }
 results(force=false){
  this.request=null;
  if(force)this.showAll=true;
  const t=this.t,q=norm(this.query).replace(/^(\d+(?:-\d+)?)번$/,'$1');
  this.out.hidden=!q&&!this.showAll&&this.cat<0;
  if(this.out.hidden)return;
  if(!this.net){this.out.innerHTML=this.failed?this.error():'<p role="status">'+t('wait')+'</p>';return}
  const nums=/^[\d-]+$/.test(q);
  let routes=this.routes.filter(r=>!q||(nums?r.keys.some(x=>x.startsWith(q)):norm(r.name).includes(q)||r.index.includes(q)));
  if(nums)routes.sort((a,b)=>Number(b.keys.includes(q))-Number(a.keys.includes(q)));
  let stops=this.allStops.filter(x=>!q||(nums?String(x.s[0]).startsWith(q):x.index.includes(q)));
  if(this.scope==='lines'&&this.cat>=0)routes=routes.filter(r=>r.k===this.cat);
  const filter=(k,n)=>`<button type="button" data-bus="filter" data-value="${k}" aria-pressed="${this.scope===k}">${t(k)}${n==null?'':' '+n.toLocaleString()}</button>`;
  const at=this.getEl('input[type=search]');if(at&&at.value.trim()!==this.query)at.value=this.query;
  this.out.innerHTML=`<div class="bis-bar">${filter('all')}${filter('lines',routes.length)}${filter('stops',stops.length)}${btn('close',t('close'),'','bis-close')}</div>
  ${this.scope==='lines'?'<select aria-label="'+t('lines')+'" class="bis-category"><option value="-1">'+t('all')+'</option>'+modes.map((m,i)=>'<option value="'+i+'" '+(i===this.cat?'selected':'')+'>'+t(m)+'</option>').join('')+'</select>':''}
  <div class="bis-groups"></div>`;
  const slots=this.getEl('.bis-groups');
  this.matches={lines:routes,stops};
  for(const k of (nums||!q?['lines','stops']:['stops','lines'])){
   if(this.scope!=='all'&&this.scope!==k||!this.matches[k].length)continue;
   slots.insertAdjacentHTML('beforeend',`<section data-group="${k}"><h3>${t(k)} <small>${this.matches[k].length.toLocaleString()}</small></h3><div class="bis-list"></div></section>`);
   this.append(k)
  }
  if(!slots.children.length)slots.innerHTML=`<p role="status">${t('none')}</p><div class="bis-actions">${this.official('/search/'+(nums?'line':'station')+'?searchText='+enc(this.query),t('original'))}</div>`;
 }
 append(k){
  const t=this.t,list=this.getEl('[data-group='+k+'] .bis-list'),start=list.children.length;
  const entries=this.matches[k].slice(start,start+(this.scope==='all'?4:12));
  const html=entries.map(x=>{
   if(k==='stops'){
    const s=x.s,nm=s[fields[this.langIndex]]||s[1];
    return this.official('/search/station?searchText='+s[0],`<span><b>${esc(nm)}</b><small>${s[0]} · ${nm!==s[1]?esc(s[1]):s[5]?t('next')+' '+esc(s[5]):t('stops')}</small></span><em>${t('arrival')}</em>`)
   }
   const example=x.dirs.find(d=>d[0].split(' ')[0]===norm(this.query).replace(/번$/,''))||x.dirs[0];
   const route=example?direction(...example):t('empty');
   return btn('table',`<span><b>${esc(x.name)}</b> <em>${t(modes[x.k])}</em><small>${esc(route)}</small></span>${icon('arrow')}`,x.id)
  }).join('');
  list.insertAdjacentHTML('beforeend',html);
  if(start+entries.length<this.matches[k].length)list.insertAdjacentHTML('afterend',btn('more',t('more')+' '+icon('down'),k,'bis-more'));
  if(start)list.children[start]?.focus({preventScroll:true})
 }
 async openBook(id){
  const t=this.t,r=this.routes.find(x=>x.id===Number(id));if(!r)return;
  this.book=r;this.request=r;
  this.out.hidden=false;
  let n=Math.max(0,r.dirs.findIndex(d=>d[0].split(' ')[0]===norm(this.query).replace(/번$/,'')));
  this.out.innerHTML=`<div class="bis-bar">${btn('return','← '+t('back'))}${btn('close',t('close'),'','bis-close')}</div>
   <div class="bis-title"><h3>${esc(r.name)} <small>${t(modes[r.k])}</small></h3><div class="bis-actions">${r.dirs.length?external('/data/schedule/downScheduleExcel?gscheduleId='+id,t('download')+' · XLSX'):''}</div></div>
   <div class="bis-timetable" aria-live="polite">${t('wait')}</div>`;
  this.reveal();
  const pane=this.getEl('.bis-timetable');
  if(!r.dirs.length){pane.innerHTML='<p>'+t('empty')+'</p>'+this.official('/search/line?searchText='+r.keys[0],t('original'));return}
  try{
   const book=(await data('tables-'+r.k))[r.id];
   if(this.request!==r||!pane.isConnected)return;
   this.sheets=book;
   pane.innerHTML=`<div class="bis-pickers"><label>${t('dir')}<select class="bis-direction">${book.map((b,i)=>`<option value="${i}" ${i===n?'selected':''}>${esc(routeTitle(b.title))}</option>`).join('')}</select></label><label>${t('stop')}<select class="bis-column"></select></label></div>
   <div class="bis-service"></div><div class="bis-runs"></div>`;
   this.setDirection(n)
  }catch(e){pane.innerHTML=this.error()}
 }
 setDirection(n){
  const sheet=this.sheets[n],t=this.t;
  this.sheet=sheet;
  const numbers=this.book.keys;
  const num=sheet.title.match(/^\d+(?:-\d+)?/)?.[0]||numbers[0];
  const line=sheet.columns.findIndex(x=>x.replace(/\s/g,'').includes('노선번호'));
  const number=row=>row[line]?.trim().match(/^\d+(?:-\d+)?/)?.[0];
  const scoped=line>0?sheet.rows.filter(row=>number(row)===num):[];
  this.trips=scoped.length?scoped:sheet.rows;
  const shared=this.trips.length!==sheet.rows.length;
  const seasonal=shared?sheet.rows.filter(row=>!number(row)):[];
  const extra=seasonal.length?'<p>'+t('노선번호가 없는 계절 운행은 통합 시간표에서 확인하세요.|Check the original timetable for seasonal trips without a route number.')+'</p>':'';
  this.getEl('.bis-service').innerHTML=`
   ${this.book.k===7&&['901','902'].includes(num)?'<p><b>'+t('closed')+'</b></p>':''}
   <strong>${esc(direction(sheet.title,sheet.direction))}</strong>
   ${shared?'':'<p>'+tel(sheet.note)+'</p>'}
   <details><summary>${t('via')}</summary>${shared?'<p><b>'+t('통합 시간표 기준|Combined timetable')+'</b><br>'+tel(sheet.note)+'</p>':''}<p>${esc(sheet.via)}</p></details>${extra}
   <div class="bis-actions">${this.official('/search/line?searchText='+num,t('liveLine'))}${this.official('/busCancellationInfo/cancellationList',t('cancel'))}</div>
   <p>${t('check')} · ${this.net.date}</p>`;
  const choices=sheet.columns.map((name,i)=>({name,i})).filter(({i})=>i&&this.trips.some(row=>/\d{1,2}:\d\d/.test(row[i])));
  let match=choices.find(c=>this.query&&norm(c.name).includes(norm(this.query)))||choices[0];
  const col=this.getEl('.bis-column');
  col.innerHTML=(choices.length?choices:[{name:t('all'),i:0}]).map(({name,i})=>`<option value="${i}" ${i===match?.i?'selected':''}>${esc(name||t('all'))}</option>`).join('');
  if(!choices.length){col.parentElement.hidden=true;this.getEl('.bis-runs').innerHTML='<b>'+t('운행 중단|Service suspended')+'</b>';return}
  col.parentElement.hidden=false;
  this.runs(Number(col.value))
 }
 runs(col){
  const t=this.t,b=this.sheet,el=this.getEl('.bis-runs');
  const display=value=>value==='X'?t('미정차|No stop'):value||'—';
  const note=b.columns.map((k,i)=>i&&!/\d+:\d{2}/.test(b.rows.map(r=>r[i]).join(' '))?i:0).filter(Boolean);
  const trips=this.trips;
  el.innerHTML=trips.map((row,i)=>{
   const meta=note.map(j=>row[j]).filter(x=>x&&x!=='X').join(' · ');
   return `<details name="jeju-trip"><summary><small>${t('trip')} ${esc(row[0])}</small><b>${esc(display(row[col]))}</b><span>${esc(meta)}</span>${icon('down')}</summary><dl>${b.columns.slice(1).map((v,j)=>'<div><dt>'+esc(v)+'</dt><dd>'+esc(display(row[j+1]))+'</dd></div>').join('')}</dl></details>`
  }).join('')
 }
 reveal(){
  const root=this.out;
  root.querySelector('button')?.focus({preventScroll:true});
  root.scrollIntoView({block:'start'})
 }
 onSelect(e){
  const el=e.target;
  if(el.matches('.bis-category')){this.cat=Number(el.value);this.results(true);this.getEl('.bis-category')?.focus({preventScroll:true})}
  if(el.matches('.bis-direction'))this.setDirection(Number(el.value));
  if(el.matches('.bis-column'))this.runs(Number(el.value))
 }
 clickBus(e){
  const b=e.target.closest('[data-bus]');if(!b)return;
  const {bus:k,value:v}=b.dataset;
  if(k==='mode'){this.mode=v;this.fields()}
  if(k==='quick'||k==='airport'){
   this.mode='search';this.scope=k==='airport'?'lines':'all';this.showAll=true;this.query=v;this.cat=k==='airport'?6:-1;
   this.fields();this.reveal()
  }
  if(k==='table')this.openBook(v);
  if(k==='return'){this.results(true);this.reveal()}
  if(k==='filter'){this.scope=v;this.cat=-1;this.results(true);this.getEl('[data-bus=filter][data-value='+v+']')?.focus({preventScroll:true})}
  if(k==='more'){b.remove();this.append(v)}
  if(k==='swap'){const [a,z]=this.querySelectorAll('[data-endpoint]');[a.value,z.value]=[z.value,a.value];this.planLink()}
  if(k==='reload')this.start();
  if(k==='close'){this.query='';this.showAll=false;this.scope='all';this.cat=-1;this.fields();this.getEl('input')?.focus({preventScroll:true});this.scrollIntoView({block:'start'})}
 }
 information(){
  const t=this.t,n=this.net,link=this.official;
  const group=(key,body)=>`<details class="bis-folder" name="bis-folders"><summary>${icon(key)}<span>${t(key)}</span>${icon('down')}</summary><div class="bis-body">${body}</div></details>`;
  const fold=(key,body)=>`<details><summary>${t(key)}${icon('down')}</summary>${body}</details>`;
  const table=(key,head,items)=>'<h4>'+t(key)+'</h4>'+plainTable(head.map(t),items);
  const bands=['구분|Service','일반|Adult','청소년|Teen','어린이|Child'];
  const rates=table('버스 요금 · 카드 / 현금 (원)|Fares · card / cash (KRW)',bands,[
   [t('간선·지선·관광지순환|Local & tourist'), '1,150 / 1,200','850 / 900','350 / 400'],
   [t('급행 20km까지|Express ≤20 km'),'2,000 / 3,000','1,600 / 2,400','1,000 / 1,500'],
   [t('급행 최대|Express max.'),'3,000','2,400','1,500'],
   [t('동복리|Dongbok'),'950 / 1,000','750 / 800','350 / 400'],
   [t('추자·우도|Chuja & Udo'),'950 / 1,000','550 / 600','350 / 400']
  ])+`<p>${t('일반 만 19세 이상 · 청소년 만 13~18세 · 어린이 만 6~12세|Adults 19+ · Teens 13–18 · Children 6–12')}</p>
  <p>${t('급행은 현금으로 타면 최대 요금을 내요. 카드로 타면 20km를 넘긴 거리만큼 내릴 때 추가 요금이 붙어요.|Cash riders pay the maximum express fare. With a card, distance charges over 20 km apply on exit.')}</p>`
  +fold('급행 거리별 추가 요금|Express supplements',plainTable(['+ km',...bands.slice(1).map(t)],[5,10,15,20,25].map((d,i)=>[i===4?'> 20':d,200*(i+1),160*(i+1),100*(i+1)]))+external('/publicTrafficInformation/download/fast/fee',t('급행 요금표|Express fare chart')))
  +fold('교통카드와 환승 할인|Cards & transfers',`<p>${t('티머니·캐시비 등 선불카드나 교통 기능이 있는 후불카드를 이용하세요. 어린이·청소년은 선불카드에 나이를 등록해야 할인받을 수 있어요.|Use a prepaid transit card such as T-money or a supported postpaid card. Register age for youth fares.')}</p>
  <p>${t('내릴 때 카드를 찍고 40분 안에 갈아타면 최대 두 번 할인돼요. 같은 번호로는 반대 방향도 할인이 안 돼요. 읍면지선과 관광지순환은 앞 세 자리가 같아도 적용되지 않아요.|Tap out. Up to two discounted transfers within 40 minutes after alighting. Same-number routes are excluded, including the same three-digit prefix on rural and tourist loops.')}</p>
  <p>${t('다음 버스가 더 비싸면 차액을 내요. 급행·리무진끼리 환승할 때는 일반 1,150원, 청소년 850원, 어린이 350원만 할인돼요. 급행 거리 요금은 별도예요. 한 카드로 여러 명이 타면 한 명만 할인돼요.|Pay the difference for a higher fare. Between express or airport buses the discount is 1,150 / 850 / 350 KRW. Distance supplements still apply. One transfer benefit per card.')}</p>`
  +table('성인 카드 결제 예시 (원)|Adult examples (KRW)',['구간|Route','처음|First','환승|Next','합계|Total','할인|Off'],n.examples.map(r=>[r.slice(0,3).join(' '),...r.slice(3)])))
  +fold('제주교통복지카드|Jeju welfare card','<p>'+t('해당 카드로 간선·지선·마을·관광지순환 버스를 무료로 이용할 수 있어요.|Eligible cardholders ride local, village and tourist buses free.')+'</p>'+plainTable([t('대상|Eligible riders'),t('범위|Coverage')],n.welfare.map(r=>r.slice(-2))))
  +fold('택시 요금|Taxi fares',table('차종별 요금 (원)|Taxi rates (KRW)',['구분|Fare','소형|Small','중형|Standard','대형|Large'],[
   [t('기본 2km|First 2 km'),'3,000','4,300','6,000'],
   [t('2km 초과|After 2 km'),'100 / 167m','100 / 126m','200 / 120m'],
   ['≤ 15km/h','100 / 41s','100 / 31s','200 / 29s'],
   ['≥ 20km','120 / 167m','120 / 126m','—']
  ])+'<p>'+t('밤 11시부터 새벽 4시까지는 20% 할증돼요. 호출료를 신고한 택시는 1회 1,000원이 추가돼요.|A 20% surcharge applies from 11 pm to 4 am. A ₩1,000 call fee applies to participating taxis.')+'</p>'+link('/publicTrafficInformation/taxiInfo',t('original')))
  +link(general+'2',t('fare')+' · '+t('original'));
  const airport=`<p><b>600 · 601</b>　${t('제주공항에서 중문으로 가요. 월드컵경기장까지 가려면 600번을 타세요. 601번은 컨벤션센터까지만 운행해요.|From the airport to Jungmun. Take 600 for the World Cup Stadium. The 601 ends at the convention centre.')}</p><p>600　₩1,300 – 5,500</p>
  <p><b>800 · 801</b>　${t('공항에서 평화로를 거쳐 서귀포로 가요. 중문은 지나지 않아요.|From the airport to Seogwipo via Pyeonghwa-ro, bypassing Jungmun.')}</p><p>800 / 800-1　₩1,300 – 5,000</p>
  <div class="bis-actions">${btn('airport',t('lines')+icon('arrow'))}${[600,800].map(i=>external('/publicTrafficInformation/download/'+i+'/fee',i+' · '+t('구간 요금표|Fare chart'))).join('')}${link('/publicTrafficInformation/airportBusInfo',t('original'))}</div>`;
  const news=`<div class="bis-list">${n.notices.map(([day,name,id])=>link('/notice/detail?noticeId='+id,'<span><small>'+esc(day)+'</small>'+esc(name)+'</span>')).join('')}</div><div class="bis-actions">${link('/notice/list',t('noticeAll'))}${link('/busCancellationInfo/cancellationList',t('cancel'))}</div>`;
  const operators=n.operators.map(([title,lines])=>`<article><b>${tel(title)}</b><p>${esc(lines.trim())}</p></article>`).join('')+link(general+'4',t('original'));
  const guide=fold('hist','<div class="bis-list">'+n.summary.map(([nm,route,note])=>link('/search/line?searchText='+nm.split(' ')[0],`<span><b>${esc(nm)}</b>　${esc(route)}<small>${esc(note)}</small></span>`)).join('')+'</div>')+
    '<div class="bis-actions">'+external('/publicTrafficInformation/downloadBook/line',t('book'))+
    [['/search/line','노선 검색|Route search'],['/search/station','lookup'],['/search/route','plan'],[general+'1','hist'],[general+'2','lines'],['/introduction/bisInfo','BIS 소개|About BIS'],['/introduction/homepageUseGuide','홈페이지 이용안내|Using BIS'],['/introduction/mobileUserGuide','모바일 안내|Mobile guide']].map(([url,k])=>link(url,t(k))).join('')+'</div>';
  return `<div class="bis-source">${link('/',t('official'))}<span>${t('meta')} ${n.date}</span></div>
  ${group('fare',rates)}${group('limo',airport)}${group('notice',news)}${group('company',operators)}${group('guide',guide)}`
 }
}
customElements.define('jeju-transit',JejuTransit)
})();
