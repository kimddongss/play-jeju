// Rebuild after changing demo locations: npm install --no-save qrcode-terminal@0.12.0
// node tools/build-taxi-codes.cjs
// Only QR matrices are shipped. No location is sent to a QR service.
const fs = require('node:fs');
const path = require('node:path');
const QR = require('qrcode-terminal/vendor/QRCode');
const levels = require('qrcode-terminal/vendor/QRCode/QRErrorCorrectLevel');
const base = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(base, 'index.html'), 'utf8');
const [link] = html.match(/https:\/\/t\.kakao\.com\/launch\?type=taxi/);
function pairs(name) {
  const literal = html.match(new RegExp(name + '=([^;]+);'))[1];
  return Array.from(literal.matchAll(/\[([\d.]+),([\d.]+)\]/g), m => [+m[1], +m[2]]);
}
const codes = {};
function encode(url) {
  const qr = new QR(0, levels.M);
  qr.addData(url);
  qr.make();
  const bits = qr.modules.flat();
  const bytes = Buffer.alloc(Math.ceil(bits.length / 8));
  bits.forEach((on,i) => {if(on) bytes[i >> 3] |= 1 << (i % 8)});
  codes[url] = [qr.moduleCount,bytes.toString('base64')];
}
encode(link);
const from = pairs('VXY'), to = pairs('PXY');
if (!from.length || !to.length) throw Error('Missing venue or destination coordinates');
for (const [a,b] of from) for (const [c,d] of to) {
  encode(`${link}&origin_lat=${a}&origin_lng=${b}&dest_lat=${c}&dest_lng=${d}`);
}
fs.writeFileSync(path.join(base, 'assets/taxi-codes.json'), JSON.stringify(codes,null,1)+'\n');
console.log(Object.keys(codes).length, 'taxi codes');
