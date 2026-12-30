'use strict';
/* Gộp các tệp giọng lẻ audio/v/<mã>.mp3 và audio/en/<mã>.mp3 vào gói audio/<v|en>/goi/<đầu mã>.bin (Cloudflare giới hạn 20.000 tệp).
   Chạy sau mỗi lần thu giọng mới: node tools/gop-giong.js. Clip mới được nhập vào gói cũ, trùng mã thì clip mới thay clip cũ, tệp lẻ được xoá.
   Dạng gói: số clip (uint32 LE), rồi mỗi clip 8 byte (mã băm uint32, độ dài uint32), rồi dữ liệu MP3 nối tiếp theo đúng thứ tự đó.
   Độ dài đầu mã (v: 3, en: 2) phải khớp G.PRE trong js/giong.js. */
const fs = require('fs'), path = require('path');
const A = path.join(__dirname, '..', 'audio'), PRE = { v: 3, en: 2 };
const read = (p) => {
  const m = new Map(); if (!fs.existsSync(p)) return m;
  const b = fs.readFileSync(p), n = b.readUInt32LE(0); let o = 4 + n * 8;
  for (let i = 0; i < n; i++) { const L = b.readUInt32LE(8 + i * 8); m.set(b.readUInt32LE(4 + i * 8).toString(16).padStart(8, '0'), b.subarray(o, o + L)); o += L; }
  if (o !== b.length) throw new Error('Gói hỏng: ' + p);
  return m;
};
for (const d of ['v', 'en']) {
  const D = path.join(A, d), Q = path.join(D, 'goi'); fs.mkdirSync(Q, { recursive: true });
  const le = fs.readdirSync(D).filter((f) => /^[0-9a-f]{8}\.mp3$/.test(f)), nhom = new Map();
  for (const f of le) { const k = f.slice(0, PRE[d]); if (!nhom.has(k)) nhom.set(k, []); nhom.get(k).push(f); }
  for (const [k, fs1] of nhom) {
    const p = path.join(Q, k + '.bin'), m = read(p);
    for (const f of fs1) m.set(f.slice(0, 8), fs.readFileSync(path.join(D, f)));
    const hs = [...m.keys()].sort(), head = Buffer.alloc(4 + hs.length * 8); head.writeUInt32LE(hs.length, 0);
    hs.forEach((h, i) => { head.writeUInt32LE(parseInt(h, 16), 4 + i * 8); head.writeUInt32LE(m.get(h).length, 8 + i * 8); });
    fs.writeFileSync(p + '.tmp', Buffer.concat([head, ...hs.map((h) => m.get(h))])); fs.renameSync(p + '.tmp', p);
    for (const f of fs1) if (!read(p).get(f.slice(0, 8)).equals(fs.readFileSync(path.join(D, f)))) throw new Error('Sai clip ' + f);
    for (const f of fs1) fs.unlinkSync(path.join(D, f));
  }
  const co = new Set(), goi = fs.readdirSync(Q).filter((f) => f.endsWith('.bin')); goi.forEach((f) => read(path.join(Q, f)).forEach((_, h) => co.add(h)));
  const I = path.join(D, 'index.json'), cu = JSON.parse(fs.readFileSync(I)), ds = [...new Set([...cu, ...le.map((f) => f.slice(0, 8)), ...co])].sort(); // clip mới có trong gói thì tự vào danh sách
  if (ds.length !== cu.length) fs.writeFileSync(I, JSON.stringify(ds));
  const thieu = ds.filter((h) => !co.has(h));
  console.log(`${d}: gộp ${le.length} tệp lẻ; ${goi.length} gói, ${co.size} clip; index.json ${ds.length}, thiếu ${thieu.length}`);
  if (thieu.length) process.exitCode = 1;
}
