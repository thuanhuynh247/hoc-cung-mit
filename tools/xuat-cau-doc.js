'use strict';
/* Xuất danh sách câu cần thu giọng (chạy: node tools/xuat-cau-doc.js > tools/cau-doc.json).
   Gồm: lời của Mít, bài đọc hiểu, câu hỏi Tiếng Việt cố định. Câu Toán có số ngẫu nhiên không thu được hết nên dùng giọng máy. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { window: {}, console, Math }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ['util.js', 'giong.js', 'toan.js', 'tiengviet.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8'), ctx, { filename: f });
const W = ctx.window, G = W.GIONG;
const out = new Map();
const put = (t, pri) => { const n = G.norm(t); if (!n) return; const h = G.hash(n); if (!out.has(h) || out.get(h).p > pri) out.set(h, { h, t: n, p: pri }); };
G.fixedLines().forEach((t) => put(t, 0));
W.TV.READINGS.forEach((r) => put(r.title + '. ' + r.text, 1));
/* Câu hỏi Tiếng Việt: sinh nhiều lần để gom đủ các câu cố định; câu nào lặp lại nhiều thì ưu tiên trước */
const seen = new Map();
for (const t of W.TV.topics) for (let lv = 1; lv <= 3; lv++) for (const gen of t.gens) for (let k = 0; k < 400; k++) { const q = gen(lv); const n = G.norm(q.q); seen.set(n, (seen.get(n) || 0) + 1); }
for (const [t, c] of seen) if (t.length <= 400) put(t, c >= 20 ? 2 : c >= 5 ? 3 : 4);
const arr = [...out.values()].sort((a, b) => a.p - b.p || a.t.length - b.t.length);
process.stdout.write(JSON.stringify(arr));
console.error(`${arr.length} câu, ${arr.reduce((s, x) => s + x.t.length, 0)} ký tự; theo mức ưu tiên:`, [0, 1, 2, 3, 4].map((p) => arr.filter((x) => x.p === p).length).join(' / '));
