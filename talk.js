// Face-to-face interpreter shared by both apps. The browser hears and reads aloud; Harubang's server translates.
// Only two languages take part, and the turn passes by itself after each reading.
window.PJTalk=(box,{guest,names,word,translate})=>{
 const VOICE={ko:'ko-KR',en:'en-US',th:'th-TH',ja:'ja-JP','zh-Hans':'zh-CN','zh-Hant':'zh-TW',vi:'vi-VN',es:'es-ES',fr:'fr-FR'};
 const Ear=window.SpeechRecognition||window.webkitSpeechRecognition,esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 const MIC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11v1a6 6 0 0 0 12 0v-1M12 18v3M9 21h6"/></svg>';
 const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/></svg>';
 let side=guest,phase='idle',log=[],live='',err='',rec=null,turn=0,utter=null,timer;
 const other=s=>s==='ko'?guest:'ko',name=s=>names[s];
 function draw(){
  if(!box.isConnected){stop(true);return}
  const on=phase!=='idle'&&phase!=='wait';
  const status=err?`<p class="talk-state no" role="alert">${esc(word(err))}</p>`:`<p class="talk-state" role="status">${phase==='hear'?`${word('hear')} · ${name(side)}`:phase==='work'?word('work'):phase==='say'?word('say'):phase==='wait'?word('wait'):log.length?'':word('first')}</p>`;
  box.innerHTML=`${log.length||live?`<ol class="talk-log">${log.map((l,k)=>`<li class="${l.from==='ko'?'ko':'me'}"><small lang="${l.from}">${esc(l.text)}</small>${l.out?`<b lang="${l.to}">${esc(l.out)}</b><button type="button" data-again="${k}" aria-label="${esc(word('again'))}">${SPK}</button>`:`<b class="dots" aria-hidden="true"><i></i><i></i><i></i></b>`}</li>`).join('')}${live?`<li class="${side==='ko'?'ko':'me'} live"><small lang="${side}">${esc(live)}</small></li>`:''}</ol>`:''}
   ${status}<div class="talk-mics">${[guest,'ko'].map(s=>`<button type="button" data-side="${s}" class="${phase==='hear'&&side===s?'hearing':''} ${phase==='wait'&&side===s?'next':''}" aria-pressed="${phase==='hear'&&side===s}">${MIC}<span lang="${s}">${name(s)}</span></button>`).join('')}</div>
   ${on?`<button type="button" class="talk-end" data-end>${esc(word('end'))}</button>`:''}`;
  const l=box.querySelector('.talk-log');if(l)l.scrollTop=l.scrollHeight
 }
 const set=(p,e='')=>{phase=p;err=e;draw()};
 function stop(quiet){turn++;clearTimeout(timer);const r=rec;rec=null;try{r?.abort()}catch{}window.speechSynthesis?.cancel();live='';if(!quiet)set('idle')}
 function hear(s,tapped){
  stop(true);const me=turn;side=s;
  if(!Ear){set('idle','noMic');return}
  // Phones let a page speak later only if it has spoken during a tap.
  if(tapped&&window.speechSynthesis){const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}
  const r=rec=new Ear();r.lang=VOICE[s];r.interimResults=true;let text='',bad='',quiet;
  // Some phones keep listening after the person stops, or never report the end.
  const done=()=>{if(me!==turn||rec!==r)return;try{r.stop()}catch{}quiet=setTimeout(()=>r.onend?.(),1500)},rest=ms=>{clearTimeout(quiet);quiet=setTimeout(done,ms)};
  r.onresult=e=>{if(me!==turn)return;text=[...e.results].map(x=>x[0].transcript).join('').trim();live=text;draw();rest(1800)};
  r.onerror=e=>{bad=e.error};
  r.onend=()=>{clearTimeout(quiet);if(me!==turn||rec!==r)return;rec=null;live='';
   if(text)return pass(text,s);
   // A quiet turn waits for a tap instead of listening for ever.
   if(bad==='not-allowed'&&tapped||bad==='service-not-allowed'||bad==='audio-capture')set('idle','noMic');
   else if(tapped)set('wait','quiet');else set('wait')};
  try{r.start();set('hear');rest(10000)}catch{rec=null;set(tapped?'idle':'wait',tapped?'noMic':'')}
 }
 async function pass(text,from,go=true){
  const me=turn,l={text,from,to:other(from)};log=[...log.slice(-19),l];set('work');
  try{l.out=await translate(text,l.from,l.to);if(!l.out)throw 0}catch{if(me!==turn)return;log=log.filter(x=>x!==l);side=from;set('wait','fail');return}
  if(me!==turn)return;say(l,()=>{if(!go){set('idle');return}side=l.to;hear(l.to,false)})
 }
 function say(l,done){
  const me=turn;set('say');let over=false;const end=()=>{if(over||me!==turn)return;over=true;clearTimeout(timer);done()};
  if(!window.speechSynthesis){timer=setTimeout(end,1200);return}
  speechSynthesis.cancel();utter=new SpeechSynthesisUtterance(l.out);utter.lang=VOICE[l.to];utter.rate=.95;utter.onend=end;utter.onerror=end;speechSynthesis.speak(utter);
  // Some browsers never report the end of a reading.
  timer=setTimeout(end,2500+l.out.length*260)
 }
 box.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.side){if(phase==='hear'&&side===b.dataset.side){try{rec?.stop()}catch{}}else hear(b.dataset.side,true)}
  else if(b.dataset.again){const l=log[+b.dataset.again];if(l?.out){stop(true);say(l,()=>set('idle'))}}
  else if('end' in b.dataset)stop()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&box.isConnected&&phase!=='idle')stop()});
 draw();
 return{stop:()=>stop(true),type(text){stop(true);pass(text,/[가-힣]/.test(text)?'ko':guest,false)}}
};
