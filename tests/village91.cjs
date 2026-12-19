// Run from the repository root with node --test tests/village91.cjs.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const assert = require('node:assert/strict');
const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const app = vm.runInNewContext(read('village91.js')+'\nPJVillage91');
const raw = read('real.js').split('const REAL=[')[1].split('];')[0];
const real = JSON.parse('['+raw.trim().replace(/,$/,'')+']');
const places = real.map(r=>[[r[0]]]),points = real.map(r=>r.slice(6,8));
const db = app.bind(places,points,0);
const surf = real.findIndex(r=>r[0]==='월정퀵서프');
test('Historical listings do not acquire routes',()=>{
 assert.equal(db.rows.length,80);
 assert.equal(new Set(db.rows.map(r=>r.v)).size,35);
 assert.equal(db.byId.size,9);
 for(const r of db.rows.filter(x=>/M1971|우도올레보트|^제주카약$/.test(x.title)))assert.equal(r.i,null);
 assert.equal(db.byId.get(surf).v,12);
 assert.ok(db.rows.find(r=>r.title==='잠수교육연구협회').codes.includes('dive'));
});
test('A moved or ambiguous place is not linked',()=>{
 const moved=points.slice();moved[surf]=[33.2,126.2];
 assert.ok(!app.bind(places,moved,0).byId.has(surf));
 assert.ok(!app.bind([...places,places[surf]],[...points,points[surf]],0).byId.has(surf));
});
test('Only explicitly listed amenities match and filtering is conjunctive',()=>{
 assert.equal(db.filter({v:'12',sport:'surf',mask:6}).filter(r=>r.i!=null).length,1);
 assert.equal(db.filter({v:'12',sport:'surf',mask:1}).filter(r=>r.i!=null).length,0);
 assert.ok(db.filter({mask:7}).every(r=>r.fac.length===3));
});
test('Each supported language can request a surf course in Woljeong',()=>{
 for(let l=0;l<9;l++){
  const req=app.request(app.name(12,l)+' '+app.label('surf',l));
  assert.equal(req.sport,'surf');
  assert.equal(req.v,'12');
  assert.ok(db.filter(req).some(r=>r.i===surf));
  for(const k of [...app.amenities,...app.sports,'title','survey'])assert.ok(app.label(k,l));
 }
});
