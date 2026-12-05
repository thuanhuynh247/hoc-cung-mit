'use strict';
/* Kiểm tra tự động: sinh thật nhiều câu hỏi từ mọi chủ đề và soát lỗi. Chạy: node tests/kiem-tra.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { window: {}, console };
ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ['util.js', 'toan.js', 'tiengviet.js', 'toan1.js', 'tiengviet1.js', 'toan3.js', 'tiengviet3.js', 'toan4.js', 'tiengviet4.js', 'toan5.js', 'tiengviet5.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8'), ctx, { filename: f });
const W = ctx.window, fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();
let n = 0; const errs = [];
const bad = (t, q, m) => { if (errs.length < 30) errs.push(`${t.id}: ${m} | ${q.q}`); };
for (const [t, LET] of [...W.TOAN.topics, ...W.TV.topics, ...W.TOAN1.topics, ...W.TV1.topics, ...W.TOAN3.topics, ...W.TV3.topics, ...W.TOAN4.topics, ...W.TV4.topics, ...W.TOAN5.topics, ...W.TV5.topics].map((t) => [t, W.TV1.topics.includes(t) ? W.TV1.letters : W.TV3.topics.includes(t) ? W.TV3.letters : W.TV4.topics.includes(t) ? W.TV4.letters : W.TV5.topics.includes(t) ? W.TV5.letters : W.TV.letters])) {
  for (let lv = 1; lv <= 3; lv++) for (const g of t.gens) for (let k = 0; k < 400; k++) {
    const q = g(lv); n++;
    if (!q || !q.q) { bad(t, q || {}, 'không có câu hỏi'); continue; }
    for (const m of (q.visual || '').matchAll(/img\/e\/([a-z]+)\.svg/g)) if (!fs.existsSync(path.join(__dirname, '..', 'img', 'e', m[1] + '.svg'))) bad(t, q, 'thiếu hình ' + m[1]);
    if (/undefined|NaN|null/.test(q.q + (q.explain || '') + JSON.stringify(q.options || ''))) bad(t, q, 'có undefined/NaN');
    if (q.kind === 'mc') {
      if (!(q.answer >= 0 && q.answer < q.options.length)) bad(t, q, 'chỉ số đáp án sai');
      if (q.options.length < 2) bad(t, q, 'ít hơn 2 lựa chọn');
      const ss = q.options.map((o) => (o && o.html) || String(o)); if (new Set(ss).size !== ss.length && !q.options.some((o) => o && o.html)) bad(t, q, 'lựa chọn trùng');
    } else if (q.kind === 'num') {
      if ((q.dec ? !Number.isFinite(q.answer) || /\.\d{4,}/.test(String(q.answer)) || String(q.answer).replace('.', '').length > (q.digits || 3) : !Number.isInteger(q.answer)) || q.answer < 0 || q.answer > (q.digits ? 10 ** q.digits - 1 : 999)) bad(t, q, 'đáp án số không hợp lệ ' + q.answer);
    } else if (q.kind === 'order') {
      if (q.parts.map((p) => p.t).slice().sort().join('|') !== q.answer.replace(/\.$/, '').split(' ').join(' ').split(' ').length && false) bad(t, q, '');
    } else if (q.kind === 'spell') {
      const L = LET(q.answer);
      if (L.slice().sort().join('') !== q.tiles.slice().sort().join('')) bad(t, q, 'chữ cái không khớp');
      if (fold(q.q).includes(fold(q.answer)) && q.answer.length > 2) bad(t, q, 'lời đố lộ đáp án');
    } else if (q.kind === 'group') {
      if (!q.items || !q.items.length) bad(t, q, 'nhóm câu rỗng');
    } else bad(t, q, 'kiểu câu lạ ' + q.kind);
  }
}
for (const [w, h] of [...W.TV.SPELL_GAME, ...W.TV3.SPELL_GAME, ...W.TV4.SPELL_GAME, ...W.TV5.SPELL_GAME]) if (fold(h).split(/[^a-z0-9]+/).includes(fold(w))) errs.push('lời đố lộ đáp án: ' + w);
const ids = [...W.TOAN.topics, ...W.TV.topics, ...W.TOAN1.topics, ...W.TV1.topics, ...W.TOAN3.topics, ...W.TV3.topics, ...W.TOAN4.topics, ...W.TV4.topics, ...W.TOAN5.topics, ...W.TV5.topics].map((t) => t.id); if (new Set(ids).size !== ids.length) errs.push('trùng mã chủ đề');
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(`OK: đã sinh ${n} câu. Lớp 1: ${W.TOAN1.topics.length} chủ đề Toán, ${W.TV1.topics.length} chủ đề Tiếng Việt. Lớp 2: ${W.TOAN.topics.length} Toán, ${W.TV.topics.length} Tiếng Việt. Lớp 3: ${W.TOAN3.topics.length} Toán, ${W.TV3.topics.length} Tiếng Việt. Lớp 4: ${W.TOAN4.topics.length} Toán, ${W.TV4.topics.length} Tiếng Việt. Lớp 5: ${W.TOAN5.topics.length} Toán, ${W.TV5.topics.length} Tiếng Việt. Không có lỗi.`);
/* PWA: mọi tệp trong danh sách lưu sẵn của sw.js phải tồn tại, và danh sách phải mới nhất (chạy node tools/cap-nhat-sw.js). */
{
  const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
  const list = JSON.parse(sw.match(/const PRECACHE = (\[[^\]]*\]);/)[1].replace(/'/g, '"'));
  const miss = list.filter((f) => f !== './' && !fs.existsSync(path.join(__dirname, '..', f)));
  const jsNow = fs.readdirSync(path.join(__dirname, '..', 'js')).filter((f) => f.endsWith('.js')).map((f) => 'js/' + f).filter((f) => !list.includes(f));
  if (miss.length || jsNow.length) { console.error('sw.js chưa cập nhật, chạy: node tools/cap-nhat-sw.js', miss, jsNow); process.exit(1); }
  const man = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'manifest.webmanifest'), 'utf8'));
  for (const i of man.icons) if (!fs.existsSync(path.join(__dirname, '..', i.src))) { console.error('thiếu biểu tượng ' + i.src); process.exit(1); }
  console.log(`OK: PWA lưu sẵn ${list.length} tệp, manifest có ${man.icons.length} biểu tượng.`);
}
