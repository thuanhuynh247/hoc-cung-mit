/* Ngân hàng sinh đề Toán 4, học kì 1 – bám theo mục lục SGK Toán 4 tập một (Kết nối tri thức với cuộc sống).
   Câu hỏi tự soạn, số sinh ngẫu nhiên. Số lớn viết tách lớp bằng dấu cách như sách (36 515).
   Câu điền số cho phép tới 7 chữ số (digits: 7). Mã chủ đề: f1…f18. */
(function (g) {
  const { rnd, pick, shuffle, sample, mc, num, column } = g.U;
  const N = (q, a, x = {}) => num(q, a, Object.assign({ digits: 7 }, x));
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  /* Đọc số đến hàng trăm triệu */
  const DV = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  const doc2 = (r, afterH) => {
    if (r === 0) return '';
    if (r < 10) return (afterH ? 'linh ' : '') + DV[r];
    const c = Math.floor(r / 10), d = r % 10;
    const s = c === 1 ? 'mười' : DV[c] + ' mươi';
    if (d === 0) return s;
    if (d === 1 && c > 1) return s + ' mốt';
    if (d === 5) return s + ' lăm';
    return s + ' ' + DV[d];
  };
  const group = (gv, full) => { const h = Math.floor(gv / 100), r = gv % 100; if (!full && h === 0) return doc2(r, false); return (DV[h] + ' trăm ' + doc2(r, true)).trim(); };
  const docSo = (n) => {
    if (n === 0) return 'không';
    const parts = []; let first = true;
    for (const [gv, u] of [[Math.floor(n / 1e6), 'triệu'], [Math.floor(n / 1e3) % 1000, 'nghìn'], [n % 1000, '']]) {
      if (gv === 0) continue;
      parts.push(group(gv, !first) + (u ? ' ' + u : '')); first = false;
    }
    return parts.join(' ');
  };
  const HANG = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn', 'trăm nghìn', 'triệu', 'chục triệu', 'trăm triệu'];
  const digitAt = (n, p) => Math.floor(n / 10 ** p) % 10;
  /* Số gần giống n (đổi một chữ số, đảo hai chữ số) làm đáp án nhiễu */
  const near = (n, k = 3) => {
    const s = new Set(); const L = String(n).length; let guard = 0;
    while (s.size < k && guard++ < 80) {
      const p = rnd(0, L - 1), d = digitAt(n, p); let m;
      if (Math.random() < 0.5) m = n + ((d + rnd(1, 8)) % 10 - d) * 10 ** p;
      else { const q = rnd(0, L - 1), e = digitAt(n, q); m = n + (e - d) * 10 ** p + (d - e) * 10 ** q; }
      if (m !== n && m > 0 && String(m).length === L) s.add(m);
    }
    return [...s];
  };
  const big = (lo, hi) => rnd(lo, hi);
  const NAMES = ['An', 'Bình', 'Chi', 'Dũng', 'Hà', 'Khoa', 'Lan', 'Minh', 'Nam', 'Ngọc', 'Phúc', 'Quân', 'Tâm', 'Thảo', 'Việt', 'Mai'];
  const ROMAN = (n) => [['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1]].reduce((acc, [r, v]) => { while (n >= v) { acc += r; n -= v; } return acc; }, '');

  /* ---------- Hình vẽ ---------- */
  const SVG = {};
  const P = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  SVG.angle = (deg) => {
    const ox = deg > 100 ? 110 : 40, oy = 110, L = 90, r = deg * Math.PI / 180;
    const bx = ox + L * Math.cos(-r), by = oy + L * Math.sin(-r);
    let s = `<svg class="fig" viewBox="0 0 220 130" role="img" aria-label="Một góc"><line x1="${ox}" y1="${oy}" x2="${ox + L}" y2="${oy}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="${ox}" y1="${oy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`;
    if (deg === 90) s += `<path d="M${ox + 15} ${oy} L${ox + 15} ${oy - 15} L${ox} ${oy - 15}" fill="none" stroke="var(--accent)" stroke-width="2"/>`;
    else s += `<path d="M${P(ox + 20, oy)} A20 20 0 0 0 ${P(ox + 20 * Math.cos(-r), oy + 20 * Math.sin(-r))}" fill="none" stroke="var(--accent)" stroke-width="2"/>`;
    return s + `<circle cx="${ox}" cy="${oy}" r="3.5" fill="currentColor"/><text x="${ox - 6}" y="${oy + 18}" font-size="14" font-weight="700" fill="currentColor">O</text></svg>`;
  };
  /* Thước đo góc: một cạnh nằm trên vạch 0, cạnh kia chỉ vào số đo deg */
  SVG.protractor = (deg) => {
    const cx = 150, cy = 140, R = 115;
    let s = `<svg class="fig" viewBox="0 0 300 160" role="img" aria-label="Thước đo góc"><path d="M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy} Z" fill="var(--hi)" stroke="currentColor" stroke-width="2"/>`;
    for (let a = 0; a <= 180; a += 10) {
      const t = Math.PI - a * Math.PI / 180, c = Math.cos(t), sn = Math.sin(t);
      s += `<line x1="${(cx + R * c).toFixed(1)}" y1="${(cy - R * sn).toFixed(1)}" x2="${(cx + (R - 10) * c).toFixed(1)}" y2="${(cy - (R - 10) * sn).toFixed(1)}" stroke="currentColor"/>`;
      if (a % 30 === 0) s += `<text x="${(cx + (R - 22) * c).toFixed(1)}" y="${(cy - (R - 22) * sn + (a % 180 === 0 ? -6 : 4)).toFixed(1)}" text-anchor="middle" font-size="11" fill="currentColor">${a}</text>`;
    }
    const t = Math.PI - deg * Math.PI / 180;
    s += `<line x1="${cx}" y1="${cy}" x2="${cx - R - 8}" y2="${cy}" stroke="var(--accent)" stroke-width="3"/><line x1="${cx}" y1="${cy}" x2="${(cx + (R + 8) * Math.cos(t)).toFixed(1)}" y2="${(cy - (R + 8) * Math.sin(t)).toFixed(1)}" stroke="var(--accent)" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="4" fill="currentColor"/></svg>`;
    return s;
  };
  /* Hai đoạn thẳng AB, CD: kind = 'vuông góc' | 'song song' | 'cắt nhau' */
  SVG.lines = (kind) => {
    let a, b;
    if (kind === 'song song') { a = [[30, 40], [250, 40]]; b = [[50, 100], [270, 100]]; }
    else if (kind === 'vuông góc') { a = [[40, 80], [260, 80]]; b = [[150, 15], [150, 145]]; }
    else { a = [[40, 120], [260, 40]]; b = [[60, 30], [240, 140]]; }
    const lab = (pt, t, dx, dy) => `<text x="${pt[0] + dx}" y="${pt[1] + dy}" font-size="14" font-weight="700" fill="currentColor">${t}</text>`;
    return `<svg class="fig" viewBox="0 0 300 160" role="img" aria-label="Hai đường thẳng"><line x1="${a[0][0]}" y1="${a[0][1]}" x2="${a[1][0]}" y2="${a[1][1]}" stroke="currentColor" stroke-width="3"/><line x1="${b[0][0]}" y1="${b[0][1]}" x2="${b[1][0]}" y2="${b[1][1]}" stroke="var(--accent)" stroke-width="3"/>${kind === 'vuông góc' ? '<path d="M150 68 L162 68 L162 80" fill="none" stroke="var(--warm)" stroke-width="2"/>' : ''}${lab(a[0], 'A', -14, 5)}${lab(a[1], 'B', 6, 5)}${lab(b[0], 'C', -14, 5)}${lab(b[1], 'D', 6, 5)}</svg>`;
  };
  SVG.shape = (k) => {
    const pts = { 'Hình bình hành': '40,120 90,30 260,30 210,120', 'Hình thoi': '150,15 240,80 150,145 60,80', 'Hình chữ nhật': '40,30 260,30 260,120 40,120', 'Hình vuông': '95,25 205,25 205,135 95,135', 'Hình thang': '80,30 220,30 270,120 30,120' }[k];
    return `<svg class="fig" viewBox="0 0 300 160" role="img" aria-label="Một hình"><polygon points="${pts}" fill="var(--hi)" stroke="currentColor" stroke-width="3"/></svg>`;
  };

  const T = [];

  /* ---------- Chủ đề 1: Ôn tập và bổ sung ---------- */
  T.push({
    id: 'f1', chu: 'Ôn tập và bổ sung', name: 'Ôn tập các số đến 100 000', sgk: 'Bài 1 · trang 6',
    gens: [
      (lv) => { const n = big(10001, 99999); return mc(`Số “${docSo(n)}” viết là:`, fmt(n), near(n).map(fmt), { explain: `“${docSo(n)}” viết là ${fmt(n)}.` }); },
      (lv) => { const n = big(10001, 99999); return mc(`Số ${fmt(n)} đọc là:`, docSo(n), near(n).map(docSo), { explain: `${fmt(n)} đọc là “${docSo(n)}”.` }); },
      (lv) => { const n = big(10000, 99999); const p = rnd(0, 4); return N(`Chữ số hàng ${HANG[p]} của số ${fmt(n)} là chữ số nào?`, digitAt(n, p), { explain: `Đếm từ phải sang trái: đơn vị, chục, trăm, nghìn, chục nghìn. Chữ số hàng ${HANG[p]} là ${digitAt(n, p)}.` }); },
      (lv) => { const n = big(10000, 99999); const ds = String(n).split('').map(Number); const parts = ds.map((d, i) => d * 10 ** (4 - i)).filter((x) => x); return N(`${parts.map(fmt).join(' + ')} = ?`, n, { explain: `Ghép các hàng lại: ${fmt(n)}.` }); },
      (lv) => { const a = big(10000, 99999); let b = lv === 3 ? Math.floor(a / 1000) * 1000 + rnd(0, 999) : big(10000, 99999); if (Math.random() < 0.15) b = a; const s = a > b ? '>' : a < b ? '<' : '='; return mc(`Chọn dấu thích hợp: ${fmt(a)} ☐ ${fmt(b)}`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: `So sánh từ hàng cao nhất: ${fmt(a)} ${s} ${fmt(b)}.` }); },
      (lv) => { const n = big(10001, 99998); const after = Math.random() < 0.5; return mc(`Số liền ${after ? 'sau' : 'trước'} của ${fmt(n)} là:`, fmt(after ? n + 1 : n - 1), [fmt(after ? n - 1 : n + 1), fmt(after ? n + 10 : n - 10), fmt(n)], { explain: `Số liền ${after ? 'sau hơn' : 'trước kém'} ${fmt(n)} một đơn vị.` }); },
      (lv) => { const n = big(10000, 99999); const k = pick([10, 100, 1000, 10000]); const r = Math.round(n / k) * k; const nm = { 10: 'chục', 100: 'trăm', 1000: 'nghìn', 10000: 'chục nghìn' }[k]; return mc(`Làm tròn số ${fmt(n)} đến hàng ${nm} ta được:`, fmt(r), [Math.floor(n / k) * k, Math.ceil(n / k) * k, r + k, r - k].filter((x) => x !== r && x > 0).map(fmt), { explain: `Nhìn chữ số ngay sau hàng ${nm}: bé hơn 5 thì làm tròn xuống, từ 5 trở lên thì làm tròn lên. ${fmt(n)} → ${fmt(r)}.` }); }
    ]
  });

  T.push({
    id: 'f2', chu: 'Ôn tập và bổ sung', name: 'Ôn tập các phép tính trong phạm vi 100 000', sgk: 'Bài 2 · trang 9',
    gens: [
      (lv) => { const a = rnd(1, 8) * 1000, b = rnd(1, 9) * 1000; return N(`Tính nhẩm: ${fmt(a)} + ${fmt(b)} = ?`, a + b, { explain: `${a / 1000} nghìn + ${b / 1000} nghìn = ${(a + b) / 1000} nghìn.` }); },
      (lv) => { const a = rnd(10000, 60000), b = rnd(1000, 39999); return N('Đặt tính rồi tính:', a + b, { visual: column(a, '+', b), explain: `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}.` }); },
      (lv) => { const a = rnd(20000, 99999), b = rnd(1000, a - 1000); return N('Đặt tính rồi tính:', a - b, { visual: column(a, '−', b), explain: `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)}.` }); },
      (lv) => { const b = rnd(2, 9), a = rnd(1000, Math.floor(99999 / b)); return N('Đặt tính rồi tính:', a * b, { visual: column(a, '×', b), explain: `${fmt(a)} × ${b} = ${fmt(a * b)}.` }); },
      (lv) => { const b = rnd(2, 9), q = rnd(1000, Math.floor(99999 / b)); return N(`${fmt(b * q)} : ${b} = ?`, q, { explain: `Chia lần lượt từ trái sang phải: ${fmt(b * q)} : ${b} = ${fmt(q)}.` }); },
      (lv) => { const a = rnd(2, 9) * 1000, b = rnd(2, 5); return N(`Tính nhẩm: ${fmt(a)} × ${b} = ?`, a * b, { explain: `${a / 1000} nghìn × ${b} = ${(a * b) / 1000} nghìn.` }); },
      (lv) => { const a = rnd(30000, 90000), b = rnd(5000, 20000), c = rnd(1000, 9000); return N(`Một kho có ${fmt(a)} kg thóc. Ngày thứ nhất xuất ${fmt(b)} kg, ngày thứ hai xuất ${fmt(c)} kg. Hỏi kho còn lại bao nhiêu ki-lô-gam thóc?`, a - b - c, { explain: `${fmt(a)} − ${fmt(b)} − ${fmt(c)} = ${fmt(a - b - c)} (kg).` }); }
    ]
  });

  T.push({
    id: 'f3', chu: 'Ôn tập và bổ sung', name: 'Số chẵn, số lẻ', sgk: 'Bài 3 · trang 12',
    gens: [
      (lv) => { const n = big(10, lv === 1 ? 999 : 99999); return mc(`Số ${fmt(n)} là số chẵn hay số lẻ?`, n % 2 ? 'Số lẻ' : 'Số chẵn', ['Số chẵn', 'Số lẻ'], { keepOrder: ['Số chẵn', 'Số lẻ'], explain: `Chữ số hàng đơn vị là ${n % 10}, ${n % 2 ? 'không chia hết cho 2 nên là số lẻ' : 'chia hết cho 2 nên là số chẵn'}.` }); },
      (lv) => { const even = Math.random() < 0.5; const base = rnd(100, 9999) * 10; const ans = base + pick(even ? [0, 2, 4, 6, 8] : [1, 3, 5, 7, 9]); const wr = [1, 2, 3].map((i) => base + 10 * i + pick(even ? [1, 3, 5, 7, 9] : [0, 2, 4, 6, 8])); return mc(`Số nào là số ${even ? 'chẵn' : 'lẻ'}?`, fmt(ans), wr.map(fmt), { explain: `Số ${even ? 'chẵn có chữ số tận cùng là 0, 2, 4, 6, 8' : 'lẻ có chữ số tận cùng là 1, 3, 5, 7, 9'}.` }); },
      (lv) => { const n = big(100, 9998); const even = n % 2 === 0; return N(`Số ${even ? 'chẵn' : 'lẻ'} liền sau số ${fmt(n)} là số nào?`, n + 2, { explain: `Hai số ${even ? 'chẵn' : 'lẻ'} liên tiếp hơn kém nhau 2 đơn vị: ${fmt(n)} + 2 = ${fmt(n + 2)}.` }); },
      (lv) => { const a = rnd(1, 40) * 2, k = rnd(4, 15); const b = a + 2 * k; return N(`Từ ${a} đến ${b} có bao nhiêu số chẵn?`, k + 1, { explain: `Các số chẵn cách nhau 2: (${b} − ${a}) : 2 + 1 = ${k + 1} (số).` }); },
      (lv) => mc('Hai số chẵn liên tiếp hơn kém nhau mấy đơn vị?', '2 đơn vị', ['1 đơn vị', '3 đơn vị', '10 đơn vị'], { explain: 'Ví dụ 24 và 26 hơn kém nhau 2 đơn vị.' }),
      (lv) => { const a = rnd(100, 900), b = rnd(100, 900); return mc(`Tổng ${a} + ${b} là số chẵn hay số lẻ?`, (a + b) % 2 ? 'Số lẻ' : 'Số chẵn', ['Số chẵn', 'Số lẻ'], { keepOrder: ['Số chẵn', 'Số lẻ'], explain: `${a} + ${b} = ${a + b}.` }); }
    ]
  });

  T.push({
    id: 'f4', chu: 'Ôn tập và bổ sung', name: 'Biểu thức chứa chữ', sgk: 'Bài 4 · trang 14',
    gens: [
      (lv) => { const a = rnd(20, 500), b = rnd(10, 400); return N(`Tính giá trị của biểu thức a + b với a = ${a}, b = ${b}.`, a + b, { explain: `Thay chữ bằng số: ${a} + ${b} = ${a + b}.` }); },
      (lv) => { const a = rnd(100, 900), b = rnd(10, a - 1); return N(`Tính giá trị của biểu thức a − b với a = ${a}, b = ${b}.`, a - b, { explain: `${a} − ${b} = ${a - b}.` }); },
      (lv) => { const a = rnd(10, 200), b = rnd(2, 9), c = rnd(2, 9); return N(`Tính giá trị của biểu thức a + b × c với a = ${a}, b = ${b}, c = ${c}.`, a + b * c, { explain: `Nhân trước, cộng sau: ${a} + ${b} × ${c} = ${a} + ${b * c} = ${a + b * c}.` }); },
      (lv) => { const a = rnd(5, 60), b = rnd(3, a); return N(`Chu vi hình chữ nhật tính theo công thức P = (a + b) × 2. Tính P với a = ${a} cm, b = ${b} cm.`, (a + b) * 2, { explain: `P = (${a} + ${b}) × 2 = ${(a + b) * 2} (cm).` }); },
      (lv) => { const a = rnd(3, 99); return N(`Chu vi hình vuông tính theo công thức P = a × 4. Tính P với a = ${a} m.`, a * 4, { explain: `P = ${a} × 4 = ${a * 4} (m).` }); },
      (lv) => { const m = rnd(2, 9), n = rnd(2, 9), p = rnd(2, 9); return N(`Tính giá trị của biểu thức (m + n) × p với m = ${m}, n = ${n}, p = ${p}.`, (m + n) * p, { explain: `(${m} + ${n}) × ${p} = ${m + n} × ${p} = ${(m + n) * p}.` }); },
      (lv) => { const a = rnd(2, 9); const v1 = 3 * a + 5; return mc(`Với a = ${a}, biểu thức 3 × a + 5 có giá trị là:`, v1, [3 * (a + 5), 3 + a + 5, v1 + 3].filter((x) => x !== v1), { explain: `3 × ${a} + 5 = ${3 * a} + 5 = ${v1}.` }); }
    ]
  });

  T.push({
    id: 'f5', chu: 'Ôn tập và bổ sung', name: 'Giải bài toán có ba bước tính', sgk: 'Bài 5 · trang 19',
    gens: [
      (lv) => { const p = rnd(3, 9), n = rnd(2, 5), q = rnd(2, 8), m = rnd(2, 5); return N(`Mua ${n} quyển vở, mỗi quyển ${p} nghìn đồng và ${m} cái bút, mỗi cái ${q} nghìn đồng. Hỏi mua hết tất cả bao nhiêu nghìn đồng?`, n * p + m * q, { explain: `Tiền vở: ${p} × ${n} = ${n * p}. Tiền bút: ${q} × ${m} = ${m * q}. Tất cả: ${n * p} + ${m * q} = ${n * p + m * q} (nghìn đồng).` }); },
      (lv) => { const k = rnd(3, 6), each = rnd(12, 40), sold = rnd(10, k * each - 10), more = rnd(5, 40); return N(`Cửa hàng có ${k} thùng sữa, mỗi thùng ${each} hộp. Buổi sáng bán ${sold} hộp, buổi chiều nhập thêm ${more} hộp. Hỏi cửa hàng có bao nhiêu hộp sữa?`, k * each - sold + more, { explain: `Lúc đầu: ${each} × ${k} = ${k * each}. Sau khi bán: ${k * each} − ${sold} = ${k * each - sold}. Nhập thêm: ${k * each - sold} + ${more} = ${k * each - sold + more} (hộp).` }); },
      (lv) => { const a = rnd(20, 60), d = rnd(5, 15), e = rnd(3, 10); return N(`Lớp 4A trồng được ${a} cây. Lớp 4B trồng nhiều hơn lớp 4A ${d} cây. Lớp 4C trồng ít hơn lớp 4B ${e} cây. Hỏi cả ba lớp trồng được bao nhiêu cây?`, a + (a + d) + (a + d - e), { explain: `4B: ${a} + ${d} = ${a + d}. 4C: ${a + d} − ${e} = ${a + d - e}. Cả ba lớp: ${a} + ${a + d} + ${a + d - e} = ${3 * a + 2 * d - e} (cây).` }); },
      (lv) => { const k = rnd(2, 4), q = rnd(20, 60), n = k * q; return N(`Có ${n} quả trứng, chia đều vào ${k} rổ. Mỗi rổ bán đi 8 quả rồi thêm vào 3 quả. Hỏi mỗi rổ còn bao nhiêu quả trứng?`, q - 8 + 3, { explain: `Mỗi rổ: ${n} : ${k} = ${q}. Bán 8 quả: ${q} − 8 = ${q - 8}. Thêm 3 quả: ${q - 8} + 3 = ${q - 5} (quả).` }); },
      (lv) => { const x = rnd(15, 45); return N(`Mai có ${x} nhãn vở. Lan có gấp đôi số nhãn vở của Mai. Hà có ít hơn Lan 10 nhãn vở. Hỏi cả ba bạn có bao nhiêu nhãn vở?`, x + 2 * x + 2 * x - 10, { explain: `Lan: ${x} × 2 = ${2 * x}. Hà: ${2 * x} − 10 = ${2 * x - 10}. Cả ba: ${x} + ${2 * x} + ${2 * x - 10} = ${5 * x - 10}.` }); }
    ]
  });

  /* ---------- Chủ đề 2: Góc và đơn vị đo góc ---------- */
  const kindOf = (d) => (d < 90 ? 'Góc nhọn' : d === 90 ? 'Góc vuông' : d < 180 ? 'Góc tù' : 'Góc bẹt');
  T.push({
    id: 'f6', chu: 'Góc và đơn vị đo góc', name: 'Đo góc. Góc nhọn, góc tù, góc bẹt', sgk: 'Bài 7, 8 · trang 23–30',
    gens: [
      (lv) => { const d = rnd(1, 17) * 10; return N('Góc trên thước đo góc có số đo bao nhiêu độ?', d, { visual: SVG.protractor(d), explain: `Một cạnh của góc trùng vạch 0, cạnh kia chỉ vào vạch ${d}. Góc có số đo ${d}°.` }); },
      (lv) => { const d = pick([30, 45, 60, 90, 90, 120, 135, 150, 180]); return mc('Góc dưới đây là góc gì?', kindOf(d), ['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'], { keepOrder: ['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'], visual: SVG.angle(d), explain: 'Góc nhọn bé hơn góc vuông; góc tù lớn hơn góc vuông nhưng bé hơn góc bẹt; góc bẹt bằng 180°.' }); },
      (lv) => { const d = pick([25, 40, 75, 90, 100, 130, 165, 180]); return mc(`Góc có số đo ${d}° là góc gì?`, kindOf(d), ['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'], { keepOrder: ['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'], explain: `${d}° ${d < 90 ? 'bé hơn 90°' : d === 90 ? 'bằng 90°' : d < 180 ? 'lớn hơn 90° và bé hơn 180°' : 'bằng 180°'}: ${kindOf(d).toLowerCase()}.` }); },
      (lv) => { const q = pick([['Góc vuông có số đo bao nhiêu độ?', 90], ['Góc bẹt có số đo bao nhiêu độ?', 180], ['Góc bẹt bằng mấy góc vuông?', 2]]); return N(q[0], q[1], { explain: 'Góc vuông bằng 90°, góc bẹt bằng 180°, tức là bằng 2 góc vuông.' }); },
      (lv) => mc('Dụng cụ dùng để đo góc là:', 'Thước đo góc', ['Com-pa', 'Thước dây', 'Cân đĩa'], { explain: 'Thước đo góc có vạch chia từ 0 đến 180 độ.' }),
      (lv) => { const h = pick([[3, 90], [6, 180], [1, 30], [2, 60], [4, 120], [5, 150]]); return N(`Lúc ${h[0]} giờ đúng, kim giờ và kim phút tạo thành góc bao nhiêu độ?`, h[1], { explain: `Mỗi khoảng giữa hai số liền nhau trên mặt đồng hồ ứng với 30°. Lúc ${h[0]} giờ: ${h[0]} × 30 = ${h[1]}°.` }); }
    ]
  });

  /* ---------- Chủ đề 3: Số có nhiều chữ số ---------- */
  T.push({
    id: 'f7', chu: 'Số có nhiều chữ số', name: 'Số có sáu chữ số. Hàng và lớp. Lớp triệu', sgk: 'Bài 10, 11, 12 · trang 33–44',
    gens: [
      (lv) => { const n = lv === 3 ? big(1000000, 999999999) : big(100001, 999999); return mc(`Số “${docSo(n)}” viết là:`, fmt(n), near(n).map(fmt), { explain: `Viết từng lớp từ trái sang phải: ${fmt(n)}.` }); },
      (lv) => { const n = lv === 3 ? big(1000000, 99999999) : big(100001, 999999); return mc(`Số ${fmt(n)} đọc là:`, docSo(n), near(n).map(docSo), { explain: `Đọc từng lớp: “${docSo(n)}”.` }); },
      (lv) => { let n, L, p; do { n = big(100000, 999999999); L = String(n).length; p = rnd(0, L - 1); } while (HANG.slice(0, L).filter((_, i) => digitAt(n, i) === digitAt(n, p)).length > 1); return mc(`Trong số ${fmt(n)}, chữ số ${digitAt(n, p)} thuộc hàng nào?`, 'Hàng ' + HANG[p], sample(HANG.slice(0, L).filter((_, i) => i !== p && digitAt(n, i) !== digitAt(n, p)).concat(HANG.slice(L)), 3).map((h) => 'Hàng ' + h), { explain: `Đếm từ phải sang trái: chữ số ${digitAt(n, p)} ở hàng ${HANG[p]}.` }); },
      (lv) => { const n = big(100000, 9999999); const L = String(n).length; const p = rnd(3, L - 1); const d = digitAt(n, p) || 1; const m = n - digitAt(n, p) * 10 ** p + d * 10 ** p; return mc(`Giá trị của chữ số ${d} ở hàng ${HANG[p]} trong số ${fmt(m)} là:`, fmt(d * 10 ** p), [d * 10 ** (p - 1), d * 10 ** (p + 1), d].map(fmt), { explain: `Chữ số ${d} ở hàng ${HANG[p]} có giá trị ${fmt(d * 10 ** p)}.` }); },
      null,
      (lv) => { const q = pick([['Số 1 000 000 đọc là:', 'Một triệu', ['Mười trăm nghìn', 'Một trăm nghìn', 'Mười nghìn']], ['Số bé nhất có sáu chữ số là:', '100 000', ['999 999', '10 000', '111 111']], ['Số lớn nhất có sáu chữ số là:', '999 999', ['100 000', '1 000 000', '999 990']], ['10 trăm nghìn bằng:', '1 triệu', ['1 nghìn', '100 nghìn', '10 triệu']], ['Số 1 000 000 có bao nhiêu chữ số 0?', '6', ['5', '7', '3']]]); return mc(q[0], q[1], q[2], { explain: { 'Một triệu': 'Số 1 000 000 gồm chữ số 1 và sáu chữ số 0, đọc là một triệu.', '100 000': 'Số có sáu chữ số bé nhất: chữ số đầu là 1, năm chữ số sau là 0: 100 000.', '999 999': 'Số có sáu chữ số lớn nhất: cả sáu chữ số đều là 9: 999 999.', '1 triệu': '10 × 100 000 = 1 000 000, tức là 1 triệu.', '6': 'Số 1 000 000 gồm chữ số 1 và sáu chữ số 0.' }[q[1]] }); },
      (lv) => { const n = big(100000, 999999); const k = String(n).split('').reduce((s, d) => s + (d === '0' ? 0 : 1), 0); return N(`Số ${fmt(n)} có bao nhiêu chữ số khác 0?`, k, { explain: `Các chữ số của ${fmt(n)}: ${String(n).split('').join(', ')}.` }); }
    ]
  });
  T[T.length - 1].gens[4] = (lv) => { const k = pick([['nghìn', 'Hàng nghìn, chục nghìn, trăm nghìn'], ['đơn vị', 'Hàng đơn vị, chục, trăm'], ['triệu', 'Hàng triệu, chục triệu, trăm triệu']]); return mc(`Lớp ${k[0]} gồm những hàng nào?`, k[1], ['Hàng đơn vị, chục, trăm', 'Hàng nghìn, chục nghìn, trăm nghìn', 'Hàng triệu, chục triệu, trăm triệu', 'Hàng chục, trăm, nghìn'].filter((x) => x !== k[1]), { explain: `Lớp ${k[0]}: ${k[1].toLowerCase()}.` }); };

  T.push({
    id: 'f8', chu: 'Số có nhiều chữ số', name: 'Làm tròn số. So sánh số. Dãy số tự nhiên', sgk: 'Bài 13, 14, 15 · trang 45–51',
    gens: [
      (lv) => { const n = big(1000000, 9999999); const r = Math.round(n / 100000) * 100000; return mc(`Làm tròn số ${fmt(n)} đến hàng trăm nghìn ta được:`, fmt(r), [Math.floor(n / 100000) * 100000, Math.ceil(n / 100000) * 100000, Math.round(n / 10000) * 10000, r + 100000].filter((x) => x !== r).map(fmt), { explain: `Chữ số hàng chục nghìn là ${digitAt(n, 4)}: ${digitAt(n, 4) < 5 ? 'bé hơn 5 nên làm tròn xuống' : 'từ 5 trở lên nên làm tròn lên'}. ${fmt(n)} → ${fmt(r)}.` }); },
      (lv) => { const n = big(100000, 999999); const k = pick([1000, 10000]); const r = Math.round(n / k) * k; return mc(`Làm tròn số ${fmt(n)} đến hàng ${k === 1000 ? 'nghìn' : 'chục nghìn'} ta được:`, fmt(r), [Math.floor(n / k) * k, Math.ceil(n / k) * k, r + k, r - k].filter((x) => x !== r).map(fmt), { explain: `${fmt(n)} → ${fmt(r)}.` }); },
      (lv) => { const a = big(100000, 9999999); let b = Math.random() < 0.5 ? near(a, 1)[0] : big(100000, 9999999); if (Math.random() < 0.1) b = a; const s = a > b ? '>' : a < b ? '<' : '='; return mc(`Chọn dấu thích hợp: ${fmt(a)} ☐ ${fmt(b)}`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: `Số nào nhiều chữ số hơn thì lớn hơn. Cùng số chữ số thì so sánh từng hàng từ trái sang phải: ${fmt(a)} ${s} ${fmt(b)}.` }); },
      (lv) => { const base = big(100000, 900000); const arr = shuffle([base, ...near(base, 3)]); const bigQ = Math.random() < 0.5; const ans = bigQ ? Math.max(...arr) : Math.min(...arr); return mc(`Số ${bigQ ? 'lớn nhất' : 'bé nhất'} trong các số sau là:`, fmt(ans), arr.filter((x) => x !== ans).map(fmt), { explain: `So sánh từng hàng từ trái sang phải. Số ${bigQ ? 'lớn nhất' : 'bé nhất'} là ${fmt(ans)}.` }); },
      (lv) => { const q = pick([['Số tự nhiên bé nhất là số nào?', 0], ['Hai số tự nhiên liên tiếp hơn kém nhau mấy đơn vị?', 1], ['Có bao nhiêu số tự nhiên có một chữ số?', 10], ['Có bao nhiêu số tự nhiên có hai chữ số?', 90]]); return N(q[0], q[1], { explain: q[1] === 0 ? 'Dãy số tự nhiên bắt đầu từ 0: 0, 1, 2, 3, …' : q[1] === 1 ? 'Ví dụ 7 và 8 hơn kém nhau 1 đơn vị.' : q[1] === 10 ? 'Từ 0 đến 9 có 10 số.' : 'Từ 10 đến 99 có 99 − 10 + 1 = 90 số.' }); },
      (lv) => { const step = pick([2, 5, 10, 100, 1000]); const st = rnd(1, 50) * step; const v = Array.from({ length: 6 }, (_, i) => st + i * step); const mi = rnd(1, 4); return N(`Tìm số còn thiếu trong dãy: ${v.map((x, i) => (i === mi ? '?' : fmt(x))).join('; ')}`, v[mi], { explain: `Hai số liền nhau hơn kém nhau ${step} đơn vị.` }); }
    ]
  });

  /* ---------- Chủ đề 4: Đơn vị đo đại lượng ---------- */
  T.push({
    id: 'f9', chu: 'Một số đơn vị đo đại lượng', name: 'Yến, tạ, tấn', sgk: 'Bài 17 · trang 56',
    gens: [
      (lv) => { const [u, k] = pick([['yến', 10], ['tạ', 100], ['tấn', 1000]]); const n = rnd(1, 9); return N(`${n} ${u} = ? kg`, n * k, { explain: `1 ${u} = ${fmt(k)} kg nên ${n} ${u} = ${fmt(n * k)} kg.` }); },
      (lv) => { const q = pick([['1 tạ = ? yến', 10], ['1 tấn = ? tạ', 10], ['1 tấn = ? yến', 100], ['1 tấn = ? kg', 1000]]); return N(q[0], q[1], { explain: '1 yến = 10 kg; 1 tạ = 10 yến = 100 kg; 1 tấn = 10 tạ = 1 000 kg.' }); },
      (lv) => { const t = rnd(1, 9), k = rnd(1, 9) * 10; return N(`${t} tạ ${k} kg = ? kg`, t * 100 + k, { explain: `${t} tạ = ${t * 100} kg; ${t * 100} + ${k} = ${t * 100 + k} (kg).` }); },
      (lv) => { const a = rnd(2, 9), b = rnd(1, 9); return N(`${a} tấn ${b} tạ = ? tạ`, a * 10 + b, { explain: `${a} tấn = ${a * 10} tạ; ${a * 10} + ${b} = ${a * 10 + b} (tạ).` }); },
      (lv) => { const o = pick([['Con voi nặng khoảng 5', 'tấn'], ['Con bò nặng khoảng 3', 'tạ'], ['Bạn học sinh lớp 4 cân nặng khoảng 3', 'yến'], ['Quả dưa hấu nặng khoảng 3', 'kg'], ['Xe tải chở được 8', 'tấn']]); return mc(`Chọn đơn vị thích hợp: ${o[0]} …`, o[1], ['tấn', 'tạ', 'yến', 'kg', 'g'].filter((x) => x !== o[1]).slice(0, 3), { explain: `${o[0]} ${o[1]}.` }); },
      (lv) => { const n = rnd(2, 8), w = rnd(3, 9); return N(`Một xe chở ${n} chuyến, mỗi chuyến ${w} tạ hàng. Hỏi xe chở được tất cả bao nhiêu ki-lô-gam hàng?`, n * w * 100, { explain: `${w} × ${n} = ${n * w} (tạ) = ${fmt(n * w * 100)} kg.` }); }
    ]
  });

  T.push({
    id: 'f10', chu: 'Một số đơn vị đo đại lượng', name: 'Đề-xi-mét vuông, mét vuông, mi-li-mét vuông', sgk: 'Bài 18 · trang 60',
    gens: [
      (lv) => { const q = pick([['1 dm² = ? cm²', 100], ['1 m² = ? dm²', 100], ['1 cm² = ? mm²', 100], ['1 m² = ? cm²', 10000]]); return N(q[0], q[1], { explain: 'Mỗi đơn vị đo diện tích gấp 100 lần đơn vị bé hơn tiếp liền: 1 m² = 100 dm²; 1 dm² = 100 cm²; 1 cm² = 100 mm².' }); },
      (lv) => { const n = rnd(2, 9); const [a, b] = pick([['dm²', 'cm²'], ['m²', 'dm²'], ['cm²', 'mm²']]); return N(`${n} ${a} = ? ${b}`, n * 100, { explain: `1 ${a} = 100 ${b} nên ${n} ${a} = ${n * 100} ${b}.` }); },
      (lv) => { const n = rnd(2, 9) * 100; return N(`${n} cm² = ? dm²`, n / 100, { explain: `100 cm² = 1 dm² nên ${n} cm² = ${n / 100} dm².` }); },
      (lv) => { const a = rnd(2, 9), b = rnd(1, 99); return N(`${a} m² ${b} dm² = ? dm²`, a * 100 + b, { explain: `${a} m² = ${a * 100} dm²; ${a * 100} + ${b} = ${a * 100 + b} (dm²).` }); },
      (lv) => { const a = rnd(3, 30), b = rnd(2, a); return N(`Hình chữ nhật có chiều dài ${a} m, chiều rộng ${b} m. Diện tích là bao nhiêu mét vuông?`, a * b, { explain: `Diện tích = dài × rộng = ${a} × ${b} = ${a * b} (m²).` }); },
      (lv) => { const a = rnd(2, 30); return N(`Hình vuông có cạnh ${a} dm. Diện tích là bao nhiêu đề-xi-mét vuông?`, a * a, { explain: `${a} × ${a} = ${a * a} (dm²).` }); },
      (lv) => { const o = pick([['Diện tích lớp học khoảng 60', 'm²'], ['Diện tích con tem khoảng 6', 'cm²'], ['Diện tích mặt bàn học khoảng 50', 'dm²'], ['Diện tích móng tay khoảng 80', 'mm²']]); return mc(`Chọn đơn vị thích hợp: ${o[0]} …`, o[1], ['m²', 'dm²', 'cm²', 'mm²'].filter((x) => x !== o[1]), { explain: `${o[0]} ${o[1]}.` }); }
    ]
  });

  const centuryOf = (y) => Math.floor((y - 1) / 100) + 1;
  T.push({
    id: 'f11', chu: 'Một số đơn vị đo đại lượng', name: 'Giây, thế kỉ', sgk: 'Bài 19 · trang 66',
    gens: [
      (lv) => { const m = rnd(1, 9); return N(`${m} phút = ? giây`, m * 60, { explain: `1 phút = 60 giây nên ${m} phút = ${m * 60} giây.` }); },
      (lv) => { const m = rnd(1, 5), s = rnd(1, 59); return N(`${m} phút ${s} giây = ? giây`, m * 60 + s, { explain: `${m} phút = ${m * 60} giây; ${m * 60} + ${s} = ${m * 60 + s} (giây).` }); },
      (lv) => { const c = rnd(1, 9); return N(`${c} thế kỉ = ? năm`, c * 100, { explain: `1 thế kỉ = 100 năm nên ${c} thế kỉ = 100 × ${c} = ${c * 100} (năm).` }); },
      (lv) => { const y = pick([1010, 1428, 1789, 1890, 1945, 1975, 2000, 2001, 2024, 1288, 938, 1802]); const c = centuryOf(y); return mc(`Năm ${y} thuộc thế kỉ nào?`, 'Thế kỉ ' + ROMAN(c), [c - 1, c + 1, c - 2].filter((x) => x > 0).map((x) => 'Thế kỉ ' + ROMAN(x)), { explain: `Từ năm ${(c - 1) * 100 + 1} đến năm ${c * 100} là thế kỉ ${ROMAN(c)} (thế kỉ ${c}).` }); },
      (lv) => { const c = pick([19, 20, 21, 15, 10]); return mc(`Thế kỉ ${ROMAN(c)} bắt đầu từ năm nào?`, `Năm ${(c - 1) * 100 + 1}`, [`Năm ${(c - 1) * 100}`, `Năm ${c * 100}`, `Năm ${c * 100 + 1}`], { explain: `Thế kỉ ${ROMAN(c)} từ năm ${(c - 1) * 100 + 1} đến năm ${c * 100}.` }); },
      (lv) => { const a = rnd(8, 15), b = rnd(8, 15); const [x, y] = shuffle(NAMES).slice(0, 2); return N(`${x} chạy 60 m hết ${a} giây, ${y} chạy hết ${b === a ? b + 1 : b} giây. Hỏi bạn chạy nhanh hơn về đích sớm hơn bạn kia bao nhiêu giây?`, Math.abs(a - (b === a ? b + 1 : b)), { explain: `Chạy cùng quãng đường, ai hết ít thời gian hơn thì nhanh hơn: ${a < (b === a ? b + 1 : b) ? x : y} nhanh hơn. Sớm hơn: ${Math.max(a, b === a ? b + 1 : b)} − ${Math.min(a, b === a ? b + 1 : b)} = ${Math.abs(a - (b === a ? b + 1 : b))} (giây).` }); }
    ]
  });

  /* ---------- Chủ đề 5: Phép cộng và phép trừ ---------- */
  T.push({
    id: 'f12', chu: 'Phép cộng và phép trừ', name: 'Cộng, trừ các số có nhiều chữ số', sgk: 'Bài 22, 23 · trang 76–81',
    gens: [
      (lv) => { const a = big(100000, 600000), b = big(10000, 399999); return N('Đặt tính rồi tính:', a + b, { visual: column(a, '+', b), explain: `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}.` }); },
      (lv) => { const a = big(200000, 999999), b = big(10000, a - 1000); return N('Đặt tính rồi tính:', a - b, { visual: column(a, '−', b), explain: `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)}.` }); },
      (lv) => { const a = rnd(1, 8) * 100000, b = rnd(1, 9) * 10000; return N(`Tính nhẩm: ${fmt(a)} + ${fmt(b)} = ?`, a + b, { explain: `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}.` }); },
      (lv) => { const a = big(100000, 900000), b = big(10000, 99999); const s = a + b; return mc(`Kết quả của phép tính ${fmt(a)} + ${fmt(b)} là:`, fmt(s), near(s).map(fmt), { explain: `Cộng từ phải sang trái, nhớ sang hàng bên trái: ${fmt(s)}.` }); },
      (lv) => { const b = big(10000, 90000), x = big(10000, 500000); return N(`Tìm x, biết: x − ${fmt(b)} = ${fmt(x - b > 0 ? x - b : x)}`, x - b > 0 ? x : x + b, { explain: `Muốn tìm số bị trừ, lấy hiệu cộng số trừ.` }); },
      (lv) => { const a = big(100000, 300000), d = big(10000, 90000); return N(`Năm ngoái huyện trồng được ${fmt(a)} cây. Năm nay trồng nhiều hơn năm ngoái ${fmt(d)} cây. Hỏi cả hai năm trồng được bao nhiêu cây?`, a + a + d, { explain: `Năm nay: ${fmt(a)} + ${fmt(d)} = ${fmt(a + d)}. Cả hai năm: ${fmt(a)} + ${fmt(a + d)} = ${fmt(2 * a + d)} (cây).` }); }
    ]
  });
  T[T.length - 1].gens[4] = (lv) => { const b = big(10000, 90000), h = big(10000, 500000); return N(`Tìm số bị trừ: ? − ${fmt(b)} = ${fmt(h)}`, h + b, { explain: `Muốn tìm số bị trừ, lấy hiệu cộng với số trừ: ${fmt(h)} + ${fmt(b)} = ${fmt(h + b)}.` }); };

  T.push({
    id: 'f13', chu: 'Phép cộng và phép trừ', name: 'Tính chất giao hoán, kết hợp. Tính thuận tiện', sgk: 'Bài 24 · trang 82',
    gens: [
      (lv) => { const [a, b] = pick([[25, 75], [36, 64], [125, 875], [48, 52], [270, 730], [19, 81], [150, 250]]); const c = rnd(11, 99); return N(`Tính bằng cách thuận tiện: ${a} + ${c} + ${b}`, a + b + c, { explain: `Đổi chỗ để ghép ${a} với ${b}: (${a} + ${b}) + ${c} = ${a + b} + ${c} = ${a + b + c}.` }); },
      (lv) => { const a = rnd(100, 900), b = rnd(100, 900); return mc(`${a} + ${b} = ${b} + ?`, a, [b, a + b, a - 1], { explain: 'Tính chất giao hoán: khi đổi chỗ các số hạng trong một tổng thì tổng không thay đổi.' }); },
      (lv) => { const a = rnd(10, 99), b = rnd(10, 99), c = rnd(10, 99); return mc(`(${a} + ${b}) + ${c} = ${a} + (${b} + ?)`, c, [a, b, a + b], { explain: 'Tính chất kết hợp: (a + b) + c = a + (b + c).' }); },
      (lv) => { const [a, b, c, d] = pick([[47, 53, 28, 72], [65, 35, 21, 79], [138, 62, 45, 55], [91, 9, 66, 34]]); return N(`Tính bằng cách thuận tiện: ${a} + ${c} + ${b} + ${d}`, a + b + c + d, { explain: `(${a} + ${b}) + (${c} + ${d}) = ${a + b} + ${c + d} = ${a + b + c + d}.` }); },
      (lv) => mc('Tính chất nào nói rằng a + b = b + a?', 'Tính chất giao hoán', ['Tính chất kết hợp', 'Nhân với 1', 'Cộng với 0'], { explain: 'Đổi chỗ các số hạng: tính chất giao hoán.' }),
      (lv) => { const a = rnd(100, 999); return N(`${a} + 0 = 0 + ${a} = ?`, a, { explain: `Bất kì số nào cộng với 0 cũng bằng chính số đó.` }); }
    ]
  });

  T.push({
    id: 'f14', chu: 'Phép cộng và phép trừ', name: 'Tìm hai số biết tổng và hiệu', sgk: 'Bài 25 · trang 86',
    gens: [
      (lv) => { const s = rnd(5, 60), d = rnd(1, s - 1); const big2 = s + d, small = s - d; return N(`Tổng của hai số là ${big2 + small}, hiệu là ${big2 - small}. Tìm số lớn.`, big2, { explain: `Số lớn = (Tổng + Hiệu) : 2 = (${big2 + small} + ${big2 - small}) : 2 = ${big2}.` }); },
      (lv) => { const s = rnd(5, 60), d = rnd(1, s - 1); const big2 = s + d, small = s - d; return N(`Tổng của hai số là ${big2 + small}, hiệu là ${big2 - small}. Tìm số bé.`, small, { explain: `Số bé = (Tổng − Hiệu) : 2 = (${big2 + small} − ${big2 - small}) : 2 = ${small}.` }); },
      (lv) => { const g = rnd(10, 25), d = rnd(2, 8); const b = g + d; return N(`Lớp 4A có ${g + b} học sinh, số bạn nam nhiều hơn số bạn nữ ${d} bạn. Hỏi lớp có bao nhiêu bạn nam?`, b, { explain: `Số bạn nam = (${g + b} + ${d}) : 2 = ${b} (bạn).` }); },
      (lv) => { const y = rnd(6, 12), d = rnd(22, 35); return N(`Tuổi bố và tuổi con cộng lại là ${2 * y + d} tuổi. Bố hơn con ${d} tuổi. Hỏi con bao nhiêu tuổi?`, y, { explain: `Tuổi con = (${2 * y + d} − ${d}) : 2 = ${y} (tuổi).` }); },
      (lv) => { const a = rnd(20, 90), b = rnd(10, a - 2); return N(`Hai thùng có tất cả ${a + b} lít dầu. Thùng thứ nhất nhiều hơn thùng thứ hai ${a - b} lít. Hỏi thùng thứ nhất có bao nhiêu lít dầu?`, a, { explain: `(${a + b} + ${a - b}) : 2 = ${a} (l).` }); },
      (lv) => mc('Muốn tìm số lớn khi biết tổng và hiệu, ta làm thế nào?', '(Tổng + Hiệu) : 2', ['(Tổng − Hiệu) : 2', 'Tổng − Hiệu', '(Tổng + Hiệu) × 2'], { explain: 'Số lớn = (Tổng + Hiệu) : 2; Số bé = (Tổng − Hiệu) : 2.' })
    ]
  });

  /* ---------- Chủ đề 6: Đường thẳng vuông góc, song song ---------- */
  T.push({
    id: 'f15', chu: 'Đường thẳng vuông góc, song song', name: 'Hai đường thẳng vuông góc, song song', sgk: 'Bài 27–30 · trang 91–104',
    gens: [
      (lv) => { const k = pick(['vuông góc', 'song song', 'cắt nhau']); return mc('Hai đường thẳng AB và CD trong hình là:', k === 'cắt nhau' ? 'Cắt nhau nhưng không vuông góc' : (k === 'vuông góc' ? 'Vuông góc với nhau' : 'Song song với nhau'), ['Vuông góc với nhau', 'Song song với nhau', 'Cắt nhau nhưng không vuông góc'], { keepOrder: ['Vuông góc với nhau', 'Song song với nhau', 'Cắt nhau nhưng không vuông góc'], visual: SVG.lines(k), explain: 'Hai đường thẳng vuông góc tạo thành 4 góc vuông. Hai đường thẳng song song không bao giờ cắt nhau.' }); },
      (lv) => N('Hai đường thẳng vuông góc với nhau tạo thành mấy góc vuông chung đỉnh?', 4, { explain: 'Hai đường thẳng vuông góc tạo thành 4 góc vuông chung đỉnh.' }),
      (lv) => mc('Hai đường thẳng song song thì:', 'Không bao giờ cắt nhau', ['Cắt nhau tại một điểm', 'Tạo thành 4 góc vuông', 'Luôn trùng nhau'], { explain: 'Hai đường thẳng song song kéo dài mãi cũng không cắt nhau.' }),
      (lv) => mc('Hình chữ nhật ABCD có cạnh AB song song với cạnh nào?', 'DC', ['AD', 'BC', 'AC'], { explain: 'Trong hình chữ nhật ABCD, hai cạnh đối diện AB và DC song song với nhau.' }),
      (lv) => mc('Hình chữ nhật ABCD có cạnh AB vuông góc với cạnh nào?', pick(['AD', 'BC']), ['DC', 'AC', 'BD'], { explain: 'Hai cạnh kề nhau của hình chữ nhật vuông góc với nhau: AB vuông góc với AD và BC.' }),
      (lv) => mc('Dụng cụ thường dùng để vẽ hai đường thẳng vuông góc là:', 'Ê-ke và thước thẳng', ['Com-pa', 'Thước đo góc và cân', 'Bút chì màu'], { explain: 'Dùng ê-ke để vẽ góc vuông, thước thẳng để kẻ đường thẳng.' }),
      (lv) => N('Hình vuông có mấy cặp cạnh song song?', 2, { explain: 'Hình vuông ABCD: AB song song DC, AD song song BC.' }),
      (lv) => { const L = pick([['M', 'N', 'P', 'Q'], ['E', 'G', 'H', 'K'], ['P', 'Q', 'R', 'S'], ['A', 'B', 'C', 'D']]); const i = rnd(0, 3), at = (k) => L[(i + k) % 4]; const side = at(0) + at(1), par = at(3) + at(2), p1 = at(1) + at(2), p2 = at(0) + at(3), d1 = at(0) + at(2), d2 = at(1) + at(3); const askPar = Math.random() < 0.5; const ans = askPar ? par : pick([p1, p2]); return mc(`Hình chữ nhật ${L.join('')} có cạnh ${side} ${askPar ? 'song song' : 'vuông góc'} với cạnh nào?`, ans, askPar ? [p1, p2, d1] : [par, d1, d2], { explain: `Trong hình chữ nhật ${L.join('')}: cạnh ${side} song song với cạnh đối diện ${par}, vuông góc với hai cạnh kề ${p2} và ${p1}. ${d1}, ${d2} là đường chéo, không phải cạnh.` }); },
      (lv) => { const a = rnd(lv === 1 ? 5 : 10, lv === 3 ? 90 : 30), b = rnd(2, a - 1); const askLong = Math.random() < 0.5; return N(`Hình chữ nhật ABCD có AB = ${a} cm, BC = ${b} cm. Cạnh ${askLong ? 'DC' : 'AD'} dài bao nhiêu xăng-ti-mét?`, askLong ? a : b, { explain: askLong ? `DC song song và bằng cạnh đối diện AB: DC = ${a} cm.` : `AD song song và bằng cạnh đối diện BC: AD = ${b} cm.` }); }
    ]
  });

  T.push({
    id: 'f16', chu: 'Đường thẳng vuông góc, song song', name: 'Hình bình hành, hình thoi', sgk: 'Bài 31 · trang 105',
    gens: [
      (lv) => { const k = pick(['Hình bình hành', 'Hình thoi', 'Hình chữ nhật', 'Hình vuông']); return mc('Hình dưới đây là hình gì? (Chọn tên gọi đúng nhất.)', k, ['Hình bình hành', 'Hình thoi', 'Hình chữ nhật', 'Hình vuông'].filter((x) => x !== k), { visual: SVG.shape(k), explain: k === 'Hình thoi' ? 'Hình thoi có hai cặp cạnh đối diện song song và bốn cạnh bằng nhau. Hình thoi cũng là một hình bình hành đặc biệt, nhưng tên gọi đúng nhất là hình thoi.' : k === 'Hình bình hành' ? 'Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau, không có góc vuông.' : k === 'Hình chữ nhật' ? 'Hình có bốn góc vuông, hai cạnh dài bằng nhau, hai cạnh ngắn bằng nhau: hình chữ nhật (cũng là một hình bình hành đặc biệt).' : 'Hình có bốn góc vuông và bốn cạnh bằng nhau: hình vuông (cũng là hình chữ nhật, hình thoi đặc biệt).' }); },
      (lv) => mc('Hình bình hành có đặc điểm nào?', 'Hai cặp cạnh đối diện song song và bằng nhau', ['Bốn góc vuông', 'Chỉ có một cặp cạnh song song', 'Ba cạnh bằng nhau'], { explain: 'Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau.' }),
      (lv) => mc('Hình thoi có đặc điểm nào?', 'Bốn cạnh bằng nhau, hai cặp cạnh đối diện song song', ['Bốn góc vuông, hai cạnh dài khác hai cạnh ngắn', 'Ba cạnh', 'Không có cạnh nào song song'], { explain: 'Hình thoi có bốn cạnh bằng nhau và hai cặp cạnh đối diện song song.' }),
      (lv) => { const a = rnd(3, 30); return N(`Hình thoi có cạnh ${a} cm. Chu vi hình thoi là bao nhiêu xăng-ti-mét?`, a * 4, { explain: `Bốn cạnh bằng nhau: ${a} × 4 = ${a * 4} (cm).` }); },
      (lv) => { const a = rnd(5, 40), b = rnd(3, a); return N(`Hình bình hành có hai cạnh liền nhau dài ${a} cm và ${b} cm. Chu vi hình bình hành là bao nhiêu xăng-ti-mét?`, (a + b) * 2, { explain: `(${a} + ${b}) × 2 = ${(a + b) * 2} (cm).` }); }
    ]
  });

  /* ---------- Chủ đề 7: Ôn tập học kì 1 ---------- */
  T.push({
    id: 'f17', chu: 'Ôn tập học kì 1', name: 'Ôn tập tổng hợp (bài nâng cao)', sgk: 'Bài 33–37 · trang 114–130',
    gens: [
      (lv) => { const a = rnd(3, 9), b = rnd(2, 9); return N(`Tính giá trị biểu thức: ${fmt(a * 1000)} × ${b} − ${fmt(a * 500)}`, a * 1000 * b - a * 500, { explain: `Nhân trước: ${fmt(a * 1000)} × ${b} = ${fmt(a * 1000 * b)}; rồi trừ: ${fmt(a * 1000 * b - a * 500)}.` }); },
      (lv) => { const s = rnd(40, 400) * 2, d = rnd(2, 40) * 2; return N(`Một mảnh vườn hình chữ nhật có nửa chu vi ${s} m, chiều dài hơn chiều rộng ${d} m. Tính chiều rộng mảnh vườn.`, (s - d) / 2, { explain: `Chiều rộng = (Tổng − Hiệu) : 2 = (${s} − ${d}) : 2 = ${(s - d) / 2} (m).` }); },
      (lv) => mc('Số lớn nhất có sáu chữ số khác nhau là:', '987 654', ['999 999', '987 650', '978 654'], { explain: 'Dùng sáu chữ số lớn nhất khác nhau 9, 8, 7, 6, 5, 4 và xếp từ lớn đến bé.' }),
      (lv) => mc('Số chẵn bé nhất có năm chữ số là:', '10 000', ['10 001', '10 002', '11 110'], { explain: '10 000 có tận cùng là 0 nên là số chẵn, và là số bé nhất có năm chữ số.' }),
      (lv) => { const y = rnd(1, 9), m = rnd(1, 11); return N(`${y} năm ${m} tháng = ? tháng`, y * 12 + m, { explain: `1 năm = 12 tháng: ${y} × 12 + ${m} = ${y * 12 + m} (tháng).` }); },
      (lv) => { const t = rnd(2, 6), a = rnd(2, 9) * 100; return N(`${t} tấn ${a} kg = ? kg`, t * 1000 + a, { explain: `${t} tấn = ${fmt(t * 1000)} kg; ${fmt(t * 1000)} + ${a} = ${fmt(t * 1000 + a)} (kg).` }); },
      (lv) => { const n = big(100000, 999999); const r = Math.round(n / 1000) * 1000; return mc(`Số ${fmt(n)} làm tròn đến hàng nghìn rồi đọc là:`, docSo(r), near(r).map(docSo), { explain: `${fmt(n)} → ${fmt(r)}, đọc là “${docSo(r)}”.` }); }
    ]
  });

  g.TOAN4 = { topics: T, docSo, fmt };
})(window);
