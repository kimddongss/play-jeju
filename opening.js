// 앱을 켤 때 한 번 나오는 전통문화 화면. index.html의 start()에서 한 번만 부른다.
const PJOpening=(()=>{
 const get=(s,k)=>{try{return s.getItem(k)}catch{return null}},set=(s,k,v)=>{try{s.setItem(k,v)}catch{}};
 const day=()=>{const d=new Date;return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
 // place는 앱에 등록된 장소 이름. 없거나 못 찾으면 이야기로 연다.
 const R=[
  {id:'batdam',img:'batdam.webp',tags:[],place:'제주밭담테마공원',btn:'밭담 이야기 보기',story:true,
   h:'제주 밭담엔 왜 틈이 있을까요?',p:'돌 사이로 바람이 지나가며 밭담이 거센 바람을 견뎌요.',
   more:'제주 밭담은 밭에서 나온 검은 화산돌을 쌓아 만든 돌담이에요. 틈이 바람길이 되어 거센 바람을 견디고, 흙이 날아가는 것도 막아 줘요. 2014년에 세계중요농업유산으로 등재됐어요.',src:'유엔식량농업기구(FAO)'},
  {id:'haenyeo',img:'haenyeo.webp',tags:['sea','show'],place:'제주해녀박물관',indoor:true,btn:'해녀박물관 보기',
   h:'바다 위에서 들리는 숨비소리',p:'해녀가 물 위로 올라와 참았던 숨을 내쉬는 소리예요.'},
  {id:'batdam-walk',topic:'batdam',img:'batdam-walk.webp',tags:['walk','photo'],place:'제주밭담테마공원',btn:'밭담테마공원 보기',
   h:'돌담에 틈이 있는 이유',p:'밭담은 돌 사이로 바람을 흘려보내며 밭을 지켜 줘요.'},
  {id:'galot',img:'galot.webp',tags:['make'],btn:'갈옷 이야기 보기',story:true,
   h:'감물로 물들인 옷, 갈옷',p:'제주에서는 풋감 즙으로 천을 물들여 옷을 지어 입었어요.',
   more:'갈옷은 풋감에서 짠 즙으로 물들이고 햇볕에 말려 색을 낸 제주 옷이에요. 땀이 나도 몸에 잘 붙지 않아 일할 때도 평소에도 입었어요.',src:'한국민족문화대백과사전'}
 ];
 const WHY={sea:'바다를 좋아하신다고 해서 골랐어요.',walk:'걷기를 좋아하신다고 해서 골랐어요.',make:'만들기를 좋아하신다고 해서 골랐어요.',show:'전시를 좋아하신다고 해서 골랐어요.',photo:'사진 찍기를 좋아하신다고 해서 골랐어요.'};
 // 규칙만으로 고른다. AI는 부르지 않는다.
 function pick(c){
  if(!c.match)return{r:R[0]};
  const seen=(get(localStorage,'pj-open-seen')||'').split(',').slice(-2);
  for(const pass of[0,1])for(const k of c.likes){
   const r=R.find(r=>r.tags.includes(k)&&(pass||!seen.includes(r.topic||r.id)));
   if(r)return{r,why:WHY[k]};
  }
  return{r:R[0]};
 }
 const load=(f,ms)=>Promise.race([new Promise((ok,no)=>{const i=new Image;i.src='./assets/opening/'+f;(i.decode?i.decode():new Promise((a,b)=>{i.onload=a;i.onerror=b})).then(()=>ok(i),no)}),new Promise((_,no)=>setTimeout(no,ms))]);
 const why=c=>c.lang?'lang':c.tab!=='home'||c.place?'link':get(sessionStorage,'pj-opened')?'again':get(localStorage,'pj-open-off')===day()?'today':get(localStorage,'pj-open-use')==='0'?'off':'';
 async function begin(c,enter){
  const stop=why(c);set(sessionStorage,'pj-opened','1');
  let left=false;const tell=x=>{try{parent.postMessage({pjOpening:x},location.origin)}catch{}};
  if(stop){enter();tell('skip:'+stop);return}
  const root=document.getElementById('root');root.inert=true;
  const el=document.createElement('section');el.id='opening';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.tabIndex=-1;document.body.append(el);
  let timer;const go=after=>{if(left)return;left=true;clearTimeout(timer);removeEventListener('keydown',esc,true);root.inert=false;enter();el.remove();tell('end');after?.()};
  // 앱의 Esc 처리까지 이어지면 첫 질문이 닫히므로 여기서 끊는다.
  const esc=e=>{if(e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();go()}};addEventListener('keydown',esc,true);
  let{r,why:w}=pick(c),im;
  try{im=await load(r.img,900)}catch{if(r!==R[0]){r=R[0];w='';try{im=await load(r.img,500)}catch{}}}
  if(left)return;if(!im)return go();
  set(localStorage,'pj-open-seen',((get(localStorage,'pj-open-seen')||'')+','+(r.topic||r.id)).split(',').slice(-4).join(','));
  const ad=c.sponsor;
  el.setAttribute('aria-labelledby','open-h');
  el.innerHTML=`<img class="open-bg" alt="" src="${im.src}"><header><p>${ad?'<b>광고</b> '+ad:'하루방이 들려주는 제주'}</p><button type="button" data-o="skip">건너뛰기</button></header>
   <div class="open-text"><img class="open-haru" src="./assets/identity/haru-face.webp" alt=""><h1 id="open-h">${r.h}</h1><p>${r.p}</p>${w?`<p class="open-why">${w}</p>`:''}<button type="button" class="open-go" data-o="more">${r.btn}</button><button type="button" class="open-off" data-o="today">오늘은 그만 보기</button></div>`;
  el.focus({preventScroll:true});tell('show:'+r.id);
  const wait=()=>{clearTimeout(timer);if(c.auto)timer=setTimeout(go,c.auto)};wait();
  el.addEventListener('focusin',e=>{if(e.target!==el)clearTimeout(timer)});
  el.addEventListener('pointerdown',()=>clearTimeout(timer));el.addEventListener('pointerup',wait);
  document.addEventListener('visibilitychange',()=>{if(!left)document.hidden?clearTimeout(timer):wait()});
  el.addEventListener('click',e=>{const o=e.target.closest('[data-o]')?.dataset.o;if(!o)return;
   if(o==='today')set(localStorage,'pj-open-off',day());
   // 이야기는 이 화면 안에서 연다. 닫아야 첫 질문이나 홈이 처음 나온다.
   if(o==='more'&&r.more){clearTimeout(timer);c.auto=0;el.classList.add('story');
    el.querySelector('.open-text').innerHTML=`<h1 id="open-h">${r.h}</h1><p>${r.more}</p><p class="open-why">출처: ${r.src}</p>${c.canOpen(r)?'<button type="button" class="open-go" data-o="place">장소 보기</button>':''}`;
    el.querySelector('header button').textContent='닫기';el.querySelector('header button').focus();return}
   go(o==='more'||o==='place'?()=>c.open(r):null)});
 }
 return{begin,pick,R}
})();
