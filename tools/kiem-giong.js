'use strict';
/* Kiểm độ phủ giọng thu sẵn: tỉ lệ câu hỏi và đáp án đọc được bằng giọng tự nhiên (cả câu hoặc ghép mảnh). Chạy: node tools/kiem-giong.js */
const fs = require('fs'), vm = require('vm'), path = require('path'), R = path.join(__dirname, '..');
const ctx = { window: {}, console, Math }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ['util.js', 'giong.js', 'toan1.js', 'tiengviet1.js', 'toan.js', 'tiengviet.js', 'toan3.js', 'tiengviet3.js', 'toan4.js', 'tiengviet4.js', 'toan5.js', 'tiengviet5.js', 'tienganh1.js', 'tienganh2.js', 'tienganh3.js', 'tienganh4.js', 'tienganh5.js']) vm.runInContext(fs.readFileSync(path.join(R, 'js', f), 'utf8'), ctx, { filename: f });
const W = ctx.window, G = W.GIONG; JSON.parse(fs.readFileSync(path.join(R, 'audio/v/index.json'))).forEach((h) => G.set.add(h));
try { JSON.parse(fs.readFileSync(path.join(R, 'audio/en/index.json'))).forEach((h) => G.en.add(h)); } catch (e) { }
for (const [nm, M] of [['Toán 1', W.TOAN1], ['TV 1', W.TV1], ['Toán 2', W.TOAN], ['TV 2', W.TV], ['Toán 3', W.TOAN3], ['TV 3', W.TV3], ['Toán 4', W.TOAN4], ['TV 4', W.TV4], ['Toán 5', W.TOAN5], ['TV 5', W.TV5], ['TA 1', W.TA1], ['TA 2', W.TA2], ['TA 3', W.TA3], ['TA 4', W.TA4], ['TA 5', W.TA5]]) {
  let q = 0, qo = 0, o = 0, oo = 0; const miss = new Set();
  for (const t of M.topics) for (let lv = 1; lv <= 3; lv++) for (const gen of t.gens) for (let k = 0; k < 200; k++) {
    const x = gen(lv); if (x.q.length > 400) continue; q++; if (x.en && !G.hasEn(x.en)) miss.add('EN: ' + x.en); if (G.can(x.q)) qo++; else miss.add(x.q);
    if (x.kind === 'mc' && !G.noOpts(x.q)) x.options.forEach((v) => { if (v == null || v.html) return; o++; if (G.can(String(v))) oo++; else miss.add(String(v)); });
  }
  console.log(`${nm}: câu ${(qo / q * 100).toFixed(1)}%, đáp án ${(oo / o * 100).toFixed(1)}%`, [...miss].slice(0, 3));
}
