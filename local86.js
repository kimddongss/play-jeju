
// Shared by the two clients of the same-browser demo. Never edit a public directory listing.
window.PJLocal86=(()=>{
 const words={
 "area": [
  "이 동네에서 더 즐기기",
  "Explore this neighborhood",
  "เที่ยวต่อในย่านนี้",
  "このエリアでもう一歩",
  "逛逛这个街区",
  "逛逛這個街區",
  "Khám phá quanh đây",
  "Explora el barrio",
  "Découvrir le quartier"
 ],
 "before": [
  "체험 전",
  "Before",
  "ก่อนกิจกรรม",
  "体験前",
  "体验前",
  "體驗前",
  "Trước trải nghiệm",
  "Antes",
  "Avant"
 ],
 "after": [
  "체험 후",
  "After",
  "หลังกิจกรรม",
  "体験後",
  "体验后",
  "體驗後",
  "Sau trải nghiệm",
  "Después",
  "Après"
 ],
 "pair": [
  "함께 일정 짜기",
  "Plan together",
  "จัดทริปด้วยกัน",
  "まとめて予定を組む",
  "一起安排行程",
  "一起安排行程",
  "Lên lịch cùng nhau",
  "Planificar juntos",
  "Planifier ensemble"
 ],
 "side": [
  "전후에 들를 곳",
  "Stops before & after",
  "แวะก่อนหรือหลัง",
  "前後の立ち寄り先",
  "前后顺路去处",
  "前後順路去處",
  "Ghé trước hoặc sau",
  "Paradas cercanas",
  "Étapes à proximité"
 ],
 "meal": [
  "식사",
  "Meal",
  "อาหาร",
  "食事",
  "用餐",
  "用餐",
  "Bữa ăn",
  "Comida",
  "Repas"
 ],
 "cafe": [
  "카페",
  "Café",
  "คาเฟ่",
  "カフェ",
  "咖啡馆",
  "咖啡廳",
  "Cà phê",
  "Café",
  "Café"
 ],
 "play": [
  "체험",
  "Activity",
  "กิจกรรม",
  "体験",
  "体验",
  "體驗",
  "Trải nghiệm",
  "Actividad",
  "Activité"
 ],
 "shop": [
  "동네 가게",
  "Local stops",
  "ร้านในย่าน",
  "地元のお店",
  "社区店铺",
  "社區店家",
  "Cửa hàng",
  "Negocios",
  "Adresses"
 ],
 "near": [
  "체험과 함께 들러요",
  "Pair with an activity",
  "แวะคู่กับกิจกรรม",
  "体験と一緒に",
  "搭配当地体验",
  "搭配在地體驗",
  "Kết hợp trải nghiệm",
  "Combina con una actividad",
  "À associer à une activité"
 ],
 "stay": [
  "숙소에서 가까운 체험",
  "Activities near your stay",
  "กิจกรรมใกล้ที่พัก",
  "宿の近くで体験",
  "住处附近的体验",
  "住宿附近的體驗",
  "Trải nghiệm gần chỗ ở",
  "Actividades cerca de ti",
  "Activités près du logement"
 ],
 "choose": [
  "시간에 맞는 곳 보기",
  "See stops that fit",
  "ดูที่ที่ไปได้ทัน",
  "時間に合う場所",
  "查看顺路地点",
  "查看順路地點",
  "Xem nơi phù hợp",
  "Ver opciones",
  "Voir les suggestions"
 ],
 "empty": [
  "이 시간에 다녀올 곳이 없어요. 다른 날짜나 시각을 선택해 보세요.",
  "No stops fit. Try another day or time.",
  "ไม่มีที่ที่ไปได้ทัน ลองเปลี่ยนวันหรือเวลา",
  "別の日時をお試しください。",
  "时间不够，请换个日期或时间。",
  "時間不足，請更改日期或時間。",
  "Hãy thử ngày hoặc giờ khác.",
  "Prueba con otra fecha u hora.",
  "Essayez un autre jour ou horaire."
 ],
 "match": [
  "가까운 순 · 예상 이동 시간",
  "Nearby · estimated travel",
  "ใกล้ก่อน · เวลาโดยประมาณ",
  "近い順・移動時間の目安",
  "按距离 · 预计路程",
  "依距離 · 預計車程",
  "Gần nhất · thời gian dự kiến",
  "Cerca · trayecto estimado",
  "À proximité · trajet estimé"
 ],
 "by": [
  "운영자의 동네 추천",
  "Host picks",
  "เจ้าบ้านแนะนำ",
  "地元のおすすめ",
  "主理人推荐",
  "主理人推薦",
  "Chủ nhà gợi ý",
  "Consejos locales",
  "Conseils de l’hôte"
 ],
 "demo": [
  "시연 예시",
  "Demo",
  "ตัวอย่าง",
  "デモ",
  "演示",
  "示範",
  "Ví dụ",
  "Ejemplo",
  "Démo"
 ],
 "host": [
  "이 체험을 만드는 사람",
  "Meet the host",
  "รู้จักผู้จัด",
  "主催者の紹介",
  "认识体验主理人",
  "認識體驗主理人",
  "Gặp người tổ chức",
  "Conoce al anfitrión",
  "Votre hôte"
 ],
 "maker": [
  "가게 이야기",
  "Meet the owner",
  "เรื่องราวของร้าน",
  "お店の紹介",
  "店铺故事",
  "店家故事",
  "Chuyện của quán",
  "Historia del local",
  "L’histoire de l’adresse"
 ],
 "languages": [
  "현장 진행 언어",
  "Languages on site",
  "ภาษาที่ใช้จริง",
  "現地対応言語",
  "现场语言",
  "現場語言",
  "Ngôn ngữ tại chỗ",
  "Idiomas in situ",
  "Langues sur place"
 ],
 "since": [
  "활동 시작",
  "Since",
  "เริ่มเมื่อ",
  "活動開始",
  "开始年份",
  "開始年份",
  "Từ năm",
  "Desde",
  "Depuis"
 ],
 "origin": [
  "제주산 재료 · 매장 제공 정보",
  "Jeju ingredients · listed by shop",
  "วัตถุดิบเชจู · ข้อมูลจากร้าน",
  "済州産食材・店舗情報",
  "济州食材 · 店家提供",
  "濟州食材 · 店家提供",
  "Nguyên liệu Jeju · theo quán",
  "Ingredientes de Jeju · según el local",
  "Produits de Jeju · déclarés par le commerce"
 ],
 "prep": [
  "준비물과 참여 조건",
  "What to bring & requirements",
  "สิ่งที่ต้องเตรียมและเงื่อนไข",
  "持ち物と参加条件",
  "准备及参与条件",
  "準備及參與條件",
  "Chuẩn bị và điều kiện",
  "Requisitos y material",
  "Matériel et conditions"
 ],
 "guide": [
  "현장 안내 · 운영자 제공",
  "Host instructions",
  "คำแนะนำจากผู้จัด",
  "主催者の案内",
  "现场须知 · 主办方提供",
  "現場須知 · 主辦方提供",
  "Hướng dẫn từ chủ cơ sở",
  "Indicaciones del anfitrión",
  "Consignes de l’hôte"
 ],
 "joint": [
  "함께 만든 동네 코스",
  "Community itinerary",
  "เส้นทางร่วมของคนในย่าน",
  "地元の共同コース",
  "社区合作路线",
  "社區合作路線",
  "Lộ trình hợp tác",
  "Ruta en colaboración",
  "Parcours en partenariat"
 ],
 "ad": [
  "광고·제휴",
  "Paid partnership",
  "โฆษณา/พันธมิตร",
  "広告・提携",
  "广告合作",
  "廣告合作",
  "Quảng cáo",
  "Patrocinado",
  "Partenariat rémunéré"
 ],
 "ai": [
  "AI 번역",
  "AI translation",
  "แปลด้วย AI",
  "AI翻訳",
  "AI翻译",
  "AI翻譯",
  "AI dịch",
  "Traducción IA",
  "Traduction IA"
 ],
 "original": [
  "원문 보기",
  "Original",
  "ต้นฉบับ",
  "原文",
  "原文",
  "原文",
  "Bản gốc",
  "Original",
  "Original"
 ],
 "retry": [
  "원문 · 번역 다시 시도",
  "Original · retry translation",
  "ต้นฉบับ · แปลอีกครั้ง",
  "原文・再翻訳",
  "原文 · 重试翻译",
  "原文 · 重試翻譯",
  "Bản gốc · dịch lại",
  "Original · traducir de nuevo",
  "Original · réessayer"
 ],
 "care": [
  "이곳에서 함께 지켜요",
  "Be a good guest",
  "ใส่ใจชุมชน",
  "地域への思いやり",
  "一起爱护这里",
  "一起愛護這裡",
  "Tôn trọng nơi đây",
  "Cuida el lugar",
  "Respectons les lieux"
 ],
 "sea": [
  "바다에서 쓴 물품과 쓰레기는 모두 되가져와요.",
  "Bring everything back to shore, including rubbish.",
  "นำสิ่งของและขยะกลับขึ้นฝั่ง",
  "海に持ち込んだ物とごみは持ち帰りましょう。",
  "把物品和垃圾带回岸上。",
  "把物品和垃圾帶回岸上。",
  "Mang đồ và rác trở lại bờ.",
  "Lleva tus cosas y residuos a tierra.",
  "Rapportez vos affaires et vos déchets à terre."
 ],
 "farm": [
  "농작물은 농장 안내에 따라 수확해요.",
  "Pick produce only as the farmer directs.",
  "เก็บผลผลิตตามที่เจ้าของสวนแนะนำ",
  "農園の案内に従って収穫しましょう。",
  "按农场指引采摘。",
  "按農場指引採摘。",
  "Thu hoạch theo hướng dẫn của chủ vườn.",
  "Sigue las indicaciones del agricultor.",
  "Suivez les indications de la ferme pour la récolte."
 ],
 "path": [
  "정해진 길을 따라 걷고 식물은 제자리에 두세요.",
  "Stay on the trail and leave plants in place.",
  "เดินตามเส้นทางและไม่เก็บพืช",
  "道を外れず、植物はそのままに。",
  "沿指定路线行走，请勿采摘。",
  "沿指定路線行走，請勿採摘。",
  "Đi đúng đường và không hái cây.",
  "Sigue el sendero y respeta las plantas.",
  "Restez sur les sentiers et préservez les plantes."
 ],
 "photo": [
  "일하는 주민을 촬영하기 전에 먼저 허락을 구해요.",
  "Ask permission before photographing people at work.",
  "ขออนุญาตก่อนถ่ายภาพคนทำงาน",
  "働いている方の撮影は許可を得てから。",
  "拍摄工作中的居民前请先征得同意。",
  "拍攝工作中的居民前請先徵得同意。",
  "Xin phép trước khi chụp người đang làm việc.",
  "Pide permiso antes de fotografiar a quien trabaja.",
  "Demandez avant de photographier les personnes au travail."
 ],
 "quiet": [
  "주택가를 지날 때는 목소리를 낮춰 주세요.",
  "Keep voices low on residential streets.",
  "ลดเสียงในเขตที่พักอาศัย",
  "住宅街では静かに。",
  "在住宅区请轻声交谈。",
  "住宅區請降低音量。",
  "Nói khẽ trong khu dân cư.",
  "Habla bajo en zonas residenciales.",
  "Parlez doucement dans les quartiers résidentiels."
 ],
 "ask": [
  "운영자에게 물어보기",
  "Ask the host",
  "ถามผู้จัด",
  "主催者に質問",
  "咨询主理人",
  "詢問主理人",
  "Hỏi chủ cơ sở",
  "Preguntar al anfitrión",
  "Contacter l’hôte"
 ],
 "req": [
  "예약할 때 함께 물어보기",
  "Ask with your request",
  "ถามพร้อมจอง",
  "予約時に質問する",
  "预订时询问",
  "預訂時詢問",
  "Hỏi khi đặt chỗ",
  "Preguntar al reservar",
  "Question à la réservation"
 ],
 "rookie": [
  "처음인데 참여할 수 있나요?",
  "Can beginners join?",
  "มือใหม่เข้าร่วมได้ไหม",
  "初心者も参加できますか？",
  "新手可以参加吗？",
  "新手可以參加嗎？",
  "Người mới tham gia được không?",
  "¿Pueden participar principiantes?",
  "Les débutants peuvent-ils participer ?"
 ],
 "gear": [
  "무엇을 준비해야 하나요?",
  "What should I bring?",
  "ต้องเตรียมอะไรบ้าง",
  "持ち物は何ですか？",
  "需要带什么？",
  "需要帶什麼？",
  "Tôi cần mang gì?",
  "¿Qué debo llevar?",
  "Que faut-il apporter ?"
 ],
 "lang": [
  "어떤 언어로 안내하나요?",
  "Which languages do you speak?",
  "มีบริการภาษาอะไรบ้าง",
  "対応言語は何ですか？",
  "提供哪些语言的讲解？",
  "提供哪些語言的講解？",
  "Có hướng dẫn bằng ngôn ngữ nào?",
  "¿En qué idiomas se realiza?",
  "Quelles langues parlez-vous ?"
 ],
 "local": [
  "제주산 재료를 쓴 메뉴가 있나요?",
  "Which dishes use Jeju ingredients?",
  "มีเมนูที่ใช้วัตถุดิบเชจูไหม",
  "済州産の食材を使ったメニューはありますか？",
  "哪些菜用了济州食材？",
  "哪些菜用了濟州食材？",
  "Món nào dùng nguyên liệu Jeju?",
  "¿Qué platos usan ingredientes de Jeju?",
  "Quels plats utilisent des produits de Jeju ?"
 ],
 "slots": [
  "남은 자리",
  "Spots left",
  "ที่ว่าง",
  "残り枠",
  "剩余名额",
  "剩餘名額",
  "Chỗ còn lại",
  "Plazas libres",
  "Places libres"
 ],
 "trail": [
  "나의 제주 발자취",
  "My Jeju story",
  "บันทึกเชจูของฉัน",
  "私の済州の記録",
  "我的济州足迹",
  "我的濟州足跡",
  "Dấu chân Jeju",
  "Mi viaje a Jeju",
  "Mon carnet de Jeju"
 ],
 "visited": [
  "다녀왔어요",
  "I visited",
  "ไปมาแล้ว",
  "訪問済み",
  "我去过",
  "我去過",
  "Đã ghé",
  "He visitado",
  "J’y suis allé"
 ],
 "undo": [
  "방문 기록 취소",
  "Undo visit",
  "ลบการเยี่ยมชม",
  "訪問を取り消す",
  "撤销到访",
  "取消造訪",
  "Hủy lượt ghé",
  "Deshacer visita",
  "Annuler la visite"
 ],
 "counted": [
  "내가 다녀왔다고 표시한 곳만 모아요.",
  "Only places you mark as visited count.",
  "นับเฉพาะที่ที่คุณยืนยันว่าไปมาแล้ว",
  "訪問済みとした場所だけを集計します。",
  "仅统计自己标记去过的地点。",
  "僅統計自己標記去過的地點。",
  "Chỉ tính nơi bạn xác nhận đã ghé.",
  "Solo se cuentan las visitas que marques.",
  "Seuls les lieux marqués comme visités sont comptés."
 ],
 "hood": [
  "동네",
  "Areas",
  "ย่าน",
  "エリア",
  "区域",
  "地區",
  "Khu vực",
  "Barrios",
  "Quartiers"
 ],
 "spots": [
  "방문한 곳",
  "Places",
  "สถานที่",
  "訪問先",
  "到访地点",
  "造訪地點",
  "Địa điểm",
  "Lugares",
  "Lieux"
 ],
 "culture": [
  "문화 체험",
  "Culture",
  "วัฒนธรรม",
  "文化体験",
  "文化",
  "文化",
  "Văn hóa",
  "Cultura",
  "Culture"
 ],
 "save": [
  "기록 저장",
  "Save record",
  "บันทึก",
  "記録を保存",
  "保存记录",
  "儲存紀錄",
  "Lưu",
  "Guardar",
  "Enregistrer"
 ],
 "share": [
  "발자취 공유",
  "Share story",
  "แชร์บันทึก",
  "記録を共有",
  "分享足迹",
  "分享足跡",
  "Chia sẻ",
  "Compartir",
  "Partager"
 ],
 "review": [
  "방문 후기",
  "Visit review",
  "รีวิวการเยี่ยมชม",
  "訪問レビュー",
  "到访评价",
  "造訪評價",
  "Đánh giá",
  "Reseña",
  "Avis"
 ],
 "note": [
  "개인정보 없이 적어 주세요. 매장 화면에 공유하고 AI로 번역해요.",
  "No personal details. Shared with the shop and translated by AI.",
  "ไม่ใส่ข้อมูลส่วนบุคคล ส่งให้ร้านและแปลด้วย AI",
  "個人情報は書かないでください。店舗に共有しAIで翻訳します。",
  "请勿填写个人信息。与店家共享并用AI翻译。",
  "請勿填寫個資。與店家分享並以AI翻譯。",
  "Không ghi thông tin cá nhân. Chia sẻ với cửa hàng và dịch bằng AI.",
  "Sin datos personales. Se comparte con el local y se traduce con IA.",
  "Sans données personnelles. Partagé avec le commerce et traduit par IA."
 ],
 "reply": [
  "매장 답글",
  "Host reply",
  "คำตอบจากร้าน",
  "店舗の返信",
  "店家回复",
  "店家回覆",
  "Trả lời",
  "Respuesta",
  "Réponse"
 ],
 "post": [
  "후기 남기기",
  "Post review",
  "ส่งรีวิว",
  "投稿",
  "提交评价",
  "送出評價",
  "Gửi đánh giá",
  "Publicar",
  "Publier"
 ],
 "region": [
  "출발 국가·지역 (통계용 · 선택)",
  "Share home region for statistics (optional)",
  "แชร์ภูมิภาคเพื่อสถิติ (ไม่บังคับ)",
  "出身地域の統計に協力（任意）",
  "分享来源地区用于统计（可选）",
  "分享來源地區供統計（選填）",
  "Chia sẻ nơi cư trú để thống kê (tùy chọn)",
  "Compartir origen para estadísticas (opcional)",
  "Partager ma région pour les statistiques (facultatif)"
 ],
 "private": [
  "공유 안 함",
  "Do not share",
  "ไม่แชร์",
  "共有しない",
  "不分享",
  "不分享",
  "Không chia sẻ",
  "No compartir",
  "Ne pas partager"
 ],
 "other": [
  "기타",
  "Other",
  "อื่น ๆ",
  "その他",
  "其他",
  "其他",
  "Khác",
  "Otro",
  "Autre"
 ],
 "source": [
  "정보 출처",
  "Source",
  "แหล่งข้อมูล",
  "情報元",
  "来源",
  "來源",
  "Nguồn",
  "Fuente",
  "Source"
 ],
 "provided": [
  "현장 언어와 참가 조건은 운영자에게 확인해 주세요.",
  "Check language and participation requirements with the host.",
  "สอบถามภาษาและเงื่อนไขกับผู้จัด",
  "対応言語と参加条件は主催者にご確認ください。",
  "请向主办方确认语言和参与条件。",
  "請向主辦方確認語言和參與條件。",
  "Hỏi chủ cơ sở về ngôn ngữ và điều kiện.",
  "Consulta los idiomas y requisitos con el anfitrión.",
  "Confirmez les langues et conditions auprès de l’hôte."
 ],
 "group": [
  "지역 체험 모아보기",
  "Local activities",
  "กิจกรรมท้องถิ่น",
  "地元の体験",
  "本地体验",
  "在地體驗",
  "Trải nghiệm địa phương",
  "Experiencias locales",
  "Activités locales"
 ],
 "learn": [
  "여행자와 만나는 동네 가게",
  "Neighborhood hosts",
  "ผู้จัดในย่าน",
  "地域の人とお店",
  "当地店家",
  "在地店家",
  "Chủ cơ sở địa phương",
  "Negocios del barrio",
  "Acteurs du quartier"
 ],
 "inTown": [
  "이 동네 코스 보기",
  "Explore the route",
  "ดูเส้นทาง",
  "コースを見る",
  "查看路线",
  "查看路線",
  "Xem lộ trình",
  "Ver ruta",
  "Voir le parcours"
 ],
 "confirm": [
  "직접 방문한 곳만 표시해 주세요.",
  "Only confirm places you actually visited.",
  "ยืนยันเฉพาะสถานที่ที่ไปจริง",
  "実際に訪れた場所だけ記録してください。",
  "请只确认实际到访的地点。",
  "請只確認實際造訪的地點。",
  "Chỉ xác nhận nơi thực sự đã ghé.",
  "Confirma solo visitas reales.",
  "Confirmez uniquement vos visites réelles."
 ],
 "erase": [
  "방문 기록과 이곳에 남긴 후기를 삭제할까요?",
  "Remove this visit and its review?",
  "ลบการเข้าชมและรีวิวนี้ไหม",
  "訪問記録とレビューを削除しますか？",
  "删除本次到访及评价？",
  "刪除本次造訪及評價？",
  "Xóa lượt ghé và đánh giá này?",
  "¿Eliminar visita y reseña?",
  "Supprimer la visite et son avis ?"
 ],
 "both": [
  "동네에서 함께 만든 코스",
  "Local partners",
  "เส้นทางจากคนในย่าน",
  "地元の共同コース",
  "本地合作路线",
  "在地合作路線",
  "Lộ trình địa phương",
  "Ruta local",
  "Parcours local"
 ],
 "plain": [
  "활동과 주변 가게를 연결해요.",
  "Activities paired with nearby shops.",
  "จับคู่กิจกรรมกับร้านใกล้เคียง",
  "体験と周辺のお店をつなぎます。",
  "体验与周边店铺相连。",
  "體驗與周邊店家相連。",
  "Kết nối trải nghiệm và cửa hàng địa phương.",
  "Conecta actividades con negocios cercanos.",
  "Découvrez activités et commerces voisins."
 ],
 "rural": [
  "농어촌민박",
  "Rural homestays",
  "โฮมสเตย์ชนบท",
  "農漁村民宿",
  "乡村民宿",
  "農漁村民宿",
  "Nhà nghỉ nông thôn",
  "Casas rurales",
  "Gîtes ruraux"
 ],
 "ruralNear": [
  "가까운 농어촌민박",
  "Nearby rural stays",
  "โฮมสเตย์ชนบทใกล้เคียง",
  "近くの農漁村民宿",
  "附近乡村民宿",
  "附近農漁村民宿",
  "Nhà nghỉ nông thôn gần đây",
  "Casas rurales cercanas",
  "Gîtes ruraux à proximité"
 ],
 "address": [
  "주변 숙소를 찾고 있어요.",
  "Finding nearby stays…",
  "กำลังหาที่พักใกล้เคียง",
  "近くの宿を検索中です。",
  "正在查找附近住宿。",
  "正在尋找附近住宿。",
  "Đang tìm chỗ nghỉ…",
  "Buscando alojamientos…",
  "Recherche de logements…"
 ],
 "noneAround": [
  "근처에 등록된 민박이 없어요.",
  "No listed rural stays nearby.",
  "ไม่พบโฮมสเตย์ในบริเวณนี้",
  "付近の登録民宿はありません。",
  "附近无登记民宿。",
  "附近無登記民宿。",
  "Không có nhà nghỉ gần đây.",
  "No hay casas rurales próximas.",
  "Aucun gîte recensé à proximité."
 ],
 "sourceMenu": [
  "메뉴에 표시된 원산지",
  "Origin listed on menu",
  "แหล่งวัตถุดิบตามเมนู",
  "メニューの産地表示",
  "菜单标注的产地",
  "菜單標示的產地",
  "Xuất xứ ghi trên thực đơn",
  "Origen según la carta",
  "Origine sur le menu"
 ]
};
 const key='pj-local86',vis='pj-visits86',metrics='pj-area86',country='pj-region86';
 const langs=['ko','en','th','ja','zh-Hans','zh-Hant','vi','es','fr'],regions=['KR','JP','CN','TW','HK','TH','VN','SG','MY','PH','ID','US','CA','AU','GB','ES','FR','DE','OT'];
 const say=(lang,k)=>words[k]?.[lang]||words[k]?.[0]||'';
 function regionLabel(code,lang=0){
  if(!regions.includes(code))return say(lang,'private');
  if(code==='OT')return say(lang,'other');
  try{return new Intl.DisplayNames([langs[lang]],{type:'region'}).of(code)}catch{return code}
 }
 const text=(a,n=240)=>typeof a==='string'?a.trim().slice(0,n):'';
 const valid=i=>Number.isInteger(i)&&i>=0&&i<PLACES.length;
 const editable=i=>valid(i)&&i<REAL_FROM&&PLACES[i][6]!=='0';
 const obj=k=>{try{const v=JSON.parse(localStorage.getItem(k));return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return{}}};
 const day=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d));
 const sample=(name,since,about,prep,tip,to,why,ingredient='')=>({name,since,about,prep,tip,to,why,ingredient,langs:[0],consent:true,joint:to!==null,ad:false});
 const seeds={
  0:sample('귤밭지기',2016,'귤의 색과 향을 살피며 함께 수확해요.','편한 신발을 준비해 주세요.','안내받은 나무에서만 따 주세요.',16,'수확을 마친 뒤 시장에서 한 끼를 즐겨 보세요.'),
  2:sample('엽서 공방지기',2019,'제주에서 본 색을 한 장의 엽서에 담아요.','재료는 공방에서 준비해요.','작업 중인 이웃의 얼굴은 허락을 받고 찍어 주세요.',3,'엽서를 완성한 뒤 근처 국숫집에 들러 보세요.'),
  3:sample('동네 국숫집',2017,'시장 가까이에서 따뜻한 국수 한 그릇을 준비해요.','','그릇을 반납하는 곳은 출입문 옆이에요.',2,'식사와 함께 여행의 추억을 엽서에 담아 보세요.','제주산 무 · 반찬'),
  8:sample('애월 노을지기',2020,'해질 무렵 애월 앞바다를 함께 둘러봐요.','참가 조건과 준비물은 출발 전에 문의해 주세요.','해안에서 사용한 물건은 꼭 챙겨 주세요.',17,'노을을 기다리며 감귤차를 마시기 좋아요.'),
  9:sample('한림 바다지기',2018,'한림 앞바다를 처음 만나는 분과 함께해요.','참여 조건과 장비 대여는 예약 전에 확인해 주세요.','바다에서 만난 생물은 그대로 두세요.',null,''),
  16:sample('시장 부엌',2015,'시장의 제철 재료로 요리해요.','','가게 입구는 비워 주세요.',0,'농가를 방문해서 제철 과일을 만나 보세요.'),
  17:sample('귤밭 찻집',2021,'귤밭 옆에서 감귤차를 준비해요.','','이웃의 과수원에는 들어가지 말아 주세요.',8,'차 한 잔 뒤에 애월의 노을을 즐겨 보세요.','제주산 감귤 · 감귤차')
 };

 // Use the app language for the names of languages spoken on site. The picker keeps native names.
 function languageLabel(n,lang=0){
  if(!langs[n]||!langs[lang])return '';
  try{return new Intl.DisplayNames([langs[lang]],{type:'language'}).of(langs[n])||langs[n]}catch{return langs[n].toUpperCase()}
 }
 // These translations apply only while the exact sample line is unchanged.
 const sampleText={
  "0.name":["귤밭지기","Orchard keeper","คนดูแลสวนส้ม","みかん畑の園主","橘园主人","橘子園園主","Chủ vườn quýt","Responsable del huerto","Responsable du verger"],
  "0.about":["귤의 색과 향을 살피며 함께 수확해요.","Pick tangerines with us and discover their colors and scents.","มาเก็บส้มด้วยกัน พร้อมสังเกตสีและกลิ่นของผลส้ม","色や香りを楽しみながら、一緒にみかんを収穫しましょう。","一边看颜色、闻果香，一边和我们一起摘橘子。","一邊看色澤、聞果香，一邊和我們摘橘子。","Cùng hái quýt, ngắm màu sắc và cảm nhận hương thơm của quả.","Recoge mandarinas con nosotros y descubre sus colores y aromas.","Cueillez des mandarines avec nous et découvrez leurs couleurs et leurs parfums."],
  "0.prep":["편한 신발을 준비해 주세요.","Wear comfortable shoes.","สวมรองเท้าที่ใส่สบาย","歩きやすい靴でお越しください。","请穿舒适的鞋。","請穿舒適的鞋子。","Hãy đi giày thoải mái.","Lleva calzado cómodo.","Portez des chaussures confortables."],
  "0.tip":["안내받은 나무에서만 따 주세요.","Pick fruit only from the trees we show you.","เก็บส้มจากต้นที่เราแนะนำเท่านั้น","ご案内した木からだけ収穫してください。","请只在指定的树上采摘。","請只在指定的樹上採摘。","Chỉ hái quả ở những cây được hướng dẫn.","Recoge fruta solo de los árboles que te indiquemos.","Cueillez les fruits uniquement sur les arbres indiqués."],
  "0.why":["수확을 마친 뒤 시장에서 한 끼를 즐겨 보세요.","Stop for a meal at the market after picking fruit.","เก็บส้มเสร็จแล้วแวะทานอาหารที่ตลาดได้เลย","収穫の後は市場で食事を楽しんでください。","采摘结束后，去市场吃顿饭吧。","採完水果，到市場吃頓飯吧。","Hái quả xong, ghé chợ dùng bữa nhé.","Después de la cosecha, pasa por el mercado a comer.","Après la cueillette, faites une pause au marché pour le repas."],
  "2.name":["엽서 공방지기","Postcard workshop host","เจ้าของสตูดิโอทำโปสการ์ด","絵はがき工房の店主","明信片工坊主理人","明信片工作室主人","Chủ xưởng bưu thiếp","Anfitrión del taller de postales","Responsable de l’atelier de cartes"],
  "2.about":["제주에서 본 색을 한 장의 엽서에 담아요.","Capture the colors of Jeju on a postcard.","ถ่ายทอดสีสันของเชจูลงบนโปสการ์ดหนึ่งใบ","済州で出会った色を一枚の絵はがきに残しましょう。","把在济州看到的色彩留在一张明信片上。","把在濟州看見的色彩留在一張明信片上。","Ghi lại sắc màu Jeju trên một tấm bưu thiếp.","Plasma los colores de Jeju en una postal.","Recréez les couleurs de Jeju sur une carte postale."],
  "2.prep":["재료는 공방에서 준비해요.","We provide all materials at the workshop.","ทางสตูดิโอเตรียมวัสดุไว้ให้แล้ว","材料は工房で用意します。","工坊会提供材料。","工作室會準備材料。","Xưởng sẽ chuẩn bị vật liệu.","El taller proporciona los materiales.","L’atelier fournit le matériel."],
  "2.tip":["작업 중인 이웃의 얼굴은 허락을 받고 찍어 주세요.","Ask permission before photographing anyone at work.","ขออนุญาตก่อนถ่ายภาพคนที่กำลังทำงาน","作業中の方を撮影する前に許可を取ってください。","拍摄正在工作的人之前，请先征得同意。","拍攝正在工作的人前，請先取得同意。","Xin phép trước khi chụp ảnh người đang làm việc.","Pide permiso antes de fotografiar a las personas que trabajan aquí.","Demandez l’autorisation avant de photographier les personnes qui travaillent."],
  "2.why":["엽서를 완성한 뒤 근처 국숫집에 들러 보세요.","After you finish your postcard, stop by the noodle shop nearby.","ทำโปสการ์ดเสร็จแล้วลองแวะร้านก๋วยเตี๋ยวใกล้ ๆ","絵はがきができたら、近くの麺料理店へどうぞ。","做好明信片后，去附近的面馆坐坐吧。","做好明信片後，到附近的麵店坐坐吧。","Làm xong bưu thiếp, ghé quán mì gần đây nhé.","Cuando termines tu postal, pasa por el restaurante de fideos de al lado.","Une fois votre carte terminée, faites une pause au restaurant de nouilles tout proche."],
  "3.name":["동네 국숫집","Neighborhood noodle shop","ร้านก๋วยเตี๋ยวในย่านนี้","町の麺料理店","街坊面馆","街坊麵店","Quán mì trong xóm","Casa de fideos del barrio","Restaurant de nouilles du quartier"],
  "3.about":["시장 가까이에서 따뜻한 국수 한 그릇을 준비해요.","We serve warm bowls of noodles near the market.","เราเสิร์ฟก๋วยเตี๋ยวร้อน ๆ ใกล้ตลาด","市場の近くで温かい麺料理をご用意しています。","我们在市场附近为你准备一碗热面。","我們在市場旁為你準備一碗熱麵。","Chúng tôi phục vụ những tô mì nóng gần chợ.","Servimos fideos calientes cerca del mercado.","Nous préparons des bols de nouilles chaudes près du marché."],
  "3.tip":["그릇을 반납하는 곳은 출입문 옆이에요.","Return your dishes by the door.","คืนภาชนะได้ที่จุดข้างประตู","食器の返却口は出入口の横です。","餐具回收处在门边。","餐具回收處在門邊。","Chỗ trả bát đĩa ở cạnh cửa ra vào.","Deja los platos usados junto a la puerta.","Rapportez la vaisselle près de la porte."],
  "3.why":["식사와 함께 여행의 추억을 엽서에 담아 보세요.","Pair your meal with a postcard workshop to remember your trip.","ทานอาหารแล้วทำโปสการ์ดเก็บความทรงจำจากการเดินทาง","お食事と一緒に、旅の思い出を絵はがきに残しましょう。","品尝美食之余，把旅行回忆留在明信片上。","享用美食之餘，把旅行回憶留在明信片上。","Kết hợp bữa ăn với buổi làm bưu thiếp để lưu giữ kỷ niệm.","Combina la comida con un taller de postales para recordar tu viaje.","Associez votre repas à un atelier de cartes postales pour garder un souvenir du voyage."],
  "3.ingredient":["제주산 무 · 반찬","Jeju-grown radish in a side dish","หัวไชเท้าจากเชจูในเครื่องเคียง","付け合わせに済州産の大根を使用","小菜使用济州产萝卜","小菜使用濟州產蘿蔔","Củ cải trồng ở Jeju trong món ăn kèm","Rábano de Jeju en la guarnición","Radis de Jeju en accompagnement"],
  "8.name":["애월 노을지기","Aewol sunset guide","ไกด์ชมพระอาทิตย์ตกที่แอวอล","涯月の夕日ガイド","涯月日落向导","涯月夕陽嚮導","Hướng dẫn viên ngắm hoàng hôn ở Aewol","Guía de atardeceres en Aewol","Guide du coucher de soleil à Aewol"],
  "8.about":["해질 무렵 애월 앞바다를 함께 둘러봐요.","Explore the Aewol coast with us at sunset.","มาชมทะเลแอวอลด้วยกันยามพระอาทิตย์ตก","夕暮れの涯月の海を一緒に巡りましょう。","日落时分，一起看看涯月的海岸。","日落時分，一起欣賞涯月海岸。","Cùng khám phá bờ biển Aewol lúc hoàng hôn.","Recorre la costa de Aewol con nosotros al atardecer.","Découvrez avec nous la côte d’Aewol au coucher du soleil."],
  "8.prep":["참가 조건과 준비물은 출발 전에 문의해 주세요.","Ask about requirements and what to bring before you leave.","สอบถามเงื่อนไขและสิ่งที่ต้องเตรียมก่อนออกเดินทาง","参加条件と持ち物は出発前にお問い合わせください。","出发前请咨询参加条件和所需物品。","出發前請詢問參加條件和所需物品。","Hãy hỏi về điều kiện tham gia và đồ cần mang theo trước khi khởi hành.","Pregunta por los requisitos y qué llevar antes de salir.","Renseignez-vous sur les conditions de participation et le matériel à prévoir avant de partir."],
  "8.tip":["해안에서 사용한 물건은 꼭 챙겨 주세요.","Take everything you use on the shore back with you.","นำสิ่งของที่ใช้ริมทะเลกลับไปด้วยทุกครั้ง","海岸で使ったものは必ずお持ち帰りください。","请带走在海边用过的所有物品。","請帶走在海邊用過的所有物品。","Hãy mang về tất cả đồ bạn dùng ở bờ biển.","Llévate todo lo que hayas usado en la costa.","Repartez avec tout ce que vous avez utilisé sur le rivage."],
  "8.why":["노을을 기다리며 감귤차를 마시기 좋아요.","Enjoy a cup of tangerine tea while you wait for sunset.","จิบชาส้มระหว่างรอชมพระอาทิตย์ตก","夕日を待ちながら、みかん茶をどうぞ。","可以一边喝橘子茶，一边等日落。","可以一邊喝橘子茶，一邊等日落。","Thưởng thức trà quýt trong lúc chờ hoàng hôn.","Disfruta de un té de mandarina mientras esperas la puesta de sol.","Savourez un thé à la mandarine en attendant le coucher du soleil."],
  "9.name":["한림 바다지기","Hallim sea guide","ไกด์ทะเลฮัลลิม","翰林の海のガイド","翰林海上向导","翰林海上嚮導","Hướng dẫn viên biển Hallim","Guía del mar de Hallim","Guide en mer à Hallim"],
  "9.about":["한림 앞바다를 처음 만나는 분과 함께해요.","We welcome first-time visitors to the waters off Hallim.","เราพาคุณไปรู้จักทะเลฮัลลิมเป็นครั้งแรก","初めての方と一緒に翰林の海を巡ります。","我们陪你初次探索翰林海域。","我們陪你初次探索翰林海域。","Chúng tôi đồng hành cùng những ai lần đầu khám phá vùng biển Hallim.","Te acompañamos en tu primera visita al mar de Hallim.","Nous vous accompagnons pour votre première découverte des eaux de Hallim."],
  "9.prep":["참여 조건과 장비 대여는 예약 전에 확인해 주세요.","Check participation requirements and equipment rental before booking.","ตรวจสอบเงื่อนไขการเข้าร่วมและการเช่าอุปกรณ์ก่อนจอง","参加条件と用具のレンタルについては予約前にご確認ください。","预订前请确认参加条件和装备租赁信息。","預約前請確認參加條件和裝備租借資訊。","Kiểm tra điều kiện tham gia và việc thuê thiết bị trước khi đặt chỗ.","Consulta los requisitos de participación y el alquiler del equipo antes de reservar.","Vérifiez les conditions de participation et de location du matériel avant de réserver."],
  "9.tip":["바다에서 만난 생물은 그대로 두세요.","Leave marine life undisturbed.","อย่ารบกวนสิ่งมีชีวิตในทะเล","海の生き物には触れずに見守ってください。","请勿打扰海洋生物。","請勿打擾海洋生物。","Không làm phiền các sinh vật biển.","No molestes a los animales marinos.","Ne dérangez pas la faune marine."],
  "16.name":["시장 부엌","Market kitchen","ครัวตลาด","市場の台所","市场小厨","市場小廚","Bếp chợ","Cocina del mercado","Cuisine du marché"],
  "16.about":["시장의 제철 재료로 요리해요.","We cook with seasonal ingredients from the market.","เราปรุงอาหารด้วยวัตถุดิบตามฤดูกาลจากตลาด","市場の旬の食材で料理します。","我们用市场里的时令食材做菜。","我們用市場裡的當季食材做菜。","Chúng tôi nấu ăn bằng nguyên liệu theo mùa từ chợ.","Cocinamos con ingredientes de temporada del mercado.","Nous cuisinons avec les produits de saison du marché."],
  "16.tip":["가게 입구는 비워 주세요.","Please keep the entrance clear.","กรุณาอย่าขวางทางเข้าร้าน","お店の入口をふさがないでください。","请勿堵塞店铺入口。","請勿堵住店家入口。","Vui lòng để lối vào quán thông thoáng.","Deja libre la entrada del local.","Merci de laisser l’entrée dégagée."],
  "16.why":["농가를 방문해서 제철 과일을 만나 보세요.","Visit the farm to discover seasonal fruit.","แวะชมผลไม้ตามฤดูกาลที่สวน","農園を訪ねて旬の果物に出会いましょう。","去农场看看当季水果吧。","到農場看看當季水果吧。","Ghé nông trại để khám phá các loại trái cây theo mùa.","Visita la finca para conocer la fruta de temporada.","Découvrez les fruits de saison à la ferme."],
  "17.name":["귤밭 찻집","Orchard teahouse","ร้านชาข้างสวนส้ม","みかん畑の茶屋","橘园茶馆","橘子園茶屋","Quán trà vườn quýt","Casa de té del huerto","Salon de thé du verger"],
  "17.about":["귤밭 옆에서 감귤차를 준비해요.","We serve tangerine tea next to the orchard.","เราเสิร์ฟชาส้มข้างสวนส้ม","みかん畑の隣でみかん茶をお出ししています。","我们在橘园旁供应橘子茶。","我們在橘子園旁供應橘子茶。","Chúng tôi phục vụ trà quýt bên vườn quýt.","Servimos té de mandarina junto al huerto.","Nous servons du thé à la mandarine à côté du verger."],
  "17.tip":["이웃의 과수원에는 들어가지 말아 주세요.","Please stay out of neighboring orchards.","กรุณาอย่าเข้าไปในสวนผลไม้ของเพื่อนบ้าน","近隣の果樹園には入らないでください。","请勿进入邻居的果园。","請勿進入鄰居的果園。","Vui lòng không đi vào các vườn cây bên cạnh.","No entres en los huertos vecinos.","Merci de ne pas entrer dans les vergers voisins."],
  "17.why":["차 한 잔 뒤에 애월의 노을을 즐겨 보세요.","Watch the sunset in Aewol after a cup of tea.","จิบชาแล้วไปชมพระอาทิตย์ตกที่แอวอล","お茶の後は涯月の夕日をお楽しみください。","喝完茶，去欣赏涯月的日落吧。","喝完茶，去欣賞涯月的夕陽吧。","Uống trà xong, hãy ngắm hoàng hôn ở Aewol.","Después del té, disfruta del atardecer en Aewol.","Après le thé, admirez le coucher du soleil à Aewol."],
  "17.ingredient":["제주산 감귤 · 감귤차","Jeju-grown tangerines in the tea","ส้มจากเชจูในชาส้ม","みかん茶に済州産みかんを使用","橘子茶使用济州产橘子","橘子茶使用濟州產橘子","Trà quýt dùng quýt trồng ở Jeju","Té con mandarinas de Jeju","Thé aux mandarines de Jeju"]
 };
 function preset(i,k,raw,lang){
  const row=sampleText[i+'.'+k];return row&&row[0]===raw?row[lang]||'':''
 }
 const close=(i,j)=>{if(!valid(i)||!valid(j)||i===j)return false;const a=PLACES[i][9],b=PLACES[j][9];return Math.hypot(111*(a[0]-b[0]),93*(a[1]-b[1]))<=12};
 const normalize=(i,v)=>{
  if(!editable(i)||!v||v.consent!==true||!text(v.name,32))return null;
  const to=close(i,v.to)?v.to:null,at=v.slot?.at,cap=v.slot?.cap,d=v.slot?.day;
  const slot=day(d)&&Number.isInteger(at)&&at>=0&&at<1440&&Number.isInteger(cap)&&cap>=0&&cap<=99?{day:d,at,cap}:null;
  const photo=typeof v.photo==='string'&&v.photo.length<115000&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(v.photo)?v.photo:'';
  return {name:text(v.name,32),about:text(v.about),prep:text(v.prep),tip:text(v.tip),ingredient:PLACES[i][7]===3?text(v.ingredient,100):'',why:to===null?'':text(v.why),since:Number.isInteger(v.since)&&v.since>=1900&&v.since<=new Date().getFullYear()?v.since:null,
   langs:langs.map((l,id)=>id).filter(n=>Array.isArray(v.langs)&&v.langs.includes(n)),photo,to,slot,consent:true,joint:to!==null&&editable(to)&&!!v.joint,ad:!!v.ad}
 };
 let cache=null;
 function refresh(){const a=obj(key);cache={};for(let i=0;i<REAL_FROM;i++){const p=normalize(i,Object.hasOwn(a,i)?a[i]:seeds[i]);if(p)cache[i]=p}return cache}
 const hosts=()=>cache||refresh(),host=i=>editable(i)?hosts()[i]||null:null;
 const joint=i=>{const p=host(i),q=host(p?.to);return !!(p?.joint&&q?.joint&&q.to===i)};
 function save(i,v){if(!editable(i))return false;const data=obj(key),val=normalize(i,v);if(v&&!val)return false;data[i]=val;const ok=PJBook.commit({[key]:data});if(ok)refresh();return ok}
 const capacity=(i,d,books,ignore)=>{const s=host(i)?.slot;if(!s||s.day!==d)return null;
  return {...s,left:Math.max(0,s.cap-books.filter(b=>b.i===i&&b.at===s.at&&b.d===d&&b.id!==ignore&&['wait','ok'].includes(b.st)).reduce((n,b)=>n+b.n,0))}
 };
 function visits(){return Object.values(obj(vis)).filter(v=>valid(v?.i)&&day(v.day)&&v.key===v.day+'_'+v.i&&v.guest===PJBook.guestId()).map(v=>({...v,review:text(v.review),reply:text(v.reply),ko:text(v.ko,420),out:text(v.out,420),lang:langs.includes(v.lang)?v.lang:'ko'})).sort((a,b)=>b.day.localeCompare(a.day))}
 function setVisit(i,d,patch={}){
  if(!valid(i)||!day(d)||d>new Date(Date.now()+32400000).toISOString().slice(0,10))return false;
  const key=d+'_'+i,data=obj(vis);
  if(patch===null)delete data[key];
  else data[key]={...data[key],...patch,key,i,day:d,guest:PJBook.guestId()};
  return PJBook.commit({[vis]:data})
 }
 const region=()=>{const a=obj(country);return regions.includes(a.code)?a.code:''};
 function track(i,lang,via=false){
  if(!valid(i)||!langs[lang])return;
  const all=obj(metrics),a=all[i]||{},c=region();
  const inc=x=>Number.isSafeInteger(x)&&x>=0?x+1:1;
  const views={...a.views,[lang]:inc(a.views?.[lang])};
  const nations={...a.nations};if(c)nations[c]=inc(nations[c]);
  all[i]={views,nations,via:via?inc(a.via):+a.via||0};
  PJBook.commit({[metrics]:all})
 }
 function report(i){
  const a=obj(metrics)[i]||{},books=PJBook.all().filter(b=>b.i===i&&b.st!=='cancel'),inLanguage=langs.map((lang,n)=>[lang,+a.views?.[n]||0,books.filter(b=>b.lang===lang).length]).filter(x=>x[1]||x[2]);
  return {views:inLanguage.reduce((n,x)=>n+x[1],0),via:+a.via||0,inLanguage,books,visits:visits().filter(v=>v.i===i),nations:regions.map(c=>[c,+a.nations?.[c]||0,books.filter(b=>b.region86===c).length]).filter(x=>x[1]||x[2])}
 }
 return {key,vis,metrics,country,langs,regions,region,regionLabel,languageLabel,preset,editable,normalize,save,refresh,hosts,host,joint,capacity,close,visits,setVisit,track,report,say}
})();
