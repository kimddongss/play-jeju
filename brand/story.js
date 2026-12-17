(() => {
'use strict';
const $ = id => document.getElementById(id);
const langs=['ko','en','th','ja','zh-Hans','zh-Hant','vi','es','fr'];
const requested = new URLSearchParams(location.search).get('lang');
let lang=langs.includes(requested)?requested:'ko';
const tr=(ko,en)=>lang==='ko'?ko:en;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const scenes=[
 // asset, scroll position, narrow-screen focal point, location, English location, title
 ['home',0,56,'출발','Departure','',''],
 ['tunnel',1.6,50,'경기장 입구','The tunnel','관중석까지, 몇 걸음.','Just a few steps to the stands.'],
 ['b_rev',2.52,50,'제주월드컵경기장','Jeju World Cup Stadium','눈앞에 펼쳐진 그라운드.','The pitch comes into view.'],
 ['cheer',3.48,78,'골의 순간','Match day','낯선 옆자리도 한 팀이 된다.','Strangers in the stands. Teammates now.'],
 ['coast',5.10,61,'제주 바다','The coast','휘슬이 멎고, 파도가 들린다.','The whistle fades. The waves take over.'],
 ['orchard',6.58,57,'감귤밭','The orchard','손에 남은 귤 향.','A little citrus on your fingers.'],
 ['ridge',7.75,53,'오름','The ridge','바람 따라 오름 위로.','Follow the wind up the ridge.'],
 ['market',8.90,50,'전통시장','The market','저녁 불이 켜지는 골목.','The market lights come on.'],
 ['noodles',9.96,54,'동네 국숫집','The noodle shop','창가에 앉아, 고기국수 한 그릇.','A window seat and a bowl of gogi-guksu.'],
 ['sunset',11.75,55,'다시 바다','Sunset','','']
];
const max=scenes.at(-1)[1], num=i=>String(i+1).padStart(2,'0');
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=(a,b,p)=>{let x=clamp((p-a)/(b-a));return x*x*(3-2*x)};
const mix=(a,b,x)=>a+(b-a)*x;
const file=k=>'media/'+k+'.webp';
const world=$('world'),track=$('track'),choices=$('choices'),device=$('device'),portal=$('portal');
const panel=$('chapters'),display=$('display'),fx=$('atmos'),ctx=fx.getContext('2d');
const frames=scenes.map(([key,,focus],i)=>{
  const image=i?new Image():$('home');
  if(i){
    image.alt='';image.decoding='async';image.fetchPriority=i>2?'low':'auto';
    image.style.display='none';world.append(image);
  }
  image.style.objectPosition=focus+'% 50%';
  const segment=document.createElement('button'),choice=document.createElement('button');
  segment.innerHTML='<span></span>';choice.innerHTML='<img alt="" loading="lazy" src="'+file(key)+'"><span></span>';
  for(const b of [choice,segment])b.onclick=()=>jump(i);
  choices.append(choice);track.append(segment);
  return {image,choice,segment};
});
let W,H,portrait,distance,now=-1,frame=0,phoneKey='',lastY=0,velocity=0,theta=0,speed=0,lastTick=0;
let mouse=0,pan=0,prevP=-1;
const vertical={tunnel:'tunnel-v',b_rev:'bm_rev',cheer:'cheer-v',noodles:'noodles-v'};
const asset=key=>portrait&&vertical[key]||key;
const loadFrame=i=>{
  const f=frames[i]; if(!f)return;
  const k=asset(scenes[i][0]);
  if(f.image.dataset.key!==k){f.image.dataset.key=k;f.image.src=file(k)}
};
function size(){
  W=$('film').clientWidth;H=$('film').clientHeight;portrait=H>=W;
  distance=Math.max(1,document.documentElement.scrollHeight-innerHeight);phoneKey='';
  fx.width=W;fx.height=H;prevP=-1;
  loadFrame(1);loadFrame(2);request();
}
function localize(){
 document.documentElement.lang=tr('ko','en');
 $('word').href='../?lang='+lang;
 $('word').ariaLabel=tr('PLAY JEJU 홈','PLAY JEJU home');
 $('language').textContent=tr('EN','KO');
 $('language').ariaLabel=tr('English','한국어');
 $('tagline').innerHTML=tr('경기가 끝나도,<br><strong>제주는 계속된다.</strong>','The game ends.<br><strong>Jeju continues.</strong>');
 $('last').textContent=tr('경기가 끝나도, 제주는 계속된다.','The game ends. Jeju continues.');
 for(const [id,ko,en,tab] of [
   ['explore','제주 체험','Explore','jeju'],['visit','제주 체험 둘러보기','Explore Jeju','jeju'],
   ['matches','경기 일정','Fixtures','game'],['begin','여행 시작하기','Start the journey']
 ]){
   $(id).querySelector('span').textContent=tr(ko,en);
   if(tab)$(id).href='../?tab='+tab+'&lang='+lang;
 }
 $('ch-title').textContent=tr('여행 장면','Chapters');
 $('contents').ariaLabel=tr('장면 선택','Choose a chapter');
 $('dismiss').ariaLabel=tr('닫기','Close');
 $('track').ariaLabel=tr('장면 이동','Jump to a scene');
 $('prev').ariaLabel=tr('이전 장면','Previous scene');
 frames.forEach(({segment,choice},i)=>{
   const n=tr(scenes[i][3],scenes[i][4]);
   choice.lastChild.innerHTML='<small>'+num(i)+'</small>'+n;
   segment.firstChild.textContent=n;segment.ariaLabel=n;
 });
 now=-1;phoneKey='';prevP=-1;request();
}
function jump(i){
 if(panel.open)panel.close();
 if(i<0||i>=scenes.length)return;
 scrollTo({top:distance*scenes[i][1]/max,behavior:reduced.matches?'instant':'smooth'});
}
$('contents').onclick=()=>{panel.showModal();$('dismiss').focus()};
$('dismiss').onclick=()=>panel.close();
panel.onclick=e=>{
 if(e.target!==panel)return;
 const b=panel.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close();
};
$('language').onclick=()=>{
  lang=tr('en','ko');const u=new URL(location.href);u.searchParams.set('lang',lang);
  history.replaceState(null,'',u);localize();
};
$('prev').onclick=()=>jump(now-1);
$('next').onclick=()=>jump((now+1)%scenes.length);
$('begin').onclick=()=>jump(1);
addEventListener('keydown',e=>{
 if(panel.open||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 const targets={ArrowLeft:now-1,ArrowRight:now+1,PageUp:now-1,PageDown:now+1,Home:0,End:scenes.length-1};
 if(Object.hasOwn(targets,e.key)){e.preventDefault();jump(targets[e.key])}
});
function mark(i){
 if(i===now)return;
 now=i;const s=scenes[i];
 $('place').textContent=tr(s[3],s[4]);$('number').textContent=num(i);
 $('eyeline').textContent=s[4];$('line').textContent=tr(s[5],s[6]);
 $('prev').disabled=i===0;
 const done=i===scenes.length-1;
 $('next').ariaLabel=done?tr('처음부터 다시 보기','Replay'):tr('다음 장면','Next scene');
 $('next').classList.toggle('replay',done);
 frames.forEach(({choice,segment},j)=>{
  for(const b of [choice,segment])if(j===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
 });
}
function opacity(el,x){
 el.hidden=x<.001;if(!el.hidden)el.style.opacity=x;
}
// The viewport window and the photographed bezel share the same screen corner coordinates.
function phone(p,hero){
 let key,enter=1,dive=0,exit=0;
 if(p<1.47){
   key=p<.82?'bm_rev':'tunnel';dive=ease(.70,1.47,p);
 }else if(p>3.57&&p<4.95){
   key='coast';enter=ease(3.57,4.04,p);dive=ease(4.3,4.95,p);
 }else if(p>5.23&&p<6.45){
   key='orchard';enter=ease(5.23,5.64,p);dive=ease(5.83,6.45,p);
 }else if(p>10.15&&p<11.63){
   const reel=['bm_rev','coast','orchard','ridge','market'];
   key=reel[Math.min(4,Math.floor(clamp((p-10.43)/.90)*5))];
   enter=ease(10.15,10.46,p);exit=ease(11.30,11.63,p);
 }
 if(!key){
   device.hidden=portal.hidden=true;
   return 0;
 }
 if(phoneKey!==key){
   phoneKey=key;display.src=file(asset(key));
   const idx=key==='bm_rev'||key==='tunnel'?2:scenes.findIndex(s=>s[0]===key);
   $('query').textContent=tr(scenes[idx][3],scenes[idx][4]);
   $('geo').textContent=idx===2?tr('서귀포시','Seogwipo'):tr('제주도','Jeju Island');
   display.style.objectPosition=scenes[idx][2]+'% center';
 }
 
 const natural=portrait?Math.min(H*.277,W*.54):H*.341;
 const start=portrait?Math.min(H*.215,W*.50):H*.309;
 const sw=mix(natural,start,hero),sh=sw*652/328;
 const cx=W*(.50+(portrait?.01:.195)*hero)+pan*sw*.02*(1-dive);
 const cy=Math.max(H-1.69*sw,H*(portrait?.548+.10*hero:.5-.012*hero))+H*(1.08*(1-enter+exit));
 const zoom=Math.pow(Math.max((W+3)/sw,(H+2*Math.abs(cy-H/2)+3)/sh),dive);
 const w=sw*zoom,h=sh*zoom,k=w/328;
 device.hidden=portal.hidden=false;
 device.style.transform='translate3d('+(cx-782*k)+'px,'+(cy-383*k)+'px,0) scale('+k+')';
 device.style.opacity=1-ease(.9,1,dive);
 const coverW=Math.min(w,W+2*Math.abs(cx-W/2)+2),coverH=Math.min(h,H+2*Math.abs(cy-H/2)+2);
 portal.style.width=coverW+'px';portal.style.height=coverH+'px';
 portal.style.transform='translate3d('+(cx-coverW/2)+'px,'+(cy-coverH/2)+'px,0)';
 portal.style.borderRadius=(w*.122*(1-ease(.40,.94,dive)))+'px';
 $('hud').style.opacity=(1-ease(0,.14,dive))*(p>10?0:1);
 return enter*(1-exit)*(1-dive);
}
function particles(p){
 ctx.clearRect(0,0,W,H);
 if(reduced.matches)return;
 const goal=ease(2.99,3.37,p)*(1-ease(3.5,3.95,p));
 if(goal>0){
  ctx.save();ctx.globalAlpha=goal*.88;
  for(let i=1;i<62;i++){
   const d=(p-2.95)*1.5,sz=(3+(i%5))*Math.min(W/800,1.2);
   ctx.save();ctx.translate(((i*.618+1+.08*Math.sin(i+d*5))%1)*W,((i*.316+d*d*.58)%1)*H);
   ctx.rotate(i+d*5);ctx.fillStyle=i%3?'#ff8324':'#ffefce';
   ctx.fillRect(0,0,sz*1.45,sz*Math.cos(i+d*8));ctx.restore();
  }
  ctx.restore();
 }
}
function compose(p){
 let i=0;
 while(i<scenes.length-1 && p>=(scenes[i][1]+scenes[i+1][1])*.5)i++;
 mark(i);
 const start=scenes[i][1], delta=p-start;
 const still=reduced.matches;
 if(still)p=start;
 const hero=1-ease(0,.64,p);
 const holding=phone(p,hero);
 const transitions=[[.99,1.41],[1.85,2.39],[2.95,3.29],[4.64,4.93],[6.1,6.42],[6.90,7.53],[8.13,8.72],[9.19,9.75],[10.24,10.55]];
 frames.forEach(({image,segment},j)=>{
   const a=scenes[j][1],next=scenes[j+1]?.[1]??max;
   const f=j===i?Math.max(.12,clamp(.5+(p-a)/(next-a||1))):j<i?1:0;
   segment.style.setProperty('--fill',p>=max-.005?1:f);
   if(Math.abs(j-i)<3)loadFrame(j);
   const alpha=j===0?1:ease(...transitions[j-1],p);
   const covered=j<transitions.length&&p>=transitions[j][1];
   image.style.display=covered||alpha<.001?'none':'block';
   if(covered||alpha<.001)return;
   const travel=still?0:Math.max(-1,Math.min(1,p-a));
   const push=j===1?.41*ease(1.5,2.39,p):j===6?.045*(1-travel):.055*(1+travel);
   image.style.transform=still?'none':'scale('+(1+push+holding*.028)+') translateX('+(pan*1.1)+'%)';
   image.style.opacity=alpha;
 });
 const bloom=holding*(1-hero);
 world.style.filter=bloom>.02?'blur('+Math.round(5*bloom)+'px)':'none';
 $('shade').style.opacity=hero;
 const intro=1-ease(.04,.45,p);
 opacity($('intro'),intro);$('intro').inert=intro<.65;
 const title=i>0&&i<9?(still?1:(1-ease(.13,.49,Math.abs(delta)))*(1-holding)):0;
 opacity($('beat'),title);
 $('beat').style.transform='translateY('+((1-title)*18)+'px)';
 const end=ease(11.41,11.72,p);
 opacity($('finish'),end);$('finish').inert=end<.68;
 particles(p);
}
function tick(t){
 frame=0;
 const dt=Math.min(.035,(t-lastTick)/1000||.016);lastTick=t;
 const p=max*clamp(scrollY/distance);
 const change=scrollY-lastY;lastY=scrollY;
 const still=reduced.matches;
 pan=still?0:mix(pan,mouse,1-Math.exp(-dt*8));
 velocity=still?0:mix(velocity,Math.min(1,Math.max(-1,change/Math.max(1,H*dt*3))),.29);
 speed+=(-34*(theta-velocity*.32-pan*.072)-5.4*speed)*dt;theta+=speed*dt;
 if(still){theta=speed=velocity=0}
 if(prevP!==p||Math.abs(mouse-pan)>.0001){compose(p);prevP=p}
 if(!device.hidden){
   $('pendant').style.transform='rotate('+theta+'rad)';
   window.drawJejuCharm?.(theta*1.65+pan*.38);
 }
 if(!still&&(Math.abs(speed)+Math.abs(theta-pan*.072)+Math.abs(mouse-pan)+Math.abs(velocity)>.001))request();
}
function request(){if(!frame)frame=requestAnimationFrame(tick)}
addEventListener('scroll',request,{passive:true});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!reduced.matches){mouse=e.clientX/W-.5;request()}},{passive:true});
addEventListener('resize',size);addEventListener('pageshow',size);
reduced.addEventListener('change',size);
size();localize();
function openFragment(){
 const i=scenes.findIndex(s=>s[0]===location.hash.slice(1));
 if(i>0){
  loadFrame(i);loadFrame(i-1);
  scrollTo({top:distance*scenes[i][1]/max,behavior:'instant'});
  request();
 }
}
addEventListener('hashchange',openFragment);
if(location.hash)openFragment();
addEventListener('load',()=>{
 if(!navigator.connection?.saveData)frames.forEach((_,i)=>loadFrame(i));
});
})();
