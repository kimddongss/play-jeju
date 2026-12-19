// Launch is owned by start(). Personalization is independent of paid ads.
const PJOpening=(()=>{
 const get=(s,k)=>{try{return s.getItem(k)}catch{return null}};
 function pick(c){
  if(!c.match)return ['football','dive','trail'][Number(get(localStorage,'pj-open-next'))%3]||'football';
  return c.likes.includes('sea')?'dive':c.likes.includes('walk')?'trail':'football'
 }
 async function begin(c,enter){
  const signal=x=>parent.postMessage({pjOpening:x},location.origin);
  const skip=c.place||c.tab!=='home'||get(sessionStorage,'pj-opened')||get(localStorage,'pj-open-use')==='0';
  if(skip){enter();signal('skip:off');return}
  try{sessionStorage.setItem('pj-opened','1')}catch{}
  const id=pick(c),t=key=>get78(c.lang,key),root=document.getElementById('root');
  const el=document.createElement('button'),bg=new Image(),logo=new Image();
  el.type='button';el.id='opening';el.className=id;root.inert=true;
  logo.src='./assets/identity/play-jeju.svg?v=78-diet';logo.alt='PLAY JEJU';
  bg.alt='';bg.src='./assets/identity/splash-'+id+'.webp?v=78-diet';
  el.setAttribute('aria-label',[t(id+1),t(id+2),t(id+3),t('continue78')].join('. '));
  const copy=document.createElement('span');copy.innerHTML='<span>'+t(id+1)+'</span><strong>'+t(id+2)+'</strong><small>'+t(id+3)+'</small>';
  el.append(bg,copy,logo);
  let timer,done=false;
  function end(){if(done)return;done=true;clearTimeout(timer);removeEventListener('keydown',key,true);el.remove();root.inert=false;enter();signal('end')}
  function key(e){if(['Escape','Enter',' '].includes(e.key)){e.stopImmediatePropagation();e.preventDefault();end()}}
  try{await Promise.race([bg.decode(),new Promise((_,reject)=>setTimeout(reject,1800))])}catch{end();return}
  if(!c.match)try{localStorage.setItem('pj-open-next',String((['football','dive','trail'].indexOf(id)+1)%3))}catch{}
  document.body.append(el);signal('show:'+id);addEventListener('keydown',key,true);el.focus({preventScroll:true});
  el.onclick=e=>{e.stopPropagation();end()};el.onpointerdown=()=>clearTimeout(timer);
  if(get(localStorage,'pj-open-manual')!=='1')timer=setTimeout(end,2100)
 }
 return {begin,pick}
})();