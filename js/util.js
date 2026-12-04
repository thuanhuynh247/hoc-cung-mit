/* Tiện ích dùng chung: ngẫu nhiên, trộn đáp án, đọc số tiếng Việt */
(function (g) {
  const U = {};
  U.rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  U.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  U.shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  U.sample = (arr, n) => U.shuffle(arr).slice(0, n);

  /* Câu trắc nghiệm: đáp án đúng + nhiễu, tự trộn và nhớ vị trí đúng */
  U.mc = (q, correct, wrongs, extra = {}) => {
    const uniq = [];
    [correct, ...wrongs].forEach((o) => {
      if (!uniq.some((u) => String(u) === String(o))) uniq.push(o);
    });
    const opts = uniq.slice(0, extra.max || 4);
    const shuffled = Array.isArray(extra.keepOrder) ? extra.keepOrder.slice() : U.shuffle(opts);
    return Object.assign({ kind: 'mc', q, options: shuffled, answer: shuffled.findIndex((o) => String(o) === String(correct)) }, extra);
  };

  /* Nhiễu cho đáp án số: các số gần đáp án đúng, không âm */
  U.numWrongs = (c, spread = 3, n = 3, min = 0) => {
    const set = new Set();
    const cands = [c + 1, c - 1, c + 10, c - 10, c + 2, c - 2, c + spread, c - spread];
    U.shuffle(cands).forEach((x) => { if (x >= min && x !== c && set.size < n) set.add(x); });
    let guard = 0;
    while (set.size < n && guard++ < 50) {
      const x = c + U.rnd(-spread - 3, spread + 3);
      if (x >= min && x !== c) set.add(x);
    }
    return [...set];
  };

  U.num = (q, answer, extra = {}) => Object.assign({ kind: 'num', q, answer }, extra);

  const DV = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  U.docSo = (n) => {
    if (n === 100) return 'một trăm';
    if (n < 10) return DV[n];
    const c = Math.floor(n / 10), d = n % 10;
    if (c === 1) return 'mười' + (d === 0 ? '' : ' ' + (d === 5 ? 'lăm' : DV[d]));
    let s = DV[c] + ' mươi';
    if (d === 0) return s;
    if (d === 1) return s + ' mốt';
    if (d === 5) return s + ' lăm';
    return s + ' ' + DV[d];
  };

  U.esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  /* Phép tính đặt theo cột dọc (đặt tính rồi tính) */
  U.column = (a, op, b) => {
    const w = Math.max(String(a).length, String(b).length);
    const pad = (x) => String(x).padStart(w, ' ');
    return `<div class="column-calc" aria-label="${a} ${op} ${b}"><span></span><span>${pad(a)}</span><span class="op">${op}</span><span>${pad(b)}</span><span></span><span class="line">${' '.repeat(w)}</span></div>`;
  };

  /* Hình minh hoạ (bộ Fluent Emoji của Microsoft, giấy phép MIT, lưu sẵn trong img/e) */
  U.img = (name, alt = '', cls = 'pic') => `<img class="${cls}" src="img/e/${name}.svg" alt="${U.esc(alt)}" width="40" height="40" loading="lazy" draggable="false">`;
  /* Vẽ n đồ vật, xếp theo hàng 5 (như khung đếm) để bé dễ đếm */
  U.pics = (name, n, alt = '') => {
    const rows = [];
    for (let i = 0; i < n; i += 5) rows.push(`<span class="pic-row">${Array.from({ length: Math.min(5, n - i) }, () => U.img(name, '', 'pic')).join('')}</span>`);
    return `<span class="pics" role="img" aria-label="${U.esc(alt || n + ' hình')}">${rows.join('')}</span>`;
  };

  g.U = U;
})(window);
