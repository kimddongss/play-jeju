// PLAY JEJU for partner shops. Each screen answers one question first, then offers one next step.
// Bookings made in the traveller app on this browser arrive here at once.
if(!window.pjDevice)(()=>{
if(window!==window.top&&new URLSearchParams(location.search).has('pjScreen'))document.documentElement.setAttribute('data-handset','');
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const L=['ko','en','th','ja','zh-Hans','zh-Hant','vi','es','fr'],LN=['한국어','영어','태국어','일본어','중국어 간체','중국어 번체','베트남어','스페인어','프랑스어'],OWN=['한국어','English','ไทย','日本語','简体中文','繁體中文','Tiếng Việt','Español','Français'];
SHOPMSG.omit=PJ80.omit;WHY.cannot=PJ80.cannot;
const li=c=>Math.max(0,L.indexOf(c)),langName=c=>LN[li(c)],hm=m=>String(m/60|0).padStart(2,0)+':'+String(m%60).padStart(2,0);
// PASS is the project's public browser key (role: anon). It opens nothing but this function, and without it every AI reply returns 401. Keep it.
const API='https://cesupqashxjjhsjcjhzn.supabase.co/functions/v1/harubang';
const PASS='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNlc3VwcWFzaHhqamhzamNqaHpuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc2MDk2ODQsImV4cCI6MjExMzE4NTY4NH0.zTwAsY6D3rb2WpyYtqxiE1b9-QgUnxRQwvyt9miRPa8';
const translate=(text,from,to)=>fetch(API,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+PASS},signal:AbortSignal.timeout(20000),body:JSON.stringify({mode:'translate',text:text.slice(0,300),from,to})}).then(async r=>{const o=await r.json();if(!r.ok||!o.answer)throw 0;return String(o.answer)});
const ICON={book:'M7 3v3M17 3v3M4 9h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM9 14l2 2 4-4',guest:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-7 7-7s7 3 7 7M16 4a4 4 0 0 1 0 7M18 14c3 1 4 4 4 7',star:'M12 3l2.800 5.900 6.200.800-4.600 4.400 1.200 6.400L12 17.400 6.400 20.500l1.200-6.400L3 9.700l6.200-.800z',chart:'M4 20V11M10 20V4M16 20v-7M21 20H3',go:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',x:'M6 6l12 12M18 6 6 18',talk:'M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5',shop:'M5 4h14l3 6c0 4-5 4-5 0 0 4-5 4-5 0 0 4-5 4-5 0 0 4-5 4-5 0zM4 13v7h16v-7M9 20v-4h6v4',mic:'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11v1a6 6 0 0 0 12 0v-1M12 18v3M9 21h6',up:'M12 19V5M6 11l6-6 6 6',ok:'M5 13l4 4L19 7'};
const ic=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
// The sample shops are always here; a real place joins the list once the traveller app has booked it.
const real=i=>i>=REAL_FROM,samplesOpen=PLACES.map((x,i)=>i).filter(i=>!real(i)&&PLACES[i][6]!=='0'),openNow=()=>[...new Set([...PJBook.all().map(b=>b.i).filter(i=>real(i)&&PLACES[i]),...samplesOpen])];
let store={};try{store=JSON.parse(localStorage.getItem('pj-shop'))||{}}catch{}
const asked=new URLSearchParams(location.search).get('tab');
// A shop's own prices and hours replace the sample ones here too.
const LISTED=PLACES.map(a=>[a[6],a[3],a[4]]);
function link(){const all=PJBook.infos();LISTED.forEach(([p,o,c],i)=>{const v=all[i],w=v?.items?.[0]?.won;PLACES[i][6]=w===undefined?p:w.toLocaleString('en-US');PLACES[i][3]=v?.open??o;PLACES[i][4]=v?.close??c})}
link();
let shop=Number.isInteger(store.shop)&&(real(store.shop)&&PLACES[store.shop]||openNow().includes(store.shop))?store.shop:null,tab=['guests','reviews','report'].includes(asked)?asked:'home',replies=store.replies||{},samples=store.samples||{},toast=null,timer,talking=null;
const save=()=>{try{localStorage.setItem('pj-shop',JSON.stringify({shop,replies,samples}));return true}catch{return false}};
// With no choice made yet, open the shop that has just been booked.
const sk78=(k,...args)=>get78(0,k,...args);
const todayShop=()=>new Date(Date.now()+32400000).toISOString().slice(0,10);
const date78=b=>/^\d{4}-\d\d-\d\d$/.test(b.d)?b.d:todayShop();
const day78=b=>date78(b)===todayShop()?sk78('today78'):new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',month:'long',day:'numeric',weekday:'short'}).format(new Date(date78(b)+'T12:00:00+09:00'));
const pick=()=>shop??PJBook.chats().filter(m=>m.from==='guest'&&!m.read).pop()?.i??PJBook.all().filter(b=>b.st==='wait').pop()?.i??9;
const name=i=>PLACES[i][0][0],price=b=>PLACES[b.i][7]===3||PLACES[b.i][6]==null?null:+PLACES[b.i][6].replace(/,/g,'')*b.n,won=n=>n===null?'요금 입력 전':n.toLocaleString('ko-KR')+'원',area=i=>AREA[PLACES[i][8]][0][0];
const whoName=k=>({s:'혼자',f:'가족',c:'연인',m:'친구',k:'아이 동반'}[k]||'개인'),party=b=>`${whoName(b.who)} ${b.n}명`,ends=b=>b.at+PLACES[b.i][1]+PLACES[b.i][2];
// Three sample bookings so that the screen is never empty. They carry a label.
const seed=i=>real(i)?[]:[['ja','c',2,150,'ok'],['zh-Hant','f',4,300,'wait'],['en','m',3,30,'ok']].map(([lang,who,n,off,st],k)=>{const id=`s${i}-${k}`,len=PLACES[i][1]+PLACES[i][2],at=Math.floor(Math.min(PLACES[i][4]-len,Math.max(PLACES[i][3],780)+off)/10)*10;return{id,i,lang,who,n,at,sample:1,st,again:k===1,...samples[id]}});
const list=i=>[...PJBook.all().filter(b=>b.i===i),...seed(i)].sort((a,b)=>date78(a).localeCompare(date78(b))||a.at-b.at),find=id=>list(pick()).find(b=>b.id===id);
function put(id,v){if(/^s\d+-/.test(id)){samples[id]={...samples[id],...v};save()}else return PJBook.set(id,v)}
const ST={wait:'답해 주세요',ok:'받았어요',no:'못 받았어요',cancel:'손님이 취소했어요'};
const notesFor=i=>PLACES[i][7]===5?['towel','early']:PLACES[i][7]===3?['allergy','early']:['shoes','early'];
const OK={ko:'예약이 확정됐어요.',en:'Your booking is confirmed.',th:'ยืนยันการจองแล้ว',ja:'予約が確定しました。','zh-Hans':'预约已确认。','zh-Hant':'預約已確認。',vi:'Đã xác nhận đặt chỗ.',es:'Tu reserva está confirmada.',fr:'Votre réservation est confirmée.'};
// What a host says first, ready in every language.
const HELLO=[['어서 오세요. 반갑습니다.','Welcome! Nice to meet you.','ยินดีต้อนรับ','いらっしゃいませ。','欢迎光临！','歡迎光臨！','Xin chào quý khách!','¡Bienvenidos!','Bienvenue !'],
 ['잠시만 기다려 주세요.','One moment, please.','กรุณารอสักครู่','少々お待ちください。','请稍等。','請稍等。','Xin chờ một chút.','Un momento, por favor.','Un instant, s’il vous plaît.'],
 ['이쪽으로 오세요.','This way, please.','เชิญทางนี้','こちらへどうぞ。','请这边走。','請這邊走。','Mời đi lối này.','Por aquí, por favor.','Par ici, s’il vous plaît.']];
const VOICE=['ko-KR','en-US','th-TH','ja-JP','zh-CN','zh-TW','vi-VN','es-ES','fr-FR'];
const noWords=b=>{const names=ks=>ks.map(k=>PEOPLETEXT['N_'+k]?.[0]).filter(Boolean).join(', '),alg=b.allergies||(b.alg?b.no:[])||[],rest=(b.no||[]).filter(k=>!alg.includes(k)),other=[names(rest),b.noText].filter(Boolean).join(', ');return [alg.length?'알레르기 · '+names(alg):'',other?'안 먹어요 · '+other:''].filter(Boolean).join(' / ')};
const eat=b=>noWords(b)?`<p class="noeat ${b.alg?'alg':''}">${ic('talk')}<span><b>${esc(noWords(b))}</b></span></p>`:'';
const tag=b=>b.sample?'<i class="ex">예시</i>':'<i class="ex new">방금 들어옴</i>';
const row=(b,attr,sub)=>`<button type="button" class="row ${b.st}" ${attr}><time>${hm(b.at)}</time><span><b>${day78(b)} · ${party(b)}</b><small>${sub}</small></span><em class="st ${b.st}">${ST[b.st]}</em>${ic('go')}</button>`;

const people83=rows=>rows.reduce((n,b)=>n+b.n,0);
function sums83(i,live){
 const showPrice=!real(i)&&PLACES[i][7]!==3;
 return `<section class="today83" aria-label="오늘 예약 현황"><h2>오늘 예약 <small>총 ${live.length}건</small></h2>${['ok','wait'].map(status=>{
  const rows=live.filter(b=>b.st===status),amount=rows.every(b=>Number.isFinite(price(b)))?rows.reduce((n,b)=>n+price(b),0):null;
  return `<div><b class="${status}">${status==='ok'?'확정':'대기'}</b><span>${rows.length}건 · ${people83(rows)}명</span>${showPrice?`<strong>${won(amount)}</strong>`:''}</div>`
 }).join('')}${showPrice?'<p class="sub">예약 금액 기준 · 결제 여부는 매장에서 확인해 주세요.</p>':''}</section>`
}

// The shop and guest share the local demo history. Only demo owners can publish profiles.
const city86=PJLocal86;
function owner86(i){
 const p=city86.host(i),r=city86.report(i),events=r.books,seen=r.views;
 const inlet=(label,list)=>list.length?`<details class="rows86"><summary>${label}</summary>${list.map(([k,a,b])=>`<p><strong>${esc(k)}</strong><span>조회 ${a} · 요청 ${b}</span></p>`).join('')}</details>`:'';
 const s=p?.slot,slot=s&&city86.capacity(i,s.day,events);
 return `${real(i)?'':`<section class="card owner86">
  <div class="ownerHead86"><h2>여행자에게 보이는 내 가게</h2><i class="ex">시연</i></div>
  ${p?`<div class="person86">${p.photo?`<img src="${p.photo}" alt="">`:''}<div><b>${esc(p.name)}</b><p>${p.langs.map(n=>LN[n]).join(' · ')}</p></div></div><p class="sub">${esc(p.about)}</p>`:'<p>진행자와 준비물을 소개하고, 여행자 언어로 안내해 보세요.</p>'}
  ${p?.to!=null?`<p class="pair86">${city86.joint(i)?'함께 만든 코스':'내 추천'} · ${esc(name(p.to))}${p.ad?' · 광고·제휴':''}</p>`:''}
  ${Object.keys(city86.hosts()).map(Number).filter(j=>city86.host(j).to===i&&city86.host(j).joint&&(!city86.joint(i)||p.to!==j)).map(j=>`<p class="pair86">${esc(name(j))}에서 공동 코스를 제안했어요. 같은 가게를 고르시면 서로 연결돼요.</p>`).join('')}
  <button class="btn main" data-hostedit="1">${p?'소개와 동네 추천 수정':'소개와 동네 추천 등록'}</button>
  <button class="btn quiet" data-seat86="1">${slot?`${s.day.slice(5)} · ${hm(s.at)} 잔여 ${slot.left}명 · 변경`:'날짜별 잔여 인원 등록'}</button>
  ${p?`<a class="hostPreview86" href="./?tab=${PLACES[i][7]===3?'food':'jeju'}&place=${i}&lang=ko&v=93-journeys.1" target="_blank" rel="noopener">여행자 화면 보기 ↗</a>`:''}</section>`}
  <section class="card owner86"><h2>동네에서 이어진 방문</h2><p class="sub">이 기기의 시연 기록 · 예시 예약 제외</p>
   <div class="numbers86">${[['상세 조회',seen],['추천 유입',r.via],['예약 요청',events.length],['방문 표시',r.visits.length]].map(([a,n])=>`<span>${a}<b>${n}</b></span>`).join('')}</div>
   <p class="sub">조회 대비 요청 ${seen?Math.round(events.length*100/seen)+'%':'집계 전'} · 수락 ${events.filter(b=>b.st==='ok').length}건</p>
   ${inlet('언어별 조회와 요청',r.inLanguage.map(([l,...rest])=>[langName(l),...rest]))}
   ${inlet('출발 국가·지역별 조회와 요청',r.nations.map(([c,...rest])=>[city86.regionLabel(c),...rest]))||'<p class="sub">국가·지역은 여행자가 통계에 참여한 경우에만 집계해요.</p>'}
  </section>`
}
const field86=(id,label,val,size=200)=>`<label class="field86">${label}<textarea id="${id}" maxlength="${size}" rows="2">${esc(val||'')}</textarea></label>`;
let file86='',reading86=false;
function hostForm86(i){
 if(!city86.editable(i))return;
 const p=city86.host(i)||{langs:[0]},partners=PLACES.map((a,j)=>j).filter(j=>city86.close(i,j)&&(real(j)||city86.editable(j))).sort((a,b)=>Number(real(a))-Number(real(b))||name(a).localeCompare(name(b),'ko'));
 file86=p.photo||'';reading86=false;
 show('여행자에게 보이는 내 가게',`<form id="host86" class="editor86" data-i="${i}">
 <p>시연용 매장 · ${esc(name(i))}</p>
 <label class="field86">진행자 또는 운영자 이름<input required id="alias86" maxlength="32" value="${esc(p.name||'')}"></label>
 <label class="field86">활동 시작 연도 (선택)<input id="year86" type="number" min="1900" max="${new Date().getFullYear()}" value="${p.since||''}"></label>
 <label class="field86">소개 사진 (선택)<input type="file" accept="image/jpeg,image/png,image/webp" id="photo86"></label>
 <div id="picture86">${file86?`<img alt="소개 사진" src="${file86}"><button type="button" data-clearphoto="1">사진 빼기</button>`:''}</div>
 ${field86('about86','소개 · 한국어로 작성',p.about)}
 <fieldset><legend>현장에서 직접 안내 가능한 언어</legend><div class="langs86">${LN.map((l,k)=>`<label><input type="checkbox" id="ln86-${k}" ${p.langs.includes(k)?'checked':''}>${esc(l)}</label>`).join('')}</div></fieldset>
 ${PLACES[i][7]===3?field86('ingredient86','직접 확인한 제주산 재료와 메뉴',p.ingredient,100):field86('prep86','준비물 · 난이도 · 참여 조건',p.prep)}
 ${field86('tip86','현장 안전 수칙과 이웃을 위한 안내',p.tip)}
 <label class="field86">내가 추천하는 이웃 가게<select id="neighbor86"><option value="">선택 안 함</option>${partners.map(j=>`<option value="${j}" ${j===p.to?'selected':''}>${real(j)?'':'[시연] '}${esc(name(j))} · ${esc(area(j))}</option>`).join('')}</select></label>
 ${field86('why86','직접 추천하는 이유',p.why)}
 <label class="tick86"><input type="checkbox" id="ad86" ${p.ad?'checked':''}>광고·제휴 관계가 있어요</label>
 <label class="tick86"><input type="checkbox" id="joint86" ${p.joint?'checked':''}>서로 추천하면 공동 코스로 공개할게요</label>
 <p class="sub">서로 동의한 두 시연 매장만 공동 코스를 만들 수 있어요. 실제 장소는 개인 추천으로 표시해요.</p>
 <label class="tick86"><input type="checkbox" id="agree86" required>사진과 글의 공개 권한이 있으며, 이 기기에서 소개와 추천을 공개하고 글을 AI로 번역하는 데 동의해요.</label>
 <p id="note86" role="alert"></p><button class="btn main" type="submit">저장하고 공개</button>
 ${city86.host(i)?'<button data-unlist86="1" class="btn quiet" type="button">소개와 추천 공개 중지</button>':''}</form>`)
}
async function photo86(el){
 const f=el.files?.[0],note=$('note86');if(!f)return;
 reading86=true;note.textContent='사진 준비 중…';
 try{
  if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>8388608)throw Error();
  const bitmap=await createImageBitmap(f);if(el!==$('photo86')){bitmap.close();return}
  const c=document.createElement('canvas');c.width=c.height=180;const side=Math.min(bitmap.width,bitmap.height);
  c.getContext('2d').drawImage(bitmap,(bitmap.width-side)/2,(bitmap.height-side)/2,side,side,0,0,180,180);bitmap.close();
  file86=c.toDataURL('image/jpeg',.8);$('picture86').innerHTML=`<img alt="소개 사진" src="${file86}"><button type="button" data-clearphoto="1">사진 빼기</button>`;note.textContent=''
 }catch{note.textContent='8MB 이하의 JPG, PNG, WebP 사진을 골라 주세요.'}finally{reading86=false}
}
function seats86(i){
 const p=city86.host(i);if(!p)return show('잔여 인원 등록','<p>여행자가 안내를 확인하도록 먼저 매장 소개를 등록해 주세요.</p><button class="btn main" data-hostedit="1">소개 등록하기</button>');
 const s=p.slot,a=PLACES[i];
 show('날짜별 잔여 인원',`<form class="editor86" id="slots86" data-i="${i}"><p>${esc(name(i))} · ${hm(a[3])}~${hm(a[4])}</p><p class="sub">특정 회차 한 개의 정원을 지정해요. 요청 중인 인원과 수락한 인원은 자동으로 빼요. 다른 회차에는 기존 예약 규칙을 적용해요.</p>
 <label class="field86">날짜<input id="sd86" type="date" required min="${todayShop()}" value="${s?.day||todayShop()}"></label>
 <label class="field86">시작 시각<input id="st86" type="time" required step="600" value="${hm(s?.at??a[3])}"></label>
 <label class="field86">총 정원 (0명이면 마감)<input type="number" id="sc86" min="0" max="99" required value="${s?.cap??6}"></label>
 <p id="note86" role="alert"></p><button class="btn main" type="submit">회차 저장</button>${s?'<button type="button" class="btn quiet" data-removeslot="1">회차 설정 해제</button>':''}</form>`)
}
function submitHost86(form){
 const i=+form.dataset.i,p=city86.host(i),v=k=>$(k+'86')?.value.trim()||'',checked=k=>!!$(k+'86')?.checked;
 if(!city86.editable(i)||i!==pick())return hide();
 const fail=m=>{$('note86').textContent=m};
 let next;
 if(form.id==='slots86'){
  const day=v('sd'),at=v('st').split(':').map(Number).reduce((a,b)=>a*60+b,0),cap=+v('sc'),a=PLACES[i];
  if(!p||day<todayShop()||!v('sc')||!v('st')||at%10||at<a[3]||at+a[1]+a[2]>a[4]||!Number.isInteger(cap)||cap<0||cap>99)return fail('영업시간 안의 10분 단위 시각과 정원을 확인해 주세요.');
  const n=PJBook.all().filter(b=>b.i===i&&b.d===day&&b.at===at&&['wait','ok'].includes(b.st)).reduce((a,b)=>a+b.n,0);
  if(cap<n)return fail(`이미 ${n}명이 요청 또는 확정 상태예요.`);
  next={...p,slot:{day,at,cap}}
 }else{
  const to=v('neighbor')===''?null:+v('neighbor'),langs=L.map((_,k)=>k).filter(k=>$('ln86-'+k)?.checked);
  if(!v('alias')||!v('about')||!langs.length||reading86||!checked('agree'))return fail('이름, 소개, 언어와 공개 동의를 확인해 주세요.');
  if(to!==null&&(!city86.close(i,to)||!v('why')))return fail('가까운 가게를 선택한 뒤 추천 이유를 적어 주세요.');
  if(checked('joint')&&!city86.editable(to))return fail('공동 코스에는 가까운 시연 매장을 선택해 주세요.');
  next={...p,name:v('alias'),since:+v('year'),about:v('about'),langs,photo:file86,tip:v('tip'),prep:v('prep'),ingredient:v('ingredient'),why:v('why'),ad:checked('ad'),consent:true,joint:checked('joint'),to}
 }
 if(!city86.save(i,next))return fail('저장하지 못했어요.');hide();say('여행자 화면에 반영했어요.')
}

function feedback86(i){
 const visits=city86.visits().filter(v=>v.i===i&&v.review);
 return visits.length?`<section class="group"><h2>방문자가 남긴 후기</h2>
 ${visits.map(v=>`<article class="card owner86"><small>${v.day} · ${langName(v.lang)} · 이 기기</small><p>${esc(v.ko||v.review)}</p>
 ${v.clip?`<a class="hostPreview86" href="${esc(v.clip)}" target="_blank" rel="noopener noreferrer">${v.clip.startsWith('https://www.instagram.')?'Instagram':'TikTok'} · 영상 후기 보기 ↗</a>`:''}
 ${v.lang!=='ko'?(v.ko?`<details><summary>AI 번역 · 원문 보기</summary><p>${esc(v.review)}</p></details>`:`<button class="link" data-translate86="${v.key}">한국어로 번역</button>`):''}
 ${v.reply?`<p class="pair86">${esc(v.reply)}</p>`:''}
 <button class="btn quiet" data-review86="${v.key}">${v.reply?'답글 수정':'답글 쓰기'}</button></article>`).join('')}</section>`:''
}
const reviewBy86=key=>city86.visits().find(v=>v.key===key&&v.i===pick()&&v.review);
async function reviewAction86(id,mode,button){
 const v=reviewBy86(id);if(!v)return;
 if(mode==='open')return show('방문 후기 답글',`<div class="editor86"><p>${esc(v.ko||v.review)}</p>${field86('response86','한국어 답글',v.reply)}
 <p class="sub">${langName(v.lang)} · ${v.lang==='ko'?'등록 전에 답글을 확인하세요.':'개인정보를 제외해 주세요. AI 번역문을 확인한 후 등록해요.'}</p>
 <p role="status" id="resp86"></p><button class="btn main" data-post86="${id}">답글 미리보기</button></div>`);
 const raw=mode==='guest'?v.review:$('response86')?.value.trim();
 if(!raw)return;
 if(mode==='reply'&&button.prepared?.raw===raw){
  if(!city86.setVisit(v.i,v.day,{reply:raw,out:button.prepared.out}))return say('저장하지 못했어요.');
  hide();say('답글을 등록했어요.');return
 }
 button.disabled=true;button.textContent='처리 중…';
 try{
  const out=v.lang==='ko'?raw:pjClean80(await translate(raw,mode==='guest'?v.lang:'ko',mode==='guest'?'ko':v.lang));
  if(!out||!pjLang80(out,mode==='guest'?0:li(v.lang)))throw Error();
  if(reviewBy86(id)?.review!==v.review)return;
  if(mode==='guest'){if(!city86.setVisit(v.i,v.day,{ko:out}))throw Error();draw()}
  else if($('resp86')&&$('response86')?.value.trim()===raw){button.prepared={raw,out};$('resp86').textContent=out;button.textContent='확인하고 등록'}
 }catch{button.textContent='다시 시도';say('처리하지 못했어요. 원문을 확인해 주세요.')}finally{button.disabled=false}
}
function ownerAction86(x,b){
 if(x.review86||x.translate86||x.post86){reviewAction86(x.review86||x.translate86||x.post86,x.review86?'open':x.translate86?'guest':'reply',b);return true}
 if(!city86.editable(pick()))return false;
 if(x.hostedit)hostForm86(pick());
 else if(x.seat86)seats86(pick());
 else if(x.clearphoto){file86='';$('photo86').value='';$('picture86').innerHTML=''}
 else if(x.removeslot||x.unlist86){
  const p=city86.host(pick());
  if(+$((x.removeslot?'slots':'host')+'86').dataset.i!==pick()||!p)return true;
  if(x.unlist86&&!b.dataset.confirmed){b.dataset.confirmed='1';b.textContent='한 번 더 눌러 공개 중지';return true}
  if(!city86.save(pick(),x.removeslot?{...p,slot:null}:null)){say('저장하지 못했어요.');return true}
  hide();say(x.removeslot?'회차 설정을 해제했어요.':'소개와 추천을 내렸어요.')
 }else return false;
 return true
}
document.addEventListener('change',e=>{if(e.target.id==='photo86')photo86(e.target)});
document.addEventListener('input',e=>{if(e.target.id==='response86'){const b=sheet.querySelector('[data-post86]');if(b){b.prepared=null;b.textContent='답글 미리보기';$('resp86').textContent=''}}});
window.addEventListener('storage',e=>{if([city86.key,city86.vis,city86.metrics].includes(e.key)){city86.refresh();if(!sheet.open)draw()}});

// Jeju Tourism Association, final December 2025 tables. Do not sum the provisional CSV.
function shopTour91(){
 const regions=['일본','중국','홍콩','대만','싱가포르','말레이시아','인도네시아','베트남','태국','아시아 기타','미국','서구 기타'];
 const year=[82140,1588107,49729,233590,47130,15796,16008,5784,10532,54632,55449,83290],dec=[3089,77075,4966,24009,8876,1730,657,475,1499,4340,3032,3762];
 const rows=(title,values,prev)=>{
  const total=values.reduce((a,b)=>a+b,0),fmt=n=>n.toLocaleString('ko-KR');
  const items=values.map((n,i)=>[regions[i],n]).sort((a,b)=>b[1]-a[1]);
  return `<details><summary>${title} · ${fmt(total)}명</summary>
   <p>전년 같은 기간 ${fmt(prev)}명보다 ${((total/prev-1)*100).toFixed(1)}% 증가</p>
   <ol>${items.map(([name,n])=>`<li><span>${name}</span><b>${fmt(n)}명</b><span>${(n*100/total).toFixed(1)}%</span><i style="width:${n*100/total}%" aria-hidden="true"></i></li>`).join('')}</ol></details>`
 };
 return `<details class="tour91"><summary>제주를 찾은 외국인 여행자<small>2025년 제주 전체 · 국적·지역별 통계</small></summary>
 <p>기간을 눌러 방문객 수와 비중을 확인하세요. 내 매장의 예약 현황은 위에서 확인하세요.</p>
 ${rows('2025년 전체',year,1905696)}${rows('2025년 12월',dec,108954)}
 <p><a href="https://www.visitjeju.or.kr/issue/stats/monthly.htm?month=12&amp;year=2025" target="_blank" rel="noopener">제주특별자치도관광협회 확정 통계 ↗</a></p>
 <h3>손님과 통역하기</h3><p>손님이 편한 언어를 먼저 물어보세요.</p>
 <div>${L.slice(1).map(lang=>`<button type="button" data-talk="${lang}">${langName(lang)}</button>`).join('')}</div></details>`
}

const V={
 // Question: what needs my answer now?
 home(i){
  const all=list(i),wait=all.filter(b=>date78(b)>=todayShop()&&b.st==='wait').sort((a,b)=>!!a.sample-!!b.sample||date78(a).localeCompare(date78(b))||a.at-b.at),live=all.filter(b=>date78(b)===todayShop()&&(b.st==='ok'||b.st==='wait')),b=wait[0],next=all.find(b=>b.st==='ok'&&date78(b)>=todayShop());
  const lead=b?`<section class="lead"><p class="eyebrow"><span>${day78(b)} · 새 예약이 왔어요</span>${wait.length>1?`<span class="count">1 / ${wait.length}</span>`:''}</p>
    <h1><strong>${hm(b.at)}</strong><small>~ ${hm(ends(b))}</small></h1><p class="what"><b>${party(b)}</b> · ${langName(b.lang)}${PLACES[i][7]===3?'':' · '+won(price(b))}</p>${eat(b)}${tag(b)}
    <div class="acts"><button type="button" class="btn quiet" data-no="${b.id}">못 받아요</button><button type="button" class="btn main" data-ok="${b.id}">예약 받기</button></div></section>`
   :next?`<section class="lead"><p class="eyebrow"><span>${day78(next)} · 다음에 올 손님</span></p><h1><strong>${hm(next.at)}</strong><small>~ ${hm(ends(next))}</small></h1><p class="what"><b>${party(next)}</b> · ${langName(next.lang)}</p><div class="acts"><button type="button" class="btn main" data-open="${next.id}">손님 정보 보기</button></div></section>`
   :`<section class="lead"><p class="eyebrow"><span>오늘</span></p><h1 class="say">아직 예약이 없어요</h1><p class="what">여행자용 앱에서 이 매장을 예약하면 바로 여기에 떠요.</p></section>`;
  return `${lead}${sums83(i,live)}
   ${openLine(i)}${[0,1,-1].map(k=>{const subset=all.filter(b=>Math.sign(date78(b).localeCompare(todayShop()))===k);return subset.length?`<section class="group"><h2>${sk78(k===0?'today78':k===1?'later78':'history78')}</h2><div class="rows">${subset.map(b=>row(b,`data-open="${b.id}"`,langName(b.lang)+(b.moved?' · 제안한 시간으로 옮김':b.took!==undefined?' · 다른 액티비티로 바꿈':'')+(b.sample?' · 예시':''))).join('')}</div></section>`:''}).join('')}`},
 // Question: who is coming, and how do I talk with them?
 guests(i){
  const all=list(i).filter(b=>date78(b)===todayShop()&&(b.st==='ok'||b.st==='wait')),by={},confirmed=all.filter(b=>b.st==='ok'),pending=all.filter(b=>b.st==='wait');confirmed.forEach(b=>by[b.lang]=(by[b.lang]||0)+b.n);
  const top=Object.entries(by).sort((a,b)=>b[1]-a[1]),n=people83(confirmed),first=confirmed[0],asks=PJBook.asks().filter(a=>a.i?.includes(i)).slice(-3).reverse();
  return `${chatList(i)||'<section class="group"><h2>받은 메시지</h2><p class="sub">아직 대화가 없어요. 문의가 오면 여기서 답할 수 있어요.</p></section>'}${first?`<section class="lead"><p class="eyebrow"><span>오늘 확정 손님</span></p><h1><strong>${n}</strong><small>명</small></h1>
    <div class="split" role="img" aria-label="${top.map(([k,v])=>`${langName(k)} ${v}명`).join(', ')}">${top.map(([k,v],x)=>`<i class="c${x}" style="flex:${v}"></i>`).join('')}</div>
    <ul class="key">${top.map(([k,v],x)=>`<li><i class="c${x}"></i>${langName(k)} <b>${v}명</b></li>`).join('')}</ul>
    <div class="acts"><button type="button" class="btn main" data-talk="${first.lang==='ko'?'en':first.lang}">${ic('mic')}${hm(first.at)} · ${first.lang==='ko'?'통역 언어 선택':langName(first.lang)+' 통역하기'}</button></div></section>`:`<section class="lead"><h1 class="say">오늘 확정된 손님이 없어요</h1><p class="what">예약을 받으면 손님의 언어를 여기서 볼 수 있어요.</p><div class="acts"><button type="button" class="btn main" data-talk="en">${ic('mic')}말로 통역하기</button></div></section>`}
   ${all.length?`<section class="group"><h2>예약 손님</h2><p class="sub">확정 ${n}명 · 대기 ${people83(pending)}명　눌러서 예약 상세 보기</p><div class="rows">${all.map(b=>`<button type="button" class="row" data-open="${b.id}"><time>${hm(b.at)}</time><span><b>${b.st==='ok'?'확정':'대기'} · ${party(b)}</b><small>${langName(b.lang)} · ${b.again?'두 번째 방문':'첫 방문'}${b.sample?' · 예시':''}</small></span>${ic('go')}</button>`).join('')}</div></section>`:''}
   ${asks.length||!real(i)?`<section class="group"><h2>하루방이 받은 질문</h2><p class="sub">이 매장을 두고 여행자가 물어본 말이에요.</p><div class="rows asks">${asks.map(a=>`<div class="row"><span><b>${esc(a.x)}</b><small>${langName(a.lang)} · 시연에서 방금</small></span></div>`).join('')}${ASK(i).map(([q,n])=>`<div class="row"><span><b>${q}</b><small>2026년 3분기 · 예시</small></span><em class="num">${n}번</em></div>`).join('')}</div></section>`:''}
   ${shopTour91()}
   <p class="foot">손님의 이름과 연락처는 매장에 전달되지 않아요.</p>`},
 // Question: who is waiting for a reply?
 reviews(i){
  if(real(i)&&city86.visits().some(v=>v.i===i&&v.review))return '';
  if(real(i))return none('아직 후기가 없어요','실제 매장이라 예시 후기를 넣지 않았어요. 손님이 남긴 후기가 여기에 모여요.');
  const R=REV[i],left=R.filter((_,k)=>!replies[i+':'+k]?.out).length,avg=(R.reduce((a,r)=>a+r[1],0)/R.length).toFixed(1);
  return `<section class="lead"><p class="eyebrow"><span>전체 기간 · 후기 ${R.length}개</span><i class="ex">예시</i></p><h1><strong>${avg}</strong><small>/ 5</small></h1><p class="what">${left?`<b>${left}개</b> 후기가 답글을 기다려요.`:'모든 후기에 답했어요.'}</p></section>
   ${R.map((r,k)=>{const id=i+':'+k,a=replies[id];return `<article class="card"><p class="by"><b class="stars" aria-label="별점 ${r[1]}점">${'★'.repeat(r[1])}<span>${'★'.repeat(5-r[1])}</span></b>${LN[r[0]]}</p><p class="quote" id="rv${k}">${r[3]}</p>
    <div class="line"><button type="button" class="link" data-orig="${k}" aria-expanded="false">원문 보기</button>${a?'':`<button type="button" class="btn main small" data-write="${id}">답글 쓰기</button>`}</div>
    ${a?`<div class="answer"><small>내 답글</small><p>${esc(a.ko)}</p>${a.out?`<p lang="${L[r[0]]}" class="their">${esc(a.out)}</p>`:a.err?'<p class="no">번역하지 못했어요.</p>':'<p class="their wait">손님의 언어로 바꾸고 있어요</p>'}<button type="button" class="link" data-write="${id}">${a.err?'다시 보내기':'고치기'}</button></div>`:''}</article>`}).join('')}`},
 // Question: how did the quarter go, and what should I change?
 report(i){
  if(real(i))return ruleCard(i)+infoCard(i)+none('장사 기록은 쌓이면 보여요','실제 매장이라 예시 수치를 넣지 않았어요. 예약과 질문이 모이면 분기마다 정리해 드려요.');
  const q=stats(i),max=r=>Math.max(...r.map(x=>x[1])),m1=max(q.lang),m2=max(q.time);
  return `${ruleCard(i)}${infoCard(i)}<h2 class="part-t">장사 기록</h2><section class="lead"><p class="eyebrow"><span>2026년 3분기 · 7~9월</span><i class="ex">예시 데이터</i></p><h1 class="say">손님 3명 중 2명이<br>외국인이에요</h1><dl class="sum in"><div><dt>예약</dt><dd>${q.n}<small>건</small></dd><dd class="up">${ic('up')}지난 분기보다 ${q.up}건</dd></div><div><dt>취소율</dt><dd>${q.cancel}<small>%</small></dd><dd>예약 100건당 ${q.cancel}건</dd></div></dl></section>
   <section class="group"><h2>다음 분기에 해 볼 일</h2><p class="sub">2026년 3분기 예시 기준 · 매장에서 직접 할 일이에요.</p><ol class="todo">${q.todo.map(([a,b,c])=>`<li><b>${a}</b><span>${b}</span><small>${c}</small><small class="action83">${a.includes('할인')?'매장 담당자 · 현장 할인 조건 정하기':a.includes('소개')||a.includes('질문')?'매장 담당자 · 매장 소개 채널에서 수정':'매장 담당자 · 현장 안내물과 매장 소개 채널에 반영'}</small></li>`).join('')}</ol></section>
   <section class="card"><h3>손님이 쓰는 언어</h3><div class="bars">${q.lang.map(([n,v])=>`<div class="${v===m1?'top':''}"><span>${n}</span><i><u style="width:${v/m1*100}%"></u></i><b>${v}%</b></div>`).join('')}</div></section>
   <section class="card"><h3>예약이 몰리는 시간</h3><div class="cols">${q.time.map(([n,v])=>`<div class="${v===m2?'top':''}"><b>${v}건</b><i style="height:${Math.round(v/m2*96)}px"></i><span>${n}</span></div>`).join('')}</div></section>
   <section class="card"><h3>후기에 자주 나온 말</h3><ul class="words">${q.word.map(([n,v,bad])=>`<li class="${bad?'bad':''}"><small>${bad?'고칠 점':'칭찬'}</small><b>${n}</b><em>${v}번</em></li>`).join('')}</ul></section>`}
};
const none=(a,b)=>`<section class="lead"><h1 class="say">${a}</h1><p class="what">${b}</p></section>`;
const ASK=i=>real(i)?[]:({5:[['수영을 못해도 할 수 있나요?',34],['옷은 어디서 갈아입나요?',21],['몇 살부터 할 수 있나요?',17]],3:[['돼지고기가 안 들어간 메뉴가 있나요?',41],['혼자 가도 되나요?',18],['카드로 낼 수 있나요?',15]]}[PLACES[i][7]]||[['영어 설명이 있나요?',29],['비가 와도 하나요?',22],['아이도 함께할 수 있나요?',16]]);
function stats(i){
 const k=i*7%5,sea=PLACES[i][7]===5,food=PLACES[i][7]===3,top=ASK(i)[0];
 const lang=[['중국어 번체',26-k],['영어',22+k],['일본어',17],['한국어',35]].sort((a,b)=>b[1]-a[1]),time=food?[['점심',96+k],['오후',41],['저녁',63]]:[['오전',44+k],['이른 오후',88],['늦은 오후',37]];
 const word=sea?[['강사가 친절해요',38],['물이 맑아요',31],['탈의실이 좁아요',14,1]]:food?[['맛있어요',52],['양이 넉넉해요',24],['메뉴 설명이 어려워요',16,1]]:[['친절해요',36],['사진이 잘 나와요',27],['안내가 부족해요',12,1]];
 const low=time.reduce((a,t)=>t[1]<a[1]?t:a),high=time.reduce((a,t)=>t[1]>a[1]?t:a),n=time.reduce((a,t)=>a+t[1],0);
 return{n,up:24+k,cancel:8+k,lang,time,word,todo:[
  ['자주 묻는 질문에 먼저 답해 두기',`"${top[0]}"의 답을 매장 소개에 적어 보세요.`,`2026년 3분기에 ${top[1]}번 들어온 질문`],
  [`${low[0]} 시간에 2인 할인 시험하기`,'비어 있는 시간을 먼저 채워 보세요.',`${high[0]} ${high[1]}건, ${low[0]} ${low[1]}건`],
  [sea?'탈의실 안내 사진 올리기':food?'메뉴판에 재료 그림 넣기':'안내문을 네 언어로 준비하기',sea?'미리 보면 불편을 덜 느껴요.':food?'글을 몰라도 고를 수 있어요.':'영어, 일본어, 중국어 손님이 많아요.',`후기에 "${word[2][0]}" ${word[2][1]}번`]]}
}
/* ---- how this shop takes bookings ---- */
const ruleOf=i=>PJBook.rules()[i]||{};
const openLine=i=>{const r=ruleOf(i);return `<button type="button" class="open-line ${r.off?'off':''}" data-tab="report"><b>${r.off?'지금은 예약을 받지 않아요':'예약을 받고 있어요'}</b><small>${real(i)&&!infoOf(i)?sk78('estimate78')+' · ':''}${hm(PLACES[i][3])}~${hm(PLACES[i][4])}${r.rest?` · 쉬는 시간 ${hm(r.rest[0])}~${hm(r.rest[1])}`:''} · 한 번에 ${r.teams??2}팀</small>${ic('go')}</button>`};
function rest83(i){
 const r=ruleOf(i).rest||[900,960],times=v=>Array.from({length:48},(_,k)=>k*30).map(m=>`<option value="${m}" ${m===v?'selected':''}>${hm(m)}</option>`).join('');
 show('쉬는 시간 설정',`<p class="sub">매일 이 시간에 새 예약을 받지 않아요. 기존 예약은 그대로 유지돼요.</p>
 <div class="hours"><label class="field">시작<select id="restFrom">${times(r[0])}</select></label><label class="field">끝<select id="restTo">${times(r[1])}</select></label></div>
 <div id="restImpact" class="bubble" aria-live="polite"></div><div class="acts"><button type="button" class="btn quiet" data-close>취소</button><button type="button" class="btn main" data-applyrest="${i}">적용하기</button></div>${ruleOf(i).rest?'<button type="button" class="link" data-unrest="'+i+'">쉬는 시간 해제</button>':''}`);
 restImpact83(i)
}
function restImpact83(i){
 const from=+$('restFrom').value,to=+$('restTo').value,btn=sheet.querySelector('[data-applyrest]'),box=$('restImpact');
 const invalid=to<=from||from<PLACES[i][3]||to>PLACES[i][4];
 btn.disabled=invalid;
 if(invalid){box.textContent='영업시간 안에서 끝을 시작보다 늦게 설정해 주세요.';return null}
 const overlap=list(i).filter(b=>['wait','ok'].includes(b.st)&&date78(b)>=todayShop()&&b.at<to&&ends(b)>from);
 box.innerHTML=overlap.length?`<b>겹치는 예약 ${overlap.length}건</b>`+overlap.map(b=>`<p>${day78(b)} ${hm(b.at)}–${hm(ends(b))} · ${b.n}명 · ${b.st==='ok'?'확정':'대기'}</p>`).join(''):'겹치는 예약이 없어요.';
 return [from,to]
}
const ruleCard=i=>{const r=ruleOf(i),teams=r.teams??2;
 return `<section class="card rules"><div class="line"><div><h3>예약 받기</h3><p class="sub">${r.off?'여행자에게 "오늘은 예약을 받지 않아요"로 보여요.':'여행자가 지금 예약할 수 있어요.'}</p></div><button type="button" class="switch" role="switch" aria-checked="${!r.off}" aria-label="예약 받기" data-off="${r.off?'':1}"><i></i></button></div>
  <div class="line"><div><h3>한 번에 받는 팀 수</h3><p class="sub">차면 그 시간은 닫혀요.</p></div><div class="step"><button type="button" data-teams="${teams-1}" aria-label="한 팀 줄이기" ${teams<2?'disabled':''}>−</button><b>${teams}팀</b><button type="button" data-teams="${teams+1}" aria-label="한 팀 늘리기" ${teams>8?'disabled':''}>+</button></div></div>
  <div class="line"><div><h3>쉬는 시간</h3><p class="sub">그 시간에는 예약이 들어오지 않아요.</p></div><button type="button" class="switch" role="switch" aria-checked="${!!r.rest}" aria-label="쉬는 시간" data-rest="${r.rest?'':1}"><i></i></button></div>
  ${r.rest?`<button class="link" data-rest="edit">${hm(r.rest[0])}–${hm(r.rest[1])} 변경</button>`:''}</section>`};
/* ---- messages: the guest writes in their language, the shop reads and answers in Korean ---- */
const unread=i=>PJBook.chats(i).filter(m=>m.from==='guest'&&!m.read).length;
let currentGuest='';
const thread78=(i,id=currentGuest)=>PJBook.chats(i).filter(m=>!id||PJBook.thread(m)===id);
const lastGuest=i=>thread78(i).filter(m=>m.from==='guest').pop();
const guestBook=(i,lang)=>PJBook.all().filter(b=>b.i===i&&(b.guest?b.guest===currentGuest:b.lang===lang&&currentGuest.startsWith('legacy-'))&&b.st!=='cancel').pop();
const koText=m=>m.from==='shop'||m.lang==='ko'?m.text:m.out||m.text;
function chatList(i){
 const guests=[...new Set(PJBook.chats(i).filter(m=>m.from==='guest').map(PJBook.thread))];
 if(!guests.length)return '';
 return `<section class="group"><h2>받은 메시지</h2><div class="rows">${guests.map((id,n)=>{
  const thread=thread78(i,id),g=thread.filter(m=>m.from==='guest').pop(),last=thread.at(-1),count=thread.filter(m=>m.from==='guest'&&!m.read).length;
  return `<button type="button" class="row" data-chat="${esc(id)}"><span><b>${sk78('person78',n+1)} · ${langName(g.lang)}</b><small class="last">${esc(koText(last))}</small></span>${count?`<em class="st wait">${count}</em>`:''}${ic('go')}</button>`
 }).join('')}</div></section>`
}
const bubble=m=>`<li class="${m.from==='shop'?'me':'guest'}"><p>${esc(koText(m))}</p>${m.wait?'<small>번역하고 있어요</small>':m.err?`<small class="bad">번역하지 못해 쓴 그대로 보냈어요</small><button type="button" data-remsg="${m.id}">다시 번역</button>`:m.lang!=='ko'||m.to?`<details><summary>${m.from==='shop'?'손님이 보는 말':'원문 보기'}</summary><small lang="${m.from==='shop'?m.to:m.lang}">${esc(m.from==='shop'?m.out||m.text:m.text)}</small></details>`:''}</li>`;
function chat(){
 const i=pick();if(!currentGuest)currentGuest=PJBook.thread(lastGuest(i)||{});PJBook.seen(i,'guest',currentGuest);const g=lastGuest(i);if(!g)return hide();const b=guestBook(i,g.lang),closed=PJBook.shut(i,currentGuest);
 show(`${langName(g.lang)} 손님`,`${b?`<dl class="facts small"><div><dt>예약</dt><dd>${day78(b)} · ${hm(b.at)} · ${party(b)}</dd></div></dl>${eat(b)}`:'<p class="sub">아직 예약하지 않은 손님이에요.</p>'}<ol class="chat-log" id="chat-log">${thread78(i).map(bubble).join('')}</ol>
  ${closed?'<p class="sub">이 손님의 메시지를 막았어요.</p><button type="button" class="btn quiet" data-unshut>다시 받기</button>':`<p class="lab">눌러서 바로 보내기</p><div class="chips">${SHOPQUICK.map((q,k)=>`<button type="button" data-ready="${k}">${q[0]}</button>`).join('')}</div>
  <form id="cf"><label class="sr" for="ct">한국어로 답하기</label><textarea id="ct" rows="2" maxlength="200" placeholder="한국어로 쓰면 ${langName(g.lang)}로 가요"></textarea><div class="acts"><button type="button" class="btn quiet" data-draft>하루방 답 초안</button><button class="btn main">보내기</button></div></form>`}
  <p class="sub">손님의 이름과 연락처는 보이지 않아요. 대화는 7일 뒤 지워져요. ${closed?'':'<button type="button" class="link" data-shut>이 손님 막기</button>'}</p>`);
 const l=$('chat-log');l.scrollTop=l.scrollHeight
}
async function send(text,ready){
 const i=pick(),to=lastGuest(i)?.lang;if(!to||PJBook.shut(i,currentGuest))return;const id=PJBook.tell({i,guest:currentGuest,from:'shop',text,lang:'ko',to,...(ready?{out:ready}:to==='ko'?{out:text}:{wait:1})});chat();draw();
 if(!ready&&to!=='ko')await turn(id,text,'ko',to)
}
async function turn(id,text,from,to){
 PJBook.setMsg(id,{wait:1,err:0});again();try{PJBook.setMsg(id,{out:await translate(text,from,to),wait:0,err:0})}catch{PJBook.setMsg(id,{wait:0,err:1})}again()
}
const again=()=>{if($('chat-log')){const v=$('ct')?.value,f=document.activeElement?.id==='ct';chat();if($('ct')){$('ct').value=v||'';if(f)$('ct').focus({preventScroll:true})}}draw()};
// The draft rests only on what this shop has written down. Nothing goes out until the owner sends it.
async function draftReply(b){
 const i=pick(),g=lastGuest(i),v=PJBook.infos()[i]||infoOf(i),r=ruleOf(i);if(!g)return;b.disabled=true;b.textContent='쓰고 있어요';
 const facts={shop:name(i),kind:real(i)?RM[i].sub[0]:'',prices:v?v.items.map(m=>`${m.name} ${won(m.won)}`):'적어 둔 요금 없음',hours:v?`${hm(v.open)}~${hm(v.close)}`:'적어 둔 영업시간 없음',bookingToday:r.off?'받지 않음':'받는 중',rest:r.rest?r.rest.map(hm).join('~'):'없음',rule:'사장님이 손님에게 보낼 답장 초안이다. 존댓말 한두 문장으로 쓴다. 여기 적힌 사실만 쓰고, 없는 내용은 "확인해 보고 알려 드릴게요"라고 쓴다. 장소를 추천하지 않는다.',places:[]};
 try{const q=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+PASS},signal:AbortSignal.timeout(20000),body:JSON.stringify({question:`손님이 우리 가게에 이렇게 물었어요: "${koText(g).slice(0,150)}" 사장인 제가 손님에게 보낼 답장 문장만 써 주세요.`,lang:'ko',past:[],facts:JSON.stringify(facts)})}),o=await q.json();if(!q.ok||!o.answer)throw 0;if($('ct')){$('ct').value=String(o.answer).replace(/^["“]|["”]$/g,'').slice(0,200);$('ct').focus()}}
 catch{if($('ct'))$('ct').placeholder='초안을 쓰지 못했어요. 직접 적어 주세요.'}
 const n=document.querySelector('[data-draft]');if(n){n.disabled=false;n.textContent='하루방 답 초안'}
}
/* ---- prices and hours, shown in the traveller app as soon as they are saved ---- */
const infoOf=i=>PJBook.infos()[i]||(real(i)?null:{items:[{name:'1인 이용',won:+LISTED[i][0].replace(/,/g,'')}],open:LISTED[i][1],close:LISTED[i][2]});
const infoCard=i=>{const v=infoOf(i);return v?`<section class="card info"><div class="line"><h3>요금과 영업시간</h3><button type="button" class="link" data-info>고치기</button></div><dl>${v.items.map(m=>`<div><dt>${esc(m.name)}</dt><dd>${won(m.won)}</dd></div>`).join('')}<div><dt>영업시간</dt><dd>${hm(v.open)}~${hm(v.close)}</dd></div></dl>${PJBook.infos()[i]?`<p class="on">${ic('ok')}여행자용 앱에 보이고 있어요</p>`:''}</section>`
 :`<section class="card info"><h3>요금을 적으면 여행자 앱에 바로 보여요</h3><p class="sub">메뉴 이름은 손님의 언어로 번역돼요.</p><button type="button" class="btn main" data-info>요금과 영업시간 적기</button></section>`};
const itemRow=(m={name:'',won:''},k=0)=>`<div class="item"><input name="name" maxlength="24" aria-label="${k+1}번째 이름" placeholder="${k?'메뉴나 체험 이름':PLACES[pick()][7]===3?'대표 메뉴':'1인 체험'}" value="${esc(m.name)}" ${k?'':'required'}><input name="won" inputmode="numeric" maxlength="9" aria-label="${k+1}번째 요금" placeholder="요금" value="${m.won===''?'':(+m.won).toLocaleString('ko-KR')}" ${k?'':'required'}><span>원</span></div>`;
function infoSheet(){
 const i=pick(),v=infoOf(i)||{items:[],open:LISTED[i][1],close:LISTED[i][2]},times=n=>Array.from({length:48},(_,k)=>k*30).map(m=>`<option value="${m}" ${m===n?'selected':''}>${hm(m)}</option>`).join('');
 const rows=[...v.items];while(rows.length<3)rows.push({name:rows.length?'':RM[i]?.menu?.slice(0,24)||'',won:''});
 show('요금과 영업시간',`<form id="info"><p class="lab">첫 줄이 1인 대표 요금이 돼요. 무료면 0을 적으세요.</p><div id="items">${rows.map(itemRow).join('')}</div><button type="button" class="link" data-additem>한 줄 더하기</button>
  <div class="hours"><label class="field"><span>여는 시간</span><select name="open">${times(v.open)}</select></label><label class="field"><span>닫는 시간</span><select name="close">${times(v.close)}</select></label></div><p class="no" id="info-no" role="alert" hidden></p>
  <div class="acts stick"><button type="button" class="btn quiet" data-close>닫기</button><button class="btn main">여행자용 앱에 보내기</button></div></form>`)
}
/* ---- bottom sheets ---- */
const sheet=$('sheet');let origin=null;
function show(title,body){talking?.stop();talking=null;if(!sheet.open)origin=document.activeElement?.dataset?{...document.activeElement.dataset}:null;
 sheet.innerHTML=`<div class="sh"><header><h2>${title}</h2><button type="button" class="ib" data-close aria-label="닫기">${ic('x')}</button></header>${body}</div>`;if(!sheet.open)sheet.showModal();sheet.scrollTop=0}
function hide(){if(sheet.open)sheet.close()}
sheet.addEventListener('close',()=>{talking?.stop();talking=null;sheet.innerHTML='';const [k,v]=Object.entries(origin||{})[0]||[];if(k)document.querySelector(`[data-${k}="${CSS.escape(v)}"]`)?.focus({preventScroll:true})});
sheet.addEventListener('click',e=>{if(e.target===sheet)hide()});
function detail(id){
 const b=find(id);if(!b)return hide();const me=b.lang,ko=me==='ko',note=b.msg&&SHOPMSG[b.msg];
 const sent=`<section class="part"><h3>${ko?'손님에게 간 안내':`손님에게 ${langName(me)}로 간 안내`}</h3><div class="bubble"><p lang="${me}">${OK[me]||OK.en}${note?' '+note[li(me)]:''}</p>${ko?'':`<small>${OK.ko}${note?' '+note[0]:''}</small>`}</div>
   <p class="lab">함께 보낼 말</p><div class="chips" role="group">${notesFor(b.i).map(k=>`<button type="button" data-note="${id}|${k}" aria-pressed="${b.msg===k}">${b.msg===k?ic('ok'):''}${SHOPMSG[k][0]}</button>`).join('')}</div></section>`;
 const hello=ko?'':`<section class="part"><h3>${langName(me)}로 인사하기</h3><div class="hello">${HELLO.map((h,k)=>`<button type="button" data-hello="${k}|${li(me)}"><span><b lang="${me}">${h[li(me)]}</b><small>${h[0]}</small></span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/></svg></button>`).join('')}</div></section>`;
 show(`${day78(b)} ${hm(b.at)} ${party(b)}`,`<dl class="facts"><div><dt>상태</dt><dd><em class="st ${b.st}">${ST[b.st]}</em></dd></div><div><dt>시간</dt><dd>${hm(b.at)} ~ ${hm(ends(b))}</dd></div><div><dt>언어</dt><dd>${langName(me)}</dd></div>${PLACES[b.i][7]===3?'':`<div><dt>매장 결제</dt><dd>${won(price(b))}</dd></div>`}</dl>${eat(b)}
  ${['gear','rookie','lang','local','seat'].includes(b.request86)?`<p class="pair86">예약 질문 · ${city86.say(0,b.request86)}</p>`:''}
  ${b.st==='ok'?sent+hello:b.st==='wait'?'':b.st==='cancel'?'<p class="sub">손님이 예약을 취소했어요.</p>':`<section class="part"><h3>손님에게 ${langName(me)}로 간 안내</h3><div class="bubble"><p lang="${me}">${(WHY[b.why]||WHY.full)[li(me)]}</p><small>${(WHY[b.why]||WHY.full)[0]}</small>${b.times?.length?`<p class="sent-times">${b.times.map(hm).join(' · ')}</p>`:''}</div><p class="ai-line">${ic('talk')}<span>${b.took!==undefined?`손님이 같은 시간에 <b>${name(b.took)}</b>를 골랐어요.`:'AI 하루방이 다른 액티비티도 함께 추천했어요.'}</span></p></section>`}
  ${b.st==='wait'&&noWords(b)?`<div class="acts"><button class="btn quiet" data-unable="${id}">제외 불가</button><button class="btn main" data-omit="${id}">빼고 가능</button></div>`:''}
  <div class="acts stick">${b.st==='wait'?`<button type="button" class="btn quiet" data-no="${id}">못 받아요</button><button type="button" class="btn main" data-ok="${id}">예약 받기</button>`:b.st==='ok'?`<button type="button" class="btn quiet" data-no="${id}">예약 취소</button>${ko?'':`<button type="button" class="btn main" data-talk="${me}">${ic('mic')}말로 통역하기</button>`}`:b.st==='no'?`<button type="button" class="btn main" data-ok="${id}">다시 받기</button>`:''}</div>`)
}
// Two parties can be looked after at once.
// Saying no always carries a reason, and other times when there are any. Harubang suggests what else fits the guest's day.
const LABEL={full:'그 시간은 자리가 찼어요',many:'인원이 많아 받기 어려워요',closed:'오늘은 문을 열지 않아요',weather:'날씨가 나빠 위험해요'};
let no=null;
function freeTimes(b){
 const len=ends(b)-b.at,busy=list(b.i).filter(x=>date78(x)===date78(b)&&x.st==='ok'&&x.id!==b.id),out=[];
 for(let at=Math.max(PLACES[b.i][3],780);at+len<=PLACES[b.i][4];at+=30)if(Math.abs(at-b.at)>=30&&busy.filter(x=>at<ends(x)&&at+len>x.at).length<(ruleOf(b.i).teams??2)&&!(ruleOf(b.i).rest&&at<ruleOf(b.i).rest[1]&&at+len>ruleOf(b.i).rest[0]))out.push(at);
 return out.sort((m,n)=>Math.abs(m-b.at)-Math.abs(n-b.at)).slice(0,6).sort((m,n)=>m-n)
}
function refuse(id){no={id,why:'',times:new Set()};refuseView()}
function refuseView(){
 const b=find(no.id),was=b.st==='ok',can=freeTimes(b),times=no.why&&no.why!=='closed',me=b.lang;
 const keys=Object.keys(LABEL).filter(k=>k!=='weather'||!PLACES[b.i][5]);
 show(was?'받은 예약 취소하기':'예약을 못 받아요',`<p class="sub">${hm(b.at)} ${party(b)} · ${langName(me)}</p><p class="lab">이유를 골라 주세요</p><div class="why" role="radiogroup" aria-label="이유">${keys.map(k=>`<button type="button" role="radio" data-why="${k}" aria-checked="${no.why===k}"><i>${no.why===k?ic('ok'):''}</i>${LABEL[k]}</button>`).join('')}</div>
  ${times?`<p class="lab">이 시간은 어떤지 물어볼까요? <span>최대 3개</span></p>${can.length?`<div class="chips slots">${can.map(at=>`<button type="button" data-slot="${at}" aria-pressed="${no.times.has(at)}">${hm(at)}</button>`).join('')}</div>`:'<p class="sub">오늘은 비어 있는 다른 시간이 없어요.</p>'}`:''}
  ${no.why?`<p class="lab">손님에게 이렇게 가요</p><div class="bubble"><p lang="${me}">${WHY[no.why][li(me)]}</p>${me==='ko'?'':`<small>${WHY[no.why][0]}</small>`}${times&&no.times.size?`<p class="sent-times">${[...no.times].sort((a,b)=>a-b).map(hm).join(' · ')}</p>`:''}</div><p class="ai-line">${ic('talk')}<span>같은 시간에 할 수 있는 다른 액티비티는 <b>AI 하루방</b>이 손님 일정에 맞춰 추천해요.</span></p>`:''}
  <div class="acts stick"><button type="button" class="btn quiet" data-close>그대로 두기</button><button type="button" class="btn stop" data-refuse="${no.id}" ${no.why?'':'disabled'}>${'손님에게 알리기'}</button></div>`)
}
function clearPreview83(){
 const form=$('reply');if(!form)return;
 form.preview=null;$('reply-preview').textContent='';$('translate83').hidden=false;$('translate83').disabled=false;
 form.querySelector('[data-publish]').hidden=true
}
function publish83(){
 const form=$('reply'),a=form?.preview;if(!a||a.ko!==$('rt').value.trim())return clearPreview83();
 const id=form.dataset.id,old=replies[id];replies[id]=a;
 if(!save()){if(old)replies[id]=old;else delete replies[id];$('reply-preview').textContent='저장하지 못했어요. 다시 시도해 주세요.';return}
 hide();draw();say('답글을 올렸어요')
}
function write(id){const [i,k]=id.split(':').map(Number),r=REV[i][k],a=replies[id],ready=r[1]>=4?['찾아 주셔서 감사해요. 다음에 또 뵙고 싶어요.','즐거우셨다니 저희도 기뻐요. 남은 여행도 즐겁게 보내세요.']:['불편을 드려 죄송해요. 알려 주신 점을 고칠게요.'];
 show('답글 쓰기',`<div class="bubble"><p>${r[3]}</p></div><form id="reply" data-id="${id}"><p class="lab">눌러서 채우기</p><div class="chips">${ready.map(t=>`<button type="button" data-fill="${t}">${t}</button>`).join('')}</div><label class="lab" for="rt">한국어로 작성하고 ${LN[r[0]]} 번역을 확인하세요</label><textarea id="rt" rows="3" maxlength="200" required>${a?esc(a.ko):''}</textarea><div id="reply-preview" aria-live="polite"></div><div class="acts"><button id="translate83" class="btn main">번역 미리보기</button><button type="button" data-publish hidden class="btn main">확인 후 게시</button></div></form>`)}
const TALK={hear:'듣고 있어요',work:'번역하고 있어요',say:'읽어 드리고 있어요',wait:'대답할 사람의 언어를 누르세요',first:'먼저 말할 사람의 언어를 누르세요. 그다음에는 차례로 들어요.',end:'대화 끝내기',again:'다시 듣기',noMic:'이 브라우저에서는 말로 입력할 수 없어요. 글로 적어 주세요.',quiet:'잘 들리지 않았어요. 다시 눌러 말씀해 주세요.',fail:'번역하지 못했어요. 다시 눌러 말씀해 주세요.'};
function talk(lang){
 show('손님과 통역',`<label class="field"><span>손님의 언어</span><select id="tl">${L.slice(1).map(c=>`<option value="${c}" ${c===lang?'selected':''}>${langName(c)}</option>`).join('')}</select></label><div class="talk" id="talk"></div><form id="tf"><label class="sr" for="tt">글로 적기</label><input id="tt" maxlength="200" autocomplete="off" placeholder="글로 적어도 돼요"><button class="btn quiet">번역</button></form>`);
 talking=PJTalk($('talk'),{guest:lang,names:{[lang]:OWN[li(lang)],ko:'한국어'},word:k=>TALK[k],translate})
}
const shopFound=w=>{const k=w.toLowerCase().replace(/\s/g,'');return k?PLACES.map((x,i)=>i).filter(i=>real(i)&&(area(i)+' '+RM[i].hay).toLowerCase().replace(/\s/g,'').includes(k)).slice(0,12).map(i=>`<button type="button" class="row" data-shop="${i}"><span><b>${name(i)}</b><small>${area(i)} · ${RM[i].sub[0]}</small></span>${ic('go')}</button>`).join('')||'<p class="sub">찾는 매장이 없어요.</p>':''};
function shops(){show('매장 고르기',`<label class="field"><span>실제 매장 900곳에서 찾기</span><input id="find-shop" type="search" autocomplete="off" placeholder="매장 이름이나 동네"></label><div class="rows shops" id="shops-found"></div><p class="lab">시연용 매장</p><div class="rows shops">${openNow().sort((a,b)=>waiting(b)-waiting(a)).map(k=>{const n=PJBook.all().filter(b=>b.i===k&&b.st==='wait').length;return `<button type="button" class="row" data-shop="${k}" aria-current="${k===pick()}"><span><b>${name(k)}</b><small>${area(k)}</small></span>${n?`<em class="st wait">새 예약 ${n}</em>`:''}${k===pick()?ic('ok'):''}</button>`}).join('')}</div>`)}
/* ---- page ---- */
const waiting=k=>PJBook.all().filter(b=>b.i===k&&b.st==='wait').length;
// The demo has many shops on one screen, so a booking for another one is pointed out.
function elsewhere(i){const msg=PJBook.chats().filter(m=>m.i!==i&&m.from==='guest'&&!m.read).pop();if(msg)return `<button class="other" data-shop="${msg.i}">${name(msg.i)} · 손님 메시지 ${unread(msg.i)}</button>`;const k=PJBook.all().filter(b=>b.st==='wait'&&b.i!==i).pop()?.i;return k===undefined?'':`<button type="button" class="other" data-shop="${k}"><span><b>${name(k)}에 새 예약이 왔어요</b><small>눌러서 그 매장으로 바꾸기</small></span><em class="st wait">${waiting(k)}건</em>${ic('go')}</button>`}
function draw(top){
 const i=pick(),n=list(i).filter(b=>b.st==='wait'&&date78(b)>=todayShop()).length,r=$('root'),y=r.scrollTop,dark=document.documentElement.dataset.theme==='dark';
 const f=document.activeElement&&r.contains(document.activeElement)?Object.entries(document.activeElement.dataset)[0]:null;
 const url=new URL(location.href);url.searchParams.set('tab',tab);history.replaceState(null,'',url);
 r.innerHTML=`<header class="pj-head"><button type="button" class="shop" data-shops aria-haspopup="dialog"><span><b>${name(i)}</b>${ic('down')}</span><small>${area(i)}${real(i)?' · 실제 장소':` · ${hm(PLACES[i][3])}~${hm(PLACES[i][4])}`}${document.documentElement.hasAttribute('data-handset')?'':' · 시연'}</small></button><img src="./assets/identity/play-jeju${dark?'':'-ink'}.svg" width="1316" height="318" alt="PLAY JEJU 매장용"></header>
  <main>${real(i)?`<section class="card"><h3>매장 등록 신청</h3><p>사업자 확인 전에는 요금과 영업 정보를 바꿀 수 없어요. 현재는 시연 매장만 편집할 수 있어요.</p><button class="btn main" data-shops>시연 매장 고르기</button></section>`:''}${elsewhere(i)}${tab==='home'?chatList(i):''}${tab==='report'?owner86(i):tab==='reviews'?feedback86(i):''}${real(i)&&tab==='report'?'':V[tab](i)}</main>
  <nav aria-label="매장 메뉴">${[['home','book','오늘 예약'],['guests','talk','손님 대화'],['reviews','star','후기'],['report','shop','내 가게']].map(([k,c,t])=>`<button type="button" data-tab="${k}" ${k===tab?'aria-current="page"':''}>${ic(c)}<span>${t}</span>${k==='home'&&n?`<i aria-label="답할 예약 ${n}건" class="pending83">대기 ${n}</i>`:k==='guests'&&unread(i)?`<i aria-label="새 메시지 ${unread(i)}개">${unread(i)}</i>`:''}</button>`).join('')}</nav>
  ${toast?`<div class="toast" role="status"><span>${toast.text}</span>${toast.undo?'<button type="button" data-undo>되돌리기</button>':''}</div>`:''}`;
 r.scrollTop=top?0:y;r.onscroll=()=>r.classList.toggle('scrolled',r.scrollTop>8);r.onscroll();
 if(f)r.querySelector(`[data-${f[0]}="${CSS.escape(f[1])}"]`)?.focus({preventScroll:true})
}
const say=(text,undo,id,st)=>{toast={text,undo,id,st};draw();clearTimeout(timer);timer=setTimeout(()=>{toast=null;document.querySelector('.toast')?.remove()},undo?7000:3500)};
// Stay with the shop that has just answered; otherwise the next waiting one would take its place.
const answer=(id,st,more={})=>{shop=pick();save();const b=find(id),was={st:b.st,msg:b.msg||'',why:b.why||'',times:b.times||[],told:0};if(put(id,{st,msg:'',ans:Date.now(),told:0,why:'',times:[],...more})===false)return say('저장하지 못했어요');hide();say(st==='ok'?`${hm(b.at)} 예약을 받았어요`:`${hm(b.at)} 손님에게 알렸어요`,()=>put(id,was),id,st)};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const x=b.dataset;
 if(real(pick())&&['info','off','teams','rest','shut','unshut','additem'].some(k=>k in x)){show('매장 등록 신청','<p>사업자 확인이 필요해요. 시연 매장에서만 편집할 수 있어요.</p>');return}
 if(ownerAction86(x,b))return;
 if(x.omit)return answer(x.omit,'ok',{msg:'omit'});
 if(x.unable)return answer(x.unable,'no',{why:'cannot'});
 if('close' in x)hide();
 else if('shops' in x)shops();
 else if('undo' in x){const u=toast?.undo;toast=null;u?.();draw()}
 else if(x.shop){shop=+x.shop;save();currentGuest='';if(b.classList.contains('other'))tab=unread(shop)?'guests':'home';hide();draw(1)}
 else if(x.tab){tab=x.tab;if(!toast?.undo)toast=null;draw(1)}
 else if('info' in x)infoSheet();
 else if('off' in x){shop=pick();save();PJBook.setRule(shop,{off:!!x.off});draw();say(x.off?'예약을 잠시 멈췄어요':'예약을 다시 받아요')}
 else if(x.teams){PJBook.setRule(pick(),{teams:+x.teams});draw();document.querySelector(`[data-teams="${x.teams}"]`)?.focus()}
 else if('rest' in x)rest83(pick())
 else if('applyrest' in x||'unrest' in x){
  const i=Number(x.applyrest??x.unrest);if(real(i)||i!==pick())return;
  const rest='unrest' in x?null:restImpact83(i);if(!rest&&!('unrest' in x))return;
  if(!PJBook.setRule(i,{rest})){$('restImpact').textContent='저장하지 못했어요.';return}
  hide();say(rest?'쉬는 시간을 적용했어요':'쉬는 시간을 해제했어요')
 }
 else if('chat' in x){shop=pick();currentGuest=x.chat;chat();draw()}
 else if(x.ready){const q=SHOPQUICK[+x.ready];send(q[0],q[li(lastGuest(pick())?.lang)])}
 else if('draft' in x)draftReply(b);
 else if(x.remsg){const m=PJBook.chats().find(y=>y.id===x.remsg);if(m)turn(m.id,m.text,m.lang,m.from==='shop'?m.to:'ko')}
 else if('shut' in x){if(PJBook.setShut(pick(),1,currentGuest))chat();else say('차단을 저장하지 못했어요')}
 else if('unshut' in x){if(PJBook.setShut(pick(),0,currentGuest))chat();else say('차단 해제를 저장하지 못했어요')}
 else if('additem' in x){const g=$('items');if(g.children.length<8){g.insertAdjacentHTML('beforeend',itemRow(undefined,g.children.length));g.lastElementChild.querySelector('input').focus()}}
 else if(x.open)detail(x.open);
 else if(x.ok)answer(x.ok,'ok');
 else if(x.no)refuse(x.no);
 else if(x.why){no.why=x.why;const b=find(no.id),can=freeTimes(b);no.times=new Set(x.why==='closed'?[]:can.sort((m,n)=>Math.abs(m-b.at)-Math.abs(n-b.at)).slice(0,2));refuseView();document.querySelector(`[data-why=${x.why}]`)?.focus({preventScroll:true});sheet.scrollTo({top:sheet.scrollHeight,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}
 else if(x.slot){const at=+x.slot;no.times.has(at)?no.times.delete(at):no.times.size<3&&no.times.add(at);const y=sheet.scrollTop;refuseView();sheet.scrollTop=y;document.querySelector(`[data-slot="${at}"]`)?.focus({preventScroll:true})}
 else if(x.refuse)answer(x.refuse,'no',{why:no.why,times:[...no.times].sort((a,b)=>a-b)});
 else if(x.note){const [id,k]=x.note.split('|');const add=find(id).msg!==k;put(id,{msg:add?k:'',...(add&&{told:0,ans:Date.now()})});draw();detail(id)}
 else if(x.talk)talk(x.talk);
 else if(x.hello){const [k,l]=x.hello.split('|').map(Number);if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(HELLO[k][l]);u.lang=VOICE[l];u.rate=.9;speechSynthesis.speak(u)}}
 else if(x.write)write(x.write);
 else if('publish' in x)publish83()
 else if(x.fill){clearPreview83();$('rt').value=x.fill;$('rt').focus()}
 else if(x.orig){const r=REV[pick()][+x.orig],p=$('rv'+x.orig),on=b.getAttribute('aria-expanded')!=='true';p.textContent=on?r[2]:r[3];p.lang=on?L[r[0]]:'ko';b.setAttribute('aria-expanded',on);b.textContent=on?'번역 보기':'원문 보기'}});
document.addEventListener('change',e=>{if(e.target.id==='tl')talk(e.target.value);if(['restFrom','restTo'].includes(e.target.id))restImpact83(pick())});
document.addEventListener('input',e=>{
 if(e.target.id==='rt')clearPreview83();
 if(e.target.id==='find-shop')$('shops-found').innerHTML=shopFound(e.target.value);
 if(e.target.name==='won'){const n=e.target.value.replace(/[^0-9]/g,'');e.target.value=n?(+n).toLocaleString('ko-KR'):''}});
document.addEventListener('submit',async e=>{e.preventDefault();
 if(['host86','slots86'].includes(e.target.id))return submitHost86(e.target);
 if(e.target.id==='info'){if(real(pick()))return hide();
  const items=[...document.querySelectorAll('#items .item')].map(r=>({name:r.children[0].value.trim(),won:r.children[1].value.replace(/[^0-9]/g,'')})).filter(m=>m.name||m.won),open=+e.target.elements.open.value,close=+e.target.elements.close.value;
  const bad=!items.length||items.some(m=>!m.name||m.won==='')?'이름과 요금을 모두 적어 주세요.':close<=open?'닫는 시간이 여는 시간보다 늦어야 해요.':'';
  if(bad){$('info-no').textContent=bad;$('info-no').hidden=false;return}
  shop=pick();save();if(!PJBook.setInfo(shop,{items:items.map(m=>({name:m.name,won:+m.won})),open,close,ts:Date.now()}))return say('저장하지 못했어요');link();hide();say('여행자용 앱에 바로 보여요');return}
 if(e.target.id==='cf'){const v=$('ct').value.trim();if(v){$('ct').value='';send(v)}return}
 if(e.target.id==='tf'){const v=$('tt').value.trim();if(v){$('tt').value='';talking?.type(v)}return}
 if(e.target.id!=='reply')return;const id=e.target.dataset.id,ko=$('rt').value.trim();if(!ko)return;
 const [i,k]=id.split(':').map(Number),form=e.target,lang=L[REV[i][k][0]],outBox=$('reply-preview');
 if(form.preview||$('translate83').disabled)return;
 $('translate83').disabled=true;outBox.textContent='번역을 준비하고 있어요…';
 try{
  const out=lang==='ko'?ko:await translate(ko,'ko',lang);
  if(form!==$('reply')||$('rt').value.trim()!==ko)return;
  form.preview={ko,out};outBox.innerHTML=`<p class="lab">게시할 내용 · ${LN[REV[i][k][0]]}</p><p class="bubble" lang="${lang}">${esc(out)}</p>`;
  $('translate83').hidden=true;form.querySelector('[data-publish]').hidden=false
 }catch{if(form===$('reply')&&$('rt').value.trim()===ko){$('translate83').disabled=false;outBox.textContent='번역하지 못했어요. 입력한 내용은 그대로예요.'}}
});
// The guest may have moved on already, so an old undo is withdrawn.
PJBook.watch(()=>{link();const b=toast?.undo&&PJBook.get(toast.id);if(b&&(b.st!==toast.st||b.took!==undefined||b.moved))toast=null;if($('chat-log'))again();else draw()});
draw()
})();


