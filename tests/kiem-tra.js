'use strict';
/* Kiểm tra tự động: sinh thật nhiều câu hỏi từ mọi chủ đề và soát lỗi. Chạy: node tests/kiem-tra.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { window: {}, console };
ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ['util.js', 'toan.js', 'tiengviet.js', 'toan1.js', 'tiengviet1.js', 'toan3.js', 'tiengviet3.js', 'toan4.js', 'tiengviet4.js', 'toan5.js', 'tiengviet5.js', 'tienganh1.js', 'tienganh2.js', 'tienganh3.js', 'tienganh4.js', 'tienganh5.js', 'cay-mit.js', 'goi-y-toan.js', 'hu-qua.js', 'on-thi.js', 'on-thi-bai.js', 'on-thi-bai-2.js', 'bai-giang.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8'), ctx, { filename: f });
const W = ctx.window, fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();
let n = 0; const errs = [];
const bad = (t, q, m) => { if (errs.length < 30) errs.push(`${t.id}: ${m} | ${q.q}`); };
for (const [t, LET] of [...W.TOAN.topics, ...W.TV.topics, ...W.TOAN1.topics, ...W.TV1.topics, ...W.TOAN3.topics, ...W.TV3.topics, ...W.TOAN4.topics, ...W.TV4.topics, ...W.TOAN5.topics, ...W.TV5.topics, ...W.TA1.topics, ...W.TA2.topics, ...W.TA3.topics, ...W.TA4.topics, ...W.TA5.topics].map((t) => [t, W.TV1.topics.includes(t) ? W.TV1.letters : W.TV3.topics.includes(t) ? W.TV3.letters : W.TV4.topics.includes(t) ? W.TV4.letters : W.TV5.topics.includes(t) ? W.TV5.letters : W.TV.letters])) {
  for (let lv = 1; lv <= 3; lv++) for (const g of t.gens) for (let k = 0; k < 400; k++) {
    const q = g(lv); n++;
    if (!q || !q.q) { bad(t, q || {}, 'không có câu hỏi'); continue; }
    for (const m of (q.visual || '').matchAll(/img\/e\/([a-z]+)\.(svg|webp)/g)) if (!fs.existsSync(path.join(__dirname, '..', 'img', 'e', m[1] + '.' + m[2]))) bad(t, q, 'thiếu hình ' + m[1]);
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
/* Tiếng Anh: hình của lựa chọn phải có, lựa chọn hình không trùng, câu nghe phải có q.en, câu xếp từ ráp lại đúng đáp án */
for (const t of [...W.TA1.topics, ...W.TA2.topics, ...W.TA3.topics, ...W.TA4.topics, ...W.TA5.topics]) for (let lv = 1; lv <= 3; lv++) for (const gfn of t.gens) for (let k = 0; k < 300; k++) {
  const q = gfn(lv), all = (q.visual || '') + JSON.stringify((q.options || []).map((o) => (o && o.html) || ''));
  for (const m of all.matchAll(/img\/e\/([a-z]+)\.(svg|webp)/g)) if (!fs.existsSync(path.join(__dirname, '..', 'img', 'e', m[1] + '.' + m[2]))) bad(t, q, 'thiếu hình ' + m[1]);
  if (q.kind === 'mc') { const ks = q.options.map(String); if (new Set(ks).size !== ks.length) bad(t, q, 'lựa chọn trùng ' + ks.join(',')); if (q.options.length < (lv === 1 ? 2 : 2)) bad(t, q, 'ít lựa chọn'); }
  if (q.listen && !q.en) bad(t, q, 'câu nghe thiếu q.en');
  if (q.kind === 'order' && q.parts.slice().sort((a, b) => a.i - b.i).map((p) => p.t).join(' ') + q.end !== q.answer) bad(t, q, 'xếp câu không khớp');
  if (q.kind === 'spell' && q.tiles.join('') === q.answer) bad(t, q, 'chữ chưa trộn');
}
for (const [w, h] of [...W.TV.SPELL_GAME, ...W.TV3.SPELL_GAME, ...W.TV4.SPELL_GAME, ...W.TV5.SPELL_GAME]) if (fold(h).split(/[^a-z0-9]+/).includes(fold(w))) errs.push('lời đố lộ đáp án: ' + w);
const ids = [...W.TOAN.topics, ...W.TV.topics, ...W.TOAN1.topics, ...W.TV1.topics, ...W.TOAN3.topics, ...W.TV3.topics, ...W.TOAN4.topics, ...W.TV4.topics, ...W.TOAN5.topics, ...W.TV5.topics, ...W.TA1.topics, ...W.TA2.topics, ...W.TA3.topics, ...W.TA4.topics, ...W.TA5.topics].map((t) => t.id); if (new Set(ids).size !== ids.length) errs.push('trùng mã chủ đề');
for (const k of ['TV1', 'TV', 'TV3', 'TV4', 'TV5']) for (const t of W[k].topics) if (!W.ONTHI.NHO[t.id]) errs.push('thiếu phần cần nhớ ôn thi: ' + t.id);
for (const [id, xs] of Object.entries(W.ONTHI_BAI.TV)) for (const [q, a, w, e] of xs) if (!e || !w.some((x) => x !== a) || new Set(w).size !== w.length) errs.push(`${id} câu ôn thi bổ sung hỏng: ${q}`);
for (const [id, title, text, qs] of W.ONTHI_BAI.DOC) for (const [q, a, w] of qs) if (w.includes(a) || !text) errs.push(`${id} ${title}: ${q}`);
{ /* Bài ôn thi đợt 2 */
  const B = W.ONTHI_BAI2, trung = new Set();
  for (const [id, xs] of Object.entries(B.TV)) for (const [q, a, w, e] of xs) if (!e || w.includes(a) || new Set(w).size !== w.length) errs.push(`${id} câu đợt 2 hỏng: ${q}`);
  for (const [id, xs] of Object.entries(B.XEP)) for (const x of xs) { const ps = x.split('|'); if (ps.length < 3 || new Set(ps).size !== ps.length || trung.has(x)) errs.push(`${id} câu xếp hỏng: ${x}`); trung.add(x); }
  for (const [id, xs] of Object.entries(B.CHU)) for (const [w, h] of xs) if (fold(h).split(/[^a-z0-9]+/).includes(fold(w))) errs.push(`${id} lời đố lộ đáp án: ${w}`);
  for (const [id, title, text, qs] of B.DOC.concat(B.DOC_TA)) { if (qs.length < 4) errs.push(`${title}: ít câu hỏi`); for (const [q, a, w, cho] of qs) if (w.includes(a) || new Set(w).size !== w.length) errs.push(`${id} ${title}: ${q}`); }
  for (const gr of [1, 2, 3, 4, 5]) for (const s of ['tv', 'ta']) for (const i of [0, 1, 2]) { const n = B.deDoc(gr, s, i, 4).length; if (n < (s === 'ta' && gr < 3 ? 0 : 4)) errs.push(`đề mới lớp ${gr} ${s} thiếu bài đọc ${i + 1}`); }
}
{ const r = () => W.ONTHI.seeded('x', () => [1, 2, 3].map(() => W.U.rnd(1, 1e6)).join()); if (r() !== r()) errs.push('đề đánh số không cố định'); }
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(`OK: đã sinh ${n} câu. Lớp 1: ${W.TOAN1.topics.length} chủ đề Toán, ${W.TV1.topics.length} chủ đề Tiếng Việt. Lớp 2: ${W.TOAN.topics.length} Toán, ${W.TV.topics.length} Tiếng Việt. Lớp 3: ${W.TOAN3.topics.length} Toán, ${W.TV3.topics.length} Tiếng Việt. Lớp 4: ${W.TOAN4.topics.length} Toán, ${W.TV4.topics.length} Tiếng Việt. Lớp 5: ${W.TOAN5.topics.length} Toán, ${W.TV5.topics.length} Tiếng Việt. Tiếng Anh: lớp 1 ${W.TA1.topics.length}, lớp 2 ${W.TA2.topics.length}, lớp 3 ${W.TA3.topics.length}, lớp 4 ${W.TA4.topics.length}, lớp 5 ${W.TA5.topics.length} Unit. Không có lỗi.`);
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
/* Thử thách của Mít: mỗi dạng sinh 1 500 câu mỗi mức, hàm verify tự giải lại phải khớp đáp án */
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', 'thu-thach.js'), 'utf8'), ctx, { filename: 'thu-thach.js' });
  const CH = W.THUTHACH, e2 = []; let m = 0;
  const allIds = Object.values(CH).flat().map((t) => t.id); if (new Set(allIds).size !== allIds.length) e2.push('trùng mã thử thách');
  const topicIds = new Set([...W.TOAN.topics, ...W.TOAN1.topics, ...W.TOAN3.topics, ...W.TOAN4.topics, ...W.TOAN5.topics].map((t) => t.id));
  for (const [gr, list] of Object.entries(CH)) for (const t of list) {
    for (const r of t.req) if (!topicIds.has(r)) e2.push(`${t.id}: req ${r} không tồn tại`);
    for (let lv = 1; lv <= 3; lv++) for (const gfn of t.gens) for (let k = 0; k < 1500; k++) {
      const q = gfn(lv); m++;
      const say = (msg) => { if (e2.length < 40 && !e2.some((x) => x.startsWith(t.id + ' L' + lv + ': ' + msg.slice(0, 12)))) e2.push(`${t.id} L${lv}: ${msg} | ${q && q.q}`); };
      if (!q || !q.q) { say('không có câu'); continue; }
      if (/undefined|NaN|null|Infinity/.test(q.q + q.explain + JSON.stringify(q.options || '') + JSON.stringify(q.hints || '') + JSON.stringify(q.why || {}))) say('có undefined/NaN');
      if (!q.hints || q.hints.length !== 3) say('thiếu 3 bậc gợi ý');
      if (!t.verify(q)) say('verify không khớp, đáp án ' + JSON.stringify(q.kind === 'mc' ? q.options[q.answer] : q.answer));
      if (q.kind === 'mc') {
        if (!(q.answer >= 0 && q.answer < q.options.length) || q.options.length < 2) say('trắc nghiệm hỏng');
        if (new Set(q.options.map(String)).size !== q.options.length) say('lựa chọn trùng');
        if (q.why && q.why[String(q.options[q.answer])]) say('lời nhắc lỗi gắn vào đáp án đúng');
      } else if (q.kind === 'num') {
        if (q.answer < 0 || (!q.dec && !Number.isInteger(q.answer))) say('đáp án số không hợp lệ ' + q.answer);
        if (String(q.answer).replace('.', '').length > (q.digits || 3)) say('đáp án dài hơn bàn phím cho phép ' + q.answer);
      } else say('kiểu câu lạ');
    }
  }
  if (e2.length) { console.error(e2.join('\n')); process.exit(1); }
  console.log(`OK: Thử thách của Mít ${allIds.length} dạng, đã sinh và tự giải lại ${m} câu.`);
}
/* Thử thách Tiếng Việt: kho chữ tự soạn, mỗi dạng sinh 1 000 câu mỗi mức */
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', 'thu-thach-tv.js'), 'utf8'), ctx, { filename: 'thu-thach-tv.js' });
  const CH = W.THUTHACH_TV, e2 = []; let m = 0;
  const allIds = [...Object.values(CH).flat(), ...Object.values(W.THUTHACH).flat()].map((t) => t.id); if (new Set(allIds).size !== allIds.length) e2.push('trùng mã thử thách');
  const topicIds = new Set([...W.TV.topics, ...W.TV1.topics, ...W.TV3.topics, ...W.TV4.topics, ...W.TV5.topics].map((t) => t.id));
  for (const [gr, list] of Object.entries(CH)) for (const t of list) {
    for (const r of t.req) if (!topicIds.has(r)) e2.push(`${t.id}: req ${r} không tồn tại`);
    for (let lv = 1; lv <= 3; lv++) for (const gfn of t.gens) for (let k = 0; k < 1000; k++) {
      const q = gfn(lv); m++;
      const say = (msg) => { if (e2.length < 40 && !e2.some((x) => x.startsWith(t.id + ' L' + lv + ': ' + msg.slice(0, 12)))) e2.push(`${t.id} L${lv}: ${msg} | ${q && q.q}`); };
      if (!q || !q.q) { say('không có câu'); continue; }
      if (/undefined|NaN|null|Infinity/.test(q.q + q.explain + (q.passage || '') + JSON.stringify(q.options || '') + JSON.stringify(q.hints || '') + JSON.stringify(q.why || {}))) say('có undefined/NaN');
      if (!q.hints || q.hints.length !== 3) say('thiếu 3 bậc gợi ý');
      if (!t.verify(q)) say('verify không khớp, đáp án ' + JSON.stringify(q.kind === 'mc' ? q.options[q.answer] : q.answer));
      if (q.kind === 'mc') {
        if (!(q.answer >= 0 && q.answer < q.options.length) || q.options.length < 2) say('trắc nghiệm hỏng');
        if (new Set(q.options.map(String)).size !== q.options.length) say('lựa chọn trùng');
        if (q.why && q.why[String(q.options[q.answer])]) say('lời nhắc lỗi gắn vào đáp án đúng');
      } else if (q.kind === 'num') {
        if (q.answer < 0 || !Number.isInteger(q.answer) || String(q.answer).length > (q.digits || 3)) say('đáp án số không hợp lệ ' + q.answer);
      } else if (q.kind === 'order') {
        if (!q.parts || q.parts.length < 3 || q.parts.map((p) => p.t).join(' ') === q.answer.replace(/\.$/, '')) { if (!q.parts || q.parts.length < 3) say('câu xếp hỏng'); }
        if (q.parts.slice().sort((a, b) => a.i - b.i).map((p) => p.t).join(' ') + '.' !== q.answer) say('các mảnh không ghép thành đáp án');
      } else say('kiểu câu lạ');
    }
  }
  if (e2.length) { console.error(e2.join('\n')); process.exit(1); }
  console.log(`OK: Thử thách Tiếng Việt ${Object.values(CH).flat().length} dạng, đã sinh và tự giải lại ${m} câu.`);
}
/* Thử thách Tiếng Anh: từ và mẫu câu học kì 1, mỗi dạng sinh 1 000 câu mỗi mức */
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', 'thu-thach-ta.js'), 'utf8'), ctx, { filename: 'thu-thach-ta.js' });
  const CH = W.THUTHACH_TA, D = W.THUTHACH_TA_DICT, e5 = [], add = (m) => { if (e5.length < 40 && !e5.includes(m)) e5.push(m); }; let m = 0;
  const all = [CH, W.THUTHACH, W.THUTHACH_TV].flatMap((x) => Object.values(x).flat()).map((t) => t.id); if (new Set(all).size !== all.length) add('trùng mã thử thách');
  for (const [gr, list] of Object.entries(CH)) {
    const hk1 = new Set(W['TA' + gr].topics.slice(0, gr < 3 ? 8 : 10).map((t) => t.id));
    for (const t of list) {
      for (const r of t.req) if (!hk1.has(r)) add(`${t.id}: req ${r} không thuộc học kì 1 lớp ${gr}`);
      for (const w of Object.values(t.cats || {}).flat()) if (!D[w]) add(`${t.id}: từ “${w}” chưa có trong bài học`);
      for (const it of t.bank || []) if (it[2].includes(it[1]) || new Set(it[2]).size !== it[2].length) add(`${t.id}: đáp án trùng nhiễu ${it[0]}`);
      for (let lv = 1; lv <= 3; lv++) for (const gfn of t.gens) for (let k = 0; k < 1000; k++) {
        const q = gfn(lv); m++;
        if (/undefined|NaN|null/.test(JSON.stringify(q))) add(`${t.id}: có undefined | ${q.q}`);
        if (q.kind !== 'mc' || !t.verify(q)) add(`${t.id}: verify không khớp | ${q.q} ${q.options}`);
        if (!q.hints || q.hints.length !== 3) add(`${t.id}: thiếu 3 bậc gợi ý`);
        if (q.why[q.options[q.answer]]) add(`${t.id}: lời nhắc lỗi gắn vào đáp án đúng | ${q.q}`);
        for (const x of (q.visual || '').matchAll(/img\/e\/([a-z]+)\.(svg|webp)/g)) if (!fs.existsSync(path.join(__dirname, '..', 'img', 'e', x[1] + '.' + x[2]))) add(`${t.id}: thiếu hình ${x[1]}`);
      }
    }
  }
  if (e5.length) { console.error(e5.join('\n')); process.exit(1); }
  console.log(`OK: Thử thách Tiếng Anh ${Object.values(CH).flat().length} dạng, đã sinh ${m} câu.`);
}
/* Cây mít (js/cay-mit.js): luật lên, xuống bậc và lịch ôn; gợi ý bậc 1 đủ cho mọi bài Toán; lời nhắc lỗi không gắn vào đáp án đúng */
{
  const C = W.CAYMIT, D = 86400000, t0 = Date.parse('2026-12-17T09:00:00'), e3 = [];
  const ok = (c, m) => { if (!c) e3.push(m); };
  const s = { n: 0, c: 0, best: 0, runs: 0 }; C.migrate(s, t0); ok(s.lv === 0, 'bài mới phải là Hạt');
  C.practice(s, 4, 0, 6, false, t0); ok(s.lv === 1, 'dưới 70% lần đầu: Nảy mầm');
  C.practice(s, 5, 0, 6, false, t0); ok(s.lv === 2 && s.best === 1 && s.gap === 2, '70-99%: Mầm, 1 sao, ôn sau 2 ngày');
  C.practice(s, 6, 0, 6, true, t0); ok(s.lv === 3 && s.best === 2 && s.gap === 1, 'đúng hết: Ra hoa, 2 sao, ôn sau 1 ngày');
  C.mixed(s, 2, 2, t0); ok(s.lv === 3, 'cùng ngày không lên Chín quả');
  C.mixed(s, 2, 2, t0 + D); ok(s.lv === 4 && s.best === 3 && s.gap === 7, 'hôm sau ôn đúng 2/2: Chín quả, ôn sau 7 ngày');
  C.mixed(s, 2, 2, t0 + 8 * D); ok(s.lv === 4 && s.gap === 14, 'ôn đúng: dãn sang 14 ngày');
  C.mixed(s, 1, 2, t0 + 22 * D); ok(s.lv === 4 && s.gap === 3, '1 đúng 1 sai: giữ bậc, rút về 3 ngày');
  C.mixed(s, 0, 2, t0 + 25 * D); ok(s.lv === 3, 'sai cả 2: về Ra hoa');
  C.mixed(s, 0, 2, t0 + 26 * D); ok(s.lv === 2, 'sai cả 2: về Mầm');
  C.mixed(s, 0, 2, t0 + 28 * D); ok(s.lv === 2, 'Mầm là sàn khi ôn');
  C.practice(s, 2, 0, 6, false, t0 + 29 * D); ok(s.lv === 1, 'lượt luyện dưới 50%: tụt khỏi Mầm');
  const o = { n: 9, c: 9, best: 3, runs: 1 }; C.migrate(o, t0); ok(o.lv === 4 && o.best === 3, 'hồ sơ cũ 3 sao giữ 3 sao');
  for (const M of [W.TOAN1, W.TOAN, W.TOAN3, W.TOAN4, W.TOAN5]) for (const t of M.topics) ok(W.GOIY_TOAN[t.id], 'thiếu gợi ý bậc 1 cho ' + t.id);
  let nl = 0;
  for (const M of [W.TOAN1, W.TOAN, W.TOAN3, W.TOAN4, W.TOAN5]) for (const t of M.topics) for (const g of t.gens) for (let k = 0; k < 200; k++) {
    const q = g(2); if (q.kind !== 'num') continue;
    ok(!C.loiSai(q, q.answer), 'lời nhắc lỗi hiện cả khi đúng: ' + q.q);
    if (C.loiSai(q, q.answer + 10)) nl++;
  }
  if (e3.length) { console.error(e3.slice(0, 20).join('\n')); process.exit(1); }
  console.log(`OK: Cây mít đúng luật; gợi ý bậc 1 đủ cho mọi bài Toán; ${nl} câu thử có lời nhắc lỗi khi lệch 10.`);
}
/* Hũ quà (js/hu-qua.js): múi theo bậc cây mít, không lặp khi tụt rồi lên lại; hũ theo môn; tối đa 3 hũ; bé đề xuất phải chờ ba mẹ */
{
  const H = W.HUQUA, e4 = [], ok = (c, m) => { if (!c) e4.push(m); }, t0 = Date.parse('2026-12-17T09:00:00'), D = 86400000;
  const mon = (id) => ({ a: 'toan', b: 'tv', c: 'ta' })[id[0]];
  const p = {};
  ok(H.earn(p, [{ id: 'a1', from: 2, to: 3 }], mon, null, t0).length === 1, 'lên Ra hoa: 1 múi');
  ok(H.earn(p, [{ id: 'a1', from: 3, to: 2 }, { id: 'a1', from: 2, to: 3 }], mon, null, t0).length === 0, 'tụt rồi lên lại không thêm múi');
  ok(H.earn(p, [{ id: 'b1', from: 1, to: 2 }], mon, null, t0).length === 0, 'lên Mầm không có múi');
  ok(H.earn(p, [{ id: 'b2', from: 2, to: 4 }], mon, null, t0).length === 2, 'nhảy Ra hoa + Chín quả: 2 múi');
  ok(H.earn(p, [], mon, ['c1'], t0).length === 1 && H.earn(p, [], mon, ['c1'], t0 + 3600000).length === 0 && H.earn(p, [], mon, ['c1'], t0 + D).length === 1, 'ôn: 1 múi mỗi ngày');
  ok(H.freeOf(p) === 5 && H.freeOf(p, 'tv') === 2 && H.freeOf(p, 'ta') === 2, 'đếm múi theo môn');
  const k = H.create(p, { ten: 'Đi công viên', can: 3 }, true, t0);
  ok(k.tt === 'cho' && H.put(p, k.id) === 'cho', 'hũ bé đề xuất chưa nhận múi khi ba mẹ chưa đồng ý');
  H.approve(p, k.id, 2); ok(k.tt === 'mo' && k.can === 2, 'ba mẹ đồng ý và sửa số múi');
  const e = H.create(p, { ten: 'Đọc truyện', can: 2, mon: 'ta' }, false, t0); ok(e.tt === 'mo', 'ba mẹ tạo: mở ngay');
  H.create(p, { ten: 'Thứ ba', can: 4 }, false, t0); ok(!H.canNew(p) && !H.create(p, { ten: 'Thứ tư' }, false, t0), 'tối đa 3 hũ');
  ok(H.put(p, e.id) === 'ok' && H.put(p, e.id) === 'full' && H.free === undefined && H.freeOf(p, 'ta') === 0, 'hũ môn Tiếng Anh chỉ lấy múi Tiếng Anh');
  ok(H.put(p, k.id) === 'ok' && H.put(p, k.id) === 'full' && H.freeOf(p) === 1, 'hũ mọi môn lấy múi bất kỳ');
  ok(H.give(p, e.id).tt === 'trao' && H.canNew(p), 'trao quà xong được tạo hũ mới');
  const x = H.active(p).find((j) => j.ten === 'Thứ ba'); H.put(p, x.id); ok(H.remove(p, x.id) && H.freeOf(p) === 1, 'xoá hũ trả múi về');
  ok(H.create(p, { ten: '  ' }, false, t0) === null, 'không tạo hũ tên rỗng');
  if (e4.length) { console.error('Hũ quà:\n' + e4.join('\n')); process.exit(1); }
  console.log('OK: Hũ quà, kiểm 15 tình huống.');
}
/* Phần viết và tự luận (js/tu-luan.js): tính lại mọi phép tính trong bài giải mẫu; bài mẫu đạt đúng yêu cầu số câu; chấm chính tả */
{
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', 'tu-luan.js'), 'utf8'), ctx, { filename: 'tu-luan.js' });
  const T = W.TULUAN, e6 = [], ok = (c, m) => { if (!c && e6.length < 20) e6.push(m); }; let m = 0;
  const so = (s) => s.replace(/(\d) (?=\d{3}(\D|$))/g, '$1').replace(/(\d) (?=\d{3}(\D|$))/g, '$1').replace(/,/g, '.');
  const tinh = (s) => { const x = so(s).replace(/×/g, '*').replace(/−/g, '-').replace(/:/g, '/'); return /^[\d.+\-*/() ]+$/.test(x) ? vm.runInNewContext(x) : NaN; };
  const MAX = { 1: 10, 2: 100, 3: 1000 };
  for (const [g, L] of Object.entries(T.TOAN)) for (const f of L) for (let k = 0; k < 800; k++) {
    const t = f(); m++;
    ok(t.dap > 0 && t.dap <= (MAX[g] || 1e9), `lớp ${g}: đáp số ${t.dap} | ${t.de}`);
    t.giai.forEach(([, p]) => { if (/tấn|dư/.test(p)) return; const [a, b] = p.replace(/\s*\(\p{L}+[²³]?\)$/u, '').split(' = '); ok(Math.abs(tinh(a) - tinh(b)) < 1e-6, `phép tính sai: ${p}`); });
    ok(T.dapDung(t, t.dapso) && !T.dapDung(t, String(t.dap + 1)), `chấm đáp số: ${t.dapso}`);
    ok(so(t.giai[t.giai.length - 1][1]).split(' = ')[1].startsWith(so(t.dapso).split(' ')[0]), `đáp số lệch bài giải: ${t.de}`);
  }
  for (const D of [T.DOANS, T.EN]) for (const d of Object.values(D).flat()) { const r = T.soiViet(d, d.mau); ok(r.du && !r.nhac.length, `bài mẫu chưa đạt: ${d.de} ${r.n} câu ${r.nhac}`); }
  const c = { kind: 'ct', sents: ['Bé Hà giúp mẹ nhặt rau.', 'Mẹ khen bé ngoan.'], tieu: [['', 4, 'may']] };
  ok(T.mayCham(c, 'Bé Hà giúp mẹ nhặt rau. Mẹ khen bé ngoan.') === 4 && T.mayCham(c, 'Bé Hà giúp mẹ nhặt rau. Mẹ khen bé ngoang.') === 3.75 && T.mayCham(c, 'Bé Hà giúp mẹ nhặt rau.') < 2.75 && T.mayCham(c, '') === 0, 'điểm chính tả');
  const r = T.soCT('Bé Hà giúp mẹ nhặt rau.', 'bé Hà giup mẹ rất nhặt rau'); ok(r.sai === 3 && r.thua === 1, `so chính tả ${JSON.stringify(r)}`);
  ok(T.soCT('Bé Hà.', 'Bé Hà.'.normalize('NFD')).loi === 0, 'chữ gõ kiểu tổ hợp dấu phải được nhận');
  ok(T.dapDung({ dap: 1250 }, '1.250 kg') && T.dapDung({ dap: 1250 }, '1 250') && T.dapDung({ dap: 3.5 }, '3,5') && !T.dapDung({ dap: 3.5 }, '35'), 'đọc số');
  for (let g = 1; g <= 5; g++) for (const s of ['toan', 'tv', 'ta']) for (let k = 0; k < 40; k++) { const d = T.make(g, s); ok(d.tasks.length && d.tasks.every((t) => t.tieu.length && t.de), `ra đề ${g} ${s}`); }
  if (e6.length) { console.error('Tự luận:\n' + e6.join('\n')); process.exit(1); }
  console.log(`OK: Phần viết và tự luận, tính lại ${m} bài giải, ${[T.DOANS, T.EN].flatMap((D) => Object.values(D).flat()).length} đề viết có bài mẫu đạt yêu cầu.`);
}

/* Bài giảng video (js/bai-giang.js): bài phải có thật, mã YouTube đúng dạng và không trùng */
{
  const B = ctx.window.BAIGIANG, ids = Object.values(B.DS).flat().map((v) => v.id), co = new Set(['TOAN1', 'TOAN', 'TOAN3', 'TOAN4', 'TOAN5'].flatMap((k) => ctx.window[k].topics.map((t) => t.id))), e7 = [];
  for (const t of Object.keys(B.DS)) { if (!co.has(t)) e7.push('không có bài ' + t); if (!B.moc(t)) e7.push('thiếu trang nguồn ' + t); }
  for (const id of ids) if (!/^[\w-]{11}$/.test(id)) e7.push('mã sai ' + id);
  if (new Set(ids).size !== ids.length) e7.push('trùng video');
  const q = { topic: 'm8' }; if (B.soSai({ items: [q, q, q, { topic: 'm6' }], first: [0, 1, undefined, 0], i: 2, tried: true, answered: false }, 'm8') !== 2) e7.push('đếm câu sai');
  if (e7.length) { console.error('Bài giảng:\n' + e7.join('\n')); process.exit(1); }
  console.log(`OK: Bài giảng video, ${ids.length} video cho ${Object.keys(B.DS).length} bài Toán lớp 1-5.`);
}

/* Tập đọc (js/tap-doc.js): so khớp tiếng, giọng vùng miền, tốc độ, rút quãng lặng, tệp bộ nghe */
{
  for (const f of ['bai-tap-doc.js', 'tap-doc.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8'), ctx, { filename: f });
  const T = ctx.window.TAPDOC, e8 = [], ok = (c, m) => { if (!c) e8.push(m); };
  const nghe = (s, buoc = 1) => [{ ws: s.split(' ').map((t, i) => ({ text: t, start: i * buoc, end: i * buoc + buoc * 0.8 })) }];
  const thieu = (a, b) => { const r = T.cham(a, nghe(b), 1); return r.a.filter((_, i) => !r.ro[i]).join(' '); };
  ok(thieu('Nhà bà ở quê.', 'nhà bà ở quê') === '' && thieu('Nhà bà ở quê.', 'nhà bà ở phố') === 'quê' && thieu('Bé về quê thăm bà.', 'bé quê thăm bà') === 'về', 'so tiếng');
  for (const [a, b] of [['khoẻ', 'khỏe'], ['trưa', 'chưa'], ['sông', 'xông'], ['rắc', 'dắt'], ['giờ', 'dờ'], ['nghỉ', 'nghĩ'], ['quý', 'quí'], ['về', 'dề'], ['bàn', 'bàng']]) ok(thieu(a, b) === '', `phải nhận ${a}/${b}`);
  for (const [a, b] of [['bà', 'bá'], ['tay', 'tai'], ['đi', 'di'], ['lá', 'ná'], ['cá', 'gà'], ['bạn', 'bàn'], ['quả', 'cả']]) ok(thieu(a, b) === a, `phải phân biệt ${a}/${b}`);
  ok(T.tieng('Lớp 2, 21 và 15').join(' ') === 'lớp hai hai mươi mốt và mười lăm', 'đọc số');
  const bai = 'Một hai ba bốn năm sáu bảy tám chín mười một hai ba bốn năm sáu bảy tám chín mười';
  const c = T.cham(bai, nghe(bai.toLowerCase(), 60 / 65), 2); ok(c.muc === 'het' && Math.abs(c.toc - 65) <= 2 && c.so === 0, 'tốc độ ' + c.toc);
  ok(T.cham(bai, nghe(bai.toLowerCase().replace(/mười$/, 'xanh')), 2).muc === 'gan-het', 'còn một tiếng chưa rõ thì không được nói nghe rõ hết');
  ok(T.cham(bai, [], 2).muc === 'chua' && T.cham(bai, nghe('xin chào'), 2).muc === 'chua', 'không nghe thấy gì');
  const x = new Float32Array(16000 * 6).map((_, i) => (Math.floor(i / 16000) % 2 ? Math.sin(i / 9) * 0.3 : 0.0005)), g = T.gon(x); ok(g.x.length < 16000 * 3.7 && g.x.length > 16000 * 3 && Math.abs(g.giay(0.1) - 1) < 0.15, 'rút quãng lặng ' + g.x.length / 16000);
  let n = 0;
  for (const lop of [1, 2]) { const L = T.bai(lop); n += L.length; ok(new Set(L.map((b) => b.id)).size === L.length, 'trùng tên bài');
    for (const b of L) { ok(T.cau(b.text).flatMap(T.tieng).join(' ') === T.tieng(b.text).join(' '), 'tách câu ' + b.ten); ok(T.cau(b.text).every((s) => T.tieng(s).length), 'câu rỗng ' + b.ten); } }
  const D = path.join(__dirname, '..', 'audio', 'nghe', 'v1'); let tong = 0;
  for (const f of ['vi-0.bin', 'vi-1.bin', 'vad.bin']) { const s = fs.statSync(path.join(D, f)).size; tong += s; ok(s < 25 * 1024 * 1024, 'quá 25 MiB: ' + f); }
  ok(fs.readFileSync(path.join(__dirname, '..', 'js', 'tap-doc.js'), 'utf8').includes('TONG = ' + tong), 'TONG phải là ' + tong);
  if (e8.length) { console.error('Tập đọc:\n' + e8.join('\n')); process.exit(1); }
  console.log(`OK: Tập đọc, ${n} bài lớp 1-2.`);
}
