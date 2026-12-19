// Launch is owned by start(). The story is picked at random, whoever is looking.
const PJOpening=(()=>{
 const get=(s,k)=>{try{return s.getItem(k)}catch{return null}};
 // Any of the three stories, but never the one shown last time.
 const ALL=['football','dive','trail'];
 function pick(){const last=get(localStorage,'pj-open-last'),L=ALL.filter(k=>k!==last);return L[Math.floor(Math.random()*L.length)]}
 async function begin(c,enter){
  const signal=x=>parent.postMessage({pjOpening:x},location.origin);
  const skip=c.place||c.tab!=='home'||get(sessionStorage,'pj-opened')||get(localStorage,'pj-open-use')==='0';
  if(skip){enter();signal('skip:off');return}
  try{sessionStorage.setItem('pj-opened','1')}catch{}
  const id=pick(),t=key=>get78(c.lang,key),root=document.getElementById('root');
  const el=document.createElement('button'),bg=new Image(),logo=new Image();
  el.type='button';el.id='opening';el.className=id;root.inert=true;
  logo.src='./assets/identity/play-jeju.svg?v=79-trip';logo.alt='PLAY JEJU';
  bg.alt='';bg.src='./assets/identity/splash-'+id+'.webp?v=79-trip';
  el.setAttribute('aria-label',[t(id+1),t(id+2),t(id+3),t('continue78')].join('. '));
  const copy=document.createElement('span');copy.innerHTML='<span>'+t(id+1)+'</span><strong>'+t(id+2)+'</strong><small>'+t(id+3)+'</small>';
  // The names on the posters are examples: there is no partnership behind them.
  const note=document.createElement('i');note.textContent=t('sample');
  el.append(bg,copy,note,logo);
  let timer,done=false;
  function end(){if(done)return;done=true;clearTimeout(timer);removeEventListener('keydown',key,true);el.remove();root.inert=false;enter();signal('end')}
  function key(e){if(['Escape','Enter',' '].includes(e.key)){e.stopImmediatePropagation();e.preventDefault();end()}}
  try{await Promise.race([bg.decode(),new Promise((_,reject)=>setTimeout(reject,1800))])}catch{end();return}
  try{localStorage.setItem('pj-open-last',id)}catch{}
  document.body.append(el);signal('show:'+id);addEventListener('keydown',key,true);el.focus({preventScroll:true});
  el.onclick=e=>{e.stopPropagation();end()};el.onpointerdown=()=>clearTimeout(timer);
  if(get(localStorage,'pj-open-manual')!=='1')timer=setTimeout(end,2100)
 }
 return {begin,pick}
})();