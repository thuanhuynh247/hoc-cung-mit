/* Ngân hàng sinh đề Toán 3, học kì 1 – bám theo mục lục SGK Toán 3 tập một (Kết nối tri thức với cuộc sống).
   Câu hỏi tự soạn, số sinh ngẫu nhiên. Đáp án điền số luôn từ 0 đến 999 (bàn phím có 3 chữ số).
   Mỗi hàm sinh nhận level 1..3 (dễ → khó). Mã chủ đề: c1…c18. */
(function (g) {
  const { rnd, pick, shuffle, mc, num, numWrongs, column } = g.U;

  /* Đọc số đến 1 000 theo cách đọc ở lớp 3 */
  const DV = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  const doc2 = (n, afterHundred) => {
    if (n === 0) return '';
    if (n < 10) return (afterHundred ? 'linh ' : '') + DV[n];
    const c = Math.floor(n / 10), d = n % 10;
    let s = c === 1 ? 'mười' : DV[c] + ' mươi';
    if (d === 0) return s;
    if (d === 1 && c > 1) return s + ' mốt';
    if (d === 5) return s + ' lăm';
    return s + ' ' + DV[d];
  };
  const docSo = (n) => {
    if (n === 1000) return 'một nghìn';
    if (n < 100) return n === 0 ? 'không' : doc2(n, false);
    const t = Math.floor(n / 100), r = n % 100;
    return (DV[t] + ' trăm ' + doc2(r, true)).trim();
  };
  const NAMES = ['An', 'Bình', 'Chi', 'Dũng', 'Hà', 'Khoa', 'Lan', 'Minh', 'Nam', 'Ngọc', 'Phúc', 'Quân', 'Tâm', 'Thảo', 'Uyên', 'Việt', 'Mai', 'Hùng'];
  const two = () => shuffle(NAMES).slice(0, 2);
  const W = (c, spread = 3, min = 0) => numWrongs(c, spread, 3, min).filter((x) => x <= 999);

  /* ---------- Hình vẽ ---------- */
  const SVG = {};
  /* Hình chữ nhật chia n phần bằng nhau, tô k phần (hoặc chia không đều khi unequal) */
  SVG.parts = (n, k = 1, unequal = false) => {
    const w = 240, h = 70;
    let xs = Array.from({ length: n + 1 }, (_, i) => 10 + (w * i) / n);
    if (unequal && n > 2) xs = xs.map((x, i) => (i > 0 && i < n ? x + (i % 2 ? 14 : -10) : x));
    let s = `<svg class="fig" viewBox="0 0 ${w + 20} ${h + 20}" role="img" aria-label="Hình chia ${n} phần">`;
    for (let i = 0; i < n; i++) s += `<rect x="${xs[i]}" y="10" width="${xs[i + 1] - xs[i]}" height="${h}" fill="${i < k ? 'var(--warm)' : 'var(--card)'}" stroke="currentColor" stroke-width="2"/>`;
    return s + '</svg>';
  };
  /* Hình tròn chia n phần bằng nhau, tô 1 phần */
  SVG.pie = (n) => {
    let s = '<svg class="fig" viewBox="0 0 130 130" role="img" aria-label="Hình tròn chia phần"><circle cx="65" cy="65" r="55" fill="var(--card)" stroke="currentColor" stroke-width="2"/>';
    const a0 = -Math.PI / 2, a1 = a0 + (2 * Math.PI) / n;
    s += `<path d="M65 65 L${65 + 55 * Math.cos(a0)} ${65 + 55 * Math.sin(a0)} A55 55 0 ${n < 2 ? 1 : 0} 1 ${65 + 55 * Math.cos(a1)} ${65 + 55 * Math.sin(a1)} Z" fill="var(--warm)" stroke="currentColor" stroke-width="2"/>`;
    for (let i = 0; i < n; i++) { const a = a0 + (2 * Math.PI * i) / n; s += `<line x1="65" y1="65" x2="${65 + 55 * Math.cos(a)}" y2="${65 + 55 * Math.sin(a)}" stroke="currentColor" stroke-width="2"/>`; }
    return s + '</svg>';
  };
  /* Hình tròn tâm O, bán kính OA, đường kính MN */
  SVG.circle = () => `<svg class="fig" viewBox="0 0 180 160" role="img" aria-label="Hình tròn tâm O"><circle cx="90" cy="80" r="62" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="28" y1="80" x2="152" y2="80" stroke="var(--accent)" stroke-width="2.5"/><line x1="90" y1="80" x2="${90 + 62 * Math.cos(-1.1)}" y2="${80 + 62 * Math.sin(-1.1)}" stroke="var(--warm)" stroke-width="2.5"/>
    <circle cx="90" cy="80" r="3.5" fill="currentColor"/><text x="86" y="98" font-size="15" font-weight="700" fill="currentColor">O</text>
    <text x="10" y="85" font-size="15" font-weight="700" fill="currentColor">M</text><text x="157" y="85" font-size="15" font-weight="700" fill="currentColor">N</text>
    <text x="${92 + 66 * Math.cos(-1.1)}" y="${78 + 66 * Math.sin(-1.1)}" font-size="15" font-weight="700" fill="currentColor">A</text></svg>`;
  /* Một góc có số đo deg, đỉnh O, có kí hiệu góc vuông khi deg = 90 */
  SVG.angle = (deg) => {
    const r = deg * Math.PI / 180, L = 95, ox = 40, oy = 120;
    const bx = ox + L * Math.cos(-r), by = oy + L * Math.sin(-r);
    let s = `<svg class="fig" viewBox="0 0 170 140" role="img" aria-label="Một góc"><line x1="${ox}" y1="${oy}" x2="${ox + L + 20}" y2="${oy}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="${ox}" y1="${oy}" x2="${bx}" y2="${by}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`;
    if (deg === 90) s += `<path d="M${ox + 16} ${oy} L${ox + 16} ${oy - 16} L${ox} ${oy - 16}" fill="none" stroke="var(--accent)" stroke-width="2"/>`;
    return s + `<text x="${ox - 18}" y="${oy + 6}" font-size="15" font-weight="700" fill="currentColor">O</text></svg>`;
  };
  /* Đoạn thẳng AB có điểm M, ghi độ dài AM, MB */
  SVG.segment = (am, mb) => {
    const tot = am + mb, x0 = 20, w = 260, xm = x0 + (w * am) / tot;
    return `<svg class="fig" viewBox="0 0 300 80" role="img" aria-label="Đoạn thẳng AB"><line x1="${x0}" y1="40" x2="${x0 + w}" y2="40" stroke="currentColor" stroke-width="3"/>
      ${[x0, xm, x0 + w].map((x) => `<circle cx="${x}" cy="40" r="4.5" fill="currentColor"/>`).join('')}
      <text x="${x0 - 6}" y="26" font-size="15" font-weight="700" fill="currentColor">A</text><text x="${xm - 6}" y="26" font-size="15" font-weight="700" fill="var(--accent-ink)">M</text><text x="${x0 + w - 6}" y="26" font-size="15" font-weight="700" fill="currentColor">B</text>
      <text x="${(x0 + xm) / 2}" y="66" text-anchor="middle" font-size="14" fill="currentColor">${am} cm</text><text x="${(xm + x0 + w) / 2}" y="66" text-anchor="middle" font-size="14" fill="currentColor">${mb} cm</text></svg>`;
  };
  /* Nhiệt kế chỉ t độ C */
  SVG.thermo = (t) => {
    const top = 20, bot = 150, y = bot - ((bot - top) * t) / 50;
    let s = `<svg class="fig" viewBox="0 0 120 190" role="img" aria-label="Nhiệt kế"><rect x="42" y="${top - 6}" width="16" height="${bot - top + 14}" rx="8" fill="var(--card)" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="${bot + 18}" r="14" fill="#e0453a" stroke="currentColor" stroke-width="2"/><rect x="46" y="${y}" width="8" height="${bot - y + 10}" fill="#e0453a"/>`;
    for (let v = 0; v <= 50; v += 5) { const yy = bot - ((bot - top) * v) / 50; s += `<line x1="60" y1="${yy}" x2="${v % 10 ? 66 : 72}" y2="${yy}" stroke="currentColor" stroke-width="1.5"/>`; if (v % 10 === 0) s += `<text x="76" y="${yy + 5}" font-size="12" fill="currentColor">${v}</text>`; }
    return s + '<text x="88" y="14" font-size="12" fill="currentColor">°C</text></svg>';
  };

  const T = [];

  /* ---------- Chủ đề 1: Ôn tập và bổ sung ---------- */
  T.push({
    id: 'c1', chu: 'Ôn tập và bổ sung', name: 'Các số đến 1 000', sgk: 'Bài 1 · trang 6',
    gens: [
      (lv) => { const n = rnd(lv === 1 ? 100 : 101, 999); return mc(`Số “${docSo(n)}” viết là:`, n, [Number(String(n).split('').reverse().join('')), ...W(n, 10, 100), n - 1, n - 11].filter((x, i, a) => x !== n && x >= 100 && x <= 999 && a.indexOf(x) === i).slice(0, 3), { explain: `“${docSo(n)}” viết là ${n}.` }); },
      (lv) => { const n = lv === 1 ? rnd(1, 9) * 100 + rnd(1, 9) * 10 : rnd(101, 999); return mc(`Số ${n} đọc là:`, docSo(n), [docSo(Math.min(999, n + 10)), docSo(n % 100 === 0 ? n + 1 : n - n % 10 + ((n % 10) + 1) % 10), docSo(Math.floor(n / 100) * 100 + (n % 10) * 10 + Math.floor(n / 10) % 10)], { explain: `${n} đọc là “${docSo(n)}”.` }); },
      (lv) => { const t = rnd(1, 9), c = rnd(0, 9), d = rnd(0, 9), n = t * 100 + c * 10 + d; return mc(`Số ${n} gồm:`, `${t} trăm, ${c} chục, ${d} đơn vị`, [`${d} trăm, ${c} chục, ${t} đơn vị`, `${t} trăm, ${d} chục, ${c} đơn vị`, `${t} trăm, ${c === 9 ? 8 : c + 1} chục, ${d} đơn vị`], { explain: `${n} = ${t * 100} + ${c * 10} + ${d}.` }); },
      (lv) => { const t = rnd(1, 9), c = rnd(0, 9), d = rnd(0, 9); return num(`Số gồm ${t} trăm, ${c} chục và ${d} đơn vị là số nào?`, t * 100 + c * 10 + d, { explain: `${t * 100} + ${c * 10} + ${d} = ${t * 100 + c * 10 + d}.` }); },
      (lv) => { let a = rnd(100, 999), b = lv === 3 ? Math.floor(a / 100) * 100 + rnd(0, 99) : rnd(100, 999); if (Math.random() < 0.15) b = a; const s = a > b ? '>' : a < b ? '<' : '='; return mc(`Chọn dấu thích hợp: ${a} ☐ ${b}`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: `So sánh hàng trăm, rồi hàng chục, rồi hàng đơn vị: ${a} ${s} ${b}.` }); },
      (lv) => { const base = rnd(1, 8) * 100; const arr = shuffle([base + rnd(0, 99), base + rnd(100, 199), rnd(100, 999), base + rnd(0, 99)]).filter((x, i, a) => a.indexOf(x) === i); const big = Math.random() < 0.5; const ans = big ? Math.max(...arr) : Math.min(...arr); return mc(`Số ${big ? 'lớn nhất' : 'bé nhất'} trong các số ${arr.join(', ')} là:`, ans, arr.filter((x) => x !== ans), { explain: `Số ${big ? 'lớn nhất' : 'bé nhất'} là ${ans}.` }); },
      (lv) => { const n = rnd(101, 998); const after = Math.random() < 0.5; return num(`Số liền ${after ? 'sau' : 'trước'} của ${n} là số nào?`, after ? n + 1 : n - 1, { explain: `Số liền ${after ? 'sau hơn' : 'trước kém'} ${n} một đơn vị.` }); },
      (lv) => { const step = pick(lv === 1 ? [10, 100] : [1, 5, 10, 50]); const start = step === 100 ? 100 : rnd(10, 60) * 10; const vals = Array.from({ length: 6 }, (_, i) => start + i * step); const mi = rnd(1, 4); return num(`Tìm số còn thiếu trong dãy: ${vals.map((v, i) => (i === mi ? '?' : v)).join(', ')}`, vals[mi], { explain: `Mỗi số hơn số đứng trước ${step} đơn vị.` }); },
      (lv) => { const up = Math.random() < 0.5; const n = rnd(101, up ? 899 : 989); const ans = up ? Math.floor(n / 100) * 100 + 100 : Math.floor(n / 100) * 100; return num(`Số tròn trăm ${up ? 'bé nhất lớn hơn' : 'lớn nhất không vượt quá'} ${n} là số nào?`, ans, { explain: `Các số tròn trăm gần ${n} là ${Math.floor(n / 100) * 100} và ${Math.floor(n / 100) * 100 + 100}. Đáp án: ${ans}.` }); }
    ]
  });

  const addNoOver = (lv) => { let a, b; do { a = rnd(100, lv === 1 ? 500 : 800); b = rnd(lv === 1 ? 100 : 10, 999 - a); } while (b < 1 || a + b > 999); return [a, b]; };
  const subPair = () => { const a = rnd(200, 999), b = rnd(10, a - 10); return [a, b]; };
  T.push({
    id: 'c2', chu: 'Ôn tập và bổ sung', name: 'Cộng, trừ trong phạm vi 1 000', sgk: 'Bài 2 · trang 9',
    gens: [
      (lv) => { const a = rnd(1, 8) * 100, b = rnd(1, 9 - a / 100) * 100; return num(`Tính nhẩm: ${a} + ${b} = ?`, a + b, { explain: `${a / 100} trăm + ${b / 100} trăm = ${(a + b) / 100} trăm.` }); },
      (lv) => { const a = rnd(3, 9) * 100, b = rnd(1, a / 100 - 1) * 100; return num(`Tính nhẩm: ${a} − ${b} = ?`, a - b, { explain: `${a / 100} trăm − ${b / 100} trăm = ${(a - b) / 100} trăm.` }); },
      (lv) => { const [a, b] = addNoOver(lv); return num('Đặt tính rồi tính:', a + b, { visual: column(a, '+', b), explain: `Cộng từ phải sang trái, nhớ sang hàng bên trái khi cần: ${a} + ${b} = ${a + b}.` }); },
      (lv) => { const [a, b] = subPair(); return num('Đặt tính rồi tính:', a - b, { visual: column(a, '−', b), explain: `Trừ từ phải sang trái, mượn ở hàng bên trái khi cần: ${a} − ${b} = ${a - b}.` }); },
      (lv) => { const [x] = two(); const a = rnd(120, 480), b = rnd(100, 450); return num(`Thư viện có ${a} quyển truyện và ${b} quyển sách khoa học. Hỏi thư viện có tất cả bao nhiêu quyển?`, a + b, { explain: `${a} + ${b} = ${a + b} (quyển).` }); },
      (lv) => { const a = rnd(300, 900), b = rnd(100, a - 50); return num(`Một cửa hàng có ${a} kg gạo, đã bán ${b} kg. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam gạo?`, a - b, { explain: `${a} − ${b} = ${a - b} (kg).` }); },
      (lv) => { const a = rnd(200, 600), d = rnd(50, 300); return num(`Đàn gà có ${a} con, đàn vịt nhiều hơn đàn gà ${d} con. Hỏi đàn vịt có bao nhiêu con?`, a + d, { explain: `Nhiều hơn thì làm phép cộng: ${a} + ${d} = ${a + d} (con).` }); }
    ]
  });

  T.push({
    id: 'c3', chu: 'Ôn tập và bổ sung', name: 'Tìm số hạng, số bị trừ, số trừ', sgk: 'Bài 3 · trang 11',
    gens: [
      (lv) => { const b = rnd(lv === 1 ? 10 : 100, 400), s = rnd(b + 20, 999); return num(`Tìm số hạng chưa biết: ? + ${b} = ${s}`, s - b, { explain: `Muốn tìm số hạng chưa biết, lấy tổng trừ đi số hạng đã biết: ${s} − ${b} = ${s - b}.` }); },
      (lv) => { const a = rnd(10, 400), s = rnd(a + 20, 999); return num(`Tìm số hạng chưa biết: ${a} + ? = ${s}`, s - a, { explain: `Lấy tổng trừ số hạng đã biết: ${s} − ${a} = ${s - a}.` }); },
      (lv) => { const b = rnd(10, 400), h = rnd(10, 999 - b); return num(`Tìm số bị trừ: ? − ${b} = ${h}`, b + h, { explain: `Muốn tìm số bị trừ, lấy hiệu cộng với số trừ: ${h} + ${b} = ${b + h}.` }); },
      (lv) => { const a = rnd(100, 999), h = rnd(10, a - 10); return num(`Tìm số trừ: ${a} − ? = ${h}`, a - h, { explain: `Muốn tìm số trừ, lấy số bị trừ trừ đi hiệu: ${a} − ${h} = ${a - h}.` }); },
      (lv) => { const part = pick([['số hạng chưa biết', 'lấy tổng trừ đi số hạng đã biết'], ['số bị trừ', 'lấy hiệu cộng với số trừ'], ['số trừ', 'lấy số bị trừ trừ đi hiệu']]); return mc(`Muốn tìm ${part[0]}, ta làm thế nào?`, part[1], ['lấy tổng trừ đi số hạng đã biết', 'lấy hiệu cộng với số trừ', 'lấy số bị trừ trừ đi hiệu', 'lấy hai số cộng lại'].filter((x) => x !== part[1]), { explain: `Muốn tìm ${part[0]}, ta ${part[1]}.` }); },
      (lv) => { const total = rnd(300, 900), had = rnd(100, total - 50); return num(`Bác Tư có một số con vịt. Bác mua thêm ${total - had} con thì có tất cả ${total} con. Hỏi lúc đầu bác có bao nhiêu con vịt?`, had, { explain: `Số vịt lúc đầu là số hạng chưa biết: ${total} − ${total - had} = ${had} (con).` }); }
    ]
  });

  /* ---------- Bảng nhân, bảng chia ---------- */
  const tableTopic = (id, chu, name, sgk, tables) => ({
    id, chu, name, sgk,
    gens: [
      (lv) => { const a = pick(tables), b = rnd(lv === 1 ? 1 : 2, 10); return num(`${a} × ${b} = ?`, a * b, { explain: `Bảng nhân ${a}: ${a} × ${b} = ${a * b}.` }); },
      (lv) => { const a = pick(tables), b = rnd(1, 10); return num(`${a * b} : ${a} = ?`, b, { explain: `Vì ${a} × ${b} = ${a * b} nên ${a * b} : ${a} = ${b}.` }); },
      (lv) => { const a = pick(tables), b = rnd(2, 10); return num(`${b} × ${a} = ?`, a * b, { explain: `Đổi chỗ các thừa số thì tích không đổi: ${b} × ${a} = ${a} × ${b} = ${a * b}.` }); },
      (lv) => { const a = pick(tables), b = rnd(2, 10); const c = a * b; return mc(`Số nào điền vào chỗ trống: ${a} × ☐ = ${c}`, b, W(b, 2, 1), { explain: `${a} × ${b} = ${c}.` }); },
      (lv) => { const a = pick(tables), start = rnd(1, 4); const vals = Array.from({ length: 6 }, (_, i) => a * (start + i)); const mi = rnd(1, 4); return num(`Đếm thêm ${a}, tìm số còn thiếu: ${vals.map((v, i) => (i === mi ? '?' : v)).join(', ')}`, vals[mi], { explain: `Mỗi số hơn số trước ${a} đơn vị.` }); },
      (lv) => { const a = pick(tables), b = rnd(2, 9); const it = pick([['hộp bút', 'cái bút', 'cái'], ['đĩa', 'quả cam', 'quả'], ['bàn', 'bạn', 'bạn'], ['túi', 'viên bi', 'viên']]); return num(`Mỗi ${it[0]} có ${a} ${it[1]}. Hỏi ${b} ${it[0]} như thế có bao nhiêu ${it[1]}?`, a * b, { explain: `${a} × ${b} = ${a * b} (${it[2]}).` }); },
      (lv) => { const a = pick(tables), b = rnd(2, 9); const it = pick([['quyển vở', 'bạn', 'quyển'], ['cái kẹo', 'em bé', 'cái'], ['bông hoa', 'lọ', 'bông']]); return num(`Có ${a * b} ${it[0]} chia đều cho ${a} ${it[1]}. Hỏi mỗi ${it[1]} được mấy ${it[0]}?`, b, { explain: `${a * b} : ${a} = ${b} (${it[2]}).` }); },
      (lv) => { const a = pick(tables), b = rnd(2, 9), c = rnd(2, 9); const L = a * b, R = a * c; const s = L > R ? '>' : L < R ? '<' : '='; return mc(`Chọn dấu thích hợp: ${a} × ${b} ☐ ${a} × ${c}`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: `${a} × ${b} = ${L}, ${a} × ${c} = ${R}, nên ${L} ${s} ${R}.` }); }
    ]
  });
  T.push(tableTopic('c4', 'Ôn tập và bổ sung', 'Bảng nhân, bảng chia 2, 3, 4, 5', 'Bài 4, 5, 6 · trang 14–19', [2, 3, 4, 5]));
  T.push(tableTopic('c5', 'Bảng nhân, bảng chia', 'Bảng nhân, bảng chia 6 và 7', 'Bài 9, 10 · trang 28–31', [6, 7]));
  T.push(tableTopic('c6', 'Bảng nhân, bảng chia', 'Bảng nhân, bảng chia 8 và 9', 'Bài 11, 12 · trang 33–36', [8, 9]));

  T.push({
    id: 'c7', chu: 'Bảng nhân, bảng chia', name: 'Tìm thừa số, số bị chia, số chia', sgk: 'Bài 13 · trang 39',
    gens: [
      (lv) => { const a = rnd(2, 9), b = rnd(2, 10); return num(`Tìm thừa số: ? × ${a} = ${a * b}`, b, { explain: `Muốn tìm một thừa số, lấy tích chia cho thừa số kia: ${a * b} : ${a} = ${b}.` }); },
      (lv) => { const a = rnd(2, 9), b = rnd(2, 10); return num(`Tìm số bị chia: ? : ${a} = ${b}`, a * b, { explain: `Muốn tìm số bị chia, lấy thương nhân với số chia: ${b} × ${a} = ${a * b}.` }); },
      (lv) => { const a = rnd(2, 9), b = rnd(2, 10); return num(`Tìm số chia: ${a * b} : ? = ${b}`, a, { explain: `Muốn tìm số chia, lấy số bị chia chia cho thương: ${a * b} : ${b} = ${a}.` }); },
      (lv) => { const a = rnd(2, 9), b = rnd(2, 9); const part = pick([['thừa số', a], ['tích', a * b]]); return mc(`Trong phép nhân ${a} × ${b} = ${a * b}, số ${part[1]} gọi là gì?`, part[0], ['thừa số', 'tích', 'thương', 'số chia'].filter((x) => x !== part[0]), { explain: 'Thừa số × Thừa số = Tích.' }); },
      (lv) => { const a = rnd(2, 9), b = rnd(2, 9); const part = pick([['số bị chia', a * b], ['số chia', a], ['thương', b]]); if (a === b && part[0] !== 'số bị chia') return mc(`Trong phép chia ${a * b} : ${a} = ${b}, số ${a * b} gọi là gì?`, 'số bị chia', ['số chia', 'thương', 'tích'], { explain: 'Số bị chia : Số chia = Thương.' }); return mc(`Trong phép chia ${a * b} : ${a} = ${b}, số ${part[1]} gọi là gì?`, part[0], ['số bị chia', 'số chia', 'thương', 'tích'].filter((x) => x !== part[0]), { explain: 'Số bị chia : Số chia = Thương.' }); },
      (lv) => { const a = rnd(3, 9), b = rnd(3, 9); return num(`Có ${a * b} cái bánh xếp đều vào các hộp, mỗi hộp ${a} cái. Hỏi xếp được mấy hộp?`, b, { explain: `${a * b} : ${a} = ${b} (hộp).` }); }
    ]
  });

  const FR = (n) => `1/${n}`;
  T.push({
    id: 'c8', chu: 'Bảng nhân, bảng chia', name: 'Một phần mấy', sgk: 'Bài 14 · trang 42',
    gens: [
      (lv) => { const n = rnd(2, 9); return mc('Đã tô màu một phần mấy của hình?', FR(n), [2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== n).sort(() => Math.random() - 0.5).slice(0, 3).map(FR), { visual: SVG.parts(n), explain: `Hình được chia thành ${n} phần bằng nhau, tô màu 1 phần, tức là ${FR(n)} (một phần ${['', '', 'hai', 'ba', 'tư', 'năm', 'sáu', 'bảy', 'tám', 'chín'][n]}).` }); },
      (lv) => { const n = pick([2, 3, 4, 5, 6, 8]); return mc('Đã tô màu một phần mấy của hình tròn?', FR(n), [2, 3, 4, 5, 6, 8].filter((x) => x !== n).slice(0, 3).map(FR), { visual: SVG.pie(n), explain: `Hình tròn được chia thành ${n} phần bằng nhau, tô màu 1 phần: ${FR(n)}.` }); },
      (lv) => { const n = rnd(2, 9), k = rnd(2, 9); return num(`${FR(n)} của ${n * k} là bao nhiêu?`, k, { explain: `Muốn tìm ${FR(n)} của một số, lấy số đó chia cho ${n}: ${n * k} : ${n} = ${k}.` }); },
      (lv) => { const n = pick([2, 3, 4, 5, 6]), k = rnd(2, 9); const it = pick([['quả táo', 'quả'], ['bạn', 'bạn'], ['bông hoa', 'bông'], ['viên bi', 'viên']]); return num(`Có ${n * k} ${it[0]}, ${it[0] === 'bạn' ? 'trong đó ' : ''}${FR(n)} số ${it[0]} ${it[0] === 'bạn' ? 'là bạn nữ' : 'màu đỏ'}. Hỏi có mấy ${it[0]} ${it[0] === 'bạn' ? 'nữ' : 'màu đỏ'}?`, k, { explain: `${n * k} : ${n} = ${k} (${it[1]}).` }); },
      (lv) => { const n = pick([3, 4, 5]); const eq = Math.random() < 0.5; return mc(`Hình bên được chia thành ${n} phần. Phần tô màu có phải là ${FR(n)} của hình không?`, eq ? 'Có, vì các phần bằng nhau' : 'Không, vì các phần không bằng nhau', ['Có, vì các phần bằng nhau', 'Không, vì các phần không bằng nhau'], { keepOrder: ['Có, vì các phần bằng nhau', 'Không, vì các phần không bằng nhau'], visual: SVG.parts(n, 1, !eq), explain: `Chỉ khi hình được chia thành ${n} phần BẰNG NHAU thì một phần mới là ${FR(n)} của hình.` }); }
    ]
  });

  /* ---------- Hình phẳng, hình khối ---------- */
  T.push({
    id: 'c9', chu: 'Làm quen với hình phẳng, hình khối', name: 'Trung điểm. Hình tròn. Góc vuông', sgk: 'Bài 16, 17, 18 · trang 49–55',
    gens: [
      (lv) => { const h = rnd(2, 9); return num(`M là trung điểm của đoạn thẳng AB dài ${2 * h} cm. Đoạn thẳng AM dài bao nhiêu xăng-ti-mét?`, h, { explain: `Trung điểm chia đoạn thẳng thành hai phần dài bằng nhau: ${2 * h} : 2 = ${h} (cm).` }); },
      (lv) => { const h = rnd(2, 9); const eq = Math.random() < 0.5; const mb = eq ? h : h + pick([1, 2, -1]); return mc('M có phải là trung điểm của đoạn thẳng AB không?', eq ? 'Có' : 'Không', ['Có', 'Không'], { keepOrder: ['Có', 'Không'], visual: SVG.segment(h, mb), explain: eq ? `M nằm giữa A và B, AM = MB = ${h} cm nên M là trung điểm của AB.` : `AM = ${h} cm, MB = ${mb} cm, hai đoạn không bằng nhau nên M không phải trung điểm.` }); },
      (lv) => { const q = pick([['Điểm O gọi là gì của hình tròn?', 'Tâm', ['Bán kính', 'Đường kính', 'Trung điểm của OA']], ['Đoạn thẳng OA là gì của hình tròn?', 'Bán kính', ['Đường kính', 'Tâm', 'Cạnh']], ['Đoạn thẳng MN là gì của hình tròn?', 'Đường kính', ['Bán kính', 'Tâm', 'Cạnh']], ['O là gì của đoạn thẳng MN?', 'Trung điểm', ['Một đầu mút', 'Bán kính', 'Đường kính']]]); return mc(q[0], q[1], q[2], { visual: SVG.circle(), explain: 'O là tâm. OA là bán kính. MN đi qua tâm O, là đường kính; O là trung điểm của MN.' }); },
      (lv) => { const r = rnd(2, 9); return Math.random() < 0.5 ? num(`Hình tròn có bán kính ${r} cm. Đường kính dài bao nhiêu xăng-ti-mét?`, 2 * r, { explain: `Đường kính dài gấp 2 lần bán kính: ${r} × 2 = ${2 * r} (cm).` }) : num(`Hình tròn có đường kính ${2 * r} cm. Bán kính dài bao nhiêu xăng-ti-mét?`, r, { explain: `Bán kính bằng một nửa đường kính: ${2 * r} : 2 = ${r} (cm).` }); },
      (lv) => { const deg = pick([90, 90, 45, 60, 120, 135]); return mc('Góc đỉnh O dưới đây là góc vuông hay góc không vuông?', deg === 90 ? 'Góc vuông' : 'Góc không vuông', ['Góc vuông', 'Góc không vuông'], { keepOrder: ['Góc vuông', 'Góc không vuông'], visual: SVG.angle(deg), explain: deg === 90 ? 'Đặt ê-ke vào góc, hai cạnh trùng hai cạnh ê-ke: đây là góc vuông.' : 'Dùng ê-ke kiểm tra, hai cạnh không trùng khít với góc vuông của ê-ke.' }); },
      (lv) => mc('Dụng cụ nào dùng để kiểm tra góc vuông?', 'Ê-ke', ['Com-pa', 'Thước dây', 'Cân đĩa'], { explain: 'Ê-ke dùng để kiểm tra và vẽ góc vuông. Com-pa dùng để vẽ hình tròn.' }),
      (lv) => mc('Dụng cụ nào dùng để vẽ hình tròn?', 'Com-pa', ['Ê-ke', 'Thước kẻ', 'Bút chì màu'], { explain: 'Com-pa dùng để vẽ hình tròn.' })
    ]
  });

  T.push({
    id: 'c10', chu: 'Làm quen với hình phẳng, hình khối', name: 'Tam giác, tứ giác, hình chữ nhật, hình vuông, khối hộp', sgk: 'Bài 19, 21 · trang 56, 63',
    gens: [
      (lv) => { const q = pick([['Hình tam giác có mấy cạnh?', 3], ['Hình tam giác có mấy đỉnh?', 3], ['Hình tứ giác có mấy cạnh?', 4], ['Hình tứ giác có mấy góc?', 4], ['Hình chữ nhật có mấy góc vuông?', 4], ['Hình vuông có mấy cạnh bằng nhau?', 4]]); return num(q[0], q[1], { explain: q[0].startsWith('Hình tam giác') ? 'Hình tam giác có 3 cạnh, 3 đỉnh, 3 góc.' : q[0].startsWith('Hình tứ giác') ? 'Hình tứ giác có 4 cạnh, 4 đỉnh, 4 góc.' : q[0].startsWith('Hình chữ nhật') ? 'Hình chữ nhật có 4 góc vuông; hai cạnh dài bằng nhau, hai cạnh ngắn bằng nhau.' : 'Hình vuông có 4 góc vuông và 4 cạnh dài bằng nhau.' }); },
      (lv) => { const q = pick([['Khối lập phương có mấy mặt?', 6], ['Khối lập phương có mấy đỉnh?', 8], ['Khối lập phương có mấy cạnh?', 12], ['Khối hộp chữ nhật có mấy mặt?', 6], ['Khối hộp chữ nhật có mấy đỉnh?', 8], ['Khối hộp chữ nhật có mấy cạnh?', 12]]); return num(q[0], q[1], { explain: 'Khối lập phương và khối hộp chữ nhật đều có 6 mặt, 8 đỉnh, 12 cạnh.' }); },
      (lv) => mc('Hình nào có 4 góc vuông và 4 cạnh bằng nhau?', 'Hình vuông', ['Hình chữ nhật', 'Hình tam giác', 'Hình tròn'], { explain: 'Hình vuông có 4 góc vuông, 4 cạnh dài bằng nhau.' }),
      (lv) => mc('Hình chữ nhật có đặc điểm nào?', '4 góc vuông, 2 cạnh dài bằng nhau, 2 cạnh ngắn bằng nhau', ['4 cạnh bằng nhau, không có góc vuông', '3 cạnh, 3 góc', 'Không có cạnh nào'], { explain: 'Hình chữ nhật có 4 góc vuông, hai chiều dài bằng nhau và hai chiều rộng bằng nhau.' }),
      (lv) => mc('Mỗi mặt của khối lập phương là hình gì?', 'Hình vuông', ['Hình tam giác', 'Hình tròn', 'Hình chữ nhật không vuông'], { explain: 'Khối lập phương có 6 mặt đều là hình vuông bằng nhau.' }),
      (lv) => { const o = pick([['con xúc xắc', 'Khối lập phương'], ['hộp sữa giấy', 'Khối hộp chữ nhật'], ['viên đá rubik', 'Khối lập phương'], ['bao diêm', 'Khối hộp chữ nhật'], ['tủ lạnh', 'Khối hộp chữ nhật']]); return mc(`Đồ vật “${o[0]}” có dạng khối gì?`, o[1], ['Khối lập phương', 'Khối hộp chữ nhật', 'Khối cầu', 'Khối trụ'].filter((x) => x !== o[1]), { explain: `${o[0][0].toUpperCase() + o[0].slice(1)} có dạng ${o[1].toLowerCase()}.` }); },
      (lv) => { const a = rnd(2, 9); return num(`Hình vuông có cạnh ${a} cm. Tổng độ dài 4 cạnh là bao nhiêu xăng-ti-mét?`, 4 * a, { explain: `${a} × 4 = ${4 * a} (cm).` }); }
    ]
  });

  /* ---------- Nhân, chia trong phạm vi 100 ---------- */
  T.push({
    id: 'c11', chu: 'Phép nhân, phép chia trong phạm vi 100', name: 'Nhân số có hai chữ số với số có một chữ số. Gấp lên', sgk: 'Bài 23, 24 · trang 67–71',
    gens: [
      (lv) => { const b = rnd(2, lv === 1 ? 4 : 9), a = lv === 1 ? rnd(1, Math.floor(9 / b)) * 10 + rnd(1, Math.floor(9 / b)) : rnd(11, Math.floor(99 / b)); return num(`${a} × ${b} = ?`, a * b, { explain: `Nhân đơn vị trước rồi đến chục: ${a} × ${b} = ${a * b}.` }); },
      (lv) => { const b = rnd(2, 9), a = rnd(11, Math.floor(99 / b) > 11 ? Math.floor(99 / b) : 12); return num('Đặt tính rồi tính:', a * b, { visual: column(a, '×', b), explain: `${a} × ${b} = ${a * b}.` }); },
      (lv) => { const a = rnd(3, 12), k = rnd(2, 6); return num(`Gấp ${a} lên ${k} lần được bao nhiêu?`, a * k, { explain: `Muốn gấp một số lên nhiều lần, ta nhân số đó với số lần: ${a} × ${k} = ${a * k}.` }); },
      (lv) => { const a = rnd(4, 15), k = rnd(2, 5); const [x, y] = two(); return num(`${x} có ${a} nhãn vở. Số nhãn vở của ${y} gấp ${k} lần số nhãn vở của ${x}. Hỏi ${y} có bao nhiêu nhãn vở?`, a * k, { explain: `${a} × ${k} = ${a * k} (nhãn vở).` }); },
      (lv) => { const b = rnd(2, 6); return num(`Mỗi tuần lễ có 7 ngày. Hỏi ${b} tuần lễ có bao nhiêu ngày?`, 7 * b, { explain: `7 × ${b} = ${7 * b} (ngày).` }); },
      (lv) => { const a = rnd(5, 20), k = rnd(2, 4); return mc(`Gấp ${a} lên ${k} lần và thêm ${k} đơn vị vào ${a} khác nhau thế nào?`, `${a * k} và ${a + k}`, [`${a + k} và ${a * k}`, `${a * k} và ${a * k}`, `${a + k} và ${a + k}`], { explain: `Gấp lên ${k} lần: ${a} × ${k} = ${a * k}. Thêm ${k} đơn vị: ${a} + ${k} = ${a + k}.` }); }
    ]
  });

  T.push({
    id: 'c12', chu: 'Phép nhân, phép chia trong phạm vi 100', name: 'Chia hết, chia có dư. Chia số có hai chữ số. Giảm đi', sgk: 'Bài 25, 26, 27 · trang 72–80',
    gens: [
      (lv) => { const b = rnd(2, 9), q = rnd(2, 9), r = rnd(1, b - 1); return num(`${b * q + r} : ${b} = ${q} (dư ?). Số dư là bao nhiêu?`, r, { explain: `${b} × ${q} = ${b * q}, ${b * q + r} − ${b * q} = ${r}. Số dư luôn bé hơn số chia.` }); },
      (lv) => { const b = rnd(2, 9), q = rnd(2, 9), r = rnd(1, b - 1); return num(`${b * q + r} : ${b} được thương là bao nhiêu (có dư)?`, q, { explain: `${b * q + r} : ${b} = ${q} (dư ${r}).` }); },
      (lv) => { const b = rnd(3, 9); return mc(`Trong phép chia cho ${b}, số dư lớn nhất có thể là:`, b - 1, [b, b + 1, b - 2 > 0 ? b - 2 : b + 2], { explain: `Số dư phải bé hơn số chia, nên lớn nhất là ${b - 1}.` }); },
      (lv) => { const b = rnd(2, 9), q = rnd(lv === 1 ? 10 : 11, Math.floor(99 / b)); return num(`${b * q} : ${b} = ?`, q, { explain: `Chia lần lượt từ hàng chục đến hàng đơn vị: ${b * q} : ${b} = ${q}.` }); },
      (lv) => { const k = rnd(2, 6), a = k * rnd(3, 15); return num(`Giảm ${a} đi ${k} lần được bao nhiêu?`, a / k, { explain: `Muốn giảm một số đi nhiều lần, ta chia số đó cho số lần: ${a} : ${k} = ${a / k}.` }); },
      (lv) => { const k = rnd(2, 5), a = k * rnd(4, 18); return num(`Mẹ có ${a} quả trứng. Sau khi làm bánh, số trứng của mẹ giảm đi ${k} lần. Hỏi mẹ còn lại bao nhiêu quả trứng?`, a / k, { explain: `${a} : ${k} = ${a / k} (quả).` }); },
      (lv) => { const b = rnd(3, 9), q = rnd(3, 9), r = rnd(1, b - 1), n = b * q + r; return num(`Có ${n} học sinh, mỗi xe chở ${b} bạn. Cần ít nhất bao nhiêu xe để chở hết các bạn?`, q + 1, { explain: `${n} : ${b} = ${q} (dư ${r}). ${q} xe chở ${b * q} bạn, còn ${r} bạn cần thêm 1 xe: ${q} + 1 = ${q + 1} (xe).` }); },
      (lv) => { const b = rnd(2, 9), n = rnd(10, 60); const ok = n % b === 0; return mc(`Phép chia ${n} : ${b} là phép chia hết hay chia có dư?`, ok ? 'Chia hết' : 'Chia có dư', ['Chia hết', 'Chia có dư'], { keepOrder: ['Chia hết', 'Chia có dư'], explain: ok ? `${n} : ${b} = ${n / b}, không dư.` : `${n} : ${b} = ${Math.floor(n / b)} (dư ${n % b}).` }); }
    ]
  });

  T.push({
    id: 'c13', chu: 'Phép nhân, phép chia trong phạm vi 100', name: 'Bài toán giải bằng hai bước tính', sgk: 'Bài 28 · trang 81',
    gens: [
      (lv) => { const a = rnd(20, 60), d = rnd(5, 20); return num(`Thùng thứ nhất có ${a} lít dầu, thùng thứ hai có nhiều hơn thùng thứ nhất ${d} lít. Hỏi cả hai thùng có bao nhiêu lít dầu?`, a + a + d, { explain: `Thùng thứ hai: ${a} + ${d} = ${a + d} (l). Cả hai thùng: ${a} + ${a + d} = ${2 * a + d} (l).` }); },
      (lv) => { const a = rnd(30, 80), d = rnd(5, a - 10); return num(`Ngăn trên có ${a} quyển sách, ngăn dưới ít hơn ngăn trên ${d} quyển. Hỏi cả hai ngăn có bao nhiêu quyển sách?`, a + a - d, { explain: `Ngăn dưới: ${a} − ${d} = ${a - d} (quyển). Cả hai ngăn: ${a} + ${a - d} = ${2 * a - d} (quyển).` }); },
      (lv) => { const a = rnd(4, 15), k = rnd(2, 5); return num(`Hà có ${a} bông hoa, Mai có số hoa gấp ${k} lần của Hà. Hỏi cả hai bạn có bao nhiêu bông hoa?`, a + a * k, { explain: `Mai có: ${a} × ${k} = ${a * k} (bông). Cả hai: ${a} + ${a * k} = ${a + a * k} (bông).` }); },
      (lv) => { const b = rnd(3, 6), c = rnd(4, 9), m = rnd(2, 15); return num(`Có ${b} hộp bút, mỗi hộp ${c} cái. Cô cho thêm ${m} cái. Hỏi có tất cả bao nhiêu cái bút?`, b * c + m, { explain: `${b} hộp có: ${c} × ${b} = ${b * c} (cái). Tất cả: ${b * c} + ${m} = ${b * c + m} (cái).` }); },
      (lv) => { const k = rnd(2, 5), q = rnd(5, 15), used = rnd(1, q - 1); return num(`Một cửa hàng có ${k * q} kg đường, chia đều vào ${k} bao. Người ta bán ${used} kg ở một bao. Hỏi bao đó còn lại bao nhiêu ki-lô-gam đường?`, q - used, { explain: `Mỗi bao: ${k * q} : ${k} = ${q} (kg). Còn lại: ${q} − ${used} = ${q - used} (kg).` }); },
      (lv) => { const a = rnd(40, 90), b = rnd(10, a - 20), c = rnd(5, a - b - 1); return num(`Trên xe buýt có ${a} người. Đến bến thứ nhất có ${b} người xuống, bến thứ hai có ${c} người xuống. Hỏi trên xe còn bao nhiêu người?`, a - b - c, { explain: `${a} − ${b} = ${a - b}; ${a - b} − ${c} = ${a - b - c} (người).` }); }
    ]
  });

  /* ---------- Đơn vị đo ---------- */
  T.push({
    id: 'c14', chu: 'Đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ', name: 'Mi-li-mét, gam, mi-li-lít, nhiệt độ', sgk: 'Bài 30–35 · trang 85–96',
    gens: [
      (lv) => { const c = rnd(1, 9); return num(`${c} cm = ? mm`, c * 10, { explain: `1 cm = 10 mm nên ${c} cm = ${c * 10} mm.` }); },
      (lv) => { const c = rnd(1, 9), m = rnd(1, 9); return num(`${c} cm ${m} mm = ? mm`, c * 10 + m, { explain: `${c} cm = ${c * 10} mm; ${c * 10} + ${m} = ${c * 10 + m} (mm).` }); },
      (lv) => { const q = pick([['1 m = ? mm', '1 000 mm', ['100 mm', '10 mm', '10 000 mm']], ['1 kg = ? g', '1 000 g', ['100 g', '10 g', '500 g']], ['1 l = ? ml', '1 000 ml', ['100 ml', '10 ml', '500 ml']], ['1 cm = ? mm', '10 mm', ['100 mm', '1 mm', '1 000 mm']]]); return mc(q[0], q[1], q[2], { explain: `${q[0].replace('?', q[1].split(' ').slice(0, -1).join(' '))}.` }); },
      (lv) => { const a = rnd(1, 9) * 50, b = rnd(1, 8) * 50; return num(`${a} g + ${b} g = ? g`, a + b, { explain: `${a} + ${b} = ${a + b} (g).` }); },
      (lv) => { const a = rnd(3, 9) * 100, b = rnd(1, a / 100 - 1) * 100; return num(`Chai nước có ${a} ml. Bạn Nam rót ra ${b} ml. Hỏi chai còn lại bao nhiêu mi-li-lít nước?`, a - b, { explain: `${a} − ${b} = ${a - b} (ml).` }); },
      (lv) => { const n = rnd(2, 4), w = rnd(1, 4) * 50; return num(`Mỗi gói kẹo nặng ${w} g. Hỏi ${n} gói như thế nặng bao nhiêu gam?`, n * w, { explain: `${w} × ${n} = ${n * w} (g).` }); },
      (lv) => { const t = rnd(2, 9) * 5; return num('Nhiệt kế chỉ bao nhiêu độ C?', t, { visual: SVG.thermo(t), explain: `Mực chất lỏng màu đỏ dừng ở vạch ${t}, nhiệt kế chỉ ${t} °C.` }); },
      (lv) => { const o = pick([['Nhiệt độ của nước đá đang tan khoảng', '0 °C', ['37 °C', '100 °C', '25 °C']], ['Nhiệt độ cơ thể người khỏe mạnh khoảng', '37 °C', ['0 °C', '100 °C', '20 °C']], ['Nước sôi ở khoảng', '100 °C', ['37 °C', '0 °C', '50 °C']]]); return mc(o[0] + ':', o[1], o[2], { explain: `${o[0]} ${o[1]}.` }); },
      (lv) => { const o = pick([['Độ dày của quyển vở khoảng', 'mm', ['m', 'kg', 'l']], ['Một quả trứng gà nặng khoảng 50', 'g', ['kg', 'ml', 'mm']], ['Một thìa thuốc nước khoảng 5', 'ml', ['l', 'g', 'cm']], ['Con kiến dài khoảng 3', 'mm', ['cm', 'm', 'g']]]); return mc(`Chọn đơn vị thích hợp: ${o[0]} ...`, o[1], o[2], { explain: `${o[0]} ${o[1]}.` }); },
      (lv) => { const a = rnd(2, 9) * 10 + rnd(1, 9), b = rnd(1, 9) * 10; const s = a > b ? '>' : a < b ? '<' : '='; return mc(`Chọn dấu thích hợp: ${a} mm ☐ ${b / 10} cm`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: `${b / 10} cm = ${b} mm, nên ${a} mm ${s} ${b / 10} cm.` }); }
    ]
  });

  /* ---------- Nhân, chia trong phạm vi 1 000 ---------- */
  T.push({
    id: 'c15', chu: 'Phép nhân, phép chia trong phạm vi 1 000', name: 'Nhân, chia số có ba chữ số với số có một chữ số', sgk: 'Bài 36, 37 · trang 97–103',
    gens: [
      (lv) => { const b = rnd(2, lv === 1 ? 3 : 9), a = rnd(100, Math.floor(999 / b)); return num(`${a} × ${b} = ?`, a * b, { explain: `Nhân lần lượt từ phải sang trái: ${a} × ${b} = ${a * b}.` }); },
      (lv) => { const b = rnd(2, 6), a = rnd(101, Math.floor(999 / b)); return num('Đặt tính rồi tính:', a * b, { visual: column(a, '×', b), explain: `${a} × ${b} = ${a * b}.` }); },
      (lv) => { const b = rnd(2, 9), q = rnd(Math.ceil(100 / b) > 11 ? Math.ceil(100 / b) : 12, Math.floor(999 / b)); return num(`${b * q} : ${b} = ?`, q, { explain: `Chia lần lượt từ trái sang phải: ${b * q} : ${b} = ${q}.` }); },
      (lv) => { const b = rnd(3, 9), q = rnd(Math.ceil(100 / b), Math.floor(990 / b)), r = rnd(1, b - 1); return num(`${b * q + r} : ${b} = ${q} (dư ?). Điền số dư.`, r, { explain: `${b} × ${q} = ${b * q}; ${b * q + r} − ${b * q} = ${r}.` }); },
      (lv) => { const b = rnd(2, 5), a = rnd(100, Math.floor(999 / b)); return num(`Mỗi chuyến xe chở ${a} kg hàng. Hỏi ${b} chuyến như thế chở được bao nhiêu ki-lô-gam hàng?`, a * b, { explain: `${a} × ${b} = ${a * b} (kg).` }); },
      (lv) => { const b = rnd(2, 8), q = rnd(20, Math.floor(999 / b)); return num(`Có ${b * q} quyển vở chia đều cho ${b} lớp. Hỏi mỗi lớp được bao nhiêu quyển vở?`, q, { explain: `${b * q} : ${b} = ${q} (quyển).` }); },
      (lv) => { const b = rnd(2, 9), q = rnd(2, Math.floor(99 / b)) * 10; return num(`Tính nhẩm: ${b * q} : ${b} = ?`, q, { explain: `${b * q} : ${b} = ${q}.` }); }
    ]
  });

  T.push({
    id: 'c16', chu: 'Phép nhân, phép chia trong phạm vi 1 000', name: 'Biểu thức số. Tính giá trị biểu thức', sgk: 'Bài 38 · trang 104',
    gens: [
      (lv) => { const a = rnd(100, 500), b = rnd(10, 300), c = rnd(10, Math.min(a + b - 1, 300)); return num(`Tính giá trị biểu thức: ${a} + ${b} − ${c}`, a + b - c, { explain: `Chỉ có cộng, trừ: tính từ trái sang phải. ${a} + ${b} = ${a + b}; ${a + b} − ${c} = ${a + b - c}.` }); },
      (lv) => { const a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 9); const tt = Math.random() < 0.5; return tt ? num(`Tính giá trị biểu thức: ${a * b} : ${a} × ${c}`, b * c, { explain: `Chỉ có nhân, chia: tính từ trái sang phải. ${a * b} : ${a} = ${b}; ${b} × ${c} = ${b * c}.` }) : num(`Tính giá trị biểu thức: ${a} × ${b} : ${b}`, a, { explain: `${a} × ${b} = ${a * b}; ${a * b} : ${b} = ${a}.` }); },
      (lv) => { const a = rnd(10, 200), b = rnd(2, 9), c = rnd(2, 9); return num(`Tính giá trị biểu thức: ${a} + ${b} × ${c}`, a + b * c, { explain: `Nhân, chia trước; cộng, trừ sau. ${b} × ${c} = ${b * c}; ${a} + ${b * c} = ${a + b * c}.` }); },
      (lv) => { const b = rnd(2, 9), c = rnd(2, 9), a = b * c + rnd(5, 200); return num(`Tính giá trị biểu thức: ${a} − ${b * c} : ${b}`, a - c, { explain: `Chia trước, trừ sau. ${b * c} : ${b} = ${c}; ${a} − ${c} = ${a - c}.` }); },
      (lv) => { const a = rnd(5, 40), b = rnd(5, 40), c = rnd(2, 9); return num(`Tính giá trị biểu thức: (${a} + ${b}) × ${c}`, (a + b) * c, { explain: `Trong ngoặc trước. ${a} + ${b} = ${a + b}; ${a + b} × ${c} = ${(a + b) * c}.` }); },
      (lv) => { const c = rnd(2, 9), q = rnd(5, 60), b = rnd(1, 100), a = c * q + b; return num(`Tính giá trị biểu thức: (${a} − ${b}) : ${c}`, q, { explain: `Trong ngoặc trước. ${a} − ${b} = ${a - b}; ${a - b} : ${c} = ${q}.` }); },
      (lv) => { const a = rnd(5, 30), b = rnd(2, 9), c = rnd(2, 9); const v1 = a + b * c, v2 = (a + b) * c; return mc(`Biểu thức ${a} + ${b} × ${c} có giá trị là:`, v1, [v2, a * c + b, v1 + 10].filter((x) => x !== v1), { explain: `Nhân trước: ${b} × ${c} = ${b * c}; ${a} + ${b * c} = ${v1}. Nếu cộng trước sẽ ra ${v2} là sai.` }); },
      (lv) => { const a = rnd(2, 9), b = rnd(2, 9), x = rnd(10, 90); const L = x + a * b, R = (x + a) * b; const s = L > R ? '>' : L < R ? '<' : '='; return mc(`Chọn dấu thích hợp: ${x} + ${a} × ${b} ☐ (${x} + ${a}) × ${b}`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: `${x} + ${a} × ${b} = ${L}; (${x} + ${a}) × ${b} = ${R}.` }); }
    ]
  });

  T.push({
    id: 'c17', chu: 'Phép nhân, phép chia trong phạm vi 1 000', name: 'So sánh số lớn gấp mấy lần số bé', sgk: 'Bài 39 · trang 109',
    gens: [
      (lv) => { const b = rnd(2, 12), k = rnd(2, 9); return num(`Số ${b * k} gấp mấy lần số ${b}?`, k, { explain: `Muốn biết số lớn gấp mấy lần số bé, ta lấy số lớn chia cho số bé: ${b * k} : ${b} = ${k} (lần).` }); },
      (lv) => { const b = rnd(2, 9), k = rnd(2, 6); return num(`Con gà cân nặng ${b} kg, con lợn cân nặng ${b * k} kg. Hỏi con lợn nặng gấp mấy lần con gà?`, k, { explain: `${b * k} : ${b} = ${k} (lần).` }); },
      (lv) => { const b = rnd(4, 12), k = rnd(2, 5); const [x, y] = two(); return num(`${x} ${b} tuổi, bố ${x} ${b * k} tuổi. Hỏi tuổi bố gấp mấy lần tuổi ${x}?`, k, { explain: `${b * k} : ${b} = ${k} (lần).` }); },
      (lv) => { const b = rnd(2, 9), k = rnd(2, 9); return mc(`Muốn biết ${b * k} gấp mấy lần ${b}, ta làm phép tính nào?`, `${b * k} : ${b}`, [`${b * k} − ${b}`, `${b * k} × ${b}`, `${b * k} + ${b}`], { explain: `Lấy số lớn chia cho số bé: ${b * k} : ${b} = ${k}.` }); },
      (lv) => { const b = rnd(2, 9), k = rnd(2, 9); return mc(`Số ${b * k} so với số ${b}:`, `gấp ${k} lần`, [`hơn ${k} đơn vị`, `gấp ${k + 1} lần`, `kém ${k} lần`], { explain: `${b * k} : ${b} = ${k}, vậy ${b * k} gấp ${k} lần ${b}.` }); }
    ]
  });

  /* ---------- Ôn tập học kì 1 (bài nâng cao, trộn nhiều dạng) ---------- */
  T.push({
    id: 'c18', chu: 'Ôn tập học kì 1', name: 'Ôn tập tổng hợp (bài nâng cao)', sgk: 'Bài 41–44 · trang 113–120',
    gens: [
      (lv) => { const k = rnd(2, 5), x = rnd(10, 150), s = x * k; return num(`Tìm số, biết số đó nhân với ${k} rồi cộng 25 thì được ${s + 25}.`, x, { explain: `Bỏ phần cộng: ${s + 25} − 25 = ${s}. Bỏ phần nhân: ${s} : ${k} = ${x}.` }); },
      (lv) => { const a = rnd(2, 9), b = rnd(2, 9); return num(`Hình chữ nhật có chiều dài ${a + b} cm, chiều rộng ${a} cm. Tổng độ dài các cạnh là bao nhiêu xăng-ti-mét?`, 2 * (a + b + a), { explain: `(${a + b} + ${a}) × 2 = ${2 * (2 * a + b)} (cm).` }) },
      (lv) => { const d = rnd(2, 9); return num(`Hôm nay là thứ Hai ngày ${d}. Thứ Hai tuần sau là ngày bao nhiêu?`, d + 7, { explain: `Một tuần có 7 ngày: ${d} + 7 = ${d + 7}.` }); },
      (lv) => { const t = rnd(1, 9); return num(`Số bé nhất có ba chữ số mà chữ số hàng trăm là ${t} là số nào?`, t * 100, { explain: `Hàng chục và hàng đơn vị đều là 0: ${t * 100}.` }); },
      (lv) => mc('Số lớn nhất có ba chữ số khác nhau là:', 987, [999, 789, 998], { explain: 'Chọn ba chữ số lớn nhất khác nhau 9, 8, 7 và xếp từ lớn đến bé: 987.' }),
      (lv) => { const n = rnd(2, 6), each = rnd(3, 9), extra = rnd(1, each - 1); return num(`Có ${n * each + extra} quả cam xếp vào các đĩa, mỗi đĩa ${each} quả. Hỏi xếp đầy được mấy đĩa và còn thừa mấy quả? (Điền số quả thừa)`, extra, { explain: `${n * each + extra} : ${each} = ${n} (dư ${extra}): đầy ${n} đĩa, thừa ${extra} quả.` }); },
      (lv) => { const a = rnd(2, 9), b = rnd(10, 99); const v = a * b; return num(`An nghĩ một số. Lấy số đó chia cho ${a} thì được ${b}. Số An nghĩ là số nào?`, v, { explain: `Số bị chia = thương × số chia: ${b} × ${a} = ${v}.` }); },
      (lv) => { const price = rnd(2, 9), n = rnd(2, 9); return num(`Mỗi quyển vở giá ${price} nghìn đồng. Mua ${n} quyển vở hết bao nhiêu nghìn đồng?`, price * n, { explain: `${price} × ${n} = ${price * n} (nghìn đồng).` }); },
      (lv) => { const a = rnd(100, 400), b = rnd(100, 400), s = a + b; return num(`Tổng của ${a} và ${b} có chữ số hàng chục là mấy?`, Math.floor(s / 10) % 10, { explain: `${a} + ${b} = ${s}. Chữ số hàng chục của ${s} là ${Math.floor(s / 10) % 10}.` }); }
    ]
  });

  g.TOAN3 = { topics: T, docSo };
})(window);
