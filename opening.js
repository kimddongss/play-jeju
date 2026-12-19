// One first-screen placement. The app has already started and never waits for this poster.
const PJOpening=(()=>{
 const duration=3000;
 const posters=['football','dive','trail','market','craft','morning'];
 const slot='pj-open-last';
 let creative,shown=false;

 function prepare(){
  if(creative||shown)return;
  let last;
  try{last=localStorage.getItem(slot)}catch{}
  const pool=posters.filter(id=>id!==last);
  const id=pool[Math.floor(Math.random()*pool.length)];
  const image=new Image(),logo=new Image();
  image.alt=logo.alt='';
  image.fetchPriority='high';
  image.onerror=()=>image.remove();
  logo.onerror=()=>logo.remove();
  const local={market:'evening-market',craft:'tangerine-postcard',morning:'tangerine-orchard'}[id];
  image.src=(local?'./assets/jeju/'+local:'./assets/identity/splash-'+id)+'.webp?v=80-care';
  logo.src='./assets/identity/play-jeju.svg?v=80-care';
  creative={id,image,logo}
 }

 function show(lang,emergency){
  if(shown||!creative)return;
  shown=true;
  const {id,image,logo}=creative;
  const card=document.createElement('div'),copy=document.createElement('div');
  card.id='opening';card.className=id;
  card.setAttribute('role','dialog');
  const lines=posters.indexOf(id)>2?['PLAY JEJU',PJTrips93.word(id,lang),'']:[1,2,3].map(n=>get78(lang,id+n));
  const label=PJ80.ad[lang];
  card.setAttribute('aria-label',[label,...lines].join('. '));
  image.className='splash-photo';logo.className='splash-logo';
  copy.className='splash-copy';
  ['span','strong','small'].forEach((tag,i)=>{
   const part=document.createElement(tag);part.textContent=lines[i];copy.append(part)
  });
  const note=document.createElement('span');
  note.className='splash-label';note.textContent=label;
  card.append(image,note,copy,logo);
  const root=document.getElementById('root'),previous=root.inert;
  // Set the deadline independently of image loading, storage and the outer device.
  const end=()=>{
   card.remove();
   root.inert=previous;
   removeEventListener('pagehide',end);
   clearTimeout(timer)
  };
  const timer=setTimeout(end,duration);
  addEventListener('pagehide',end,{once:true});
  const sos=document.createElement('button');sos.className='launchSOS';sos.type='button';
  sos.textContent='✚ '+PJTrips93.word('sos',lang);
  sos.onclick=()=>{end();emergency()};card.append(sos);
  document.body.append(card);
  root.inert=true;
  try{localStorage.setItem(slot,id)}catch{}
 }
 return {prepare,show}
})();
