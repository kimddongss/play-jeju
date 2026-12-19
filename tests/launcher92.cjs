// Run with node --test tests/launcher92.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const device = read('device.js');
const app = read('index.html');

function handset(route = '?tab=home&lang=ko') {
  const location = new URL(route,'https://example.org/play-jeju/');
  const timers = new Set();
  function element() {
    const nodes = new Map(), listeners = {};
    const classes = new Set();
    return {
      dataset:{}, lang:'ko', style:{setProperty(){}}, sheet:{}, hidden:false, disabled:false,
      classList:{add(...a){a.forEach(c=>classes.add(c))},remove(...a){a.forEach(c=>classes.delete(c))},
        contains:c=>classes.has(c),toggle(c,b){if(b)classes.add(c);else classes.delete(c)}},
      addEventListener(type,fn){(listeners[type]??=[]).push(fn)},
      emit(type,e){for(const fn of listeners[type]||[])fn(e)},
      getBoundingClientRect:()=>({width:350,height:714}),
      querySelector(s){if(!nodes.has(s))nodes.set(s,element());return nodes.get(s)},
      querySelectorAll:()=>[],setAttribute(){},removeAttribute(){}
    }
  }
  const win=element(),scene=element(),icon=scene.querySelector('.pj-home').querySelector('button');
  const home=scene.querySelector('.pj-home'),frame=scene.querySelector('iframe');
  home.hidden=true;
  frame.contentWindow=element();
  win.top=win;
  const document={
    currentScript:{src:new URL('device.js',location).href},documentElement:element(),
    createElement:tag=>tag==='main'?scene:element(),head:{append(){}},body:{replaceChildren(){}}
  };
  const observer=class {observe(){} disconnect(){}};
  vm.runInNewContext(device,{
    window:win,document,location,history:{replaceState(){}},navigator:{userAgent:'desktop'},
    URL,URLSearchParams,matchMedia:()=>({matches:true,addEventListener(){}}),
    MutationObserver:observer,ResizeObserver:observer,addEventListener:win.addEventListener,
    setTimeout(fn){timers.add(fn);return fn},clearTimeout:fn=>timers.delete(fn),
    PJWords92:{retry:['다시 불러오기']}
  });
  function render(){
    const doc=frame.contentDocument=element();
    doc.location=new URL(frame.src);
    doc.body={}; doc.documentElement=element();doc.documentElement.hasAttribute=()=>false;
    doc.getElementById=k=>k==='root'?{firstElementChild:{}}:null;
    doc.querySelector=()=>null;
  }
  const ready=(origin=location.origin,source=frame.contentWindow)=>win.emit('message',{origin,source,data:{pjReady:true}});
  return {icon,home,frame,render,ready,scene,timers}
}
function opened({frame,home,scene,timers}){
  assert.equal(frame.hidden,false);
  assert.equal(home.hidden,true);
  assert.equal(scene.classList.contains('resting'),false);
  assert.equal(scene.classList.contains('opening'),false);
  assert.equal(timers.size,0);
}
test('click reveals the first rendered screen without an ad',()=>{
  const phone=handset(),{icon,frame,render,ready,timers}=phone;
  assert.equal(frame.hidden,true);
  icon.onclick();icon.onclick();
  assert.equal(timers.size,1);
  assert.ok(new URL(frame.src).searchParams.has('pjScreen'));
  ready();assert.equal(frame.hidden,true);
  render();ready('https://other.example');ready(undefined,{});
  assert.equal(frame.hidden,true);
  ready();opened(phone);
  frame.emit('load');opened(phone);
  assert.match(app,/if\(inHandset\)parent\.postMessage\(\{pjReady:true,pjOpening:'end'\},location\.origin\)/);
});
test('a loaded app also opens if the early notification is missing',()=>{
  const p=handset();p.icon.onclick();
  p.frame.contentDocument={body:{},location:new URL('about:blank'),getElementById:()=>null};
  p.frame.emit('load');assert.equal(p.frame.hidden,true);
  p.render();p.frame.emit('load');opened(p);
});
test('a failed load frees the icon for another attempt',()=>{
  const p=handset();p.icon.onclick();
  const [expire]=p.timers;p.timers.clear();expire();
  assert.equal(p.icon.disabled,false);assert.equal(p.home.hidden,false);
  assert.match(p.icon.querySelector('span').textContent,/다시 불러오기/);
  p.icon.onclick();p.render();p.ready();opened(p);
});
test('explore, shared places, other tabs and the shop bypass the wallpaper',()=>{
  for(const route of ['?tab=home&explore=1','?tab=home&place=3','?tab=my','shop.html?tab=home']){
    const p=handset(route);assert.ok(p.frame.src,route);opened(p)
  }
});
