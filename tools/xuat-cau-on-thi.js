'use strict';
/* Xuất câu còn thiếu giọng của bài tập ôn thi bổ sung (js/on-thi-bai.js, js/on-thi-bai-2.js, dạng thử thách có cờ moi) và câu đọc hiểu Tiếng Việt 1.
   Chạy: node tools/xuat-cau-on-thi.js <thư mục ra>  →  on-thi-tv.json, on-thi-toan.json; thu bằng tools/tao_giong_doc.py, rồi gop-giong.js và cap-nhat-sw.js. */
const fs = require('fs'), vm = require('vm'), path = require('path'), R = path.join(__dirname, '..');
const ctx = { window: {}, console, Math }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ['util', 'giong', 'toan', 'tiengviet', 'toan1', 'tiengviet1', 'toan3', 'tiengviet3', 'toan4', 'tiengviet4', 'toan5', 'tiengviet5', 'tienganh1', 'tienganh2', 'tienganh3', 'tienganh4', 'tienganh5', 'thu-thach', 'on-thi-bai', 'on-thi-bai-2']) vm.runInContext(fs.readFileSync(path.join(R, 'js', f + '.js'), 'utf8'), ctx, { filename: f });
const W = ctx.window, G = W.GIONG, B = W.ONTHI_BAI, NUMRE = new RegExp('^' + G.NUM.source + '$');
JSON.parse(fs.readFileSync(path.join(R, 'audio/v/index.json'))).forEach((h) => G.set.add(h)); JSON.parse(fs.readFileSync(path.join(R, 'audio/en/index.json'))).forEach((h) => G.en.add(h));
const put = (m, t) => { const n = G.norm(t), h = G.hash(n); if (n && /[\p{L}\d+−=☐<>×:°]/u.test(n) && !G.set.has(h)) m.set(h, { h, t: n, p: 2 }); };
const tv = new Map(), toan = new Map(), cau = (t) => { if (!G.can(t)) put(tv, t); };
Object.values(B.TV).flat().forEach(([q, a, w]) => { cau(q); if (!G.noOpts(q)) [a, ...w].forEach(cau); });
B.DOC.forEach(([, title, text, qs]) => { cau(title + '. ' + text); qs.forEach(([q, a, w]) => { cau(q); if (!G.noOpts(q)) [a, ...w].forEach(cau); }); });
W.TV1.READINGS.forEach((r) => r.qs.forEach(([q, a, w]) => { cau(q); if (!G.noOpts(q)) [a, ...w].forEach(cau); }));
Object.values(B.TOAN).flat().forEach((f) => { for (let k = 0; k < 3000; k++) { const q = f(); [q.q, ...(q.kind === 'mc' ? q.options.map(String) : [])].forEach((s) => { if (G.can(s)) return; if (/\d/.test(s)) G.split(s).forEach((x) => (NUMRE.test(x) ? G.numKeys(x) : [x]).forEach((y) => put(toan, y))); else put(toan, s); }); } });
/* Đợt 2: mọi dạng gắn thêm sau gens1 cũ (t.gens trừ t.gens0) của đủ 3 môn và các dạng thử thách có cờ moi */
const anh = new Map(), them = (m, s, ta) => { s = String(s); if (G.can(s)) return;
  const ps = G.mixParts(s); if (ta && !ps.length && !/[à-ỹđ]/i.test(s)) { const n = G.norm(s), h = G.hash(n); if (/[a-z]{2}/i.test(n) && !G.en.has(h)) anh.set(h, { h, t: n }); return; }
  if (ta && ps.length) { ps.forEach((x) => { if (x.en) { const n = G.norm(x.t), h = G.hash(n); if (!G.en.has(h)) anh.set(h, { h, t: n }); } else if (!G.can(x.t)) put(m, x.t); }); return; }
  if (/\d/.test(s)) G.split(s).forEach((x) => (NUMRE.test(x) ? G.numKeys(x) : [x]).forEach((y) => put(m, y))); else put(m, s); };
const moi = []; for (const k of Object.keys(W)) if (W[k] && Array.isArray(W[k].topics)) W[k].topics.forEach((t) => { if (t.gens0) [...new Set(t.gens.filter((g) => !t.gens0.includes(g)))].forEach((g) => moi.push([g, /^TA\d/.test(k)])); });
Object.values(W.THUTHACH || {}).flat().forEach((t) => { if (t && t.moi) t.gens.forEach((g) => moi.push([g, false])); });
moi.forEach(([f, ta]) => { for (let k = 0; k < 2000; k++) { const q = f(1 + k % 3); if (q.passage) them(toan, q.passage.title + '. ' + q.passage.text, ta); them(toan, q.q, ta); if (q.en) { const n = G.norm(q.en), h = G.hash(n); if (!G.en.has(h)) anh.set(h, { h, t: n }); } if (q.kind === 'mc' && !G.noOpts(q.q)) q.options.forEach((o) => { if (o != null && !o.html) them(toan, o, ta); }); } });
console.log(`${moi.length} dạng đợt 2`);
const out = process.argv[2]; for (const [n, m] of [['tv', tv], ['toan', toan], ['anh', anh]]) { if (out) fs.writeFileSync(path.join(out, `on-thi-${n}.json`), JSON.stringify([...m.values()])); console.log(`${n}: cần thu ${m.size} mẩu, ${[...m.values()].reduce((s, x) => s + x.t.length, 0)} ký tự`); }
