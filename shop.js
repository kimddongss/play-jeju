// PLAY JEJU for partner shops. Bookings made in the traveller app on this browser arrive here at once.
if(!window.pjDevice)(()=>{
if(window!==window.top&&new URLSearchParams(location.search).has('pjScreen'))document.documentElement.setAttribute('data-handset','');
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const L=['ko','en','th','ja','zh-Hans','zh-Hant','vi','es','fr'],LN=['한국어','영어','태국어','일본어','중국어 간체','중국어 번체','베트남어','스페인어','프랑스어'];
const langName=c=>LN[L.indexOf(c)]||'영어',hm=m=>String(m/60|0).padStart(2,0)+':'+String(m%60).padStart(2,0);
const API='https://cesupqashxjjhsjcjhzn.supabase.co/functions/v1/harubang',PASS='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNlc3VwcWFzaHhqamhzamNqaHpuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc2MDk2ODQsImV4cCI6MjExMzE4NTY4NH0.zTwAsY6D3rb2WpyYtqxiE1b9-QgUnxRQwvyt9miRPa8';
const ICON={book:'M5 5h14v15H5zM8 3v4M16 3v4M5 10h14M9 15l2 2 4-4',guest:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-7 7-7s7 3 7 7M16 4a4 4 0 0 1 0 7M18 14c3 1 4 4 4 7',star:'M12 3l2.800 5.900 6.200.800-4.600 4.400 1.200 6.400L12 17.400 6.400 20.500l1.200-6.400L3 9.700l6.200-.800z',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2'};
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
const open=PLACES.map((x,i)=>i).filter(i=>PLACES[i][6]!=='0');
let store={};try{store=JSON.parse(localStorage.getItem('pj-shop'))||{}}catch{}
let shop=open.includes(store.shop)?store.shop:null,tab=({guests:1,reviews:1,report:1})[new URLSearchParams(location.search).get('tab')]?new URLSearchParams(location.search).get('tab'):'home',replies=store.replies||{},samples=store.samples||{},toast='',timer;
const save=()=>{try{localStorage.setItem('pj-shop',JSON.stringify({shop,replies,samples}))}catch{}};
// With no choice made yet, open the shop that has just been booked.
const pick=()=>shop??PJBook.all().filter(b=>b.st==='wait').pop()?.i??9;
const name=i=>PLACES[i][0][0],price=i=>+PLACES[i][6].replace(',',''),won=n=>n.toLocaleString('ko-KR')+'원';
const whoName=k=>WHO[k]?.[0]||'개인';
// Three sample bookings so that the screen is never empty. They carry a label.
const seed=i=>[['ja','c',2,150,'ok'],['zh-Hant','f',4,300,'wait'],['en','m',3,30,'ok']].map(([lang,who,n,off,st],k)=>{const id=`s${i}-${k}`,[,,w,d,,,]=[0,0,PLACES[i][1],PLACES[i][2]],at=Math.min(PLACES[i][4]-w-d,Math.max(PLACES[i][3],780)+off);return{id,i,lang,who,n,at,sample:1,st,d:'08/21',...samples[id]}});
const list=i=>[...PJBook.all().filter(b=>b.i===i),...seed(i)].sort((a,b)=>a.at-b.at);
const find=id=>list(pick()).find(b=>b.id===id);
function put(id,v){if(id[0]==='s'&&id.includes('-')){samples[id]={...samples[id],...v};save()}else PJBook.set(id,v)}
const ST={wait:'확인 필요',ok:'확정',no:'거절함',cancel:'고객 취소'};
const notesFor=i=>PLACES[i][7]===5?['towel','early']:PLACES[i][7]===3?['allergy','early']:['shoes','early'];
const OK={ko:'예약이 확정됐어요.',en:'Your booking is confirmed.',th:'ยืนยันการจองแล้ว',ja:'予約が確定しました。','zh-Hans':'预约已确认。','zh-Hant':'預約已確認。',vi:'Đã xác nhận đặt chỗ.',es:'Tu reserva está confirmada.',fr:'Votre réservation est confirmée.'};
const noteText=(k,lang)=>SHOPMSG[k][Math.max(0,L.indexOf(lang))];
function card(b){
 const end=b.at+PLACES[b.i][1]+PLACES[b.i][2];
 const sent=b.st==='ok'?`<div class="sent"><b>${langName(b.lang)}로 보낸 안내</b><p lang="${b.lang}">${OK[b.lang]||OK.en}${b.msg?' '+noteText(b.msg,b.lang):''}</p>${b.lang==='ko'?'':`<p class="ko">${OK.ko}${b.msg?' '+SHOPMSG[b.msg][0]:''}</p>`}</div>
  <div class="notes" role="group" aria-label="안내 덧붙이기">${notesFor(b.i).map(k=>`<button type="button" data-note="${b.id}|${k}" aria-pressed="${b.msg===k}">${SHOPMSG[k][0]}</button>`).join('')}</div>`:'';
 return `<article class="bk ${b.st}"><div class="bk-top"><time>${hm(b.at)}<small>–${hm(end)}</small></time><em>${ST[b.st]}</em></div>
  <p class="who"><b>${b.n}명</b> · ${whoName(b.who)} · ${langName(b.lang)} 사용${b.sample?'<i>예시</i>':'<i class="new">여행자용 앱에서 들어온 예약</i>'}</p><p class="sum">${won(price(b.i)*b.n)} · 매장에서 결제</p>
  ${b.st==='wait'?`<div class="acts"><button type="button" class="btn o" data-no="${b.id}">거절</button><button type="button" class="btn" data-ok="${b.id}">예약 확정</button></div>`:sent}</article>`
}
const V={
 home(i){
  const all=list(i),live=all.filter(b=>b.st==='ok'||b.st==='wait'),wait=all.filter(b=>b.st==='wait'),rest=all.filter(b=>b.st!=='wait');
  return `<div class="kpi"><div><b>${wait.length}</b><span>확인할 예약</span></div><div><b>${live.length}</b><span>오늘 예약</span></div><div><b>${live.reduce((a,b)=>a+b.n,0)}명</b><span>오늘 손님</span></div></div>
   ${wait.length?`<h2>확인해 주세요</h2>${wait.map(card).join('')}`:''}<h2>오늘 일정</h2>${rest.map(card).join('')||'<p class="none">아직 확정한 예약이 없어요.</p>'}`},
 guests(i){
  const L2=list(i).filter(b=>b.st!=='cancel'&&b.st!=='no'),asks=PJBook.asks().filter(a=>a.i?.includes(i)).slice(-5).reverse();
  return `<h2>오늘 만날 손님</h2><div class="rows">${L2.map(b=>`<div><b>${langName(b.lang)} · ${whoName(b.who)} ${b.n}명</b><span>${hm(b.at)} · ${b.sample?(b.id.slice(-1)%2?'두 번째 방문':'첫 방문')+' (예시)':'첫 방문'}</span></div>`).join('')}</div>
   <h2>하루방이 받은 질문</h2><p class="sub">여행자가 하루방에게 물었고, 이 매장이 추천된 질문이에요.</p>
   <div class="rows">${asks.map(a=>`<div><b>${esc(a.x)}</b><span>${langName(a.lang)} · 방금 시연에서</span></div>`).join('')}${ASK(i).map(([q,n])=>`<div><b>${q}</b><span>이번 분기 ${n}번 (예시)</span></div>`).join('')}</div>
   <p class="tip">이름이나 연락처는 보이지 않아요. 언어, 인원, 방문 형태만 전달돼요.</p>`},
 reviews(i){
  return `<h2>외국어 후기</h2><p class="sub">한국어로 바꿔 보여드려요. 한국어로 답하면 손님의 언어로 올라가요.</p>${REV[i].map((r,k)=>{const id=i+':'+k,a=replies[id];
   return `<article class="rv"><p class="star" aria-label="별점 ${r[1]}점">${'★'.repeat(r[1])}<span>${'★'.repeat(5-r[1])}</span> <i>${LN[r[0]]} 후기 · 예시</i></p><p class="ko">${r[3]}</p><p class="org" lang="${L[r[0]]}">${r[2]}</p>
    ${a?`<div class="sent"><b>내 답글</b><p>${esc(a.ko)}</p>${a.out?`<p lang="${L[r[0]]}">${esc(a.out)}</p>`:`<p class="ko">${a.err?'번역하지 못했어요. 다시 보내 주세요.':'번역하고 있어요…'}</p>`}<button type="button" class="txt" data-redo="${id}">다시 쓰기</button></div>`
     :`<form data-reply="${id}"><label class="sr" for="rp${k}">답글</label><input id="rp${k}" maxlength="200" autocomplete="off" placeholder="답글을 한국어로 적어 주세요"><button class="btn">번역해 올리기</button></form>`}</article>`}).join('')}`},
 report(i){
  const q=stats(i),bar=(rows,unit)=>`<div class="bars">${rows.map(([n,v])=>`<div><span>${n}</span><i><u style="width:${v/Math.max(...rows.map(r=>r[1]))*100}%"></u></i><b>${v}${unit}</b></div>`).join('')}</div>`;
  return `<h2>3분기 리포트 <small>7–9월 · 예시 데이터</small></h2><div class="kpi"><div><b>${q.n}건</b><span>예약</span></div><div><b>${q.abroad}%</b><span>외국인 비율</span></div><div><b>${q.cancel}%</b><span>취소율</span></div></div>
   <section><h3>손님이 쓰는 언어</h3>${bar(q.lang,'%')}</section><section><h3>예약이 몰리는 시간</h3>${bar(q.time,'건')}</section><section><h3>후기에서 자주 나온 말</h3>${bar(q.word,'번')}</section>
   <h2>다음 분기에 해 볼 일</h2><p class="sub">예약, 후기, 질문 기록을 AI가 묶어 제안하는 자리예요.</p><ol class="do">${q.todo.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>`}
};
const ASK=i=>({5:[['수영을 못해도 할 수 있나요?',34],['옷은 어디서 갈아입나요?',21],['몇 살부터 할 수 있나요?',17]],3:[['돼지고기가 안 들어간 메뉴가 있나요?',41],['혼자 가도 되나요?',18],['카드로 낼 수 있나요?',15]]}[PLACES[i][7]]||[['영어 설명이 있나요?',29],['비가 와도 하나요?',22],['아이도 함께할 수 있나요?',16]]);
function stats(i){
 const k=i*7%5,sea=PLACES[i][7]===5,food=PLACES[i][7]===3,top=ASK(i)[0];
 const lang=[['중국어 번체',26-k],['영어',22+k],['일본어',17],['한국어',35]].sort((a,b)=>b[1]-a[1]),time=(food?[['점심',96+k],['오후',41],['저녁',63]]:[['오전',44+k],['이른 오후',88],['늦은 오후',37]]);
 const word=sea?[['강사가 친절해요',38],['물이 맑아요',31],['탈의실이 좁아요',14]]:food?[['맛있어요',52],['양이 넉넉해요',24],['메뉴 설명이 어려워요',16]]:[['친절해요',36],['사진이 잘 나와요',27],['안내가 부족해요',12]];
 return{n:time.reduce((a,t)=>a+t[1],0),abroad:65,cancel:8+k,lang,time,word,todo:[
  [`"${top[0]}" 답을 소개에 먼저 적기`,`이번 분기에 가장 많이 들어온 질문이에요. ${top[1]}번 나왔어요.`],
  [`${time.at(-1)[1]<time[1][1]&&!food?time.at(-1)[0]:'오후'} 시간에 2인 할인 시험하기`,`예약이 가장 많은 시간의 ${Math.round(Math.min(...time.map(t=>t[1]))/Math.max(...time.map(t=>t[1]))*100)}% 수준이라 자리가 남아요.`],
  [sea?'탈의실 안내 사진 올리기':food?'메뉴판에 재료 그림 넣기':'안내문을 4개 언어로 준비하기',`후기에서 "${word[2][0]}"가 ${word[2][1]}번 나왔어요.`]]}
}
function draw(top){
 const i=pick(),n=list(i).filter(b=>b.st==='wait').length,r=$('root'),y=r.scrollTop;
 const url=new URL(location.href);url.searchParams.set('tab',tab);history.replaceState(null,'',url);
 r.innerHTML=`<header class="pj-head"><img src="./assets/identity/play-jeju-ink.svg" width="1316" height="318" alt="PLAY JEJU"><span>매장용</span></header>
  <div class="shop"><label><span class="sr">매장</span><select id="shop">${open.map(k=>`<option value="${k}" ${k===i?'selected':''}>${name(k)}</option>`).join('')}</select></label><p>${AREA[PLACES[i][8]][0][0]} · ${hm(PLACES[i][3])}–${hm(PLACES[i][4])}</p></div>
  <main>${V[tab](i)}</main><p class="foot">시연용 예시예요. 이 브라우저의 여행자용 앱에서 예약하면 여기에 바로 떠요.</p>
  <nav aria-label="매장 메뉴">${[['home','book','예약'],['guests','guest','고객'],['reviews','star','후기'],['report','chart','리포트']].map(([k,c,t])=>`<button type="button" data-tab="${k}" ${k===tab?'aria-current="page"':''}>${ic(c)}${t}${k==='home'&&n?`<i>${n}</i>`:''}</button>`).join('')}</nav>${toast?`<div class="toast" role="status">${toast}</div>`:''}`;
 r.scrollTop=top?0:y
}
const say=m=>{toast=m;draw();clearTimeout(timer);timer=setTimeout(()=>{toast='';document.querySelector('.toast')?.remove()},3500)};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const x=b.dataset;
 if(x.tab){tab=x.tab;draw(1)}
 else if(x.ok){const k=find(x.ok);put(x.ok,{st:'ok',ans:Date.now()});say(`확정했어요. ${langName(k.lang)}로 안내가 갔어요.`)}
 else if(x.no){put(x.no,{st:'no',ans:Date.now()});say('거절했어요. 고객에게 다른 시간을 안내해요.')}
 else if(x.note){const [id,k]=x.note.split('|'),was=find(id).msg===k;put(id,{msg:was?'':k});say(was?'안내를 뺐어요.':'고객의 언어로 보냈어요.')}
 else if(x.redo){delete replies[x.redo];save();draw()}});
document.addEventListener('change',e=>{if(e.target.id==='shop'){shop=+e.target.value;save();draw(1)}});
document.addEventListener('submit',async e=>{e.preventDefault();const id=e.target.dataset.reply,ko=e.target.querySelector('input').value.trim();if(!id||!ko)return;
 const [i,k]=id.split(':').map(Number),a=replies[id]={ko};draw();
 try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+PASS},signal:AbortSignal.timeout(20000),body:JSON.stringify({mode:'translate',text:ko,from:'ko',to:L[REV[i][k][0]]})}),o=await r.json();if(!r.ok||!o.answer)throw 0;a.out=String(o.answer)}catch{a.err=1}
 if(replies[id]===a){if(a.out)save();draw()}});
PJBook.watch(()=>{const f=document.activeElement;if(f?.tagName==='INPUT'&&f.value)return;draw()});
draw()
})();
