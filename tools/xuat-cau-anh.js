'use strict';
/* Xuất danh sách câu tiếng Anh cần thu giọng Anh-Anh (chạy: node tools/xuat-cau-anh.js > tools/cau-anh.json).
   Gồm câu bé nghe (q.en, q.enAfter) và đáp án viết bằng tiếng Anh của môn Tiếng Anh lớp 1-5. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { window: {}, console, Math }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ['util.js', 'giong.js', 'tienganh1.js', 'tienganh2.js', 'tienganh3.js', 'tienganh4.js', 'tienganh5.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8'), ctx, { filename: f });
const W = ctx.window, G = W.GIONG, out = new Map();
const put = (t) => { const n = G.norm(t); if (n && n.length <= 300) out.set(G.hash(n), { h: G.hash(n), t: n }); };
for (const k of ['TA1', 'TA2', 'TA3', 'TA4', 'TA5']) for (const t of W[k].topics) for (let lv = 1; lv <= 3; lv++) for (const gen of t.gens) for (let i = 0; i < +(process.env.N || 1000); i++) {
  const q = gen(lv); G.mixParts(q.q).forEach((x) => { if (x.en) put(x.t); }); if (q.en) put(q.en); if (q.enAfter) put(q.enAfter);
  if (q.kind === 'mc' && !G.noOpts(q.q)) q.options.forEach((o) => { if (o != null && !o.html && G.isEn(String(o))) put(String(o)); });
}
const arr = [...out.values()];
process.stdout.write(JSON.stringify(arr));
console.error(`${arr.length} câu tiếng Anh, ${arr.reduce((s, x) => s + x.t.length, 0)} ký tự`);
