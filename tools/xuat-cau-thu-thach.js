'use strict';
/* Xuất câu cần thu giọng của Thử thách của Mít (Toán, Tiếng Việt, Tiếng Anh) và phần tự luận trong đề.
   Chạy: node tools/xuat-cau-thu-thach.js <thư mục ra>  →  viet.json (tao_giong_doc.py), anh.json (tao_giong_anh.py). Chỉ xuất câu chưa có tệp.
   Lọc dạng: ID='^x1' (ID='^-' chỉ phần tự luận) ; số lần sinh mỗi dạng: N=1500. In độ phủ hiện tại ra màn hình. */
const fs = require('fs'), vm = require('vm'), path = require('path'), R = path.join(__dirname, '..');
const ctx = { window: {}, console, Math }; ctx.window.window = ctx.window; vm.createContext(ctx);
const FILES = ['util', 'giong', 'tienganh1', 'tienganh2', 'tienganh3', 'tienganh4', 'tienganh5', 'thu-thach', 'thu-thach-tv', 'thu-thach-ta', 'tu-luan'].filter((f) => fs.existsSync(path.join(R, 'js', f + '.js')));
for (const f of FILES) vm.runInContext(fs.readFileSync(path.join(R, 'js', f + '.js'), 'utf8'), ctx, { filename: f });
const W = ctx.window, G = W.GIONG, N = +(process.env.N || 1500), RE = new RegExp(process.env.ID || '.');
for (const [d, S] of [['v', G.set], ['en', G.en]]) JSON.parse(fs.readFileSync(path.join(R, 'audio', d, 'index.json'))).forEach((h) => S.add(h));
const vi = new Map(), en = new Map(), NUMRE = new RegExp('^' + G.NUM.source + '$');
const putV = (t) => { const n = G.norm(t), h = G.hash(n); if (n && !G.set.has(h)) vi.set(h, { h, t: n, p: 2 }); };
const putE = (t) => { const n = G.norm(t), h = G.hash(n); if (n && !G.en.has(h)) en.set(h, { h, t: n }); };
const strs = (q) => [q.q, ...(q.kind === 'mc' && !G.noOpts(q.q) ? q.options.filter((o) => o != null && !o.html).map(String) : [])];
const rep = {};
const scan = (t, ta) => {
  const qs = []; for (let lv = 1; lv <= 3; lv++) for (const g of t.gens) for (let k = 0; k < N; k++) qs.push(g(lv));
  const many = new Set(qs.flatMap(strs)).size > 120, v0 = vi.size, e0 = en.size; let n = 0, ok = 0;
  for (const q of qs) {
    for (const s of strs(q)) {
      n++; if (G.can(s)) { ok++; continue; }
      if (ta) { if (G.isEn(s)) putE(s); else G.mixParts(s).forEach((x) => (x.en ? putE(x.t) : putV(x.t))); }
      else if (many) G.deep(s).forEach(putV);
      else if (/\d/.test(s)) G.split(s).forEach((x) => (NUMRE.test(x) ? G.numKeys(x) : [x]).forEach(putV));
      else putV(s);
    }
    [q.en, q.enAfter].forEach((s) => s && putE(s));
    if (q.passage) { const s = q.passage.title + '. ' + q.passage.text; if (q.passage.en) putE(s); else putV(s); }
  }
  rep[t.id] = `${(ok / n * 100).toFixed(0)}% +${vi.size - v0}v +${en.size - e0}e`;
};
for (const [src, ta] of [['THUTHACH', false], ['THUTHACH_TV', false], ['THUTHACH_TA', true]]) for (const list of Object.values(W[src])) for (const t of list) if (RE.test(t.id)) scan(t, ta);
if (W.TULUAN && (!process.env.ID || process.env.ID === '^-')) W.TULUAN.lines().forEach((x) => (x.en ? putE(x.t) : !x.ghep ? putV(x.t) : G.can(x.t) ? 0 : G.split(x.t).forEach((y) => (NUMRE.test(y) ? G.numKeys(y) : [y]).forEach(putV))));
const out = process.argv[2]; if (out) { fs.writeFileSync(path.join(out, 'viet.json'), JSON.stringify([...vi.values()])); fs.writeFileSync(path.join(out, 'anh.json'), JSON.stringify([...en.values()])); }
console.log(Object.entries(rep).map(([k, v]) => `${k}: ${v}`).join(' | '));
console.log(`Cần thu: ${vi.size} câu Việt (${[...vi.values()].reduce((s, x) => s + x.t.length, 0)} ký tự), ${en.size} câu Anh (${[...en.values()].reduce((s, x) => s + x.t.length, 0)} ký tự)`);
