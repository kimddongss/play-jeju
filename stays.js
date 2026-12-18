// 1,123 real places to stay in Jeju, read from the CSV files when the list is first opened.
'use strict';
const STAYTEXT={
 find:["숙소 찾기", "Find a stay", "ค้นหาที่พัก", "宿を探す", "查找住宿", "尋找住宿", "Tìm chỗ ở", "Buscar alojamiento", "Trouver un hébergement"],
 search:["숙소명 또는 주소 검색", "Search name or address", "ค้นหาชื่อหรือที่อยู่", "宿名・住所で検索", "搜索名称或地址", "搜尋名稱或地址", "Tên hoặc địa chỉ", "Nombre o dirección", "Nom ou adresse"],
 all:["제주 전 지역", "All Jeju", "ทุกพื้นที่", "済州全域", "全济州", "全濟州", "Toàn Jeju", "Todo Jeju", "Tout Jeju"],
 kinds:["모든 숙소", "All types", "ทุกประเภท", "すべての宿", "全部住宿", "所有住宿", "Tất cả loại", "Todo tipo", "Tous types"],
 hotel:["호텔", "Hotel", "โรงแรม", "ホテル", "酒店", "飯店", "Khách sạn", "Hotel", "Hôtel"],
 motel:["모텔·여관", "Motel / inn", "โมเทล", "モーテル・旅館", "汽车旅馆", "汽車旅館", "Nhà nghỉ", "Motel", "Motel"],
 resort:["리조트·콘도", "Resort / condo", "รีสอร์ต", "リゾート", "度假村", "度假村", "Khu nghỉ dưỡng", "Complejo turístico", "Résidence de vacances"],
 house:["펜션·민박", "Pension / homestay", "โฮมสเตย์", "ペンション・民宿", "民宿", "民宿", "Homestay", "Casa rural", "Pension / gîte"],
 guest:["게스트하우스·호스텔", "Guesthouse / hostel", "เกสต์เฮาส์", "ゲストハウス", "青旅", "青年旅館", "Hostel", "Albergue", "Auberge de jeunesse"],
 other:["기타 숙소", "Other stays", "อื่น ๆ", "その他の宿", "其他住宿", "其他住宿", "Khác", "Otros", "Autres"],
 map:["지도", "Map", "แผนที่", "地図", "地图", "地圖", "Bản đồ", "Mapa", "Carte"],
 source:["출처", "Source", "ที่มา", "出典", "来源", "來源", "Nguồn", "Fuente", "Source"],
 straight:["직선거리 · 3km 이내", "Straight-line distance · within 3 km", "ระยะทางตรง 3 กม.", "直線距離3km以内", "直线距离3公里内", "直線距離3公里內", "Đường thẳng trong 3 km", "En línea recta · 3 km", "À vol d’oiseau · 3 km"],
 empty:["조건에 맞는 숙소가 없습니다.", "No matching stays.", "ไม่พบที่พัก", "該当する宿はありません。", "未找到匹配住宿。", "找不到符合的住宿。", "Không tìm thấy chỗ ở.", "Sin resultados.", "Aucun résultat."],
 more:["더 보기", "Show more", "ดูเพิ่ม", "もっと見る", "查看更多", "顯示更多", "Xem thêm", "Ver más", "Voir plus"],
 retry:["다시 시도", "Try again", "ลองอีกครั้ง", "再試行", "重试", "重試", "Thử lại", "Reintentar", "Réessayer"],
 error:["숙소 정보를 불러오지 못했습니다.", "Could not load stays.", "โหลดที่พักไม่ได้", "宿情報を読み込めません。", "无法加载住宿。", "無法載入住宿。", "Không tải được dữ liệu.", "No se pudo cargar.", "Chargement impossible."],
 loading:["불러오는 중…", "Loading…", "กำลังโหลด…", "読込中…", "加载中…", "載入中…", "Đang tải…", "Cargando…", "Chargement…"],
 ferry:["여객선 운항 확인 필요 · 지도에서 보기", "Check ferry service · map only", "ตรวจสอบเรือ · ดูแผนที่", "船便要確認・地図のみ", "请确认渡轮 · 仅地图", "請確認渡輪 · 僅地圖", "Kiểm tra phà · chỉ bản đồ", "Verificar ferry · solo mapa", "Vérifier le ferry · carte uniquement"],
 chuja:["추자면", "Chuja Islands", "เกาะชูจา", "楸子島", "楸子岛", "楸子島", "Quần đảo Chuja", "Islas Chuja", "Îles Chuja"],
};
window.PJStays=(()=>{
 const TYPES=['hotel','resort','house','guest','motel','other'];
 const norm=v=>String(v).normalize('NFKC').toLowerCase().replace(/[\s.,()·'’_-]+/g,'');
 let request,data=null;
 // CSV exports have one record per line. Quoted commas and doubled quotes are allowed.
 async function read(file){
  const response=await fetch(`./data/PLAY_JEJU_${file}.csv?v=${document.documentElement.dataset.release}`,{signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw Error('CSV '+response.status);
  const lines=(await response.text()).replace(/^\uFEFF/,'').trimEnd().split(/\r?\n/),fields=lines.shift().split(',');
  if(!lines.length||new Set(fields).size!==fields.length)throw Error('CSV header');
  return lines.map(line=>{
   const values=[];let s='',q=false;
   for(let i=0;i<line.length;i++){const c=line[i];
    if(c==='"'){if(q&&line[i+1]==='"'){s+='"';i++}else q=!q}else if(c===','&&!q){values.push(s);s=''}else s+=c}
   values.push(s);if(q||values.length!==fields.length)throw Error('CSV row');
   return Object.fromEntries(fields.map((k,i)=>[k,values[i]]))})
 }
 function load(){
  if(!request)request=Promise.all(['Stays','Place_Links'].map(read)).then(([stays,links])=>{
   const byId=new Map();
   for(const h of stays){
    if(!/^ps_[a-f0-9]+$/.test(h.id)||byId.has(h.id)||!(+h.lat>33&&+h.lat<34.1&&+h.lng>126&&+h.lng<127.1))throw Error('Stay key or location');
    h.type=TYPES.find(k=>STAYTEXT[k][0]===h.subcategory)||'other';h.xy=[+h.lat,+h.lng];
    // Chuja, Gapado and Marado need a ferry that the plan cannot time.
    h.ok=['제주 본섬','우도'].includes(h.island);
    h.words=norm([h.name_ko,h.name_en,h.area_ko,h.area,h.address_ko,h.subcategory,STAYTEXT[h.type][1]].join(' '));byId.set(h.id,h)}
   return data={stays,byId,byUrl:new Map(links.map(x=>[x.source_url,x]))}
  }).catch(e=>{request=null;throw e});
  return request
 }
 // Unnamed kinds go last; otherwise the official names come first, then the closest to the chosen spot.
 function search({words='',area='all',type='',near=null}={}){
  const w=words.trim().split(/\s+/).map(norm).filter(Boolean),far=h=>near?Math.hypot((h.xy[0]-near[0])*111,(h.xy[1]-near[1])*93):0;
  return data.stays.filter(h=>(!type||h.type===type)&&(area==='all'||h.area===area)&&w.every(k=>h.words.includes(k)||STAYTEXT[h.type].some(x=>norm(x).includes(k))))
   .map(h=>({h,r:(h.type==='other'?4:0)+(h.name_en_by==='source'?0:1)+far(h)/6})).sort((a,b)=>a.r-b.r).map(x=>x.h)
 }
 // Agoda and Trip.com open the Jeju list for the chosen nights; Yanolja and Yeogi Eottae search by name.
 const AG=['ko-kr','en-us','th-th','ja-jp','zh-cn','zh-tw','vi-vn','es-es','fr-fr'],TR=['kr','www','th','jp','www','hk','vn','es','fr'];
 const day=(d,n)=>{const x=new Date(d+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)};
 function sites(h,{from,nights,n,lang}){
  const to=day(from,nights),name=encodeURIComponent(h.name_ko.replace(/\(주\)/,'').trim()),rooms=Math.max(1,Math.ceil(n/4));
  const agoda={id:'agoda',n:['아고다','Agoda'],how:'siCity',url:`https://www.agoda.com/${AG[lang]}/search?city=16901&checkIn=${from}&los=${nights}&rooms=${rooms}&adults=${n}&children=0`};
  const trip={id:'trip',n:['트립닷컴','Trip.com'],how:'siCity',url:`https://${TR[lang]}.trip.com/hotels/list?city=737&cityName=Jeju&checkin=${from}&checkout=${to}&crn=${rooms}&adult=${n}`};
  const nol={id:'nol',n:['야놀자 NOL','Yanolja NOL'],how:'siName',url:`https://nol.yanolja.com/results?keyword=${name}`};
  const yeogi={id:'yeogi',n:['여기어때','Yeogi Eottae'],how:'siName',url:`https://www.yeogi.com/domestic-accommodations?keyword=${name}&checkIn=${from}&checkOut=${to}&personal=${n}`};
  const tamnao={id:'tamnao',n:['탐나오','Tamnao'],how:'siHome',url:'https://www.tamnao.com/'};
  // Visitors see the sites that speak their language first.
  return lang?[agoda,trip,nol,yeogi,tamnao]:[yeogi,nol,agoda,trip,tamnao]
 }
 return{load,search,sites,day,TYPES,get data(){return data}}
})();
