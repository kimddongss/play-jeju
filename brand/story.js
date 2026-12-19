(() => {
'use strict';
if(window.pjDevice)return;
const $ = id => document.getElementById(id);
const langs=['ko','en','th','ja','zh-Hans','zh-Hant','vi','es','fr'];
const requested = new URLSearchParams(location.search).get('lang');
let storedLang;try{storedLang=localStorage.getItem('pj-lang')}catch{}
let explicitLang=langs.includes(requested)||langs.includes(storedLang);
let lang=langs.includes(requested)?requested:langs.includes(storedLang)?storedLang:/^ko/i.test(navigator.language)?'ko':'en';
const tr=(ko,en)=>lang==='ko'?ko:en;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const scenes=[
 // asset, scroll position, narrow-screen focal point, location, English location, title
 ['lodge',0,52,'경기 날 아침','Match morning','',''],
 ['world-games',3.20,55,'라크로스 관중석','Lacrosse in Jeju','한라산 보면서 직관이라니.','A game with a view of Hallasan.'],
 ['korea-games',6.52,53,'경기장 가는 길','On the way in','자, 이건 네 표.','Here’s your ticket.'],
 ['tunnel',8.87,50,'경기장 입구','The tunnel','여기까지 함성이 들리네.','I can hear the crowd already.'],
 ['b_rev',10.10,50,'제주월드컵경기장','Jeju World Cup Stadium','와, 골대가 코앞이야.','The goal’s right there!'],
 ['cheer',11.16,50,'골의 순간','The goal','들어갔다!','It’s in!'],
 ['saddle',14,55,'제주 승마','Horseback riding','천천히 가자, 천천히.','Easy there, easy.'],
 ['dive',16.87,52,'스쿠버다이빙','Scuba diving','저기, 물고기 떼 좀 봐!','Look at all those fish!'],
 ['ridge',18.98,53,'오름','The ridge','올라오길 잘했다.','I’m glad we made the climb.'],
 ['market',20.48,50,'전통시장','The market','뭐부터 먹어 볼까?','What should we try first?'],
 ['paddle',22.64,54,'노을 카약','Sunset kayaking','해 지는 쪽으로 저어 볼까?','Let’s paddle into the sunset.'],
 ['sunset',27.15,54,'오늘의 제주','A day in Jeju','','']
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
};
const beats={
  cheer:[10.917,11.13,11.29,11.78],
};
// Opaque foreground cut-outs, registered to the same field for the whole stadium sequence.
const masks={
  tunnel:[800,450,'M0 0H800V450H0Z M159 75V226L165 227Q163 207 186 204L194 203Q175 171 211 179L219 202L232 212Q241 202 248 215L250 233L264 250L265 267L274 261L284 281L296 275L311 302L341 317V337H453V319L475 313L487 295L500 294L508 284L520 288L521 270L529 274L533 236L544 229Q529 202 558 206L566 226L586 255L595 250L609 238Q600 202 627 222L632 246L641 249V75Z'],
  'tunnel-v':[405,720,'M0 0H405V720H0Z M70 245V374L78 374L84 359Q81 332 101 346L109 356L121 365L126 378L137 388L150 405L170 420V428H238V417L253 410L267 392L273 389L277 373L285 361Q281 343 296 354L301 361L310 376L318 367Q327 355 335 366V245Z'],
  crowd:[800,451,'M0 451V308L9 298L24 297Q147 324 225 308L231 303L247 311L245 322L267 376L277 374L276 331Q275 304 289 319L285 344L294 355Q302 324 318 341L316 357L335 373L348 369Q327 333 358 319Q379 300 401 322L410 343L404 371L424 381L444 347L421 324Q425 302 441 315L450 333Q485 366 468 401L481 407L505 378L501 363L511 345L520 373Q505 319 554 319L581 334L588 328Q559 271 590 299L601 315L599 331L627 358Q610 313 648 309L669 314L676 336L676 350L692 364L710 402L720 451Z'],
  'crowd-v':[405,720,'M0 720V541L11 531L19 530Q76 550 138 538L147 536L154 543L164 575L174 574L175 550L185 544L182 560L189 568L210 580L220 566Q199 535 242 537L258 553L255 572L276 581L283 564L266 543L269 532L294 556L300 592L319 577Q287 523 329 548L348 568L347 589L365 600L392 633L405 633V720Z']
};
const vertical={'world-games':'lacrosse-day-v','korea-games':'match-walk-v',lodge:'lodge-v',tunnel:'tunnel-v',b_rev:'bm_rev',cheer:'cheer-v',saddle:'saddle-v',dive:'dive-v',paddle:'paddle-v-water',sunset:'paddle-v-water',crowd:'crowd-v'};
const asset=key=>portrait&&vertical[key]||key;
const view=key=>({'world-games':'lacrosse-day','korea-games':'match-walk',cheer:'b_rev',paddle:'paddle-water',sunset:'paddle-water',tunnel:'b_rev'}[key]||key);
const destinations={lacrosse:1,bm_rev:4,saddle:6,dive:7,ridge:8,market:9};
const album=['bm_rev','saddle','dive','ridge','market'];
function makeLayer(parent,src,cls=''){
 const el=new Image(); el.alt='';el.decoding='sync';el.className=cls;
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
 if(!parts[raw])return;
 const [part,path]=parts[raw][0];
 const el=f.hand=makeLayer(f.scene,raw,part+' cutout');
 if(path)el.style.clipPath='path("'+path+'")';
 el.hidden=true;
}
// Keep the horizon and the edges of the phone aligned at the end of each zoom.
function activity(f,key,p){
 if(key==='saddle'){
   const t=ease(13.30,14.55,p);
   const lift=.55*Math.sin(4*Math.PI*t)*Math.sin(Math.PI*t);
   f.image.style.transform='translateY('+lift+'%) scale('+(1+.074*t)+')';
 }else if(key==='dive'){
   const swim=ease(16.05,17.76,p),rise=ease(17.72,18.18,p);
   f.image.style.transformOrigin='50% 14%';
   f.image.style.transform='scale('+(1+.125*swim+.45*rise)+')';
 }else if(key==='paddle'||key==='sunset'){
   // The last two chapters share the same sun, horizon and boat.
   const tilt=ease(23.37,24.54,p);
   const wave=key==='paddle'?Math.sin(Math.PI*clamp((p-21.45)/2.85)):0;
   const yaw=Math.sin((p-21.45)*4.46)*wave;
   f.image.style.transformOrigin='50% 14%';
   f.image.style.transform='translateY('+(.44*yaw)+'%) rotate('+(.56*yaw)+'deg) scale('+(1+.065*ease(21.28,23.37,p)+.02*wave+.15*tilt)+')';
 }
}
// Two strokes, each with a reach, a catch, a pull and a recovery. Use
// the same wet amber blade as the original still, over a clean water plate.
const water=$('rowing'),oar=water.getContext('2d'),blade=new Image();
blade.onload=()=>{prevP=-1;request()};
blade.src=file('paddle');
function paddlePose(t){
 const reach=ease(0,.28,t),pull=ease(.29,.79,t),lift=ease(.65,.86,t),out=ease(.78,1,t);
 const depth=ease(.24,.47,t)*(1-ease(.61,.78,t));
 const height=Math.min(H,W*1.32),length=Math.min(.248*W,.31*H);
 const x=W*(.5+(portrait?.177:.139)+.43*(1-reach)+.133*pull+.30*out);
 const y=H*(portrait?.65:.645)+height*(.012-.10*Math.sin(reach*Math.PI*.75)+.137*pull-.11*lift+.16*out);
 const theta=.45+.27*reach+.58*pull-.72*lift;
 const size=length*(.89+.34*pull);
 const thick=length*(.96-.13*reach+.28*pull-.47*lift);
 const edge=-22+97*depth;
 const waterX=x+Math.cos(theta)*size*edge/266;
 const waterY=y+Math.sin(theta)*size*edge/266;
 return {x,y,theta,size,thick,length,lift,depth,edge,waterX,waterY};
}
function paddleStroke(c,t){
 if(t<=0||t>=1.19)return;
 const {x,y,theta,size,thick,length,lift,depth,edge,waterX,waterY}=paddlePose(t);
 // Anchor each ring to the blade's actual contact point, not the current tip.
 for(let i=0;i<6;i++){
  const birth=.28+i*.078,age=(t-birth)/.46;
  if(age<=0||age>=1)continue;
  const hit=paddlePose(birth);
  const rx=hit.waterX+length*.066*age;
  const ry=hit.waterY+length*.19*age;
  const radius=length*(.10+age*.49);
  c.save();c.translate(rx,ry);c.scale(1,.21);
  c.globalAlpha=Math.sin(Math.PI*age)*.9;
  c.lineWidth=1.6+length*.007;
  for(let j=0;j<9;j++){
    c.beginPath();const start=j*.7+i*1.26;
    c.arc(0,0,radius*(1+.025*Math.sin(j+i)),start,start+.49+.16*Math.cos(i*j));
    c.strokeStyle=j%3===0?'#201d21bb':j%2?'#ffce89e0':'#fffcdfb5';c.stroke();
  }
  c.restore();
 }
 if(t<1){
  c.save();
  c.translate(x,y);c.rotate(theta);c.scale(size/266,thick/266);
  // The carbon shaft extends to the hand below the camera.
  const shaft=c.createLinearGradient(0,-22,0,22);
  ['#f5ac59','#495462','#242732','#121218','#08080b','#4b271c'].forEach((s,i)=>shaft.addColorStop(i/5,s));
  c.beginPath();c.moveTo(253,-16);c.lineTo(2600,-64);c.lineTo(2600,64);c.lineTo(253,16);c.closePath();
  c.fillStyle=shaft;c.fill();
  c.fillStyle='#17141a';c.beginPath();c.ellipse(267,0,11,22,0,0,2*Math.PI);c.fill();
  // Clip the submerged end off the blade, keeping the socket above water.
  c.beginPath();c.moveTo(edge-8,-100);
  for(let i=-99;i<=100;i+=3)c.lineTo(edge+depth*(3*Math.sin(.21*i+t*34)-i*.24),i);
  c.lineTo(302,100);c.lineTo(302,-100);c.closePath();c.clip();
  c.rotate(-Math.atan2(138,227));c.translate(-1074,-622);
  c.beginPath();c.moveTo(1067,634);
  c.bezierCurveTo(1072,596,1149,607,1210,634);
  c.bezierCurveTo(1263,659,1294,689,1310,735);
  c.quadraticCurveTo(1283,734,1278,764);
  c.bezierCurveTo(1231,754,1195,762,1145,735);
  c.bezierCurveTo(1098,710,1059,665,1067,634);
  c.closePath();c.clip();
  c.drawImage(blade,1056,598,265,180,1056,598,265,180);
  c.fillStyle='rgba(10,37,53,'+(.27*depth)+')';c.fillRect(1055,596,268,184);
  c.restore();
 }
 // Sunlit flecks along the leading edge and droplets following a short arc.
 if(t>.23&&t<.97){
  c.save();
  c.globalAlpha=.95*ease(.23,.37,t)*(1-ease(.76,.97,t));
  c.beginPath();c.ellipse(waterX,waterY,.216*length,.041*length,-.10,0,Math.PI*2);
  c.strokeStyle='#ffcf89c2';c.lineWidth=length*.008;c.stroke();
  for(let i=1;i<=55;i++){
   const q=(i*.61803+t*2.8)%1;
   const a=(i*.731%1-.5)*2;
   const dist=length*(.22+.33*q)*a;
   const top=length*(.026+.11*(i*.471%1))*4*q*(1-q);
   const dx=waterX+dist-(lift*length*q*.52);
   const dy=waterY-top+Math.abs(dist)*.18+lift*length*q*q*.84;
   const r=(.003+.007*(i*.371%1))*length;
   c.beginPath();c.ellipse(dx,dy,r,r*(1+lift*1.4),.24,0,Math.PI*2);
   c.fillStyle=i%3?'#fff0c3':'#edab63';c.fill();
  }
  c.restore();
 }
}
function row(p){
 const still=reduced.matches;
 water.hidden=now!==10||!blade.naturalWidth||(!still&&(p<21.48||p>24.45));
 if(water.hidden)return;
 const d=Math.min(2,window.devicePixelRatio||1,2100/Math.max(W,H));
 const w=Math.round(W*d),h=Math.round(H*d);
 if(water.width!==w||water.height!==h){water.width=w;water.height=h}
 oar.setTransform(w/W,0,0,h/H,0,0);oar.clearRect(0,0,W,H);
 const t=still?.26:p<=22.64?.56*clamp((p-21.48)/1.16):.56+1.63*clamp((p-22.64)/1.8);
 paddleStroke(oar,t);
 oar.save();oar.translate(W,0);oar.scale(-1,1);
 paddleStroke(oar,t-.99);oar.restore();
}

// Both the entrance and the seats look through this same camera. Positions
// are in native stadium pixels relative to the striker, including pitch lines.
const pitchViews={
 b_rev: {w:1672,h:941,x:951,y:500,corner:[-15.6,21.95],slope:.846,net:[402,564]},
 bm_rev:{w:941,h:1672,x:641,y:1010,corner:[-10,23.4],slope:.692,net:[232,1107]}
};
function prepareShot(stand){
 if(stand.camera)return;
 const canvas=stand.camera=document.createElement('canvas');
 canvas.className='match-camera';canvas.hidden=true;
 stand.scene.append(canvas);
 const refresh=()=>{prevP=-1;request()};
 stand.image.onload=refresh;
 for(const [key,src] of [['player','match-striker'],['grass','match-turf']]){
  const img=stand[key]=new Image();
  img.onload=refresh;
  img.src=file(src);
 }
}

// A single daylight patch replaces the original dribbler and ball. Only its
// grass edges are feathered and all marks follow the existing pitch geometry.
function penaltyArea(grass,view){
 const patch=document.createElement('canvas');
 const left=-108,right=view===pitchViews.bm_rev?66:87,top=-33,bottom=78;
 const density=12,w=right-left,h=bottom-top;
 patch.width=w*density;patch.height=h*density;
 const c=patch.getContext('2d');
 c.setTransform(density,0,0,density,-left*density,-top*density);
 c.drawImage(grass,left,top,w,h);
 // Match the existing mowing stripes on either side of the penalty area.
 // Keep the fine texture strongest near the boot, softening into the wide shot.
 const portrait=view===pitchViews.bm_rev;
 const light=c.createLinearGradient(0,top,0,bottom);
 const tones=portrait?['#798d25','#718214','#5a6f0d','#4b6202']:['#869142','#7b8838','#677322','#4e5c18'];
 for(const [i,at] of [0,.3,.63,1].entries())light.addColorStop(at,tones[i]);
 c.globalAlpha=.7;c.fillStyle=light;c.fillRect(left,top,w,h);c.globalAlpha=1;
 const [x,y]=view.corner,end=x+view.slope*(bottom-y);
 function stripe(offset,slope,side){
  const distance=side*9/(1+slope*slope);
  const gradient=c.createLinearGradient(offset-distance,slope*distance,offset+distance,-slope*distance);
  gradient.addColorStop(0,'transparent');gradient.addColorStop(1,'rgba(247,249,186,.155)');
  c.fillStyle=gradient;c.fillRect(left,top,w,h);
 }
 stripe(x-y*view.slope,view.slope,-1);
 stripe(portrait?42:50,portrait?1.04:1.4,1);
 // Short irregular strokes preserve the texture of the painted white lines.
 c.lineJoin='miter';c.lineCap='round';
 c.strokeStyle='rgba(242,245,214,.72)';
 c.lineWidth=.91;c.beginPath();c.moveTo(left,y);c.lineTo(x,y);c.stroke();
 c.beginPath();c.moveTo(x-1,y+.45);c.lineTo(x+.75,y-.45);
 c.lineTo(end+1.39,bottom);c.lineTo(end-1.38,bottom);c.closePath();
 c.fillStyle='rgba(237,241,224,.82)';c.fill();
 let seed=701;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let i=0;i<4500;i++){
  const across=i%2,dy=rnd()*(bottom-y);
  const px=across?mix(left,x,rnd()):x+dy*view.slope+(rnd()-.5)*(2.8+dy*.018);
  const py=across?y+(rnd()-.5)*1.4:y+dy;
  c.fillStyle=rnd()<.58?'#fffdea82':'#56721966';
  c.fillRect(px,py,.05+rnd()*.13,.06+rnd()*.19);
 }
 c.globalCompositeOperation='destination-in';
 for(const [a,b,f,g] of [[left,top,right,top],[left,top,left,bottom]]){
  const fade=c.createLinearGradient(a,b,f,g);
  const horizontal=a!==f;
  fade.addColorStop(0,'transparent');fade.addColorStop(horizontal ? .13:.118,'black');
  fade.addColorStop(horizontal ? .745:.54,'black');fade.addColorStop(1,'transparent');
  c.fillStyle=fade;c.fillRect(left,top,w,h);
 }
 return {patch,left,top,w,h,view};
}
function matchProjection(view,p){
 const base=Math.max(W/view.w,H/view.h);
 const approach=ease(10.18,10.51,p)*(1-ease(10.625,10.88,p));
 // Match 60% of the previous on-screen player height at contact, on each device.
 const tall=W/H<1.48;
 const former=tall?459*Math.max(W/941,H/1672)*(W/H<.44?1.025:1.14)
                  :764*Math.max(W/1672,H/941)*1.045;
 const peak=Math.min(.78*H,.6*former)/35;
 const k=mix(base,peak,approach*approach);
 const travel=ease(0,.86,approach);
 const aim=(mid,anchor,extent,center)=>{
  const desired=mix(mid+(anchor-extent/2)*base,center,travel);
  return Math.max(mid*2-(extent-anchor)*k,Math.min(anchor*k,desired));
 };
 return {k,cx:aim(W/2,view.x,view.w,W*.518),cy:aim(H/2,view.y,view.h,H*.486)};
}
function closeUp(stand,p){
 const {image,player,grass,camera}=stand;
 const view=pitchViews[image.dataset.key];
 camera.hidden=![image,player,grass].every(img=>img.complete&&img.naturalWidth>0);
 if(camera.hidden)return;
 const {k,cx,cy}=matchProjection(view,p);
 const dpi=Math.min(2,window.devicePixelRatio||1,3200/Math.max(W,H));
 const width=Math.round(W*dpi),height=Math.round(H*dpi);
 if(camera.width!==width||camera.height!==height){camera.width=width;camera.height=height}
 const c=camera.getContext('2d');
 c.setTransform(k*width/W,0,0,k*height/H,cx*width/W,cy*height/H);
 c.imageSmoothingEnabled=true;
 c.imageSmoothingQuality='high';
 c.drawImage(image,-view.x,-view.y,view.w,view.h);
 if(stand.ground?.view!==view)stand.ground=penaltyArea(grass,view);
 const {patch,left,top,w,h}=stand.ground;
 c.drawImage(patch,left,top,w,h);

 // One sharp transparent source from the first sight of the field to the
 // return to the seats. The gap between ball and boot is at source x=239.
 const unit=35/996;
 const drawPlayer=()=>c.drawImage(player,239,0,1297,1024,(239-750)*unit,-518*unit,1297*unit,1024*unit);
 c.save();
 const foot=495*unit;
 c.transform(.85,.015,.94,.134,0,foot*(1-.134));
 c.globalAlpha=.55;c.filter='brightness(0)';
 drawPlayer();c.restore();
 c.save();c.fillStyle='rgba(21,30,9,.32)';
 c.beginPath();c.ellipse(-2,foot,3.25,.54,0,0,Math.PI*2);c.fill();c.restore();
 drawPlayer();
 // Compensate for the retreat of the camera. Keep the ball moving left
 // both on the pitch and in screen space all the way to the near goal.
 const bx0=(172-750)*unit,goal=view.net[0]-view.x;
 const contact=matchProjection(view,10.56),seat=matchProjection(view,11.16);
 const from=contact.cx+bx0*contact.k,to=seat.cx+goal*seat.k;
 const u=clamp((p-10.625)/.285);
 const screenX=mix(from,to,u*u*(2-u));
 const flight=p<=10.625?0:clamp((bx0-(screenX-cx)/k)/(bx0-goal));
 const bx=mix(bx0,goal,flight);
 const by=mix((739-518)*unit,view.net[1]-view.y,flight)-38*flight*(1-flight);
 const radius=unit*65*(1+1.47*flight);
 c.save();c.fillStyle='rgba(17,27,8,.44)';
 c.beginPath();c.ellipse(bx-5-10*flight,mix(foot,view.net[1]-view.y+37,flight),radius*1.15,radius*.22,0,0,Math.PI*2);c.fill();
 c.translate(bx,by);c.rotate(-7*flight);
 c.drawImage(player,102,669,137,140,-70*radius/65,-70*radius/65,137*radius/65,140*radius/65);
 c.restore();
}

function celebrate(f,p){
 const el=f.hand;
 const [rise,contact,release,rest]=beats.cheer;
 const t=ease(rise,contact,p)*(1-ease(release,rest,p));
 el.hidden=t<=0||!device.hidden||!portal.hidden;
 if(el.hidden)return;
 const w=f.raw.endsWith('-v')?676:1200,h=w===676?1202:676;
 const z=Math.max(W/w,H/h),away=1-t,focus=scenes[now][2];
 el.style.width=w+'px';el.style.height=h+'px';
 const y=away*(portrait?735:654),x=away*73,r=away*5;
 el.style.transform='translate3d('+((W-w*z)*focus/100+x*z)+'px,'+((H-h*z)/2+y*z)+'px,0) scale('+z+') rotate('+r+'deg)';
}
function stadium(p){
 const stand=frames[4],wall=frames[3],fan=frames[5];
 const showDoor=now===3,showFans=now===5&&p>=10.91;
 closeUp(stand,p);
 wall.scene.hidden=!showDoor;
 fan.scene.hidden=!showFans;
 stand.scene.hidden=false;
 if(showDoor){
  const k=crop(wall.image,asset('tunnel'),50),s=1+(portrait?4.7:3.25)*ease(8.94,9.85,p);
  wall.image.style.transform='scale('+k*s+')';
 }
 if(showFans){
  const k=crop(fan.image,asset('crowd'),50);
  fan.image.style.transform='translateY('+H*.40*(1-ease(10.91,11.12,p))+'px) scale('+k+')';
  celebrate(fan,p);
 }
}

// The complete event history lives outside the main scroll sequence.
const records=[
 ["19개 팀 · 57경기","19 teams · 57 games","2025 World Lacrosse Men's U20 Championship","2025 World Lacrosse Men's U20 Championship"],
 ['이틀간 5,310명','5,310 over two days','2026 한·중·일 여자배구 탑클럽 슈퍼매치 제주대회',"2026 Korea–China–Japan Women's Volleyball Top Club Super Match, Jeju"],
 ['22,519명','22,519 spectators','아우디 풋볼 써밋 2026','Audi Football Summit 2026'],
 ['53개국 · 5,300여 명','53 countries · about 5,300 runners','2026 Trans Jeju 국제트레일러닝대회','2026 Trans Jeju International Trail Running Race'],
 ['33,975명','33,975 participants','2025 서귀포 전지훈련','Training camps in Seogwipo, 2025'],
 ['9,141명 · 31개 종목','9,141 participants · 31 sports','제46회 전국장애인체육대회','46th National Para Games'],
 ['3만여 명 · 50개 종목','About 30,000 participants · 50 sports','제107회 전국체육대회','107th National Sports Festival']
];
const archive=$('archive');
function renderRecords(){
 $('archive-title').textContent=tr('제주 스포츠 기록','Sport in Jeju');
 $('archive-close').ariaLabel=tr('닫기','Close');
 $('international').textContent=tr('세계가 제주로 왔다.','The world came to Jeju.');
 $('domestic').textContent=tr('대한민국이 제주에 모였다.','Korea gathered in Jeju.');
 $('arrival').textContent=tr('그리고 오늘, 당신이 도착했다.','And today, you arrived.');
 for(const [id,items] of [['global-events',records.slice(0,4)],['local-events',records.slice(4)]]){
  $(id).replaceChildren(...items.map(([koMetric,enMetric,koName,enName])=>{
    const row=document.createElement('div'),name=document.createElement('dt'),metric=document.createElement('dd');
    name.textContent=tr(koName,enName);metric.textContent=tr(koMetric,enMetric);
    row.append(name,metric);
    return row;
  }));
 }
}
$('details').onclick=$('all-events').onclick=()=>{
 archive.showModal();archive.scrollTop=0;
};
$('archive-close').onclick=()=>archive.close();

// Crossing a mark changes the image, title and both navigation states in one frame.
const cuts=[0,1.5,5.04,8.34,9.85,10.4,13.30,16.05,18.18,19.76,21.235,24.54];
// Compress only the two pre-match shots. Existing links and the phone,
// cloud wipe and remaining scenes use their original story coordinates.
const previewStart=cuts[1],previewEnd=8.11,rate=.21;
// Make the approach, contact and return individually scrubbable without
// stretching the rest of the trip. Invert the extra distance in reverse order.
const compressed=p=>p-(1-rate)*Math.max(0,Math.min(p,previewEnd)-previewStart);
const shotStart=10.18,shotEnd=10.88,slowdown=1.38;
const units=p=>compressed(p)+slowdown*Math.max(0,Math.min(shotEnd,p)-shotStart);
const scrollMax=units(max);
const fraction=p=>units(p)/scrollMax;
function fromUnits(u){
 const v=u-slowdown/(1+slowdown)*Math.max(0,Math.min(u,units(shotEnd))-units(shotStart));
 return v+(1/rate-1)*Math.max(0,Math.min(v,units(previewEnd))-previewStart);
}
const sceneAt=p=>cuts.reduce((i,start,j)=>p>=start?j:i,0);
const thumbnail=['lodge','lacrosse-day','match-walk','tunnel','b_rev','cheer-view','saddle','dive','ridge','market','paddle','sunset'];
const frames=scenes.map(([key,,focus],i)=>{
  const scene=document.createElement('div');
  scene.className='scene';scene.hidden=true;
  const image=i?new Image():$('home');
  image.alt='';image.decoding='sync';image.fetchPriority=i>3?'low':'auto';
  image.style.objectPosition=focus+'% 50%';
  if(i===1||i===2)scene.classList.toggle('preview',true);
  scene.append(image);
  world.append(scene);
  const segment=document.createElement('button'),choice=document.createElement('button');
  segment.innerHTML='<span></span>';choice.innerHTML='<img alt="" loading="lazy" src="'+file(thumbnail[i])+'"><span></span>';
  for(const b of [choice,segment])b.onclick=()=>jump(i);
  choices.append(choice);track.append(segment);
  return {scene,image,choice,segment};
});
let W,H,portrait,distance,now=-1,frame=0,phoneKey='',lastY=0,velocity=0,theta=0,speed=0,lastTick=0;
let mouse=0,pan=0,prevP=-1;
const loadFrame=i=>{
 const f=frames[i];if(!f?.image)return;
 const key=scenes[i][0];
 const raw=asset(key);
 if(i===4)prepareShot(f);
 if(f.image.dataset.key===raw)return;
 f.image.dataset.key=raw;
 if(i===3||i===5){
   const clip=i===3?raw:asset('crowd');
   f.image.className='cutout';
   f.image.style.clipPath='path(evenodd,"'+masks[clip][2]+'")';
   f.image.src=file(i===3?raw:raw+'-view');
 }else{
   f.image.src=file(view(raw));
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
 const languageLink=id=>{
  const url=new URL($(id).href);
  if(!url.searchParams.has('v'))url.searchParams.set('v','79-trip');
  if(explicitLang)url.searchParams.set('lang',lang);else url.searchParams.delete('lang');
  $(id).href=url.href;
 };
 languageLink('word');
 languageLink('skip');
 languageLink('visit');
 $('skip').textContent=tr('데모 화면 보기','View the demo');
 $('direct').querySelector('span').textContent=tr('경기장으로 바로 가기','To the stadium');
 $('details').querySelector('span').textContent=$('all-events').textContent=tr('대회 기록 보기','Event records');
 renderRecords();
 $('direct').onclick=()=>{scrollTo({top:distance*fraction(scenes[3][1]),behavior:'instant'});request()};
 $('word').ariaLabel=tr('PLAY JEJU 홈','PLAY JEJU home');
 $('language').textContent=tr('EN','KO');
 $('language').ariaLabel=tr('English','한국어');
 $('tagline').innerHTML=tr('짜릿하게!<br><strong>지금, 제주를 플레이!</strong>','Feel the thrill!<br><strong>Play Jeju now!</strong>');
 $('last').textContent=tr('짜릿하게! 지금, 제주를 플레이!','Feel the thrill! Play Jeju now!');
 for(const [id,ko,en] of [
   ['visit','여행자용 앱 열기','Open the traveller app'],
   ['begin','여행 시작하기','Start the journey']
 ]){
   $(id).querySelector('span').textContent=tr(ko,en);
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
// Normal next/previous scrolling is too fast to see contact. Give the
// seat-to-goal button a short replay that a wheel or finger can interrupt.
let replay=null;
function cancelReplay(){replay=null}
for(const event of ['wheel','touchstart','pointerdown','keydown','resize','hashchange'])
 addEventListener(event,cancelReplay,{passive:true,capture:true});
function playGoal(target){
 const token=replay={},start=scrollY;
 function fly(t){
   if(token!==replay)return;
   token.begin??=t;
   const progress=reduced.matches?1:clamp((t-token.begin)/1530);
   scrollTo({top:mix(start,target,progress),behavior:'instant'});
   request();
   if(progress<1)requestAnimationFrame(fly);else replay=null;
 }
 requestAnimationFrame(fly);
}
function jump(i){
 cancelReplay();
 if(panel.open)panel.close();
 if(i<0||i>=scenes.length)return;
 const target=distance*fraction(scenes[i][1]);
 if(!reduced.matches&&((now===4&&i===5)||(now===5&&i===4)))return playGoal(target);
 scrollTo({top:target,behavior:reduced.matches?'instant':'smooth'});
}
$('contents').onclick=()=>{panel.showModal();$('dismiss').focus()};
$('dismiss').onclick=()=>panel.close();
for(const dialog of [archive,panel])dialog.onclick=e=>{
 if(e.target!==dialog)return;
 const b=dialog.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
};
$('language').onclick=()=>{
  explicitLang=true;lang=tr('en','ko');const u=new URL(location.href);u.searchParams.set('lang',lang);
  history.replaceState(null,'',u);localize();
};
$('prev').onclick=()=>jump(now-1);
$('next').onclick=()=>jump((now+1)%scenes.length);
$('begin').onclick=()=>jump(1);
addEventListener('keydown',e=>{
 if(panel.open||archive.open||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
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
   key='saddle';enter=ease(11.80,12.18,p);travel=ease(12.53,13.30,p);
 }else if(p>14.57&&p<16.05){
   key='dive';enter=ease(14.57,14.94,p);travel=ease(15.30,16.05,p);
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
   phoneKey=key;display.src=file(idx===1?view(asset('world-games')):view(asset(key)));
   $('hud').classList.toggle('opening',key==='lacrosse');
   $('query').textContent=tr(scenes[idx][3],scenes[idx][4]);
   $('geo').textContent=idx===4?tr('서귀포시','Seogwipo'):tr('제주도','Jeju Island');
   display.style.objectPosition=scenes[idx][2]+'% 50%';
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
 display.style.width=vw+'px';display.style.height=vh+'px';
 display.style.left=dx+'px';display.style.top=dy+'px';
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
 // Cover both cuts completely before the next scene can be seen.
 const [start,cut,finish]=p<12?[8.11,cuts[3],8.68]:[19.30,cuts[9],20.20];
 cloud.hidden=p<=start||p>=finish;
 if(cloud.hidden)return;
 const inwards=p<cut;
 const t=inwards?ease(start,cut,p):ease(cut,finish,p);
 const radius=t*148-23;
 const first=inwards?'black':'transparent',last=inwards?'transparent':'black';
 cloud.style.maskImage='radial-gradient(ellipse farthest-corner at 50% 50%, '+first+' '+radius+'%,'+last+' '+(radius+23)+'%)';
 cloud.style.backgroundSize=(Math.max(W,H*1.78)*(1+.42*ease(start,finish,p)))+'px auto';
}
function cover(p){
 cloudWipe(p);
 const surf=$('surf');
 surf.hidden=true;
 if(p>=17.64&&p<18.72){
   // White water moves down the lens as we surface, hiding the cut to the ridge.
   const t=(p-17.64)/1.08;surf.hidden=false;
   surf.style.transform='translateY('+(-101+202*t)+'%)';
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
 if(p>16.05&&p<18.18){
  const swim=(p-16.05)/2.13;
  ctx.save();
  for(let i=1;i<=43;i++){
    const depth=.24+.76*(i*.683%1),track=i*.417%1;
    const x=W*(track+.02*Math.sin(i+swim*5)),y=H*(1.13+i*.731%1-swim*(1.3+depth));
    if(y<0||y>H+30)continue;
    const r=(1+depth**3*10)*Math.min(1.25,W/600+.28);
    ctx.globalAlpha=.6*depth*ease(0,.22,swim);
    ctx.strokeStyle='#d8f8ff';ctx.lineWidth=.8;
    ctx.beginPath();ctx.ellipse(x,y,r,r*.88,.1*i,0,Math.PI*2);ctx.stroke();
    ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(x,y,r*.69,3.7,4.9);ctx.stroke();
  }
  ctx.restore();
 }
 const goal=ease(10.91,11.11,p)*(1-ease(11.29,11.77,p));
 if(goal>0){
  ctx.save();ctx.globalAlpha=goal*.88;
  for(let i=1;i<62;i++){
   const d=(p-10.91)*1.68,sz=(3+(i%5))*Math.min(W/800,1.2);
   ctx.save();ctx.translate(((i*.618+1+.08*Math.sin(i+d*5))%1)*W,((i*.316+d*d*.58)%1)*H);
   ctx.rotate(i+d*5);ctx.fillStyle=i%3?'#ff8324':'#ffefce';
   ctx.fillRect(0,0,sz*1.45,sz*Math.cos(i+d*8));ctx.restore();
  }
  ctx.restore();
 }
}
function compose(p){
 const still=reduced.matches;
 if(still)p=scenes[sceneAt(p)][1];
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
 const preview=i===1||i===2;
 $('match-actions').hidden=!preview||p>=previewEnd;
 if(preview){
   const z=still?1:1+.06*ease(cuts[i],cuts[i+1],p);
   frames[i].image.style.transform='scale('+z+')';
 }
 if(i>=3&&i<=5)stadium(p);
 if(i>5){
   if(still)frames[i].image.style.transform='none';
   else activity(frames[i],scenes[i][0],p);
 }
 $('shade').style.opacity=hero;
 const intro=1-ease(.04,.40,p);
 opacity($('intro'),intro);$('intro').inert=intro<.65;
 const spans={1:[1.50,5.04],2:[5.04,8.11],3:[8.73,9.69],4:[9.85,10.25],5:[10.91,11.72],6:[13.36,14.54],7:[16.10,17.59],8:[18.63,19.28],9:[20.20,20.76],10:[21.84,23.42]};
 const beat=spans[i];
 const fade=preview ? .46 : .14;
 const title=beat&&portal.hidden?(still?1:ease(beat[0],beat[0]+fade,p)*(1-ease(beat[1]-fade,beat[1],p))):0;
 opacity($('beat'),title);
 $('beat').style.transform='translateY('+((1-title)*18)+'px)';
 const end=ease(26.63,27.10,p);
 opacity($('finish'),end);$('finish').inert=end<.68;
 row(p);
 particles(p);
 if(!still)cover(p);
 else for(const id of ['surf','cloud'])$(id).hidden=true;
}
function tick(t){
 frame=0;
 const dt=Math.min(.035,(t-lastTick)/1000||.016);lastTick=t;
 const u=scrollMax*clamp(scrollY/distance);
 // Scroll offsets round to a physical pixel. Resolve a cut consistently on both screens.
 const p=cuts.find(c=>Math.abs(units(c)-u)<=.501*scrollMax/distance)??fromUnits(u);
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
reduced.addEventListener('change',()=>{cancelReplay();size()});
size();localize();
function openFragment(){
 const key=(location.hash||'').slice(1);
 const waypoints={home:0,'stadium-cloud':8.34,'market-cloud':19.76,'saddle-preview':12.30,'dive-preview':15.11,memories:25.56,'strike':10.56,'cheer-arrival':11.04,'rowing':22.64,'left-stroke':23.71};
 const i=scenes.findIndex(s=>s[0]===key);
 const p=/^at-\d{1,4}$/.test(key)?Math.min(max,Number(key.slice(3))/100):Object.hasOwn(waypoints,key)?waypoints[key]:scenes[i]?.[1];
 if(p!=null){
   loadFrame(sceneAt(p));
   scrollTo({top:distance*fraction(p),behavior:'instant'});request();
 }
}
addEventListener('hashchange',openFragment);
if(location.hash)openFragment();
addEventListener('load',()=>{
 if(!navigator.connection?.saveData)frames.forEach((_,i)=>loadFrame(i));
});
})();
