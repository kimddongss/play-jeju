// Location stays in memory while the panel is open. Distances are not walking routes.
const PJField94=(()=>{
 const copy={
  nearby:'내 주변 찾기|Find nearby|ค้นหาใกล้ฉัน|現在地周辺を探す|查找附近|尋找附近|Tìm quanh tôi|Buscar cerca de mí|Chercher autour de moi',
  stops:'가까운 정류장 찾기|Find nearby stops|หาป้ายใกล้ฉัน|近くのバス停を探す|附近公交站|附近公車站|Tìm trạm gần tôi|Paradas cercanas|Arrêts à proximité',
  current:'내 위치로|Recenter|กลับมาที่ฉัน|現在地に戻る|回到当前位置|回到目前位置|Về vị trí của tôi|Centrar en mí|Recentrer',
  stop:'위치 끄기|Stop GPS|ปิด GPS|位置情報をオフ|停止定位|停止定位|Tắt GPS|Desactivar GPS|Couper le GPS',
  getting:'위치 확인 중…|Locating…|กำลังค้นหาตำแหน่ง…|現在地を確認中…|正在定位…|定位中…|Đang định vị…|Localizando…|Localisation…',
  denied:'위치 권한이 꺼져 있어요. 장소를 직접 검색해 주세요.|Location is off. Search by name instead.|ปิดตำแหน่งอยู่ ค้นหาด้วยชื่อได้|位置情報がオフです。名前で検索できます。|定位已关闭，请按名称搜索。|定位已關閉，請以名稱搜尋。|Vị trí đã tắt. Hãy tìm theo tên.|Ubicación desactivada. Busca por nombre.|Localisation désactivée. Recherchez par nom.',
  unavailable:'위치를 확인하지 못했어요. 다시 시도하거나 직접 검색하세요.|Location unavailable. Retry or search by name.|ไม่พบตำแหน่ง ลองใหม่หรือค้นหาด้วยชื่อ|現在地を取得できません。再試行するか名前で検索してください。|无法定位，请重试或按名称搜索。|無法定位，請重試或以名稱搜尋。|Chưa thể định vị. Thử lại hoặc tìm theo tên.|Sin ubicación. Reintenta o busca por nombre.|Position indisponible. Réessayez ou cherchez par nom.',
  outside:'제주 밖으로 표시돼요. 제주 지역을 검색하세요.|You appear to be outside Jeju. Search by name.|ตำแหน่งอยู่นอกเชจู ค้นหาด้วยชื่อ|済州島外のようです。名前で検索してください。|您似乎不在济州，请按名称搜索。|您似乎不在濟州，請以名稱搜尋。|Có vẻ bạn ở ngoài Jeju. Hãy tìm theo tên.|Parece que estás fuera de Jeju. Busca por nombre.|Vous semblez hors de Jeju. Recherchez par nom.',
  missing:'주변 2km 내에 확인된 지점이 없어요. 장소명으로 검색해 보세요.|No verified points within 2 km. Try a place name.|ไม่มีข้อมูลในระยะ 2 กม. ลองค้นหาด้วยชื่อ|2km以内の登録地点がありません。名前で検索してください。|2公里内没有已确认的地点，请按名称搜索。|2公里內沒有已確認的地點，請以名稱搜尋。|Không có điểm đã xác minh trong 2 km. Tìm theo tên.|Sin puntos verificados a 2 km. Busca por nombre.|Aucun point vérifié dans un rayon de 2 km. Recherchez par nom.',
  offline:'지도를 불러오지 못했어요. 아래 목록을 확인해 주세요.|Map unavailable. Use the list below.|โหลดแผนที่ไม่ได้ ดูรายการด้านล่าง|地図を表示できません。下のリストをご覧ください。|地图不可用，请查看下方列表。|無法顯示地圖，請查看下方清單。|Không tải được bản đồ. Xem danh sách bên dưới.|Mapa no disponible. Consulta la lista.|Carte indisponible. Consultez la liste.',
  error:'목록을 불러오지 못했어요.|Could not load the list.|โหลดรายการไม่ได้|一覧を取得できません。|列表加载失败。|無法載入清單。|Không tải được danh sách.|No se cargó la lista.|Liste indisponible.',
  approx:'시설 대표 위치|Approximate site|ตำแหน่งโดยประมาณ|施設のおおよその位置|设施大致位置|設施大致位置|Vị trí gần đúng|Ubicación aproximada|Position approximative',
  ap:'설치 지점|Installation point|จุดติดตั้ง|設置地点|安装点|安裝點|Điểm lắp đặt|Punto de instalación|Point d’installation',
  next:'다음 정류장|Next stop|ป้ายถัดไป|次の停留所|下一站|下一站|Trạm tiếp theo|Próxima parada|Arrêt suivant',
  eta:'도착 정보|Arrivals|เวลาที่รถจะถึง|到着情報|到站信息|到站資訊|Giờ xe đến|Llegadas|Arrivées',
  loading:'목록 불러오는 중…|Loading list…|กำลังโหลดรายการ…|一覧を読み込み中…|正在加载列表…|正在載入清單…|Đang tải…|Cargando lista…|Chargement…',
  map:'지도|Map|แผนที่|地図|地图|地圖|Bản đồ|Mapa|Carte',
  guide:'와이파이 연결 방법|How to connect|วิธีเชื่อมต่อ|接続方法|连接方法|連線方式|Cách kết nối|Cómo conectarse|Comment se connecter',
  open:'휴대폰 설정에서 Wi-Fi를 켜세요.|Turn on Wi-Fi in your phone settings.|เปิด Wi-Fi ในการตั้งค่าโทรศัพท์|スマホの設定でWi-Fiをオンにします。|在手机设置中打开 Wi-Fi。|在手機設定開啟 Wi-Fi。|Bật Wi-Fi trong cài đặt điện thoại.|Activa el Wi-Fi en los ajustes del móvil.|Activez le Wi-Fi dans les réglages du téléphone.',
  select:'아래 이름을 선택하세요.|Choose the network below.|เลือกเครือข่ายด้านล่าง|以下のネットワークを選択します。|选择以下网络。|選擇以下網路。|Chọn mạng bên dưới.|Elige la red indicada.|Choisissez le réseau ci-dessous.',
  aboard:'버스 안에서는|On board a bus|บนรถบัส|バス車内|公交车内|公車上|Trên xe buýt|En el autobús|Dans le bus',
  register:'처음 연결할 때 안내 화면에 이용정보를 입력하세요.|On first use, fill in the sign-in form.|ครั้งแรกให้กรอกข้อมูลในหน้าเข้าสู่ระบบ|初回は接続画面で利用情報を入力します。|首次使用时在登录页填写使用信息。|首次使用時在登入頁填寫使用資訊。|Lần đầu, điền thông tin trên trang đăng nhập.|La primera vez, rellena el formulario de acceso.|Lors de la première connexion, remplissez le formulaire.',
  press:'홍보 화면을 본 뒤 아래 버튼을 누르세요.|After the ad, tap “Use Wi-Fi”.|ดูโฆษณาแล้วกด “ใช้ Wi-Fi”|広告を見た後「Wi-Fiを利用する」を押します。|看完宣传画面后点“使用 Wi-Fi”。|看完宣傳畫面後按「使用 Wi-Fi」。|Sau quảng cáo, nhấn “Dùng Wi-Fi”.|Tras el anuncio, pulsa «Usar Wi-Fi».|Après la publicité, touchez «Utiliser le Wi-Fi».',
  locate:'내 위치 한국어로 보기|Show my location in Korean|แสดงตำแหน่งเป็นภาษาเกาหลี|現在地を韓国語で表示|用韩语显示我的位置|以韓語顯示我的位置|Hiện vị trí bằng tiếng Hàn|Mostrar mi ubicación en coreano|Ma position en coréen',
  gpsFail:'위치를 확인하지 못했어요. 주변 표지판을 확인하세요.|No location fix. Check nearby signs.|หาตำแหน่งไม่ได้ โปรดดูป้ายใกล้ตัว|現在地を確認できません。近くの標識をご確認ください。|定位失败，请查看附近标志。|定位失敗，請查看附近標誌。|Không định vị được. Hãy xem biển báo gần đó.|Sin ubicación. Consulta las señales cercanas.|Position indisponible. Vérifiez les panneaux proches.',
  copy:'위치 복사|Copy location|คัดลอกตำแหน่ง|位置をコピー|复制位置|複製位置|Sao chép vị trí|Copiar ubicación|Copier la position',
  copied:'복사했어요|Copied|คัดลอกแล้ว|コピーしました|已复制|已複製|Đã sao chép|Copiado|Copié',
  pickup:'내 위치를 누르거나 타실 곳을 검색하세요.|Tap My location or search for a pickup point.|กดตำแหน่งของฉันหรือค้นหาจุดรับ|現在地を押すか乗車場所を検索してください。|点击当前位置或搜索上车点。|點選目前位置或搜尋上車地點。|Chọn vị trí của tôi hoặc tìm điểm đón.|Usa tu ubicación o busca dónde subir.|Utilisez votre position ou cherchez un lieu de départ.',
  confirm:'탑승 위치를 지도로 확인해 주세요.|Check your pickup on the map.|ตรวจสอบจุดรับบนแผนที่|地図で乗車位置を確認してください。|请在地图确认上车点。|請在地圖確認上車點。|Kiểm tra điểm đón trên bản đồ.|Confirma el punto de recogida en el mapa.|Vérifiez votre point de départ sur la carte.',
  empty:'일치하는 장소가 없어요. 다른 이름이나 주소를 입력하세요.|No match. Try another name or address.|ไม่พบ ลองชื่อหรือที่อยู่อื่น|見つかりません。別の名前か住所で検索してください。|没有匹配结果，请换个名称或地址。|找不到符合項目，請換個名稱或地址。|Không tìm thấy. Thử tên hoặc địa chỉ khác.|Sin resultados. Prueba otro nombre o dirección.|Aucun résultat. Essayez un autre nom ou une autre adresse.',
  more:'더 보기|Show more|ดูเพิ่ม|もっと見る|更多|更多|Xem thêm|Ver más|Voir plus'
 };
 const word=(i,k)=>copy[k].split('|')[i]||copy[k].split('|')[1];
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const button=(k,label,cls='')=>'<button type="button" data-f94="'+k+'" class="'+cls+'">'+label+'</button>';
 const anchor=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+escape(url)+'">'+label+' ↗</a>';
 const key=([a,b])=>a+','+b;
 const metres=(a,b)=>Math.hypot((a[0]-b[0])*111100,(a[1]-b[1])*93000);
 const pretty=d=>d>=1000?(d/1000).toFixed(1)+' km':Math.max(1,Math.round(d))+' m';
 function guide(i){
  const w=k=>word(i,k);
  return '<details class="guide94"><summary>'+w('guide')+'</summary><ol><li>'+w('open')+'</li><li>'+w('select')+'<strong>Jeju Free WiFi</strong>'+w('aboard')+'<strong>Jeju Free Bus WiFi</strong></li><li>'+w('register')+'</li><li>'+w('press')+'<strong lang="ko">와이파이 이용하기</strong></li></ol>'+anchor('https://wifi.jeju.go.kr/notice/view/208','Jeju Free WiFi')+'</details>'
 }
 const geoOptions={enableHighAccuracy:true,timeout:10000,maximumAge:10000};
 const position=p=>({xy:[p.coords.latitude,p.coords.longitude],acc:Math.ceil(p.coords.accuracy)});
 const good=p=>p.xy.every(Number.isFinite)&&Number.isFinite(p.acc)&&p.acc>0;
 const jeju=([lat,lng])=>lat>=33.08&&lat<=33.64&&lng>=126.10&&lng<=127.03;
 const stopField=[1,2,2,3,4,4,2,2,2];
 let stops;
 const getStops=()=>stops??=fetch('./transit/stops.json?v=78-diet',{signal:AbortSignal.timeout(8500)})
  .then(r=>{if(!r.ok)throw Error();return r.json()}).then(rows=>rows.filter(s=>Number.isSafeInteger(s[0])&&s[6]&&s[7]&&jeju([s[6],s[7]])))
  .catch(()=>{stops=null;return []});
 function nearestStops(rows,xy,i){
  return rows.filter(s=>!s[1].includes('하차전용')).map(s=>({
   id:s[0],ko:s[1],name:s[stopField[i]]||s[1],next:s[5],xy:[s[6],s[7]],d:metres(xy,[s[6],s[7]])
  })).filter(x=>x.d<=2000).sort((a,b)=>a.d-b.d).slice(0,3)
 }
 function group(rows,i,xy){
  const groups=new Map();
  for(const [ko,addr,cat,en,y,x,id,next,ja,zh,stopName] of rows){
   const point=PJNearby92.coord([y,x])?[y,x]:null;
   if(xy&&!point)continue;
   const d=xy?metres(xy,point):null;
   if(xy&&d>2000)continue;
   const k=point?key(point):ko+'|'+addr;
   if(groups.has(k)){
    const first=groups.get(k);
    if(addr&&addr!==first.addr)first.addr='';
    continue
   }
   const airport=ko==='제주국제공항';
   const name=airport?PJWords92.airport[i]:i===3&&ja?ja:(i===4||i===5)&&zh?zh:i&&en?en:stopName||ko;
   groups.set(k,{ko:stopName||ko,name,id,next,addr,xy:point,ap:cat==='ap',d})
  }
  const result=Array.from(groups.values());
  return xy?result.sort((a,b)=>a.d-b.d).slice(0,3):result
 }
 function nearestWifi(data,i,xy){
  return group([...data.ap.map(([n,en,y,x])=>[n,'','ap',en,y,x]),...data.venues],i,xy)
 }
 function locationText(p,rows){
  const [a,b]=p.xy;
  const near=nearestStops(rows,p.xy,0)[0];
  let line='현재 위치 추정 (오차 약 '+p.acc+' m)\n위도 '+a.toFixed(6)+' · 경도 '+b.toFixed(6);
  if(near&&near.d<300&&p.acc<=100)line+='\n가까운 정류장 · '+near.ko+' ('+near.id+') · 직선 약 '+pretty(near.d);
  return line
 }
 function emergency(el,i){
  const w=k=>word(i,k);
  const box=document.createElement('div');box.className='sos94';
  box.innerHTML=button('locate',w('locate'))+'<div role="status" lang="ko"></div>';
  el.querySelector('.emergency-actions')?.before(box);
  if(!box.isConnected)el.append(box);
  const status=box.querySelector('div'),find=box.querySelector('button');
  let seq=0;
  find.onclick=()=>{
   const n=++seq;
   const valid=()=>n===seq&&el.isConnected&&el.open;
   box.querySelector('[data-f94=copy]')?.remove();
   status.lang=el.lang;status.textContent=w('getting');find.disabled=true;
   const fail=()=>{if(valid()){status.textContent=w('gpsFail');find.disabled=false}};
   try{
    navigator.geolocation.getCurrentPosition(pos=>{
     if(!valid())return;
     const p=position(pos);if(!good(p))return fail();
     status.lang='ko';status.textContent=locationText(p,[]);find.disabled=false;
     const copyBtn=document.createElement('button');copyBtn.type='button';copyBtn.dataset.f94='copy';copyBtn.textContent=w('copy');
     box.append(copyBtn);
     copyBtn.onclick=async()=>{
      try{await navigator.clipboard.writeText(status.textContent);copyBtn.textContent=w('copied')}
      catch{const range=document.createRange();range.selectNodeContents(status);getSelection().removeAllRanges();getSelection().addRange(range)}
     };
     if(jeju(p.xy))getStops().then(rows=>{if(valid()&&copyBtn.textContent===w('copy'))status.textContent=locationText(p,rows)})
    },fail,geoOptions)
   }catch{fail()}
  }
 }
 function mapView(area,notice,i){
  let map,marks,resize,center,timer,tiles=0,failed=false;
  const off=()=>{clearTimeout(timer);resize?.disconnect();map?.remove();map=null;area.hidden=true;notice.hidden=true};
  const error=()=>{failed=true;off();notice.hidden=false;notice.textContent=word(i,'offline')};
  const create=()=>{
   const L=window.L;
   if(!L?.map||navigator.onLine===false)return error();
   area.hidden=false;
   map=L.map(area,{zoomControl:false,scrollWheelZoom:false,trackResize:false,zoomAnimation:false,attributionControl:true});
   map.attributionControl.setPrefix('');
   L.control.zoom({position:'topleft'}).addTo(map);
   marks=L.layerGroup().addTo(map);
   const tileset=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'});
   tileset.on('loading',()=>{tiles=0;clearTimeout(timer);timer=setTimeout(()=>{if(!tiles&&map)error()},8000)})
    .on('tileload',()=>{tiles++;clearTimeout(timer)})
    .on('load',()=>{if(!tiles&&!area.querySelector('.leaflet-tile-loaded'))error()}).addTo(map);
   resize=new ResizeObserver(()=>map?.invalidateSize({animate:false}));resize.observe(area)
  };
  return {off,paint(rows,user,force=false){
   const pins=rows.filter(x=>x.xy).slice(0,3);
   if(!user&&!pins.length){off();return}
   if(failed&&!force)return;
   try{
    if(!map){failed=false;create();force=true}
    if(!map)return;
    const L=window.L,points=pins.map(x=>x.xy);
    marks.clearLayers();
    if(user){
     points.push(user.xy);
     L.circle(user.xy,{radius:user.acc,color:'#1764cd',weight:1,fillOpacity:.1,interactive:false}).addTo(marks);
     L.circleMarker(user.xy,{radius:8,color:'white',weight:3,fillColor:'#1764cd',fillOpacity:1,interactive:false}).addTo(marks)
    }
    pins.forEach((p,n)=>{
     const dot=L.divIcon({className:'num94',html:String(n+1),iconSize:[28,28],iconAnchor:[14,14]});
     const title=document.createElement('span');title.textContent=p.name;
     L.marker(p.xy,{icon:dot,alt:p.name}).bindPopup(title).addTo(marks)
    });
    if(force||!center||user&&metres(center,user.xy)>80){
     center=user?.xy||points[0];
     map.fitBounds(points,{maxZoom:17,padding:[34,38],animate:false})
    }
   }catch{error()}
  }}
 }
 function mount(root,i,bus=false,source=''){
  const w=k=>word(i,k),s=k=>PJWords92[k][i];
  const icon='<svg class="i" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/></svg>';
  root.className='field94';
  root.innerHTML=(bus?'':guide(i))+'<div class="actions94">'+button('geo',icon+w(bus?'stops':'nearby'),'geo94')+button('stop',w('stop'))+'</div>'+
   (bus?'':'<label><input id="wifiFind92" type="search" maxlength="60" autocomplete="off" aria-label="'+s('search')+'" placeholder="'+s('search')+'"></label>')+
   '<div role="status" class="status94"></div><div hidden class="map94" role="region" aria-label="'+w('map')+'"></div><div hidden class="mapFail94"></div>'+
   '<div class="list94" '+(bus?'':'id="wifiResults92"')+'></div>'+(bus?'':'<footer>'+source+'</footer>');
  const get=q=>root.querySelector(q),input=get('input'),out=get('.list94'),msg=get('.status94'),geo=get('[data-f94=geo]'),stop=get('[data-f94=stop]');
  stop.hidden=true;
  const view=mapView(get('.map94'),get('.mapFail94'),i);
  let db=null,busRows=null,user=null,watch=null,token=0,limit=10,dead=false,err='',indexKey='',getting=false;
  const normal=geo.innerHTML;
  const show=force=>{
   if(dead||!root.isConnected)return;
   const q=input?.value.trim()||'';
   const rows=user?(bus?busRows&&nearestStops(busRows,user.xy,i):db&&nearestWifi(db,i,user.xy)):
    q&&db?group(PJNearby92.search(db,q),i):null;
   msg.textContent=err||(getting?w('getting'):user?'GPS ±'+user.acc+' m · '+s('distance'):'');
   if(!rows){
    out.innerHTML=(q||user)?w('loading'):'';
    if(!user)view.off();
    return
   }
   const page=rows.slice(0,limit);
   const fingerprint=JSON.stringify(page);
   if(!force&&indexKey===fingerprint)return;
   indexKey=fingerprint;
   const active=out.contains(document.activeElement)?[...out.querySelectorAll('a')].indexOf(document.activeElement):-1;
   out.innerHTML=page.map((row,n)=>{
    const dest=row.xy?'https://map.kakao.com/link/to/'+encodeURIComponent(row.ko)+','+key(row.xy):'https://map.kakao.com/link/search/'+encodeURIComponent(row.addr||row.ko);
    const label=(!row.xy||n>=3?'':'<span class="badge94">'+(n+1)+'</span>')+escape(row.name);
    const info=row.next?w('next')+' · <span lang="ko">'+escape(row.next)+'</span>':'';
    const meta=[row.d!=null?'≈ '+pretty(row.d):'',row.id?'#'+row.id:(!row.xy?'':w(row.ap?'ap':'approx'))].filter(Boolean).join(' · ');
    const ko=row.id||row.name!==row.ko?row.ko:'';
    const addr=[ko!==row.name?ko:'',row.addr].filter(Boolean).join(' · ');
    return '<section><div class="title94">'+anchor(dest,label)+'</div>'+(meta?'<b>'+meta+'</b>':'')+
     (addr?'<small lang="ko">'+escape(addr)+'</small>':'')+(info?'<small>'+info+'</small>':'')+
     (row.id?anchor('https://bus.jeju.go.kr/search/station?searchText='+row.id+'&lang='+['ko','en','en','jp','ch','ch','en','en','en'][i],w('eta')):'')+'</section>'
   }).join('')+(rows.length>limit?button('more',w('more')+' ('+(rows.length-limit)+')'):'')||
    '<p>'+w(user?'missing':'empty')+'</p>';
   if(active>=0)out.querySelectorAll('a')[active]?.focus({preventScroll:true});
   view.paint(page,user,force)
  };
  function cancel(){
   token++;getting=false;
   if(watch!==null)navigator.geolocation.clearWatch(watch);
   watch=null;user=null;stop.hidden=true;geo.innerHTML=normal;err='';indexKey='';view.off()
  }
  const fail=k=>{cancel();err=w(k);show(true)};
  async function load(){
   const rows=await (bus?getStops():PJNearby92.wifi());
   if(dead)return;
   if(!rows||bus&&!rows.length){fail('error');out.innerHTML=button('reload',s('retry'));return}
   if(bus)busRows=rows;else db=rows;
   if(err===w('error'))err='';
   show(true)
  }
  const locate=()=>{
   if(user){show(true);return}
   cancel();const seq=token;
   if(input)input.value='';
   const active=()=>!dead&&seq===token&&root.isConnected;
   stop.hidden=false;getting=true;show(true);
   if(bus&&!busRows||!bus&&!db)load();
   try{
    const id=navigator.geolocation.watchPosition(pos=>{
     if(!active())return;
     const p=position(pos);
     if(!good(p)||p.acc>2000)return fail('unavailable');
     if(!jeju(p.xy))return fail('outside');
     const first=!user;user=p;getting=false;err='';
     if(first)geo.innerHTML=icon+w('current');
     show(first)
    },e=>{if(active())fail(e.code===1?'denied':'unavailable')},geoOptions);
    if(active())watch=id;else navigator.geolocation.clearWatch(id)
   }catch{fail('unavailable')}
  };
  if(input)input.oninput=()=>{
   if(watch!==null||getting)cancel();
   limit=10;err='';if(!db)load();show(true)
  };
  root.onclick=e=>{
   const act=e.target.closest('button')?.dataset.f94;
   if(act==='geo')locate();
   if(act==='stop'){cancel();show(true)}
   if(act==='more'){limit+=10;show(true)}
   if(act==='reload')load()
  };
  const hide=()=>{if(document.hidden&&(watch!==null||user||getting)){cancel();show(true)}};
  const leave=e=>{if(e.persisted){cancel();show(true)}else dispose()};
  const dispose=()=>{
   dead=true;cancel();observer.disconnect();
   document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',leave)
  };
  const observer=new MutationObserver(()=>{if(!root.isConnected)dispose()});
  observer.observe(root.closest('#ov')||document.body,{childList:true,subtree:true});
  document.addEventListener('visibilitychange',hide);window.addEventListener('pagehide',leave);
  if(bus){
   const search=root.nextElementSibling;
   const manual=()=>{if(user||getting){cancel();show(true)}};
   search?.addEventListener('input',manual);
   search?.addEventListener('click',e=>{if(e.target.closest('[data-bus]'))manual()})
  }else load();
  return dispose
 }
 return {word,guide,nearestWifi,nearestStops,group,locationText,emergency,mount}
})();
