'use strict';
/* Xuất danh sách câu cần thu giọng (chạy: node tools/xuat-cau-doc.js > tools/cau-doc.json).
   Gồm: lời của Mít, bài đọc hiểu, câu hỏi Tiếng Việt cố định. Câu Toán có số ngẫu nhiên không thu được hết nên dùng giọng máy. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { window: {}, console, Math }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ['util.js', 'giong.js', 'toan.js', 'tiengviet.js', 'toan1.js', 'tiengviet1.js', 'toan3.js', 'tiengviet3.js', 'toan4.js', 'tiengviet4.js', 'toan5.js', 'tiengviet5.js', 'tienganh1.js', 'tienganh2.js', 'tienganh3.js', 'tienganh4.js', 'tienganh5.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8'), ctx, { filename: f });
const W = ctx.window, G = W.GIONG;
const out = new Map();
const put = (t, pri) => { const n = G.norm(t); if (!n) return; const h = G.hash(n); if (!out.has(h) || out.get(h).p > pri) out.set(h, { h, t: n, p: pri }); };
G.fixedLines().forEach((t) => put(t, 0));
[...W.TV.READINGS, ...W.TV1.READINGS, ...W.TV3.READINGS, ...W.TV4.READINGS, ...W.TV5.READINGS].forEach((r) => put(r.title + '. ' + r.text, 1));
/* Câu hỏi Tiếng Việt: sinh nhiều lần để gom đủ các câu cố định; câu nào lặp lại nhiều thì ưu tiên trước */
const seen = new Map();
for (const t of W.TV.topics) for (let lv = 1; lv <= 3; lv++) for (const gen of t.gens) for (let k = 0; k < 400; k++) { const q = gen(lv); const n = G.norm(q.q); seen.set(n, (seen.get(n) || 0) + 1); }
for (const [t, c] of seen) if (t.length <= 400) put(t, c >= 20 ? 2 : c >= 5 ? 3 : 4);
/* Lớp 1: bé chưa đọc thạo nên thu giọng gần như mọi câu Tiếng Việt và câu Toán (số trong phạm vi 10, số câu có hạn) */
const count = (topics) => { const m = new Map(); for (const t of topics) for (let lv = 1; lv <= 3; lv++) for (const gen of t.gens) for (let k = 0; k < 600; k++) { const n = G.norm(gen(lv).q); m.set(n, (m.get(n) || 0) + 1); } return [...m].sort((a, b) => b[1] - a[1]); };
count(W.TV1.topics).forEach(([t]) => put(t, 2));                 /* Tiếng Việt 1: khoảng 700 câu, thu hết */
count(W.TOAN1.topics).slice(0, 600).forEach(([t]) => put(t, 3)); /* Toán 1: 600 câu hay gặp nhất (khoảng 2/3 lượt hỏi), các câu còn lại đọc bằng cách ghép mảnh */
/* Toán 1 ghép giọng: mọi mảnh chữ của câu hỏi và đáp án (GIONG.split) + các số 0-100; đáp án không có số thì thu nguyên câu */
const pieces = (s) => G.split(s).forEach((x) => put(x, 2));
for (let n = 0; n <= 100; n++) put(String(n), 2);
for (const t of W.TOAN1.topics) for (let lv = 1; lv <= 3; lv++) for (const gen of t.gens) for (let k = 0; k < 3000; k++) {
  const q = gen(lv); pieces(q.q);
  if (q.kind === 'mc') q.options.forEach((o) => { if (o === null || o === undefined || o.html) return; const s = String(o); if (/\d/.test(s)) pieces(s); else put(s, 2); });
}
/* Lớp 3: bé đã đọc được nên chỉ thu câu Tiếng Việt cố định và 300 câu Toán 3 hay gặp */
count(W.TV3.topics).filter(([t]) => t.length <= 400).forEach(([t]) => put(t, 3));
count(W.TOAN3.topics).slice(0, 300).forEach(([t]) => put(t, 3));
/* Lớp 4: câu Tiếng Việt 4 cố định + 300 câu Toán 4 hay gặp */
count(W.TV4.topics).filter(([t]) => t.length <= 400).forEach(([t]) => put(t, 3));
count(W.TOAN4.topics).slice(0, 300).forEach(([t]) => put(t, 3));
count(W.TV5.topics).filter(([t]) => t.length <= 400).forEach(([t]) => put(t, 3));
count(W.TOAN5.topics).slice(0, 300).forEach(([t]) => put(t, 3));
/* Lớp 2 (đọc hỗ trợ đề + đáp án): Toán ghép mảnh + số, Tiếng Việt thu nguyên câu hỏi và đáp án */
const NUMRE = new RegExp('^' + G.NUM.source + '$');
const full = (toan, tv, pri, n, big) => {
  const pieces = (s) => G.split(s).forEach((x) => (big && NUMRE.test(x) ? G.numKeys(x) : [x]).forEach((k) => put(k, 2)));
  for (const t of toan.topics) for (let lv = 1; lv <= 3; lv++) for (const gen of t.gens) for (let k = 0; k < n; k++) {
    const q = gen(lv); pieces(q.q);
    if (q.kind === 'mc') q.options.forEach((o) => { if (o === null || o === undefined || o.html) return; const s = String(o); if (/\d/.test(s)) pieces(s); else put(s, pri); });
  }
  /* Dạng câu sinh quá nhiều câu khác nhau (ví dụ danh sách tên ngẫu nhiên) thì thu từng vế (GIONG.chunks) thay vì nguyên câu */
  for (const t of tv.topics) for (let lv = 1; lv <= 3; lv++) for (const gen of t.gens) {
    const qs = []; for (let k = 0; k < n; k++) qs.push(gen(lv));
    const many = new Set(qs.map((q) => q.q)).size > 300;
    const rec = (s) => { if (many) G.chunks(s).forEach((c) => (/\d/.test(c) ? pieces(c) : put(c, pri))); else if (G.norm(s).length <= 400) put(s, pri); };
    for (const q of qs) { rec(q.q); if (q.kind === 'mc' && !G.noOpts(q.q)) q.options.forEach((o) => { if (o === null || o === undefined || o.html) return; rec(String(o)); }); }
  }
};
full(W.TOAN, W.TV, 2, +(process.env.N || 1500));
full(W.TOAN3, W.TV3, 2, +(process.env.N || 1500));
/* Lớp 4-5: số lớn ghép theo lớp (GIONG.numKeys); dạng câu sinh quá nhiều câu khác nhau thì thu theo mảnh nhỏ nhất (GIONG.deep:
   vế câu, số viết bằng chữ, số viết bằng chữ số) để số tệp không bùng nổ */
const fullBig = (mods, n) => {
  const pieces = (s) => G.split(s).forEach((x) => (NUMRE.test(x) ? G.numKeys(x) : [x]).forEach((k) => put(k, 2)));
  for (const [M, isToan] of mods) for (const t of M.topics) for (let lv = 1; lv <= 3; lv++) for (const gen of t.gens) {
    const qs = []; for (let k = 0; k < n; k++) qs.push(gen(lv));
    const strs = (q) => [q.q, ...(q.kind === 'mc' && !G.noOpts(q.q) ? q.options.filter((o) => o !== null && o !== undefined && !o.html).map(String) : [])];
    const many = new Set(qs.flatMap(strs)).size > 300;
    for (const q of qs) for (const s of strs(q)) {
      if (G.norm(s).length > 400) continue;
      if (many) G.deep(s).forEach((k) => put(k, 2));
      else if (isToan && /\d/.test(s)) pieces(s);
      else put(s, 2);
    }
  }
};
/* Đáp án Tiếng Việt 1 (trừ câu hỏi về chữ, vần, dấu thanh: GIONG.noOpts) */
for (const t of W.TV1.topics) for (let lv = 1; lv <= 3; lv++) for (const gen of t.gens) for (let k = 0; k < 600; k++) { const q = gen(lv); if (q.kind === 'mc' && !G.noOpts(q.q)) q.options.forEach((o) => { if (o !== null && o !== undefined && !o.html) put(String(o), 2); }); }
/* Môn Tiếng Anh: phần tiếng Việt của đề (GIONG.mixParts) và đáp án tiếng Việt; phần tiếng Anh thu bằng tools/tao_giong_anh.py */
for (const k of ['TA1', 'TA2', 'TA3', 'TA4', 'TA5']) for (const t of W[k].topics) for (let lv = 1; lv <= 3; lv++) for (const gen of t.gens) for (let i = 0; i < 300; i++) {
  const q = gen(lv); if (!G.can || !G.urls) break;
  G.mixParts(q.q).forEach((x) => { if (!x.en) put(x.t, 2); });
  if (q.kind === 'mc' && !G.noOpts(q.q)) q.options.forEach((o) => { if (o != null && !o.html && !G.isEn(String(o))) put(String(o), 2); });
}
if (process.env.L45) fullBig([[W.TOAN4, true], [W.TV4, false], [W.TOAN5, true], [W.TV5, false]], +(process.env.N || 1500));
const arr = [...out.values()].sort((a, b) => a.p - b.p || a.t.length - b.t.length);
process.stdout.write(JSON.stringify(arr));
console.error(`${arr.length} câu, ${arr.reduce((s, x) => s + x.t.length, 0)} ký tự; theo mức ưu tiên:`, [0, 1, 2, 3, 4].map((p) => arr.filter((x) => x.p === p).length).join(' / '));
