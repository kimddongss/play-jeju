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
 ['lodge',0,52,'경기 날 아침','Match morning','',''],
 ['world-games',1.88,50,'세계가 제주로 왔다','The world came to Jeju','세계가 제주로 왔다.','The world came to Jeju.'],
 ['korea-games',5.40,50,'대한민국이 제주에 모였다','Korea gathered in Jeju','대한민국이 제주에 모였다.','Korea gathered in Jeju.'],
 ['tunnel',8.87,50,'경기장 입구','The tunnel','여기까지 함성이 들리네.','I can hear the crowd already.'],
 ['b_rev',10.10,50,'제주월드컵경기장','Jeju World Cup Stadium','와, 골대가 코앞이야.','The goal’s right there!'],
 ['cheer',11.16,50,'골의 순간','The goal','들어갔다!','It’s in!'],
 ['coast',14,61,'제주 바다','The coast','조금만 더 있다 가자.','Let’s stay a little longer.'],
 ['orchard',16.87,57,'감귤밭','The orchard','이게 제일 달겠다.','I bet this one’s sweet.'],
 ['ridge',18.98,53,'오름','The ridge','올라오길 잘했다.','I’m glad we made the climb.'],
 ['market',20.48,50,'전통시장','The market','뭐부터 먹어 볼까?','What should we try first?'],
 ['diner',22.64,50,'동네 국숫집','The noodle shop','아, 국물 진짜 좋다.','Oh, that broth is good.'],
 ['sunset',27.15,55,'다시 바다','Sunset','','']
];
const max=scenes.at(-1)[1], num=i=>String(i+1).padStart(2,'0');
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=(a,b,p)=>{let x=clamp((p-a)/(b-a));return x*x*(3-2*x)};
const mix=(a,b,x)=>a+(b-a)*x;
const file=k=>'media/'+k+'.webp';
const world=$('world'),track=$('track'),choices=$('choices'),device=$('device'),portal=$('portal');
const panel=$('chapters'),display=$('display'),fx=$('atmos'),ctx=fx.getContext('2d');
// This artwork is registered to the unscaled scene in design pixels.
// Only the visitor's silhouette moves. Each screen and thumbnail uses a clean plate.
const parts = {
  cheer: [
    ['fist', 'M827 676 L837 642 856 612 870 589 Q867 557 886 513 Q887 473 913 455 L928 411 Q920 379 930 352 Q915 315 949 260 L941 218 Q935 201 945 192 L935 175 Q904 167 892 144 Q871 118 891 107 L905 107 Q902 69 926 67 L941 64 Q952 55 964 66 Q982 52 987 74 Q1008 71 1010 88 Q1024 91 1013 151 L1022 168 Q1040 171 1053 229 Q1111 248 1117 301 Q1156 328 1145 394 L1142 427 Q1152 463 1140 520 Q1154 558 1161 576 Q1172 612 1165 639 L1186 676 Z']
  ],
  'cheer-v': [
    ['fist', 'M413 1202 Q419 1128 458 1051 L475 1013 Q476 938 490 896 L504 850 Q487 778 519 721 L515 684 Q507 655 516 645 L505 622 Q478 614 460 580 Q445 546 475 546 Q470 510 495 510 Q514 501 528 510 Q546 499 555 517 Q573 514 578 534 Q593 535 584 603 L593 624 Q608 629 625 686 Q662 710 676 742 V1202 Z']
  ],
  diner:[['dip',null]],'diner-v':[['dip',null]]
};
const beats={
  cheer:[10.63,11.04,11.29,11.78],
  diner:[21.90,22.45,22.88,23.35]
};
// Opaque foreground cut-outs, registered to the same field for the whole stadium sequence.
const masks={
  tunnel:[800,450,'M0 0H800V450H0Z M159 75V226L165 227Q163 207 186 204L194 203Q175 171 211 179L219 202L232 212Q241 202 248 215L250 233L264 250L265 267L274 261L284 281L296 275L311 302L341 317V337H453V319L475 313L487 295L500 294L508 284L520 288L521 270L529 274L533 236L544 229Q529 202 558 206L566 226L586 255L595 250L609 238Q600 202 627 222L632 246L641 249V75Z'],
  'tunnel-v':[405,720,'M0 0H405V720H0Z M70 245V374L78 374L84 359Q81 332 101 346L109 356L121 365L126 378L137 388L150 405L170 420V428H238V417L253 410L267 392L273 389L277 373L285 361Q281 343 296 354L301 361L310 376L318 367Q327 355 335 366V245Z'],
  crowd:[800,451,'M0 451V308L9 298L24 297Q147 324 225 308L231 303L247 311L245 322L267 376L277 374L276 331Q275 304 289 319L285 344L294 355Q302 324 318 341L316 357L335 373L348 369Q327 333 358 319Q379 300 401 322L410 343L404 371L424 381L444 347L421 324Q425 302 441 315L450 333Q485 366 468 401L481 407L505 378L501 363L511 345L520 373Q505 319 554 319L581 334L588 328Q559 271 590 299L601 315L599 331L627 358Q610 313 648 309L669 314L676 336L676 350L692 364L710 402L720 451Z'],
  'crowd-v':[405,720,'M0 720V541L11 531L19 530Q76 550 138 538L147 536L154 543L164 575L174 574L175 550L185 544L182 560L189 568L210 580L220 566Q199 535 242 537L258 553L255 572L276 581L283 564L266 543L269 532L294 556L300 592L319 577Q287 523 329 548L348 568L347 589L365 600L392 633L405 633V720Z']
};
const vertical={lodge:'lodge-v',tunnel:'tunnel-v',b_rev:'bm_rev',cheer:'cheer-v',diner:'diner-v',crowd:'crowd-v'};
const asset=key=>key==='coast'?coastPlate()[0]:portrait&&vertical[key]||key;
const view=key=>({cheer:'b_rev',coast:coastPlate()[0],orchard:'orchard-view',tunnel:'b_rev'}[key]||key);
const destinations={lacrosse:1,bm_rev:4,coast:6,orchard:7,ridge:8,market:9};
const album=['bm_rev','coast','orchard','ridge','market'];
function makeLayer(parent,src,cls=''){
 const el=new Image(); el.alt='';el.decoding='async';el.className=cls;
 el.src=file(src);parent.append(el);return el;
}
function crop(layer,key,focus){
 const [w,h]=masks[key]||[676,1202];
 const zoom=Math.max(W/w,H/h);
 layer.style.width=w+'px';layer.style.height=h+'px';
 layer.style.left=(W-w)/2+'px';layer.style.transformOrigin='50% 50%';
 layer.style.top=(H-h)/2+'px';
 return zoom;
}
function setAction(f,key){
 const raw=asset(key);
 if(f.raw===raw)return;
 f.raw=raw;
 f.hand?.remove();f.hand=null;
 if(key==='orchard'){prepareOrchard(f);return}
 if(!parts[raw])return;
 const [part,path]=parts[raw][0];
 const el=f.hand=makeLayer(f.scene,path?raw:'chopsticks',part+' cutout');
 if(path)el.style.clipPath='path("'+path+'")';
 el.hidden=true;
}
// Crop only around the outside of the hand. The hand with the fruit is a
// single photograph, with all original pixels inside the grip left intact.
const wristLeft='M1154 941 Q1143 888 1169 817 Q1099 759 1104 700 Q989 663 917 564 L881 527 Q866 504 861 476 ';
const wristRight='C1082 256 1096 274 1108 276 Q1151 285 1160 310 L1186 348 Q1216 364 1224 394 L1274 514 Q1320 511 1386 606 Q1453 539 1579 630 L1672 694 V941 Z';
const openPalm=wristLeft+
 'Q824 418 837 391 C824 365 841 348 857 354 C851 316 886 310 909 348 Q923 363 927 376 L968 405 Q991 409 1029 431 Q1058 427 1094 434 L1119 400 L1119 391 Q1105 372 1096 346 C1057 325 1029 264 1068 244 '+wristRight;
const closedPalm=wristLeft+
 'Q825 414 839 390 C831 359 843 348 859 351 Q856 321 885 324 Q909 281 966 274 L977 272 Q1017 263 1051 281 Q1047 250 1069 244 '+wristRight;
const hangingFruit='M878 369 Q880 290 966 278 L977 275 Q1032 267 1065 305 C1104 349 1093 412 1052 443 C990 493 877 454 878 369Z';
function prepareOrchard(f){
 f.branch=makeLayer(f.scene,'picked','branch cutout');
 f.reach=makeLayer(f.scene,'orchard-reach','reach cutout');
 f.fruit=makeLayer(f.scene,'orchard-view','fruit cutout');
 f.hand=makeLayer(f.scene,'orchard','pick cutout');
 f.reach.style.clipPath='path("'+openPalm+'")';
 f.fruit.style.clipPath='path("'+hangingFruit+'")';
 f.hand.style.clipPath='path("'+closedPalm+'")';
 for(const el of [f.branch,f.reach,f.fruit,f.hand]){
   el.hidden=true;
   el.style.width='1672px';el.style.height='941px';
 }
}
function pick(f,p){
 const {branch,reach,fruit,hand}=f;
 const entering=p>16.19&&p<16.74,gripping=p>=16.74;
 branch.hidden=hand.hidden=!gripping;
 reach.hidden=fruit.hidden=!entering;
 if(!entering&&!gripping)return;
 const z=Math.max(W/1672,H/941),x=(W-1672*z)*.57,y=(H-941*z)*.5;
 const pose='translate3d('+x+'px,'+y+'px,0) scale('+z+')';
 if(entering){
   // A complete open palm passes behind the still-attached fruit.
   const away=1-ease(16.19,16.74,p);
   fruit.style.transform=pose;
   reach.style.transform=pose+' translate('+(away*162)+'px,'+(away*712)+'px)';
   return;
 }
 branch.style.transform=pose;
 const turn=ease(16.98,17.28,p),pull=ease(17.14,17.73,p);
 const dx=pull*(portrait?17:36),dy=turn*14+pull*253;
 hand.style.transform=pose+' translate('+dx+'px,'+dy+'px) translate(981px,281px) rotate('+(turn*8-pull*6)+'deg) scale('+(1+turn*.145+pull*.055)+') translate(-981px,-281px)';
}

// The lens tilts down a single photograph. Shoes, shadows and lava rocks
// stay registered throughout. Use the identical top crop for the phone.
function coastPlate(){
 const ratio=W/H;
 if(ratio<.72)return ['coast-seat-v',941,1672,.661,.691,.69];
 if(ratio<1.4)return ['coast-seat',1448,1086,.677,.661,.59];
 return ['coast-bay',1840,855,.690,.772,.69];
}
function coastCamera(el,w,h,t,originX=0,originY=0){
 const [,iw,ih,topView,beacon,screenX]=coastPlate();
 const scale=Math.max(w/iw,h/(ih*mix(topView,1,t)));
 const width=iw*scale,height=ih*scale;
 const x=Math.min(0,Math.max(w-width,w*screenX-width*beacon));
 const y=-Math.max(0,ih*w/iw-h)*t;
 el.style.width=width+'px';el.style.height=height+'px';
 el.style.left=(originX+x)+'px';el.style.top=(originY+y)+'px';
}
function perform(f,key,p){
 if(key==='orchard'){pick(f,p);return}
 if(key==='coast'){coastCamera(f.image,W,H,ease(13.3,14,p));return}
 const el=f.hand;
 if(!el)return;
 const [rise,contact,release,rest]=beats[key];
 const t=ease(rise,contact,p)*(1-ease(release,rest,p));
 el.hidden=t<=0||!device.hidden||!portal.hidden;
 if(el.hidden)return;
 if(key==='diner'){dip(el,t);return}
 const w=f.raw.endsWith('-v')?676:1200,h=w===676?1202:676;
 const z=Math.max(W/w,H/h),away=1-t,focus=scenes[now][2];
 el.style.width=w+'px';el.style.height=h+'px';
 let x=0,y=0,r=0;
 if(key==='cheer'){y=away*(portrait?735:654);x=away*73;r=away*5}
 el.style.transform='translate3d('+((W-w*z)*focus/100+x*z)+'px,'+((H-h*z)/2+y*z)+'px,0) scale('+z+') rotate('+r+'deg)';
}
function stadium(p){
 const stand=frames[4],wall=frames[3],fan=frames[5];
 const showDoor=now===3,showFans=now===5;
 wall.scene.hidden=!showDoor;
 fan.scene.hidden=!showFans;
 stand.scene.hidden=false;
 if(showDoor){
  const k=crop(wall.image,asset('tunnel'),50),s=1+(portrait?4.7:3.25)*ease(8.94,9.85,p);
  wall.image.style.transform='scale('+k*s+')';
 }
 if(showFans){
  const k=crop(fan.image,asset('crowd'),50);
  fan.image.style.transform='translateY('+H*.40*(1-ease(10.4,10.98,p))+'px) scale('+k+')';
  perform(fan,'cheer',p);
 }
}

// One calibration per photographed table, in the source image's native coordinates.
// The same sunset fills the glass and the screen on either side of the window cut.
function table(){
 const [w,h,x,y,r,b,tipX,tipY]=portrait?[941,1672,334,523,712,696,425,1117]:[1672,941,648,147,1171,338,728,671];
 // Anchor the camera at the bowl, independent of the crop used for the window.
 const z=portrait?Math.max(W/w,H/h,Math.min(W*.39/217,H*.00122)):Math.max(W/w,H/h,Math.min(W*.303/300,H*1.54/h));
 const left=Math.max(W-w*z,Math.min(0,W*(portrait?.465:.486)-tipX*z));
 const top=Math.max(H-h*z,Math.min(0,H*(portrait?.677:.734)-tipY*z));
 return {w,h,x,y,r,b,tipX,tipY,z,left,top};
}
function dip(el,t){
 const {tipX,tipY,z,left,top}=table();
 const tip=left+tipX*z, level=top+tipY*z;
 const w=Math.max((W-tip)*1.245,portrait?W*.84:H*.90,Math.min((portrait?564:620)*z,H*.99)),h=w*941/1672;
 el.style.width=w+'px';el.style.height=h+'px';
 const x=tip-.071*w,y=level-.836*h;
 const angle=portrait?3:Math.min(23,Math.max(12,Math.atan2(H-level,w*.62)*180/Math.PI-5));
 el.style.transformOrigin='7.1% 83.6%';
 el.style.transform='translate3d('+(x+(1-t)*W*.72)+'px,'+(y-(1-t)*h*.09)+'px,0) rotate('+angle+'deg)';
}
function windowView(p){
 const {w,h,x,y,r,b,z,left,top}=table();
 const f=frames[10],a=ease(23.43,24.54,p);
 const cx=left+z*(x+r)*.5,cy=top+z*(y+b)*.5;
 const ww=(r-x)*z,hh=(b-y)*z;
 const zoom=Math.pow(Math.max((W+6)/ww,(H+6)/hh),a);
 const u=mix(cx,W/2,a),v=mix(cy,H/2,a);
 const tx=u-zoom*cx,ty=v-zoom*cy;
 f.image.style.width=w*z+'px';f.image.style.height=h*z+'px';
 f.image.style.transform='translate3d('+(tx+left*zoom)+'px,'+(ty+top*zoom)+'px,0) scale('+zoom+')';
 // Clamp the aperture at viewport size so its object-fit is identical at handoff.
 const width=Math.min(ww*zoom,W+2*Math.abs(u-W/2)),height=Math.min(hh*zoom,H+2*Math.abs(v-H/2));
 const pane=$('sea').style;
 pane.width=width+'px';pane.height=height+'px';
 pane.transform='translate3d('+(u-width/2)+'px,'+(v-height/2)+'px,0)';
}

// A single walk down one corridor. Each record drives both languages and the projection.
const records=[
 ["19개 팀 · 57경기","19 teams · 57 games","2025 World Lacrosse Men's U20 Championship","2025 World Lacrosse Men's U20 Championship"],
 ['이틀간 5,310명','5,310 over two days','2026 한·중·일 여자배구 탑클럽 슈퍼매치 제주대회',"2026 Korea–China–Japan Women's Volleyball Top Club Super Match, Jeju"],
 ['22,519명','22,519 spectators','아우디 풋볼 써밋 2026','Audi Football Summit 2026'],
 ['53개국 · 5,300여 명','53 countries · about 5,300 runners','2026 Trans Jeju 국제트레일러닝대회','2026 Trans Jeju International Trail Running Race'],
 ['33,975명','33,975 participants','2025 서귀포 전지훈련','Training camps in Seogwipo, 2025'],
 ['9,141명 · 31개 종목','9,141 participants · 31 sports','제46회 전국장애인체육대회','46th National Para Games'],
 ['3만여 명 · 50개 종목','About 30,000 participants · 50 sports','제107회 전국체육대회','107th National Sports Festival']
];
const stops=[1.50,2.24,2.94,3.64,4.34,5.04,5.74,6.44,7.14,7.76,8.34];
const eventIds=[0,1,2,3,-1,4,5,6,-1,-2];
const walk=$('walk'),projection=$('projection'),record=$('record');
const sportShots=['lacrosse','volleyball','football-night','night-trail','training','wheel','torch'].map((key,i)=>{
 const el=makeLayer(projection,key,'sport');
 el.style.objectPosition=[72,62,55,65,64,59,69][i]+'% 50%';
 el.hidden=true;
 return el;
});
let activeEvent='';
function hall(p){
 const s=stops.slice(1).filter(x=>p>=x).length;
 const slot=eventIds[s]??-2;
 const q=clamp((p-stops[s])/(stops[s+1]-stops[s]||1));
 const reveal=s<10?ease(0,.19,q)*(1-ease(.83,1,q)):0;
 const last=slot<0;
 const switchKey=lang+'-'+s;
 if(activeEvent!==switchKey){
  activeEvent=switchKey;
  record.classList.toggle('statement',last);
  projection.hidden=last;
  const values=records[slot];
  const label=slot===-2?tr('그리고 오늘, 당신이 도착했다.','And today, you arrived.'):tr(scenes[now][5],scenes[now][6]);
  const figure=$('figure'),metric=last?label:tr(values[0],values[1]);
  figure.textContent=metric;
  if(!last&&metric.includes(' · ')){
    const secondary=document.createElement('span');
    secondary.className='submetric';
    const at=metric.indexOf(' · ');
    secondary.textContent=metric.slice(at);
    if(figure.replaceChildren)figure.replaceChildren(metric.slice(0,at),secondary);
  }
  $('event-name').textContent=last?'':tr(values[2],values[3]);
  sportShots.forEach((el,i)=>el.hidden=i!==slot);
 }
 const entering=slot===0&&q<=.83;
 $('passage').hidden=$('wash').hidden=entering;
 const sun=ease(4.35,5.4,p),orange=ease(5.42,6.84,p);
 const light=[47+208*sun,202+17*sun-94*orange,255-114*sun-111*orange].map(Math.round).join(' ');
 walk.style.setProperty('--light',light);
 walk.style.setProperty('--glow',.15+.50*reveal);
 record.style.opacity=reveal;

 const k=1+clamp((p-1.5)/6.6)*.55;
 const grip=ease(7.94,8.34,p);
 const w=Math.max(W,H*2.09);
 const z=k*Math.pow(Math.max(W/(w*.075),H/(w*.059))*1.02/k,grip);
 $('passage').style.transform='scale('+z+')';
 // Each event fills the viewport from the corridor, with one opaque photograph at a time.
 if(!last){
   const k=50*(1-(slot===0?1-ease(.83,1,q):reveal));
   projection.style.clipPath='inset('+k*.84+'% '+k+'% '+k*1.16+'% '+k+'%)';
   sportShots[slot].style.transform='scale('+(1+.066*q)+')';
 }
 $('direct').hidden=now!==1&&now!==2;
}

// Crossing a mark changes the image, title and both navigation states in one frame.
const cuts=[0,1.5,5.04,8.34,9.85,10.4,13.30,16.05,18.18,19.76,21.235,24.54];
const sceneAt=p=>cuts.reduce((i,start,j)=>p>=start?j:i,0);
const thumbnail=['lodge','lacrosse','torch','tunnel','b_rev','cheer-view','coast-view','orchard-view','ridge','market','diner-wide','sunset'];
const frames=scenes.map(([key,,focus],i)=>{
  const scene=document.createElement('div');
  scene.className='scene';scene.hidden=true;
  let image;
  if(i<1||i>2){
    image=i?new Image():$('home');
    image.alt='';image.decoding='async';image.fetchPriority=i>3?'low':'auto';
    image.style.objectPosition=focus+'% 50%';
    scene.append(image);
  }
  world.append(scene);
  const segment=document.createElement('button'),choice=document.createElement('button');
  segment.innerHTML='<span></span>';choice.innerHTML='<img alt="" loading="lazy" src="'+file(thumbnail[i])+'"><span></span>';
  for(const b of [choice,segment])b.onclick=()=>jump(i);
  choices.append(choice);track.append(segment);
  return {scene,image,choice,segment};
});
frames[10].scene.append($('sea'));
let W,H,portrait,distance,now=-1,frame=0,phoneKey='',lastY=0,velocity=0,theta=0,speed=0,lastTick=0;
let mouse=0,pan=0,prevP=-1;
const loadFrame=i=>{
 const f=frames[i];if(!f?.image)return;
 const key=scenes[i][0];
 const raw=asset(key);
 if(f.image.dataset.key===raw)return;
 f.image.dataset.key=raw;
 if(i===3||i===5){
   const clip=i===3?raw:asset('crowd');
   f.image.className='cutout';
   f.image.style.clipPath='path(evenodd,"'+masks[clip][2]+'")';
   f.image.src=file(i===3?raw:raw+'-view');
 }else{
   f.image.src=file(i===10&&!portrait?'diner-wide':view(raw));
 }
 setAction(f,key);
};
function size(){
  W=$('film').clientWidth;H=$('film').clientHeight;portrait=H>=W;
  distance=Math.max(1,document.documentElement.scrollHeight-innerHeight);phoneKey='';
  fx.width=W;fx.height=H;prevP=-1;
  frames.forEach((f,i)=>{if(i<5||f.raw)loadFrame(i)});
  request();
}
function localize(){
 document.documentElement.lang=tr('ko','en');
 $('word').href='./?lang='+lang;
 $('skip').href='../?tab=home&lang='+lang;
 $('skip').textContent=tr('건너뛰기','Skip');
 $('direct').textContent=tr('경기장으로 바로 가기','Go straight to the stadium');
 $('direct').onclick=()=>{scrollTo({top:distance*scenes[3][1]/max,behavior:'instant'});request()};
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
// The portal and the destination share object-fit, focus and the final viewport rectangle.
// Keep one rigid grip, case and screen registration. The camera moves through the glass.
function phone(p,hero){
 // Slide the app cover inside the glass before we zoom into the same lacrosse photo.
 const splash=$('splash');
 splash.hidden=p>=.60;
 if(!splash.hidden)splash.style.transform='translate3d(0,'+(-100*ease(0,.60,p))+'%,0)';
 let key,enter=1,travel=0,exit=0,reel=false;
 if(p<1.5){
   key='lacrosse';travel=ease(.64,1.5,p);
 }else if(p>11.80&&p<13.30){
   key='coast';enter=ease(11.80,12.18,p);travel=ease(12.53,13.30,p);
 }else if(p>14.57&&p<16.05){
   key='orchard';enter=ease(14.57,14.94,p);travel=ease(15.30,16.05,p);
 }else if(p>24.67&&p<26.58){
   key=album[Math.min(4,Math.floor(clamp((p-25.02)/1.16)*5))];
   enter=ease(24.67,25.02,p);exit=ease(26.21,26.58,p);reel=true;
 }
 if(!Object.hasOwn(destinations,key)){
   device.hidden=portal.hidden=true;
   return 0;
 }
 const idx=destinations[key];
 if(phoneKey!==key){
   phoneKey=key;display.src=file(view(key));
   $('hud').classList.toggle('opening',key==='lacrosse');
   $('query').textContent=tr(scenes[idx][3],scenes[idx][4]);
   $('geo').textContent=idx===4?tr('서귀포시','Seogwipo'):tr('제주도','Jeju Island');
   display.style.objectPosition=idx===1?sportShots[0].style.objectPosition:scenes[idx][2]+'% center';
 }
 const sw=mix(portrait?Math.min(H*.277,W*.54):Math.min(W*.355,H*.341),portrait?Math.min(H*.186,W*.397):Math.min(W*.29,H*.309),hero),sh=sw*652/328;
 const cx=W*(.50+(portrait?.19:.284)*hero)+pan*sw*.02;
 const cy=Math.max(H-1.69*sw,H*(portrait?.548+.10*hero:.5-.012*hero))+H*(1.14*(1-enter+exit));
 const dive=travel;
 // A small overscan puts even the rounded corners beyond every viewport edge.
 const zoom=Math.pow(Math.max(W/sw,H/sh)*1.18,dive);
 const w=sw*zoom,h=sh*zoom,k=w/328;
 const u=mix(cx,W/2,ease(0,.85,dive)),v=mix(cy,H/2,ease(0,.85,dive));
 device.hidden=portal.hidden=false;
 device.style.transform='translate3d('+(u-782*k)+'px,'+(v-383*k)+'px,0) scale('+k+')';
 portal.style.width=w+'px';portal.style.height=h+'px';
 portal.style.transform='translate3d('+(u-w/2)+'px,'+(v-h/2)+'px,0)';
 portal.style.borderRadius=w*.122+'px';
 // The landscape stops expanding at the viewport edges while the physical
 // phone keeps moving past them, giving both sides of the cut the same crop.
 const vw=Math.min(w,W+2*Math.abs(u-W/2)),vh=Math.min(h,H+2*Math.abs(v-H/2));
 const dx=(w-vw)/2,dy=(h-vh)/2;
 if(key==='coast')coastCamera(display,vw,vh,0,dx,dy);
 else{
   display.style.width=vw+'px';display.style.height=vh+'px';
   display.style.left=dx+'px';display.style.top=dy+'px';
 }
 $('hud').style.opacity=reel?0:1-ease(0,.21,travel);
 // Match the first photograph and its shade all the way through the glass.
 const lens=$('lens');
 lens.hidden=key!=='lacrosse';
 if(!lens.hidden){
   lens.style.width=vw+'px';lens.style.height=vh+'px';
   lens.style.left=dx+'px';lens.style.top=dy+'px';
   lens.style.opacity=ease(.52,.94,dive);
 }

}

// A physical occluder covers the cut at t=.5. Only one scene is ever painted.
let vapour;
function mist(){
 if(vapour)return vapour;
 const tile=document.createElement('canvas');tile.width=512;tile.height=384;
 const c=tile.getContext('2d');
 let seed=31;
 function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 c.fillStyle='#dfdcd1';c.fillRect(0,0,512,384);
 for(let i=0;i<260;i++){
  const x=noise()*512,y=noise()*384,r=8+noise()*85;
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,i%2?'rgba(255,255,255,.4)':'rgba(111,95,85,.17)');
  g.addColorStop(1,'rgba(240,237,227,0)');
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
 }
 vapour=tile;return tile;
}
function cloudWipe(p){
 const cloud=$('cloud');
 cloud.hidden=p<=8.11||p>=8.68;
 if(cloud.hidden)return;
 // A white bank rushes through the door. At 8.34 every pixel is opaque.
 const inwards=p<8.34;
 const t=inwards?ease(8.11,8.34,p):ease(8.34,8.68,p);
 const radius=t*148-23;
 const first=inwards?'black':'transparent',last=inwards?'transparent':'black';
 cloud.style.maskImage='radial-gradient(ellipse farthest-corner at 50% 50%, '+first+' '+radius+'%,'+last+' '+(radius+23)+'%)';
 cloud.style.backgroundSize=(Math.max(W,H*1.78)*(1+.42*ease(8.11,8.68,p)))+'px auto';
}
function cover(p){
 cloudWipe(p);
 const leaf=$('leaf'),reed=$('reed'),cloth=$('cloth');
 leaf.hidden=reed.hidden=cloth.hidden=true;
 if(p>=17.64&&p<18.72){
   const t=(p-17.64)/1.08;leaf.hidden=false;
   leaf.style.transform='translate3d('+(160-320*t)+'%,0,0) rotate('+(14-28*t)+'deg)';
 }else if(p>=19.23&&p<20.29){
   const t=(p-19.23)/1.06;reed.hidden=cloth.hidden=false;
   reed.style.transform='translate3d('+(-125+250*t)+'%,0,0) rotate('+(-8+18*t)+'deg)';
   cloth.style.transform='translate3d(0,'+(-106+106*ease(.23,.5,t)-106*ease(.51,1,t))+'%,0)';
 }else if(p>=20.66&&p<=21.81){
   const t=(p-20.66)/1.15;
   const y=H*(1.10-3.2*t);
   const h=2*H;
   ctx.save();ctx.drawImage(mist(),0,y,W,h);
   ctx.globalCompositeOperation='destination-in';
   const fog=ctx.createLinearGradient(0,y,0,y+h);
   fog.addColorStop(0,'transparent');fog.addColorStop(.22,'white');
   fog.addColorStop(.78,'white');fog.addColorStop(1,'transparent');
   ctx.fillStyle=fog;ctx.fillRect(0,y,W,h);ctx.restore();
 }
}

function particles(p){
 ctx.clearRect(0,0,W,H);
 if(reduced.matches)return;
 const goal=ease(10.40,10.88,p)*(1-ease(11.29,11.77,p));
 if(goal>0){
  ctx.save();ctx.globalAlpha=goal*.88;
  for(let i=1;i<62;i++){
   const d=(p-10.4)*1.5,sz=(3+(i%5))*Math.min(W/800,1.2);
   ctx.save();ctx.translate(((i*.618+1+.08*Math.sin(i+d*5))%1)*W,((i*.316+d*d*.58)%1)*H);
   ctx.rotate(i+d*5);ctx.fillStyle=i%3?'#ff8324':'#ffefce';
   ctx.fillRect(0,0,sz*1.45,sz*Math.cos(i+d*8));ctx.restore();
  }
  ctx.restore();
 }
}
function compose(p){
 const still=reduced.matches;
 if(still){
  const snap=sceneAt(p);
  if(snap===1||snap===2){
    const s=stops.slice(1).filter(x=>p>=x).length;
    p=(stops[s]+stops[s+1])/2;
  }else p=scenes[snap][1];
 }
 const i=sceneAt(p);
 mark(i);
 const hero=1-ease(0,.64,p);
 phone(p,hero);
 frames.forEach((f,j)=>{
   const progress=clamp((p-cuts[j])/((cuts[j+1]??max)-cuts[j]));
   f.segment.style.setProperty('--fill',p>=max-.005?1:j<i?1:j===i?Math.max(.08,progress):0);
   if(Math.abs(j-i)<3)loadFrame(j);
   f.scene.hidden=i!==j;
   if(f.hand)f.hand.hidden=true;
 });
 const exhibition=p>=1.5&&p<8.34;
 walk.hidden=!exhibition;
 $('direct').hidden=true;
 if(exhibition)hall(p);
 if(i>=3&&i<=5)stadium(p);
 if(i===10)windowView(p);
 if(i!==5)perform(frames[i],scenes[i][0],p);
 $('shade').style.opacity=hero;
 const intro=1-ease(.04,.40,p);
 opacity($('intro'),intro);$('intro').inert=intro<.65;
 const spans={3:[8.73,9.69],4:[9.85,10.4],5:[10.57,11.72],6:[13.36,14.54],7:[16.10,17.59],8:[18.63,19.28],9:[20.20,20.76],10:[21.84,23.42]};
 const beat=spans[i];
 const title=beat&&portal.hidden?(still?1:ease(beat[0],beat[0]+.14,p)*(1-ease(beat[1]-.14,beat[1],p))):0;
 opacity($('beat'),title);
 $('beat').style.transform='translateY('+((1-title)*18)+'px)';
 const end=ease(26.63,27.10,p);
 opacity($('finish'),end);$('finish').inert=end<.68;
 particles(p);
 if(!still)cover(p);
 else for(const id of ['leaf','reed','cloth','cloud'])$(id).hidden=true;
}
function tick(t){
 frame=0;
 const dt=Math.min(.035,(t-lastTick)/1000||.016);lastTick=t;
 const scaled=max*clamp(scrollY/distance);
 // Scroll offsets round to a physical pixel. Resolve a cut consistently on both screens.
 const p=cuts.find(c=>Math.abs(c-scaled)<=.501*max/distance)??scaled;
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
 const key=(location.hash||'').slice(1);
 const waypoints={home:0,pick:17.52,seated:14,'stadium-cloud':8.34,noodles:22.64,'orchard-preview':15.11,'orchard-arrival':16.11,'coast-preview':12.30,'coast-arrival':13.36,'noodles-arrival':21.86,memories:25.56,'cheer-arrival':10.55};
 const i=scenes.findIndex(s=>s[0]===key);
 const p=/^at-\d{1,4}$/.test(key)?Math.min(max,Number(key.slice(3))/100):Object.hasOwn(waypoints,key)?waypoints[key]:scenes[i]?.[1];
 if(p!=null){
   loadFrame(sceneAt(p));
   scrollTo({top:distance*p/max,behavior:'instant'});request();
 }
}
addEventListener('hashchange',openFragment);
if(location.hash)openFragment();
addEventListener('load',()=>{
 if(!navigator.connection?.saveData)frames.forEach((_,i)=>loadFrame(i));
});
})();
