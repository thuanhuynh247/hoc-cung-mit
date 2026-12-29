/* Giọng đọc thu sẵn: các câu cố định được đọc trước bằng VieNeu-TTS (giấy phép Apache 2.0) và lưu dạng MP3, gộp thành gói trong audio/v/goi/.
   Câu nào có tệp thì phát tệp (giọng tự nhiên, giống nhau trên mọi máy); câu nào chưa có (ví dụ câu Toán có số ngẫu nhiên)
   thì dùng giọng tiếng Việt có sẵn trên máy. Tên tệp là mã băm của câu, để trang tự tìm được tệp đúng. */
(function (g) {
  const G = { base: 'audio/v/', set: new Set(), ready: false };
  G.norm = (s) => String(s).normalize('NFC').replace(/\s+/g, ' ').trim();
  G.hash = (s) => { let h = 0x811c9dc5; for (const ch of G.norm(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };

  /* Lời của Mít: dùng chung cho màn hình và cho công cụ tạo giọng, để chữ trên màn hình và tệp âm thanh luôn khớp nhau */
  G.LOI = {
    praise: ['Đúng rồi!', 'Chính xác!', 'Em làm cẩn thận lắm!', 'Em suy nghĩ giỏi quá!', 'Tuyệt vời!'],
    streak: (n) => `Đúng liền ${n} câu, em làm cẩn thận quá!`,
    fixed: 'Đúng rồi! Em đã tự sửa được, giỏi lắm.',
    wrong: 'Chưa đúng, không sao cả. Mình cùng xem lại nhé.',
    retry: 'Chưa đúng rồi. Em đọc lại câu hỏi và thử thêm một lần nhé!',
    perfect: 'Tuyệt đối! Em làm đúng hết rồi.',
    good: 'Làm tốt lắm! Em cố gắng thêm chút nữa nhé.',
    tryMore: 'Cố lên nhé! Mình luyện thêm một lượt nữa là giỏi ngay.',
    sticker: 'Em nhận được một nhãn dán mới!',
    eye: 'Mình nghỉ mắt một chút nhé! Em hãy nhìn ra cửa sổ, nhìn thật xa và chớp mắt vài lần.',
    eyeDone: 'Mắt khoẻ rồi! Mình học tiếp nhé.',
    hello: 'Xin chào! Mình là Mít. Hôm nay mình cùng học Toán và Tiếng Việt nhé.'
  };
  G.fixedLines = () => { const L = G.LOI; return [...L.praise, ...[3, 4, 5, 6, 7, 8, 9, 10].map(L.streak), L.fixed, L.wrong, L.retry, L.perfect, L.good, L.tryMore, L.sticker, L.eye, L.eyeDone, L.hello]; };

  if (typeof fetch === 'function' && g.document) {
    fetch(G.base + 'index.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : [])).then((a) => { a.forEach((h) => G.set.add(h)); G.ready = true; }).catch(() => { });
  }
  /* Ghép giọng: câu có số ngẫu nhiên (ví dụ "Tính: 7 + 5 = ?") được tách thành các mảnh cố định ("Tính:", "cộng", "bằng mấy?")
     và các số; mỗi mảnh, mỗi số đã thu sẵn một tệp, khi đọc thì phát nối tiếp. Công cụ tạo giọng dùng đúng hàm này để thu đủ mảnh. */
  /* Một số là một mảnh: 7, 1 000, 1/3, 3,25. Dấu ":" giữa hai số đọc là "chia"; dấu câu đứng cuối thì bỏ */
  G.NUM = /(\d{1,3}(?: \d{3})+|\d+\/\d+|\d+,\d+|\d+)/;
  G.split = (t) => {
    const ps = G.norm(t).split(G.NUM).map((s) => s.replace(/^[\s.,;]+/, '').trim());
    while (ps.length && /^[\s:.,;?!]*$/.test(ps[ps.length - 1])) ps.pop();
    return ps.map((s) => (/^\?[,.;]?$/.test(s) ? '☐' : s)).filter((s) => s && /[\p{L}\d+−=☐<>×:°]/u.test(s));   /* dấu ? đứng riêng giữa dãy số là chỗ trống */
  };
  /* Câu hỏi về cách viết (chính tả, viết hoa, chữ/vần nào): không đọc đáp án, vì nghe đọc là lộ đáp án hoặc đọc sai từ viết sai */
  G.noOpts = (q) => /bấm vào chữ|được tiếng nào|có vần|vần gì|tiếng nào có|điền (chữ|vần|âm|dấu)|viết là|đọc là|viết (đúng|sai|hoa)|chính tả|chữ nào|vần nào|âm nào|tên đúng|từ đúng|dấu thanh/i.test(q);
  let cur = null, seq = 0;
  G.has = (t) => G.set.has(G.hash(t));
  /* Danh sách tệp để đọc câu t: cả câu nếu có tệp, không thì các mảnh ghép; null nếu thiếu mảnh nào */
  /* Câu dài ghép từ nhiều vế (ví dụ danh sách tên ngẫu nhiên): tách theo dấu câu thành từng vế */
  G.chunks = (t) => G.norm(t).split(/(?<=[:;,.?!])\s+/).map((c) => c.replace(/[,;]$/, '').trim()).filter(Boolean);
  /* Số lớn, số thập phân, phân số chưa có tệp riêng thì ghép theo lớp: 36 515 = "36" "nghìn" "515"; 2 000 050 = "2" "triệu" "050" (không trăm năm mươi) */
  G.numKeys = (tok) => {
    tok = String(tok).trim();
    let m = tok.match(/^(\d+)\/(\d+)$/); if (m) return [...G.numKeys(m[1]), 'phần', ...G.numKeys(m[2])];
    m = tok.match(/^([\d ]+),(\d+)$/);
    if (m) { const z = m[2].length - m[2].replace(/^0+/, '').length, r = m[2].replace(/^0+/, ''); return [...G.numKeys(m[1]), 'phẩy', ...Array(z).fill('0'), ...(r ? G.numKeys(r) : [])]; }
    let n = +tok.replace(/ /g, ''); if (!isFinite(n)) return [tok];
    if (n < 1000) return [String(n)];
    const out = []; let first = true;
    for (const [d, u] of [[1e9, 'tỷ'], [1e6, 'triệu'], [1e3, 'nghìn'], [1, '']]) {
      const g = Math.floor(n / d) % 1000; if (d === 1e9 && n >= 1e12) return [tok];
      if (!g) continue;
      out.push(first || g >= 100 ? String(g) : String(g).padStart(3, '0')); if (u) out.push(u); first = false;
    }
    return out;
  };
  const one = (p) => { if (G.has(p)) return [G.hash(p)]; if (new RegExp('^' + G.NUM.source + '$').test(p)) { const ks = G.numKeys(p); if (ks.length > 1 && ks.every(G.has)) return ks.map(G.hash); } return null; };
  const bySplit = (t) => { const ps = G.split(t); if (ps.length < 2) return null; const out = []; for (const p of ps) { const x = one(p); if (!x) return null; out.push(...x); } return out; };
  /* Số viết bằng chữ ("năm trăm hai mươi nghìn không trăm linh năm") cũng ghép từ các tệp số: 520, nghìn, 005 */
  const DV = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  const doc2 = (r, h) => { if (!r) return ''; if (r < 10) return (h ? 'linh ' : '') + DV[r]; const c = Math.floor(r / 10), d = r % 10; const x = c === 1 ? 'mười' : DV[c] + ' mươi'; return !d ? x : d === 1 && c > 1 ? x + ' mốt' : d === 5 ? x + ' lăm' : x + ' ' + DV[d]; };
  let WN = null;
  const wordMap = () => {
    if (WN) return WN; WN = new Map();
    for (let n = 0; n < 1000; n++) { const h = Math.floor(n / 100), r = n % 100; WN.set(n === 0 ? 'không' : h ? (DV[h] + ' trăm ' + doc2(r, true)).trim() : doc2(r, false), String(n)); }
    for (let r = 1; r < 100; r++) WN.set(('không trăm ' + doc2(r, true)).trim(), String(r).padStart(3, '0'));
    ['nghìn', 'triệu', 'tỷ', 'phẩy', 'phần'].forEach((w) => WN.set(w, w));
    return WN;
  };
  const NW = new Set('không một hai ba bốn năm sáu bảy tám chín mười mươi mốt lăm linh trăm nghìn triệu tỷ phẩy phần'.split(' '));
  /* Tách vế c thành mảnh chữ + số viết bằng chữ (từ 2 từ số liền nhau trở lên) + số viết bằng chữ số */
  const deepChunk = (c) => {
    const ws = c.replace(/[“”"]/g, ' ').split(/\s+/).filter(Boolean), out = []; let txt = [];
    const flush = () => { const t = txt.join(' '); txt = []; if (!t) return; const ps = G.split(t); ps.forEach((p) => (new RegExp('^' + G.NUM.source + '$').test(p) ? G.numKeys(p) : [p]).forEach((k) => out.push(k))); };
    for (let i = 0; i < ws.length;) {
      let j = i; while (j < ws.length && NW.has(ws[j].toLowerCase())) j++;
      if (j - i >= 2) {
        flush(); const M = wordMap(); let k = i;
        while (k < j) { let L = Math.min(6, j - k); while (L > 1 && !M.has(ws.slice(k, k + L).join(' ').toLowerCase())) L--; const w = ws.slice(k, k + L).join(' ').toLowerCase(); out.push(M.get(w) || w); k += L; }
        i = j;
      } else { txt.push(ws[i]); i++; }
    }
    flush(); return out;
  };
  G.deep = (t) => G.chunks(t).flatMap(deepChunk);
  G.clips = (t) => {
    if (G.has(t)) return [G.hash(t)];
    const a = bySplit(t); if (a) return a;
    const cs = G.chunks(t);
    const out = [];
    let ok = true;
    for (const c of cs) { const x = G.has(c) ? [G.hash(c)] : bySplit(c); if (!x) { ok = false; break; } out.push(...x); }
    if (ok) return out;
    const ks = G.deep(t); return ks.length >= 2 && ks.every(G.has) ? ks.map(G.hash) : null;
  };
  /* Câu Tiếng Anh lẫn Việt ("Từ “ball” nghĩa là gì?"): tách phần trong ngoặc kép và từng vế; vế tiếng Anh đọc giọng Anh,
     vế tiếng Việt đọc giọng Việt; vế có dấu _ (chữ còn thiếu) hoặc chỉ một chữ cái thì bỏ qua */
  G.mixParts = (t) => {
    const out = [];
    G.norm(t).split(/“([^”]*)”/).forEach((p, j) => {
      const cs = j % 2 ? [p.trim()] : G.chunks(p).map((c) => c.replace(/^[\s.,:;]+|[\s,;]+$/g, ''));
      cs.forEach((c) => { if (!c || /_/.test(c) || !/[\p{L}\d]{2}/u.test(c)) return; out.push({ t: c, en: G.isEn(c) }); });
    });
    return out;
  };
  const isEnSet = () => G.en;
  G.urls = (t) => {
    const hs = G.clips(t); if (hs) return hs.map((h) => G.base + h + '.mp3');
    if (G.en.has(G.hash(t))) return ['audio/en/' + G.hash(t) + '.mp3'];
    if (!/[“_]/.test(t) && !/[A-Za-z]{2}/.test(t)) return null;
    const ps = G.mixParts(t); if (!ps.length) return null;
    const out = [];
    for (const p of ps) {
      if (p.en) { if (!isEnSet().has(G.hash(p.t))) return null; out.push('audio/en/' + G.hash(p.t) + '.mp3'); }
      else { const x = G.clips(p.t); if (!x) return null; x.forEach((h) => out.push(G.base + h + '.mp3')); }
    }
    return out;
  };
  G.can = (t) => !!G.urls(t);
  G.stop = () => { seq++; if (cur) { try { cur.pause(); } catch (e) { } cur = null; } };
  /* Các clip nằm trong gói audio/<v|en>/goi/<đầu mã>.bin (tools/gop-giong.js tạo). G.tai đổi đường dẫn clip lẻ thành địa chỉ blob cắt từ gói */
  G.PRE = { v: 3, en: 2 };
  const goi = new Map();
  const docGoi = (b) => {
    const v = new DataView(b), n = v.getUint32(0, true), m = new Map(); let o = 4 + n * 8;
    for (let i = 0; i < n; i++) { const L = v.getUint32(8 + i * 8, true); m.set(v.getUint32(4 + i * 8, true).toString(16).padStart(8, '0'), new Blob([new Uint8Array(b, o, L)], { type: 'audio/mpeg' })); o += L; }
    return m;
  };
  const layGoi = (p, moi) => {
    if (!moi && goi.has(p)) return goi.get(p);
    const x = fetch(p, moi ? { cache: 'reload' } : {}).then((r) => { if (!r.ok) throw new Error(p); return r.arrayBuffer(); }).then(docGoi);
    goi.delete(p); goi.set(p, x); x.catch(() => { if (goi.get(p) === x) goi.delete(p); });
    if (goi.size > 60) goi.delete(goi.keys().next().value);
    return x;
  };
  G.tai = (u) => {
    const [, d, h] = u.match(/audio\/(v|en)\/([0-9a-f]{8})/), p = `audio/${d}/goi/${h.slice(0, G.PRE[d])}.bin`;
    /* gói lưu trên máy có thể cũ hơn index.json: thiếu clip thì tải lại gói; vẫn không được thì thử tệp lẻ (bản lưu cũ khi mất mạng) */
    return layGoi(p).then((m) => (m.has(h) ? m : layGoi(p, true))).then((m) => (m.has(h) ? URL.createObjectURL(m.get(h)) : u)).catch(() => u);
  };
  /* Một thẻ âm thanh dùng chung, được "mở khoá" ở lần chạm đầu tiên: iPhone chỉ cho phát sau khi tải xong gói nếu thẻ đã từng phát trong lúc chạm */
  let the = null, daMo = false;
  const loa = () => the || (the = new Audio());
  const moKhoa = () => {
    if (daMo || cur) return; daMo = true;
    try { const a = loa(); a.src = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA=='; const p = a.play(); if (p && p.catch) p.catch(() => { }); } catch (e) { }
  };
  if (g.document && g.document.addEventListener) ['touchend', 'click', 'keydown'].forEach((k) => g.document.addEventListener(k, moKhoa, { capture: true, passive: true }));
  const phat = (u, rate, my, next) => {
    const bo = () => { if (/^blob:/.test(u)) URL.revokeObjectURL(u); };
    if (my !== seq) return bo();
    const a = cur = loa(); let het = false;
    const xong = () => { if (het) return; het = true; bo(); if (my === seq) next(); };
    a.onended = a.onerror = xong; a.src = u; a.defaultPlaybackRate = a.playbackRate = rate;
    try { const p = a.play(); if (p && p.catch) p.catch(xong); } catch (e) { xong(); }
  };
  /* Phát nối tiếp các tệp của câu t, xong thì gọi done; trả về false nếu chưa có tệp để nơi gọi dùng giọng máy */
  G.play = (t, done) => {
    const us = G.urls(t);
    if (!us) return false;
    G.stop();
    const my = seq, list = us.map(G.tai);   /* tải trước mọi gói cần dùng */
    const step = (i) => {
      if (my !== seq) return;
      if (i >= list.length) { cur = null; if (done) done(); return; }
      list[i].then((u) => phat(u, 1, my, () => step(i + 1)));
    };
    step(0);
    return true;
  };
  /* Giọng Anh-Anh thu sẵn cho môn Tiếng Anh (Kokoro, giọng bf_emma, giấy phép Apache 2.0): audio/en/<mã băm>.mp3 */
  G.en = new Set();
  G.isEn = (t) => /^[A-Za-z0-9 ,.'?!:;\-’]+$/.test(G.norm(t)) && /[A-Za-z]{2}/.test(t);
  if (typeof fetch === 'function' && g.document) fetch('audio/en/index.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : [])).then((a) => a.forEach((h) => G.en.add(h))).catch(() => { });
  G.hasEn = (t) => !!t && G.en.has(G.hash(t));
  G.playEn = (t, slow, done) => {
    if (!G.hasEn(t)) return false;
    G.stop(); const my = seq;
    G.tai('audio/en/' + G.hash(t) + '.mp3').then((u) => phat(u, slow ? 0.7 : 1, my, () => { cur = null; if (done) done(); }));
    return true;
  };
  g.GIONG = G;
})(window);
