// Only the guest's turns count. Never derive dietary restrictions from an assistant reply.
const PJFood=(()=>{
 const foods={
 shrimp:/새우|shrimp|prawns?|กุ้ง|エビ|えび|海老|虾|蝦|tôm|gambas?|camar[oó]n|crevettes?/giu,
 crust:/갑각류|게살|랍스터|crustac|ปู|甲殻|甲壳|甲殼|giáp xác/giu,
 peanut:/땅콩|peanuts?|ถั่วลิสง|ピーナッツ|落花生|花生|đậu phộng|cacahu[eè]te|maní|arachide/giu,
 wheat:/밀가루|밀\s*알레르|wheat|gluten|ข้าวสาลี|小麦|小麥|lúa mì|trigo|blé/giu,
 pork:/흑?돼지(?:고기)?|돈육|돈[까가]스|삼겹살|베이컨|pork|bacon|\bham\b|หมู|สุกร|豚(?:肉)?|ブタ|ポーク|猪肉?|豬肉?|thịt (?:heo|lợn)|\bheo\b|cerdo|puerco|porc\b/giu,
 beef:/소고기|쇠고기|한우|beef|เนื้อวัว|牛肉|ビーフ|thịt bò|ternera|carne de res|b[oœ]e?uf/giu,
 sea:/해산물|해물|생선|새우|갑각류|조개|오징어|어패류|게살|sea\s?food|shellfish|shrimp|prawn|gambas?|camar[oó]n(?:es)?|fish\b|crab\b|อาหารทะเล|กุ้ง|ปลา|魚介類?|海産物|海鲜|海鮮|海產|エビ|えび|海老|蝦|虾|魚|鱼|hải sản|tôm|mariscos?|pescado|crevettes?|poisson|fruits de mer/giu,
 eggs:/달걀|계란|\beggs?\b|ไข่|卵|玉子|鸡蛋|雞蛋|trứng|huevos?|[oœ]e?ufs?/giu,
 milk:/우유|유제품|치즈|milk|dairy|นม|乳製品|牛乳|牛奶|奶制品|奶製品|sữa|leche|lácteos|lait/giu,
 nut:/땅콩|견과류?|호두|아몬드|잣|캐슈|피스타치오|(?:tree[ -]?|pea)?nuts?\b|almonds?|walnuts?|cashews?|ถั่ว|ナッツ|落花生|ピーナッツ|坚果|堅果|花生|hạt|đậu phộng|đậu lạc|cacahu[eè]tes?|frutos secos|nueces|maní|noix|fruits à coque|arachides?/giu,
 alc:/알코올|알콜|주류|(?<!미|예|기|수|마|학|무)술|맥주|소주|와인|alcohol|beer|wine|แอลกอฮอล์|เหล้า|เบียร์|酒(?!店)精?|ビール|rượu|\bbia\b|alcool|cerveza|bière/giu,
 meat:/고기(?!국수)|육류|\bmeat\b|เนื้อสัตว์|お肉|(?<!豚|牛|猪|豬)肉|thịt|\bcarne\b|viande/giu};
 const allergy=/알레르|알러지|allerg|แพ้|アレルギ|过敏|過敏|dị ứng|al[eé]rg/iu;
 const negative=/못\s*(?:먹|마시)|먹(?:지|을\s*수)\s*(?:못|안|않|없)|안\s*(?:먹|마시)|마시지\s*않|빼|뺀|금기|제외|피해|피하|없(?:는|이|었)|금지|불가|들어가?지\s*않|들지\s*않|can(?:not|['’]t)|don['’]t|do not|\bno\b|without|avoid|intoleran|(?:-|\s)free\b|ไม่(?:ได้|มี|ใส่|เอา|ทาน|กิน|รับประทาน)|ไม่ได้|งด|ห้าม|ปราศจาก|抜き|なし|無し|ない|ません|苦手|入っていない|られず|除[いく]|避け|不(?:能|可以|可|吃|喝|含|要|带|帶|加|放|想)|没有|沒有|去掉|忌|免|除[了外]|không|kiêng|tránh|bỏ|sin\b|evit|no (?:puedo|como|consumo|tomo)|sans\b|ne (?:mange|peux|consomme|bois)|pas (?:de|d['’])|évite/iu;
 const vegan=/비건|완전\s?채식|veg[aá]n|วีแกน|วีแก้น|กินเจ|ヴィー?ガン|ビーガン|纯素|純素|全素|thuần chay|vég[ée]ta[lr]ien.*strict|v[ée]gan|végétalien/iu;
 const veg=/채식|vegetari|มังสวิรัติ|ベジタリアン|菜食|素食|吃素|ăn chay|végétari/iu;
 const halal=/할랄|할랄식|하랄|hal[aâ]l|ฮาลาล|ハラ[ー]?ル|清真|حلال/iu;
 function read(s){
  const no=new Set(),add=(...keys)=>keys.forEach(k=>no.add(k));
  if(halal.test(s))add('pork','alc');
  if(vegan.test(s))add('meat','eggs','milk');else if(veg.test(s))add('meat');
  for(const phrase of s.split(/[.?!。！？;\n]|(?:하지만|대신|그런데|but |mais |pero )/iu)){
   if(!negative.test(phrase)&&!allergy.test(phrase))continue;
   let line=phrase;
   for(const [key,re] of Object.entries(foods)){
    line=line.replace(re,(m,at)=>{
     const near=phrase.slice(Math.max(0,at-30),at+m.length+30);
     if(negative.test(near)||allergy.test(near))add(key);
     return ' '.repeat(m.length)
    })
   }
  }
  return {no:[...no],alg:allergy.test(s)}
 }
 function clean(s,no){
  for(const [k,re] of Object.entries(foods))if(no.includes(k)||no.includes('meat')&&['beef','pork','sea'].includes(k))s=s.replace(re,' ');
  return s
 }
 const meal=/맛집|식당|식사|아침|점심|저녁|먹|밥|restaurant|breakfast|lunch|dinner|dining|\beat\b|meal|food|ร้านอาหาร|อาหาร|กิน|ทาน|夕食|夕飯|晩ご飯|昼食|昼ご|朝食|食事|レストラン|ごはん|ご飯|食べ|餐|吃|晚饭|晚飯|午饭|午飯|饭店|飯店|ăn|bữa|comer|comida|almorzar|cena|desayun|manger|déjeuner|dîner|repas/iu;
 // Earliest planning time for an explicitly requested meal, in Jeju local time.
 function mealStart(s){
  if(/저녁|석식|dinner|supper|tonight|มื้อเย็น|อาหารเย็น|ตอนเย็น|夕食|夕飯|晩ご飯|夜ご飯|晚餐|晚饭|晚飯|bữa tối|ăn tối|cenar?|d[îi]ner/iu.test(s))return 1080;
  if(/점심|중식\s*시간|lunch|กลางวัน|เที่ยง|昼食|昼ご飯|ランチ|午餐|午饭|午飯|trưa|almorzar|almuerzo|(?<!petit[ -])déjeuner/iu.test(s))return 720;
  if(/아침|조식|breakfast|อาหารเช้า|朝食|朝ご飯|早餐|早饭|早飯|bữa sáng|ăn sáng|desayun|petit[ -]déjeuner/iu.test(s))return 420;
  return 0
 }
 function collect(ask,log,profile){
  const turns=[...log.filter(l=>!l.k&&typeof l.x==='string').map(l=>l.x),ask].map(s=>read(s.normalize('NFC')));
  const found=[...new Set(turns.flatMap(v=>v.no))],no=[...new Set([...profile.no,...found])];
  return {no,found,from:mealStart(ask),alg:profile.alg||turns.some(v=>v.alg),query:clean(ask,no),meal:meal.test(ask)||veg.test(ask)||vegan.test(ask)||halal.test(ask)}
 }
 return {collect,read,allergy,clean}
})();

// Match descriptions of acute symptoms independently of the language selector.
function urgent78(x,allergic=false){
 const acute=[
 /목(?:구멍)?[이가을]?\s*(?:조여|막혀|막히|부어|붓|부었)|숨[이를도]?\s*(?:차|찹|가쁘|가빠|막|안\s*쉬|못\s*쉬|쉴\s*수\s*없|쉬기\s*(?:힘|어려))|숨(?:이|을)?\s*(?:쉬지\s*못|쉬기\s*곤란|쉴\s*수가?\s*없)|호흡(?:곤란|이?\s*(?:곤란|어려|힘|안))|물에\s*빠[졌져지]|익사|가슴[이도]?\s*(?:아프|아파|통증|답답)|흉통|의식[이을]?\s*(?:없|잃|안)|다쳤|다침|(?:^|[^가-힣])피가\s*(?:나|흐|안|멈)|피를?\s*(?:흘|많이)|출혈|쓰러|실신/,
 /can(?:not|['’]t).{0,10}breath|(?:difficulty|trouble|difficult|hard|struggl\w*).{0,10}breath|short(?:ness)? of breath|breathless|throat.{0,14}(?:clos|swell|swollen|tight)|(?:swollen|swelling).{0,14}throat|drown|(?:fell|fallen) (?:in|into) (?:the )?(?:water|sea)|chest (?:pain|hurt|tight)|unconscious|passed out|not breathing|unresponsive|injur|bleeding|collaps|faint|anaphyla/i,
 /หายใจ(?:ไม่|ลำบาก|ติด)|คอบวม|แน่นคอ|จมน้ำ|ตกน้ำ|เจ็บ(?:ที่)?หน้าอก|แน่นหน้าอก|หมดสติ|ไม่รู้สึกตัว|บาดเจ็บ|เลือดออก/,
 /息(?:が|を)?(?:苦|でき|出来|しづら|切|詰)|呼吸(?:困難|が|でき)|喉.{0,3}(?:腫|はれ|詰)|のど.{0,3}(?:腫|はれ)|溺れ|水に落ち|胸.{0,3}(?:痛|苦)|意識.{0,3}(?:な|失|ありま)|怪我|けがを|出血|倒れ/,
 /呼吸困[难難]|不能呼吸|无法呼吸|無法呼吸|喘不|气短|氣短|喉[咙嚨]?.{0,4}[肿腫]|溺水|落水|掉[进進入到]水|胸.{0,3}[痛疼悶闷]|失去[意知][识識覺觉]|[没沒無无]有?意[识識]|昏迷|昏倒|昏厥|受[伤傷]|流血/,
 /khó thở|không thở|sưng.{0,8}họng|sưng cổ|họng.{0,6}sưng|đuối nước|rơi xuống nước|đau (?:ở )?ngực|bất tỉnh|mất ý thức|bị thương|chảy máu|ngất|nghẹn/i,
 /(?:cuesta|puedo|dificultad|difícil|problemas).{0,12}respirar|falta el aire|garganta.{0,15}(?:hinch|cierr|inflam)|(?:hinch|inflam).{0,16}garganta|ahog|ca[ií].{0,9}agua|(?:dolor|duele).{0,12}pecho|inconsciente|sin (?:sentido|conocimiento)|perdi.{0,6}con[sc]c?iencia|desmay|herid|sangr/i,
 /(?:mal|difficult|pas|plus|peine|arrive).{0,16}respirer|essouffl|respir[ea].{0,8}(?:pas|plus|mal)|gorge.{0,14}(?:gonfl|enfl|serr|ferme)|gonflement.{0,12}gorge|noie|noyade|tomb.{0,12}eau|(?:douleur|mal).{0,16}(?:poitrine|thorax)|douleur thoracique|inconscient|perdu connaissance|blessé|saign|évanoui/i
 ];
 x=String(x).normalize('NFKC').replace(/\s+/gu,' ');
 const danger=[
 /심장\s*(마비|발작|정지)|심정지|심근경색|경련|발작|아나필락|죽고\s*싶|죽을\s*거|자살|자해|목숨을\s*끊|(?:입술|혀|얼굴).{0,9}(부[었어기풀]|붓|부음)|부은\s*입술|두드러기/,
 /heart attack|cardiac arrest|seizure|convuls|suicid|self[- ]?harm|kill myself|want to die|end my life|(?:lips?|tongue|face).{0,16}(?:swell|swoll|puff)|(?:swell|swoll|puff).{0,16}(?:lip|tongue|face)|\bhives\b|urticaria/i,
 /หัวใจ(?:วาย|หยุดเต้น)|กล้ามเนื้อหัวใจ|ชัก|เกร็ง|อยากตาย|ฆ่าตัวตาย|ทำร้ายตัวเอง|(?:ปาก|ลิ้น|หน้า).{0,5}บวม|ลมพิษ|แพ้รุนแรง/,
 /心臓発作|心筋梗塞|心停止|けいれん|痙攣|発作|死にたい|自殺|自傷|(?:唇|くちびる|舌|顔).{0,6}(?:腫|はれ)|じんましん|蕁麻疹|アナフィラ/,
 /心[脏臟]病?发作|心臟病?發作|心[脏臟]?[骤驟]停|心梗|抽搐|抽筋|癫痫|癲癇|想死|不想活|自[杀殺残殘]|(?:唇|嘴|舌|脸|臉).{0,5}[肿腫]|荨麻疹|[过過]敏性休克/,
 /đau tim|ngừng tim|nhồi máu cơ tim|co giật|động kinh|muốn chết|tự tử|tự sát|sưng.{0,10}(môi|lưỡi|mặt)|(môi|lưỡi|mặt).{0,10}sưng|mề đay|phản vệ/i,
 /infarto|ataque (?:al coraz[oó]n|card[ií]aco)|paro card|convulsi|epilep|quiero morir|matarme|quitarme la vida|(?:labios?|lengua|cara).{0,14}(hinch|inflam)|(?:hinch|inflam).{0,16}(labios?|lengua|cara)|ronchas|anafil/i,
 /crise cardiaque|arrêt cardiaque|infarctus|épilep|veux mourir|me tuer|mettre fin à mes jours|(?:lèvres?|langue|visage).{0,15}(gonfl|enfl)|(?:gonfl|enfl).{0,15}(lèvres?|langue|visage)|urticaire|anaphyla/i
 ];
 return acute.concat(danger).some(re=>re.test(x))||
  (allergic||PJFood.allergy.test(x))&&/부기|부어|부었|부음|붓|구토|토했|토하|swell|swoll|vomit|throwing up|บวม|อาเจียน|腫|はれ|吐|肿|sưng|nôn|hinch|vómit|gonfl|enfl/i.test(x)
}
