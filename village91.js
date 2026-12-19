// Jeju Tourism Organization, 2022-09-30. https://www.data.go.kr/data/15109354/fileData.do
// The survey is historical. Only manually cross-checked rows carry coordinates.
const PJVillage91=(()=>{
 const villages=[
  ["위미2리","Wimi 2-ri"],
  ["상모3리","Sangmo 3-ri"],
  ["하모1리","Hamo 1-ri"],
  ["고성리","Goseong-ri"],
  ["성산리","Seongsan-ri"],
  ["시흥리","Siheung-ri"],
  ["신양리","Sinyang-ri"],
  ["표선리","Pyoseon-ri"],
  ["하천리","Hacheon-ri"],
  ["하효","Hahyo"],
  ["하도리","Hado-ri"],
  ["김녕리","Gimnyeong-ri"],
  ["월정리","Woljeong-ri"],
  ["종달리","Jongdal-ri"],
  ["곽지리","Gwakji-ri"],
  ["구엄리","Gueom-ri"],
  ["애월리","Aewol-ri"],
  ["하귀2리","Hagwi 2-ri"],
  ["조일리","Joil-ri"],
  ["천진리","Cheonjin-ri"],
  ["북촌리","Bukchon-ri"],
  ["함덕리","Hamdeok-ri"],
  ["두모리","Dumo-ri"],
  ["신창리","Sinchang-ri"],
  ["용당리","Yongdang-ri"],
  ["용수리","Yongsu-ri"],
  ["판포리","Panpo-ri"],
  ["한원리","Hanwon-ri"],
  ["귀덕1리","Gwideok 1-ri"],
  ["귀덕2리","Gwideok 2-ri"],
  ["금능리","Geumneung-ri"],
  ["수원리","Suwon-ri"],
  ["옹포리","Ongpo-ri"],
  ["월령리","Wollyeong-ri"],
  ["협재리","Hyeopjae-ri"]
 ];
 // village, surveyed name, activities, showers/parking/toilets bitmask, optional survey lat/lon
 const records=[
  [0,"프리다이브아시아","dive",0],
  [1,"제주스쿠바아로파","dive",0],
  [2,"스쿠버아카데미","dive",5],
  [2,"케이제주씨워킹","sup kayak snorkel",4],
  [2,"M1971 요트투어","yacht",4],
  [3,"플레이스캠프제주","dive",6],
  [3,"오조리레저파크","yacht",4],
  [4,"월드제트보트","jet",6],
  [5,"나잠다이브","dive",6],
  [5,"레저에 빠지다","surf",6],
  [6,"온앤온서프","surf",2],
  [6,"장도민 카이트서핑","surf",2],
  [6,"제주쥬티클럽","surf",7],
  [6,"휘닉스 제주 섭지코지수영장","pool",5],
  [6,"섭지스쿠버","dive",6],
  [7,"서프포인트 표선점","surf",0],
  [7,"제주표선 서핑캠퍼","surf",0],
  [7,"제주와따해양레저","jet snorkel",0],
  [8,"아키아서핑스쿨","surf",0],
  [9,"쇠소깍제트보트","jet",0],
  [9,"쇠소깍수상레저 전통테우","kayak",0],
  [10,"서프포인트 하도점","surf",6],
  [11,"김녕요트투어","yacht",6,33.55822846,126.7372669],
  [12,"월정퀵서프","surf",6,33.55473911,126.7984797],
  [12,"제주웨이브서핑","surf",6],
  [12,"월정 서프서프","surf",5],
  [12,"월정서프업","surf",6],
  [12,"월정에이스서프","surf",2],
  [12,"월정파도서핑","surf",6],
  [12,"캐럿서프","surf",6],
  [12,"월정투명카약","kayak",0,33.56381812,126.7786615],
  [12,"월정바즐서핑앤패들보드","sup",6,33.55527542,126.7942841],
  [12,"로로패들보드서핑클럽","sup surf",6],
  [13,"스테이지하우스 제주카이트서핑","surf",6],
  [13,"빅웨이브서프 하도","surf",6],
  [10,"라인업서프 하도","surf",6],
  [10,"제주카약","kayak",6],
  [14,"새마을서핑운동","surf",2],
  [14,"서프론트","surf",6],
  [14,"노리터 서핑","surf",6],
  [14,"서피플서프","surf",6],
  [14,"제주도서핑샵 문서프","surf",6],
  [14,"파인더웨이브","surf",6],
  [15,"퐁당제주","jet",2,33.48417048,126.377371],
  [16,"뉴만석호 체험배낚시","fish",4],
  [16,"죠스호 애월배낚시","fish",0],
  [16,"제낚사","fish",0],
  [16,"머맨","dive",4],
  [16,"애월스쿠버다이빙스쿨","dive",0],
  [16,"제주해남디이브센터","dive",4],
  [16,"제주 카약올레","kayak",0,33.46234295,126.3104858],
  [16,"청아투명카약","kayak",4],
  [17,"도시해녀","hae",0,33.48419855,126.4022228],
  [18,"우도다이브","dive",0],
  [19,"우도올레보트","jet",0],
  [20,"진주프다","dive",5],
  [21,"함덕 돌핀레저","jet snorkel",5],
  [21,"함덕스쿠버 다이빙","dive snorkel sup",5],
  [21,"우리동네 잠수하는 형들","dive",5],
  [22,"두모리에 피싱샵","fish",0],
  [22,"조브라더스윈드서핑","wind",4],
  [23,"포시즌호","fish",0],
  [23,"팬더레저체험낚시","fish",4],
  [23,"히트마시호","fish",0],
  [23,"제주바다목장 다이브리조트","dive",0],
  [24,"스타다이브코리아","dive",0],
  [25,"제주 차귀도요트투어","yacht",0,33.32397746,126.1660105],
  [26,"IGH오션레포츠","snorkel sup",2],
  [27,"블루웨이프리다이브","dive",0],
  [28,"귀덕바다투명카약","kayak",7],
  [29,"레드서브마린","snorkel hae dive",7],
  [29,"잠수교육연구협회","snorkel hae dive",7,33.44269582,126.278513],
  [30,"선인장서프 금능","surf",7],
  [30,"수중산책","dive",7],
  [31,"테우마을 수원리 농어촌체험마을","dive",6],
  [32,"제주프리다이빙 이너피스","dive",6],
  [33,"제주빡빡이 스쿠버","dive snorkel",7],
  [34,"제주협재서프","surf wind",7],
  [34,"루트서프","surf wind",7],
  [34,"협재랜드","other",7]
 ];
 const strings={
  title:["바다 마을에서 하루","A day by the sea","หนึ่งวันในหมู่บ้านริมทะเล","海辺の村で過ごす一日","海边村落一日游","海邊村落一日遊","Một ngày ở làng biển","Un día en la costa","Une journée au bord de la mer"],
  hint:["바다 체험부터 동네 밥집과 민박까지","Sea activities, local food and homestays","กิจกรรมทางทะเล ร้านอาหาร และที่พักชุมชน","海の体験と地元の食堂・民宿","海上体验、当地餐馆和民宿","海上體驗、在地餐廳和民宿","Trải nghiệm biển, quán ăn và nhà dân","Actividades, comida y alojamiento local","Activités en mer, cuisine et gîtes du village"],
  food:["바다 체험 근처 밥집과 카페","Food and cafés by the sea","ร้านอาหารและคาเฟ่ใกล้กิจกรรมทางทะเล","海の体験に近い食堂とカフェ","海上体验附近的餐厅和咖啡馆","海上體驗附近的餐廳和咖啡廳","Quán ăn và cà phê gần biển","Restaurantes y cafés junto al mar","Restaurants et cafés en bord de mer"],
  stay:["바다 체험 근처 민박","Homestays near sea activities","โฮมสเตย์ใกล้กิจกรรมทางทะเล","海の体験に近い民宿","海上体验附近的民宿","海上體驗附近的民宿","Ở nhà dân gần điểm vui chơi trên biển","Alojamientos cerca de actividades náuticas","Gîtes près des activités nautiques"],
  village:["마을","Village","หมู่บ้าน","村","村落","村落","Làng","Pueblo","Village"],
  sport:["바다 체험","Sea activity","กิจกรรมทางทะเล","海の体験","海上体验","海上體驗","Trải nghiệm biển","Actividad náutica","Activité nautique"],
  survey:["2022년 9월 제주관광공사 조사 기준이에요. 운영 여부와 시설은 업체에 확인해 주세요.","Jeju Tourism Organization survey, Sep 2022. Confirm opening and facilities with the operator.","ข้อมูลจากองค์การส่งเสริมการท่องเที่ยวเชจู ก.ย. 2022 โปรดเช็กบริการและสิ่งอำนวยความสะดวกกับผู้ให้บริการ","済州観光公社の2022年9月調査。営業状況と設備は事業者にご確認ください。","济州观光公社2022年9月调查。营业和设施情况请向商家确认。","濟州觀光公社2022年9月調查。營業及設施狀況請向業者確認。","Khảo sát tháng 9/2022 của Tổ chức Du lịch Jeju. Vui lòng hỏi cơ sở về hoạt động và tiện nghi.","Datos de Turismo de Jeju, septiembre de 2022. Confirma apertura y servicios con el operador.","Enquête de l’Office du tourisme de Jeju, sept. 2022. Vérifiez l’ouverture et les équipements auprès du prestataire."],
  archive:["조사 기록만 있는 곳","Survey records only","มีเฉพาะข้อมูลสำรวจ","調査記録のみ","仅有调查记录","僅有調查紀錄","Chỉ có dữ liệu khảo sát","Solo en la encuesta","Enquête uniquement"],
  unlinked:["현재 위치를 대조하지 못해 일정에 넣을 수 없어요.","Location unverified. These listings can’t be added to your trip.","ยังยืนยันพิกัดไม่ได้ จึงเพิ่มในแผนไม่ได้","所在地を確認できないため、予定に追加できません。","位置尚未核实，无法加入行程。","位置尚未核實，無法加入行程。","Chưa xác minh vị trí nên không thể thêm vào lịch trình.","Ubicación sin verificar. No se puede añadir al viaje.","Lieu non vérifié. Ajout à l’itinéraire indisponible."],
  empty:["조건에 맞는 기록이 없어요.","No records match these filters.","ไม่พบข้อมูลตามเงื่อนไข","条件に合う記録がありません。","没有匹配的记录。","沒有符合條件的紀錄。","Không có kết quả phù hợp.","No hay resultados con estos filtros.","Aucun résultat avec ces filtres."],
  reset:["필터 초기화","Clear filters","ล้างตัวกรอง","絞り込みを解除","清除筛选","清除篩選","Xóa bộ lọc","Borrar filtros","Effacer les filtres"],
  shower:["샤워실","Showers","ห้องอาบน้ำ","シャワー","淋浴","淋浴","Vòi sen","Duchas","Douches"],
  parking:["주차장","Parking","ที่จอดรถ","駐車場","停车场","停車場","Bãi đỗ xe","Aparcamiento","Parking"],
  wc:["화장실","Restrooms","ห้องน้ำ","トイレ","卫生间","洗手間","Nhà vệ sinh","Baños","Toilettes"],
  unknown:["샤워실·주차장·화장실 정보 없음","Showers, parking and restrooms not listed","ไม่มีข้อมูลสิ่งอำนวยความสะดวกที่เลือก","対象設備の記載なし","所选设施暂无记录","所選設施無紀錄","Không có thông tin tiện nghi đã chọn","Sin datos de estos servicios","Équipements non renseignés"],
  bad:["지금 날씨에는 바다 체험을 추천하지 않아요.","Sea activities are left out due to the weather.","งดแนะนำกิจกรรมทางทะเลเพราะสภาพอากาศ","天候のため海の体験は予定候補から外しました。","因天气原因，暂不推荐海上体验。","因天候因素，暫不推薦海上體驗。","Tạm bỏ hoạt động trên biển do thời tiết.","Por el tiempo, se omite la actividad náutica.","Activité en mer écartée en raison de la météo."],
  noslot:["현재 일정에 맞는 체험 시간이 없어요.","No activity slot fits this plan.","ไม่มีช่วงเวลาที่เหมาะกับแผนนี้","この予定に合う体験時間はありません。","当前行程没有合适的体验时间。","目前行程沒有合適的體驗時段。","Không có giờ trải nghiệm phù hợp.","No hay una actividad que encaje en este horario.","Aucun créneau compatible avec ce programme."],
  alternative:["근처에서 쉬어 가기","Take a break nearby","แวะพักใกล้ ๆ","近くでひと休み","在附近休息","在附近休息","Nghỉ chân gần đây","Una pausa cerca","Faire une pause à proximité"],
  distance:["직선거리","Straight line","ระยะทางตรง","直線距離","直线距离","直線距離","Đường chim bay","En línea recta","À vol d’oiseau"],
  visit:["들른 바다 마을","Coastal villages visited","หมู่บ้านริมทะเลที่ไปมา","訪れた海辺の村","到访过的海边村落","造訪過的海邊村落","Làng biển đã ghé","Pueblos costeros visitados","Villages côtiers visités"],
  saved:["일정에 담은 바다 마을","Coastal villages in your plan","หมู่บ้านริมทะเลในแผน","予定に入れた海辺の村","行程中的海边村落","行程中的海邊村落","Làng biển trong lịch trình","Pueblos costeros en tu plan","Villages côtiers au programme"],
  surf:["서핑","Surfing","โต้คลื่น","サーフィン","冲浪","衝浪","Lướt sóng","Surf","Surf"],
  kayak:["카약","Kayaking","พายคายัค","カヤック","皮划艇","獨木舟","Chèo kayak","Kayak","Kayak"],
  sup:["패들보드","Paddleboarding","พายซัพบอร์ด","SUP","桨板","立槳","Chèo SUP","Surf de remo","Paddle"],
  jet:["제트보트","Jet boating","เจ็ตโบ๊ต","ジェットボート","喷射快艇","噴射快艇","Ca nô phản lực","Lancha a reacción","Bateau à réaction"],
  fish:["낚시","Fishing","ตกปลา","釣り","钓鱼","釣魚","Câu cá","Pesca","Pêche"],
  wind:["윈드서핑","Windsurfing","วินด์เซิร์ฟ","ウィンドサーフィン","帆板","風浪板","Lướt ván buồm","Windsurf","Planche à voile"],
  snorkel:["스노클링","Snorkeling","ดำน้ำตื้น","シュノーケリング","浮潜","浮潛","Lặn ống thở","Esnórquel","Randonnée palmée"],
  dive:["다이빙","Diving","ดำน้ำลึก","ダイビング","潜水","潛水","Lặn biển","Buceo","Plongée"],
  yacht:["요트","Yachting","เรือยอชต์","ヨット","游艇","遊艇","Du thuyền","Yate","Yacht"],
  hae:["해녀 체험","Haenyeo experience","เรียนรู้กับแฮนยอ","海女体験","海女体验","海女體驗","Trải nghiệm haenyeo","Experiencia haenyeo","Découverte des haenyeo"],
  pool:["수영장","Pool","สระว่ายน้ำ","プール","游泳池","游泳池","Hồ bơi","Piscina","Piscine"],
  other:["기타","Other","อื่น ๆ","その他","其他","其他","Khác","Otros","Autre"]
 };
 const amenities=['shower','parking','wc'];
 const sports=[...new Set(records.flatMap(r=>r[2].split(' ')))];
 const name=(v,l)=>villages[v][l?1:0];
 const label=(k,l)=>strings[k][l];
 function km(a,b){
  if(!a||!b||![...a,...b].every(Number.isFinite))return Infinity;
  const u=Math.PI/180,s=x=>Math.sin(x*u/2)**2;
  return 12742*Math.asin(Math.min(1,Math.sqrt(s(a[0]-b[0])+Math.cos(a[0]*u)*Math.cos(b[0]*u)*s(a[1]-b[1]))))
 }
 const fold=x=>String(x||'').normalize('NFKC').toLowerCase().replace(/[\s-]/g,'');
 function bind(places,points,from){
  const byId=new Map(),rows=records.map(([v,title,tags,mask,lat,lng])=>{
   const codes=tags.split(' '),fac=amenities.filter((_,k)=>mask&(1<<k));
   const row={v,title,codes,mask,fac,i:null};
   if(lat&&lng){
    const ids=[];
    for(let i=from;i<places.length;i++){
     if(fold(places[i][0][0])===fold(title)&&km(points[i],[lat,lng])<=0.05)ids.push(i)
    }
    if(ids.length===1&&!byId.has(ids[0])){row.i=ids[0];byId.set(row.i,row)}
   }
   row.aliases=[...villages[v],...codes.flatMap(k=>strings[k]),...fac.flatMap(k=>strings[k])].map(fold);
   return row
  });
  function filter({v='',sport='',mask=0}){return rows.filter(r=>(v===''||r.v===Number(v))&&(!sport||r.codes.includes(sport))&&(r.mask&mask)===mask)}
  const match=(i,text)=>{let r=byId.get(i);return !!r&&r.aliases.some(x=>x.includes(fold(text)))};
  return {byId,rows,filter,match}
 }
 function request(text){
  const txt=fold(text);
  const word=k=>strings[k].some(s=>fold(s).length>=2&&txt.includes(fold(s)));
  let v=villages.findIndex(([ko,en])=>txt.includes(fold(ko))||txt.includes(fold(en.replace(/-ri$/,''))));
  if(v<0&&/월정|ウォルジョン|月汀|月亭/.test(txt))v=12;
  if(v<0&&/김녕|金寧|金宁/.test(txt))v=11;
  if(v<0&&/애월|涯月/.test(txt))v=16;
  const sport=['wind','sup','surf','kayak','snorkel','jet','yacht','hae','fish','pool','dive'].find(word)||
   (/kayak|คายัค|카약|カヤック|皮划艇|獨木舟/.test(txt)?'kayak':/surf|서핑|サーフィン/.test(txt)?'surf':/yacht|요트/.test(txt)?'yacht':'');
  const mask=amenities.reduce((n,k,j)=>word(k)?n|(1<<j):n,0);
  if(!sport&&!word('sport')&&!word('title')&&!/바다마을|해양레저|seasidevillage|coastalvillage/.test(txt))return null;
  return {v:v<0?'':String(v),sport,mask}
 }
 return {villages,amenities,sports,name,label,km,bind,request}
})();
