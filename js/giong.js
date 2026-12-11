/* Giọng đọc thu sẵn: các câu cố định được đọc trước bằng VieNeu-TTS (giấy phép Apache 2.0) và lưu thành tệp MP3 trong audio/v/.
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
    return ps.filter((s) => s && /[\p{L}\d+−=☐<>×:°]/u.test(s));
  };
  /* Câu hỏi về cách viết (chính tả, viết hoa, chữ/vần nào): không đọc đáp án, vì nghe đọc là lộ đáp án hoặc đọc sai từ viết sai */
  G.noOpts = (q) => /điền (chữ|vần|âm|dấu)|viết là|đọc là|viết (đúng|sai|hoa)|chính tả|chữ nào|vần nào|âm nào|tên đúng|từ đúng|dấu thanh/i.test(q);
  let cur = null, seq = 0;
  G.has = (t) => G.set.has(G.hash(t));
  /* Danh sách tệp để đọc câu t: cả câu nếu có tệp, không thì các mảnh ghép; null nếu thiếu mảnh nào */
  /* Câu dài ghép từ nhiều vế (ví dụ danh sách tên ngẫu nhiên): tách theo dấu câu thành từng vế */
  G.chunks = (t) => G.norm(t).split(/(?<=[:;,.?!])\s+/).map((c) => c.replace(/[,;]$/, '').trim()).filter(Boolean);
  const bySplit = (t) => { const ps = G.split(t); return ps.length >= 2 && ps.every(G.has) ? ps.map(G.hash) : null; };
  G.clips = (t) => {
    if (G.has(t)) return [G.hash(t)];
    const a = bySplit(t); if (a) return a;
    const cs = G.chunks(t); if (cs.length < 2) return null;
    const out = [];
    for (const c of cs) { const x = G.has(c) ? [G.hash(c)] : bySplit(c); if (!x) return null; out.push(...x); }
    return out;
  };
  G.can = (t) => !!G.clips(t);
  G.stop = () => { seq++; if (cur) { try { cur.pause(); } catch (e) { } cur = null; } };
  /* Phát nối tiếp các tệp của câu t, xong thì gọi done; trả về false nếu chưa có tệp để nơi gọi dùng giọng máy */
  G.play = (t, done) => {
    const hs = G.clips(t);
    if (!hs) return false;
    G.stop();
    const my = seq, list = hs.map((h) => { const a = new Audio(G.base + h + '.mp3'); a.preload = 'auto'; return a; });
    const step = (i) => {
      if (my !== seq) return;
      if (i >= list.length) { cur = null; if (done) done(); return; }
      cur = list[i];
      cur.onended = () => step(i + 1);
      cur.onerror = () => step(i + 1);
      try { const p = cur.play(); if (p && p.catch) p.catch(() => step(i + 1)); } catch (e) { step(i + 1); }
    };
    step(0);
    return true;
  };
  g.GIONG = G;
})(window);
