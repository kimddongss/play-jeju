// UI strings follow the same locale order as places.js. State belongs to a single trip.
const PJTrips93=(()=>{
 const strings={
 saveHint:"장소에서 ‘저장’을 누르면 여기에 모여요.|Tap Save on a place to keep it here.|กดบันทึกในหน้าสถานที่เพื่อเก็บไว้ที่นี่|場所の詳細で保存すると、ここに表示されます。|在地点页面点“收藏”，即可在这里查看。|在地點頁面按「收藏」，就能在這裡查看。|Nhấn Lưu trên trang địa điểm để xem ở đây.|Pulsa Guardar en un lugar para verlo aquí.|Enregistrez un lieu pour le retrouver ici.",
 optional:"시간은 나중에 입력해도 돼요. 비워 두면 도착 11:00, 출발 19:00로 계산해요.|Times are optional. Blank fields use 11:00 for arrival and 19:00 for departure.|ระบุเวลาทีหลังได้ หากเว้นว่างจะใช้เวลาถึง 11:00 และออก 19:00|時刻は後で入力できます。未入力なら到着11:00、出発19:00で計算します。|时间可稍后填写。留空时按11:00到达、19:00出发计算。|時間可稍後填寫。空白時以11:00抵達、19:00出發計算。|Có thể nhập giờ sau. Nếu để trống, giờ đến là 11:00 và giờ đi là 19:00.|Puedes indicar las horas después. Si se dejan en blanco, se usan las 11:00 de llegada y las 19:00 de salida.|Horaires facultatifs. Par défaut, arrivée à 11 h et départ à 19 h.",

 invalid:"도착·출발 시각을 다시 확인해 주세요. 공항 이동 시간도 필요해요.|Check both times and allow time to return to the airport.|ตรวจสอบเวลาและเผื่อเวลาไปสนามบิน|到着・出発時刻と空港への移動時間をご確認ください。|请确认时间并预留去机场的时间。|請確認時間並預留去機場的時間。|Kiểm tra giờ và dành thời gian ra sân bay.|Revisa los horarios y deja tiempo para ir al aeropuerto.|Vérifiez les horaires et prévoyez le trajet vers l’aéroport.",
 conflict:"보관 시간이 부족해요. 마감 시각이나 보관 방법을 바꿔 주세요.|Not enough time. Check the deadline or change your luggage plan.|เวลาไม่พอ ตรวจสอบเวลาหรือเปลี่ยนวิธีฝากกระเป๋า|時間が足りません。締切か荷物の預け方を確認してください。|时间不够，请检查截止时间或更改寄存方式。|時間不足，請檢查截止時間或更改寄存方式。|Không đủ thời gian. Hãy kiểm tra giờ hoặc đổi cách giữ đồ.|Falta tiempo. Revisa la hora o cambia la consigna.|Temps insuffisant. Vérifiez l’heure ou changez de consigne.",
 cancel:"취소됨|Cancelled|ยกเลิกแล้ว|キャンセル済み|已取消|已取消|Đã hủy|Cancelado|Annulé",
 saved:"선택한 여행|Current trip|ทริปที่เลือก|選択中の旅|当前行程|目前行程|Chuyến đi hiện tại|Viaje actual|Voyage en cours",
 size0:"보통|Normal|ปกติ|標準|标准|標準|Thường|Normal|Normal",
 size1:"크게|Large|ใหญ่|大|大|大|Lớn|Grande|Grand",
 size2:"아주 크게|Largest|ใหญ่มาก|特大|特大|特大|Rất lớn|Muy grande|Très grand",
 trip:"내 여행|My trips|ทริปของฉัน|旅の記録|我的旅行|我的旅行|Chuyến đi|Mis viajes|Mes voyages",
 newTrip:"새 여행 만들기|Plan a new trip|สร้างทริปใหม่|旅を作る|新建行程|新增行程|Tạo chuyến đi|Crear viaje|Créer un voyage",
 when:"언제 제주에 오세요?|When will you visit Jeju?|จะมาเชจูเมื่อไร|いつ済州に来ますか？|何时来济州？|何時來濟州？|Khi nào bạn đến Jeju?|¿Cuándo vienes a Jeju?|Quand venez-vous à Jeju ?",
 people:"여행 날짜와 인원|Dates and guests|วันที่และผู้เดินทาง|日付と人数|日期和人数|日期與人數|Ngày và số khách|Fechas y viajeros|Dates et voyageurs",
 adults:"어른|Adults|ผู้ใหญ่|大人|成人|成人|Người lớn|Adultos|Adultes",
 kids:"어린이|Children|เด็ก|子ども|儿童|兒童|Trẻ em|Niños|Enfants",
 past:"지난 여행과 후기|Past trips & reviews|ทริปที่ผ่านมาและรีวิว|過去の旅と感想|过往旅行与点评|過往旅行與評價|Chuyến đi và đánh giá trước|Viajes y reseñas|Voyages et avis",
 keep:"이 기기에 저장돼요. 이전 여행은 그대로 남아요.|Saved on this device. Previous trips are kept.|บันทึกในเครื่อง ทริปเดิมยังอยู่|この端末に保存。前の旅も残ります。|保存在本设备，保留之前的旅行。|儲存於此裝置，保留之前的旅行。|Lưu trên thiết bị và giữ các chuyến cũ.|Se guarda aquí sin borrar viajes anteriores.|Enregistré ici sans effacer les voyages précédents.",
 same:"당일 여행은 같은 날을 두 번 선택해요. 최대 14일|Tap twice for a day trip. Up to 14 days.|ทริปวันเดียวแตะวันเดิมสองครั้ง สูงสุด 14 วัน|日帰りは同じ日を2回選択。最長14日|当日往返请点同一天两次，最长14天|當日來回請點同一天兩次，最長14天|Đi trong ngày chọn hai lần. Tối đa 14 ngày.|Para un día, pulsa dos veces. Máx. 14 días.|Pour une journée, touchez deux fois. 14 jours max.",
 style:"이번 여행은 어떻게 즐길까요?|What sounds good this time?|ทริปนี้อยากทำอะไร|今回はどんな旅にしますか？|这次想怎么玩？|這次想怎麼玩？|Bạn muốn trải nghiệm gì?|¿Qué te apetece hacer?|Que souhaitez-vous faire ?",
 less:"걷는 구간은 짧게|Shorter walks|เดินระยะสั้น|歩く距離を短く|少走路|少走路|Đi bộ ít hơn|Caminar menos|Marcher moins",
 none:"선택 없이 시작|Start without preferences|เริ่มโดยไม่เลือก|選ばずに開始|跳过选择|略過選擇|Bắt đầu không chọn|Empezar sin elegir|Continuer sans choisir",
 apply:"선택한 취향으로 시작|Use these preferences|ใช้สิ่งที่เลือก|好みを反映して開始|使用所选偏好|使用所選偏好|Dùng lựa chọn này|Usar preferencias|Appliquer ces choix",
 confirm:"일정 시작|Start trip|เริ่มทริป|旅を始める|开始行程|開始行程|Bắt đầu|Empezar|Commencer",
 empty:"저장한 여행이 아직 없어요|No saved trips yet|ยังไม่มีทริป|保存した旅はありません|暂无记录|尚無紀錄|Chưa có chuyến đi|Sin viajes guardados|Aucun voyage enregistré",
 reopen:"이 여행 열기|Open this trip|เปิดทริปนี้|この旅を開く|打开行程|開啟行程|Mở chuyến đi|Abrir este viaje|Ouvrir ce voyage",
 use:"취향 골라 새 여행 만들기|Choose preferences for a new trip|เลือกความชอบสำหรับทริปใหม่|好みを選んで新しい旅へ|选择偏好开始新行程|選擇偏好開始新行程|Chọn sở thích cho chuyến mới|Elegir gustos para otro viaje|Choisir les envies à reprendre",
 device:"이 기기의 여행|Trips on this device|ทริปในเครื่องนี้|この端末の旅|本机行程|本機行程|Chuyến trên thiết bị|Viajes de este dispositivo|Voyages sur cet appareil",
 later:"시각은 예상이에요. 항공편 또는 시간을 확인해 주세요.|Times are estimates. Check your flight or enter your times.|เวลาโดยประมาณ โปรดตรวจเที่ยวบินหรือใส่เวลา|仮の時刻です。便または時刻を確認してください。|时间为估算，请确认航班或时间。|時間為估算，請確認航班或時間。|Giờ dự kiến. Hãy kiểm tra chuyến bay hoặc giờ.|Horas estimadas. Confirma los vuelos u horarios.|Horaires estimés. Vérifiez les vols ou les heures.",
 bus:"버스정류장|Bus stops|ป้ายรถเมล์|バス停|公交站|公車站|Trạm xe buýt|Paradas de bus|Arrêts de bus",
 sos:"응급 도움|Emergency|ฉุกเฉิน|緊急連絡|紧急求助|緊急求助|Khẩn cấp|Emergencias|Urgences",
 font:"글자 크기|Text size|ขนาดตัวอักษร|文字サイズ|字体大小|文字大小|Cỡ chữ|Tamaño del texto|Taille du texte",
 deadline:"수령 마감|Pickup deadline|เวลาปิดรับกระเป๋า|受取期限|最晚取件|最晚取件|Hạn lấy hành lý|Límite de recogida|Heure limite de retrait",
 check:"마감 미확인 · 보관처에 확인하세요|Check the pickup deadline with the provider|โปรดสอบถามเวลารับกระเป๋า|受取期限を預け先に確認してください|请向寄存处确认截止时间|請向寄存處確認截止時間|Hỏi nơi giữ hành lý về giờ chót|Consulta el límite de recogida|Vérifiez l’heure limite au dépôt",
 pickup:"짐 찾기|Pick up bags|รับกระเป๋า|荷物を受取る|取行李|取行李|Lấy hành lý|Recoger equipaje|Retirer les bagages",
 cutoff:"확인한 마감 시각 입력|Enter the verified deadline|ใส่เวลาที่ตรวจสอบแล้ว|確認済みの期限を入力|输入已确认的时间|輸入已確認的時間|Nhập giờ đã xác nhận|Escribe la hora confirmada|Saisir la limite confirmée",
 mark:"예약 상태 보기|Check request status|ตรวจสถานะ|申込状況|查看预约状态|查看預約狀態|Xem trạng thái|Ver solicitud|Voir la demande",
 sent:"전달한 질문 · 답변은 채팅에서 확인하세요|Question sent · Check chat for the reply|คำถามที่ส่ง · ดูคำตอบในแชต|送信した質問 · チャットで返信を確認|已发问题 · 在聊天查看回复|已送出問題 · 在聊天查看回覆|Câu hỏi đã gửi · Xem trò chuyện|Consulta enviada · Ver chat|Question envoyée · Voir la discussion",
 seat:"의자에 앉아서 참여할 수 있나요?|Can I participate seated?|นั่งเก้าอี้ทำกิจกรรมได้ไหม|椅子に座って参加できますか？|可以坐在椅子上参加吗？|可以坐著參加嗎？|Tôi có thể ngồi ghế không?|¿Puedo participar sentado?|Puis-je participer assis ?",
 before:"도착 목표|Arrive by|ควรถึงก่อน|到着目安|建议到达|建議到達|Nên đến trước|Llegar antes de|Arriver avant",
 question:"지난 취향과 후기 중 이번에도 원하는 걸 고르세요.|Which interests from this trip and your reviews would you like to keep?|เลือกความชอบจากรีวิวของคุณ|感想から好みを選択|从点评中选择偏好|從評價中選擇偏好|Chọn từ đánh giá của bạn|Elige gustos de tus reseñas|Choisissez à partir de vos avis",
 market:"원도심 골목 산책|Old town stroll|เดินเมืองเก่า|旧市街さんぽ|漫步老城|漫步老城|Dạo phố cổ|Paseo por el casco antiguo|Balade en vieille ville",
 craft:"제주 마을 공방|Village workshops|เวิร์กช็อปในหมู่บ้าน|村の工房|乡村工坊|村落工坊|Xưởng thủ công|Talleres locales|Ateliers du village",
 morning:"귤밭 마을의 아침|Morning in a citrus village|เช้าในสวนส้ม|みかんの里の朝|橘园村的清晨|橘園村的清晨|Buổi sớm ở làng quýt|Mañana entre mandarinos|Matin parmi les mandariniers",
 demo:"저장된 요청이 없어요|No saved requests|ยังไม่มีคำขอ|申込はありません|没有预约请求|沒有預約請求|Chưa có yêu cầu|Sin solicitudes|Aucune demande"
 };
 const word=(key,lang)=>strings[key].split('|')[lang];
 const allowed=new Set(['sea','walk','make','ride','show','cafe','photo','less']);
 const clean=a=>Array.isArray(a)?[...new Set(a.filter(k=>allowed.has(k)))]:[];
 const list=()=>{try{const a=JSON.parse(localStorage.getItem('pj-trips93'));return Array.isArray(a)?a.filter(v=>typeof v?.me?.trip?.id93==='string'&&/^[\w-]{1,80}$/.test(v.me.trip.id93)&&['a','d'].every(k=>/^\d{4}-\d\d-\d\d$/.test(v.me.trip[k])&&Number.isFinite(Date.parse(v.me.trip[k])))&&Number.isInteger(v.me.n)&&v.me.n>0&&v.me.n<=10&&v.days&&typeof v.days==='object'):[]}catch{return []}};
 function calendar(d,lang,today,plus,days,locale){
  const m=d.month,first=m+'-01',count=new Date(Date.parse(first)).getUTCDay(),end=plus(today,365);
  const fmt=(str,o)=>new Intl.DateTimeFormat(locale,{...o,timeZone:'UTC'}).format(new Date(str+'T00:00Z'));
  let html='<div class="month93"><button type="button" data-p93="prev" '+(m<=today.slice(0,7)?'disabled':'')+' aria-label="−1">‹</button><b>'+fmt(first,{year:'numeric',month:'long'})+'</b><button type="button" data-p93="next" '+(m>=end.slice(0,7)?'disabled':'')+' aria-label="+1">›</button></div><div class="cal93">';
  for(let j=0;j<7;j++)html+='<small>'+fmt(plus('2026-12-20',j),{weekday:'narrow'})+'</small>';
  html+='<span></span>'.repeat(count);
  for(let i=0;i<31;i++){
   const date=plus(first,i);if(!date.startsWith(m))break;
   const sel=date===d.a||date===d.d,mid=date>d.a&&date<d.d;
   html+='<button type="button" data-p93="day" data-val="'+date+'" aria-label="'+date+'" aria-pressed="'+sel+'" class="'+(mid?'mid':'')+'" '+(date<today||date>end?'disabled':'')+'>'+(i+1)+'</button>'
  }
  return html+'</div><small>'+word('same',lang)+'</small>'
 }
 return {word,clean,list,calendar}
})();
