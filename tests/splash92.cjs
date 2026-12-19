// node --test tests/splash92.cjs
const test=require('node:test'),assert=require('node:assert/strict');
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const source=['words78.js','care80.js','journeys93.js','opening.js'].map(read).join('\n');
const index=read('index.html');
const boot=index.match(/const launch=new URLSearchParams\(location\.search\);[\s\S]+?function launchPoster\(\)\{[\s\S]+?\n\}/)[0];

function run({random=0,lang=0,last='',search='?tab=home',ask=-1}={}){
 const timers=new Map(),listeners={};
 class Element {
  constructor(tag){this.tag=tag;this.children=[];this.inert=false}
  append(...nodes){for(const n of nodes){this.children.push(n);n.parent=this}}
  setAttribute(k,v){this[k]=v}
  remove(){if(this.parent)this.parent.children=this.parent.children.filter(n=>n!==this)}
 }
 const root=new Element('main'),body=new Element('body');
 let calls=0;const state={ask,tab:'home',lang,view:'web'};
 const ctx=vm.createContext({
  Math:{floor:Math.floor,random:()=>random},location:{search},URLSearchParams,S:state,help93:()=>{calls++},
  localStorage:{getItem:()=>last,setItem:(_,v)=>{last=v}},
  Image:class extends Element {constructor(){super('img')}},
  document:{createElement:k=>new Element(k),body,getElementById:id=>id==='root'?root:null},
  addEventListener:(k,fn)=>{listeners[k]=fn},removeEventListener:k=>{delete listeners[k]},
  setTimeout:(fn,ms)=>{timers.set(fn,ms);return fn},clearTimeout:fn=>timers.delete(fn)
 });
 vm.runInContext(source+'\n'+boot,ctx);
 const show=()=>vm.runInContext('launchPoster()',ctx);
 show();
 return {show,sos:()=>calls,state,root,timers,listeners,card:()=>body.children[0],last:()=>last}
}

test('the same single 3000 ms placement for six creatives and nine languages',()=>{
 for(let lang=0;lang<9;lang++)for(const [random,id] of [[0.041666666666666664,"football"],[0.20833333333333334,"dive"],[0.375,"trail"],[0.5416666666666666,"market"],[0.7083333333333334,"craft"],[0.875,"morning"]]){
  const p=run({random,lang});
  const card=p.card();
  assert.equal(card.id,'opening');assert.equal(card.className,id);
  assert.equal(p.root.inert,true);assert.equal(p.last(),id);
  assert.doesNotMatch(card['aria-label'],/undefined|null/);
  assert.deepEqual(card.children.map(x=>x.className),['splash-photo','splash-label','splash-copy','splash-logo','launchSOS']);
  assert.equal(card.children[2].children.length,3);
  assert.deepEqual([...p.timers.values()],[3000]);
  p.show();assert.equal(p.timers.size,1);
  const finish=[...p.timers.keys()][0];finish();
  assert.equal(p.root.inert,false);assert.equal(p.card(),undefined);
  p.show();assert.equal(p.card(),undefined)
 }
});
test('random selection excludes only the last creative',()=>{
 for(const last of ["football","dive","trail","market","craft","morning"]){
  const choices=new Set([0,.21,.42,.64,.99].map(random=>run({random,last}).last()));
  assert.equal(choices.has(last),false);assert.equal(choices.size,5)
 }
});
test('first launch waits for language selection and shared links bypass the placement',()=>{
 const p=run({ask:0});assert.equal(p.card(),undefined);
 p.state.ask=-1;p.state.lang=1;p.show();
 assert.equal(p.card().children[1].textContent,'Ad · Demo');
 for(const search of ['?tab=home&place=8','?tab=my','?tab=food','?tab=help'])assert.equal(run({search}).card(),undefined);
 assert.ok(run({search:'?tab=home&explore=1'}).card());
});
test('missing images cannot extend the slot and page restore cannot leave the app inert',()=>{
 const p=run();
 p.card().children[0].onerror();
 assert.equal(p.card().children[1].className,'splash-copy');
 assert.deepEqual([...p.timers.values()],[3000]);
 p.listeners.pagehide();assert.equal(p.root.inert,false);assert.equal(p.timers.size,0)
});

test('emergency action releases the app before opening help',()=>{
 const p=run();p.card().children.at(-1).onclick();
 assert.equal(p.sos(),1);assert.equal(p.root.inert,false);assert.equal(p.timers.size,0)
});
