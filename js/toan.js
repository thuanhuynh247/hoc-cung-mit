/* Ngân hàng sinh đề Toán 2, học kì 1 – bám theo mục lục SGK Toán 2 tập một (bộ Kết nối tri thức với cuộc sống).
   Mỗi hàm sinh nhận level 1..3 (dễ → khó) và trả về một câu hỏi mới mỗi lần gọi. */
(function (g) {
  const { rnd, pick, shuffle, mc, num, numWrongs, docSo, column } = g.U;

  /* ---------- Hình vẽ SVG ---------- */
  const SVG = {};
  SVG.numberLine = (vals, missIdx) => {
    const w = 340, gap = (w - 40) / (vals.length - 1);
    let s = `<svg class="fig" viewBox="0 0 ${w} 70" role="img" aria-label="Tia số"><line x1="10" y1="30" x2="${w - 6}" y2="30" stroke="currentColor" stroke-width="2"/><path d="M${w - 12} 24 L${w - 4} 30 L${w - 12} 36" fill="none" stroke="currentColor" stroke-width="2"/>`;
    vals.forEach((v, i) => {
      const x = 20 + i * gap;
      s += `<line x1="${x}" y1="22" x2="${x}" y2="38" stroke="currentColor" stroke-width="2"/>`;
      if (i === missIdx) s += `<rect x="${x - 15}" y="44" width="30" height="22" rx="5" fill="var(--hi)" stroke="var(--accent)" stroke-width="2"/><text x="${x}" y="60" text-anchor="middle" font-size="15" font-weight="700" fill="var(--accent-ink)">?</text>`;
      else s += `<text x="${x}" y="60" text-anchor="middle" font-size="15" fill="currentColor">${v}</text>`;
    });
    return s + '</svg>';
  };

  SVG.clock = (h, m) => {
    let s = `<svg class="fig clock" viewBox="0 0 120 120" role="img" aria-label="Đồng hồ"><circle cx="60" cy="60" r="55" fill="var(--card)" stroke="currentColor" stroke-width="3"/>`;
    for (let i = 0; i < 60; i++) {
      const a = (i * 6 - 90) * Math.PI / 180, r1 = i % 5 === 0 ? 47 : 50;
      s += `<line x1="${60 + r1 * Math.cos(a)}" y1="${60 + r1 * Math.sin(a)}" x2="${60 + 53 * Math.cos(a)}" y2="${60 + 53 * Math.sin(a)}" stroke="currentColor" stroke-width="${i % 5 === 0 ? 2 : 0.8}"/>`;
    }
    for (let i = 1; i <= 12; i++) {
      const a = (i * 30 - 90) * Math.PI / 180;
      s += `<text x="${60 + 38 * Math.cos(a)}" y="${60 + 38 * Math.sin(a) + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${i}</text>`;
    }
    const ha = ((h % 12) + m / 60) * 30 - 90, ma = m * 6 - 90;
    const hand = (ang, len, wdt, col) => `<line x1="60" y1="60" x2="${60 + len * Math.cos(ang * Math.PI / 180)}" y2="${60 + len * Math.sin(ang * Math.PI / 180)}" stroke="${col}" stroke-width="${wdt}" stroke-linecap="round"/>`;
    s += hand(ha, 24, 5, 'var(--warm)') + hand(ma, 40, 3, 'var(--accent)') + `<circle cx="60" cy="60" r="4" fill="currentColor"/></svg>`;
    return s;
  };

  SVG.balance = (leftLabel, rightLabel, tilt) => {
    // tilt > 0: đĩa trái thấp (bên trái nặng hơn); < 0 đĩa phải thấp; 0 cân bằng
    const d = tilt * 12;
    return `<svg class="fig" viewBox="0 0 260 130" role="img" aria-label="Cân đĩa"><rect x="120" y="60" width="20" height="55" fill="currentColor" opacity=".6"/><rect x="90" y="112" width="80" height="10" rx="4" fill="currentColor" opacity=".7"/><line x1="40" y1="${50 + d}" x2="220" y2="${50 - d}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="130" cy="50" r="6" fill="var(--warm)"/>
    <path d="M10 ${70 + d} Q40 ${90 + d} 70 ${70 + d} Z" fill="var(--hi)" stroke="currentColor" stroke-width="2"/><line x1="40" y1="${50 + d}" x2="20" y2="${70 + d}" stroke="currentColor"/><line x1="40" y1="${50 + d}" x2="60" y2="${70 + d}" stroke="currentColor"/>
    <path d="M190 ${70 - d} Q220 ${90 - d} 250 ${70 - d} Z" fill="var(--hi)" stroke="currentColor" stroke-width="2"/><line x1="220" y1="${50 - d}" x2="200" y2="${70 - d}" stroke="currentColor"/><line x1="220" y1="${50 - d}" x2="240" y2="${70 - d}" stroke="currentColor"/>
    <text x="40" y="${64 + d}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${leftLabel}</text><text x="220" y="${64 - d}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${rightLabel}</text></svg>`;
  };

  SVG.brokenLine = (lens) => {
    const n = lens.length, w = 60 + n * 90;
    let pts = [], s = `<svg class="fig" viewBox="0 0 ${w} 120" role="img" aria-label="Đường gấp khúc">`;
    for (let i = 0; i <= n; i++) pts.push([30 + i * 90, i % 2 === 0 ? 90 : 30]);
    const names = 'ABCDEFG';
    for (let i = 0; i < n; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--accent)" stroke-width="3"/>`;
      s += `<text x="${(x1 + x2) / 2 + (y2 < y1 ? -24 : 24)}" y="${(y1 + y2) / 2 - 4}" text-anchor="middle" font-size="13" fill="currentColor">${lens[i]} cm</text>`;
    }
    pts.forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="4" fill="currentColor"/><text x="${x}" y="${y + (y > 60 ? 22 : -10)}" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">${names[i]}</text>`; });
    return s + '</svg>';
  };

  const shapeSvg = (kind) => {
    const wrap = (inner, label) => `<svg class="shape" viewBox="0 0 100 80" role="img" aria-label="${label}">${inner}</svg>`;
    const st = 'fill="var(--hi)" stroke="currentColor" stroke-width="3"';
    switch (kind) {
      case 'tugiac1': return wrap(`<polygon points="15,65 30,15 85,22 75,70" ${st}/>`, 'hình A');
      case 'tugiac2': return wrap(`<polygon points="10,60 50,10 90,40 45,72" ${st}/>`, 'hình A');
      case 'vuong': return wrap(`<rect x="22" y="12" width="56" height="56" ${st}/>`, 'hình A');
      case 'chunhat': return wrap(`<rect x="10" y="20" width="80" height="44" ${st}/>`, 'hình A');
      case 'tamgiac': return wrap(`<polygon points="50,8 90,72 10,72" ${st}/>`, 'hình B');
      case 'tamgiac2': return wrap(`<polygon points="12,15 88,35 30,72" ${st}/>`, 'hình B');
      case 'tron': return wrap(`<circle cx="50" cy="40" r="32" ${st}/>`, 'hình C');
      case 'ngugiac': return wrap(`<polygon points="50,6 90,34 75,74 25,74 10,34" ${st}/>`, 'hình D');
      case 'doanthang': return wrap(`<line x1="12" y1="50" x2="88" y2="30" stroke="currentColor" stroke-width="3"/><circle cx="12" cy="50" r="4" fill="currentColor"/><circle cx="88" cy="30" r="4" fill="currentColor"/><text x="12" y="70" font-size="13" fill="currentColor">A</text><text x="82" y="22" font-size="13" fill="currentColor">B</text>`, 'hình');
      case 'duongthang': return wrap(`<line x1="0" y1="56" x2="100" y2="24" stroke="currentColor" stroke-width="3"/><circle cx="30" cy="46.4" r="4" fill="currentColor"/><circle cx="70" cy="33.6" r="4" fill="currentColor"/><text x="26" y="66" font-size="13" fill="currentColor">A</text><text x="66" y="25" font-size="13" fill="currentColor">B</text>`, 'hình');
      case 'duongcong': return wrap(`<path d="M8 55 C 30 5, 55 75, 92 25" fill="none" stroke="currentColor" stroke-width="3"/>`, 'hình');
      case 'gapkhuc': return wrap(`<polyline points="8,62 32,20 58,58 92,18" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="8" cy="62" r="3.5" fill="currentColor"/><circle cx="32" cy="20" r="3.5" fill="currentColor"/><circle cx="58" cy="58" r="3.5" fill="currentColor"/><circle cx="92" cy="18" r="3.5" fill="currentColor"/>`, 'hình');
    }
  };

  SVG.points3 = (straight) => {
    const pts = straight ? [[30, 80], [110, 55], [190, 30]] : [[30, 80], [110, 30], [190, 70]];
    let s = `<svg class="fig" viewBox="0 0 220 110" role="img" aria-label="Ba điểm A, B, C">`;
    pts.forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="5" fill="var(--accent)"/><text x="${x}" y="${y - 12}" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">${'ABC'[i]}</text>`; });
    return s + '</svg>';
  };

  const THU = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  SVG.calendar = (year, month) => {
    const first = new Date(year, month - 1, 1).getDay();
    const days = new Date(year, month, 0).getDate();
    const head = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
    let start = (first + 6) % 7, html = `<div class="cal"><div class="cal-title">Tháng ${month} năm ${year}</div><table><thead><tr>${head.map((h) => `<th>${h.replace('Thứ ', 'T.').replace('Chủ nhật', 'CN')}</th>`).join('')}</tr></thead><tbody><tr>`;
    for (let i = 0; i < start; i++) html += '<td></td>';
    for (let d = 1; d <= days; d++) {
      html += `<td>${d}</td>`;
      if ((start + d) % 7 === 0 && d < days) html += '</tr><tr>';
    }
    return html + '</tr></tbody></table></div>';
  };

  /* ---------- Nhóm câu hỏi ---------- */
  const noCarryAdd = (max) => { let a, b; do { a = rnd(10, max - 1); b = rnd(1, max - a); } while ((a % 10) + (b % 10) >= 10 || a + b > max); return [a, b]; };
  const noBorrowSub = () => { let a, b; do { a = rnd(20, 99); b = rnd(1, a - 1); } while ((a % 10) < (b % 10)); return [a, b]; };
  const carryAdd = (lv) => {
    let a, b;
    do {
      if (lv === 1) { a = rnd(11, 89); b = rnd(2, 9); }
      else { a = rnd(11, 79); b = rnd(11, 89 - a + 10); }
    } while ((a % 10) + (b % 10) < 10 || a + b > 100);
    return [a, b];
  };
  const borrowSub = (lv) => {
    let a, b;
    do {
      a = rnd(21, 100);
      b = lv === 1 ? rnd(2, 9) : rnd(11, a - 2);
    } while ((a % 10) >= (b % 10) || b >= a);
    return [a, b];
  };

  const NAMES = ['An', 'Bình', 'Lan', 'Minh', 'Hà', 'Nam', 'Mai', 'Tú', 'Hoa', 'Khôi', 'Ngọc', 'Phúc'];
  const ITEMS = [['quả cam', 'quả'], ['nhãn vở', 'nhãn vở'], ['bông hoa', 'bông hoa'], ['viên bi', 'viên bi'], ['quyển truyện', 'quyển truyện'], ['cái kẹo', 'cái kẹo'], ['con tem', 'con tem']];

  const T = [];

  T.push({
    id: 'm1', chu: 'Ôn tập và bổ sung', name: 'Các số đến 100', sgk: 'Bài 1 · trang 6',
    gens: [
      (lv) => { const n = rnd(lv === 1 ? 11 : 21, lv === 3 ? 100 : 99); return mc(`Số “${docSo(n)}” viết là:`, n, [n % 10 * 10 + Math.floor(n / 10), ...numWrongs(n, 10, 2, 0)].filter((x) => x !== n && x <= 100), { explain: `“${docSo(n)}” viết là ${n}.` }); },
      (lv) => { const n = rnd(11, 99); return mc(`Số ${n} đọc là:`, docSo(n), [docSo(n % 10 * 10 + Math.floor(n / 10) || 1), docSo(Math.min(99, n + 1)), docSo(Math.max(10, n - 10))], { explain: `${n} đọc là “${docSo(n)}”.` }); },
      (lv) => { const c = rnd(1, 9), d = rnd(0, 9), n = c * 10 + d; return mc(`Số ${n} gồm:`, `${c} chục và ${d} đơn vị`, [`${d} chục và ${c} đơn vị`, `${c} chục và ${d + 1 > 9 ? d - 1 : d + 1} đơn vị`, `${c + 1 > 9 ? c - 1 : c + 1} chục và ${d} đơn vị`], { explain: `${n} gồm ${c} chục và ${d} đơn vị.` }); },
      (lv) => { let a = rnd(10, 99), b = lv === 3 ? a % 10 * 10 + Math.floor(a / 10) : rnd(10, 99); if (Math.random() < 0.15) b = a; const s = a > b ? '>' : a < b ? '<' : '='; return mc(`Chọn dấu thích hợp: ${a} ☐ ${b}`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: `${a} ${s} ${b}.` }); },
      (lv) => { const arr = shuffle([rnd(10, 30), rnd(31, 60), rnd(61, 80), rnd(81, 99)]); const big = Math.random() < 0.5; const ans = big ? Math.max(...arr) : Math.min(...arr); return mc(`Số ${big ? 'lớn nhất' : 'bé nhất'} trong các số ${arr.join(', ')} là:`, ans, arr.filter((x) => x !== ans), { explain: `Số ${big ? 'lớn nhất' : 'bé nhất'} là ${ans}.` }); },
      (lv) => { const c = rnd(2, 9) * 10; return num(`Số tròn chục liền sau ${c} là số nào?`, c + 10, { explain: `Đếm thêm 1 chục: ${c} → ${c + 10}.` }); }
    ]
  });

  T.push({
    id: 'm2', chu: 'Ôn tập và bổ sung', name: 'Tia số. Số liền trước, số liền sau', sgk: 'Bài 2 · trang 10',
    gens: [
      (lv) => { const n = rnd(lv === 1 ? 2 : 11, 99); return num(`Số liền sau của ${n} là số nào?`, n + 1, { explain: `Số liền sau thì lớn hơn 1 đơn vị: ${n} + 1 = ${n + 1}.` }); },
      (lv) => { const n = rnd(lv === 1 ? 2 : 11, 100); return num(`Số liền trước của ${n} là số nào?`, n - 1, { explain: `Số liền trước thì bé hơn 1 đơn vị: ${n} − 1 = ${n - 1}.` }); },
      (lv) => { const step = lv === 3 ? 10 : 1; const start = step === 10 ? 0 : rnd(10, 90); const vals = Array.from({ length: 7 }, (_, i) => start + i * step); const mi = rnd(1, 5); return num('Tìm số còn thiếu trên tia số:', vals[mi], { visual: SVG.numberLine(vals, mi), explain: `Các số trên tia số cách đều ${step} đơn vị, số còn thiếu là ${vals[mi]}.` }); },
      (lv) => { const n = rnd(11, 98); return num(`Số ở giữa ${n - 1} và ${n + 1} là số nào?`, n, { explain: `${n - 1}, ${n}, ${n + 1}.` }); },
      (lv) => { const n = rnd(20, 90); return mc(`Ba số nào là ba số liền nhau?`, `${n}, ${n + 1}, ${n + 2}`, [`${n}, ${n + 2}, ${n + 4}`, `${n}, ${n + 10}, ${n + 20}`, `${n + 2}, ${n + 1}, ${n + 3}`], { explain: `Mỗi số hơn số trước 1 đơn vị.` }); }
    ]
  });

  T.push({
    id: 'm3', chu: 'Ôn tập và bổ sung', name: 'Thành phần của phép cộng, phép trừ', sgk: 'Bài 3 · trang 13',
    gens: [
      (lv) => { const [a, b] = noCarryAdd(99); const part = pick([['tổng', a + b], ['số hạng', pick([a, b])]]); return mc(`Trong phép cộng ${a} + ${b} = ${a + b}, số ${part[1]} gọi là gì?`, part[0], ['số hạng', 'tổng', 'hiệu', 'số bị trừ'].filter((x) => x !== part[0]), { explain: `Số hạng + Số hạng = Tổng.` }); },
      (lv) => { const [a, b] = noBorrowSub(); const part = pick([['số bị trừ', a], ['số trừ', b], ['hiệu', a - b]]); return mc(`Trong phép trừ ${a} − ${b} = ${a - b}, số ${part[1]} gọi là gì?`, part[0], ['số bị trừ', 'số trừ', 'hiệu', 'tổng'].filter((x) => x !== part[0]), { explain: `Số bị trừ − Số trừ = Hiệu.` }); },
      (lv) => { const [a, b] = noCarryAdd(99); return num(`Tính tổng, biết hai số hạng là ${a} và ${b}.`, a + b, { explain: `${a} + ${b} = ${a + b}.` }); },
      (lv) => { const [a, b] = noBorrowSub(); return num(`Tính hiệu, biết số bị trừ là ${a}, số trừ là ${b}.`, a - b, { explain: `${a} − ${b} = ${a - b}.` }); }
    ]
  });

  T.push({
    id: 'm4', chu: 'Ôn tập và bổ sung', name: 'Hơn, kém nhau bao nhiêu', sgk: 'Bài 4 · trang 16',
    gens: [
      (lv) => { const b = rnd(10, 60), d = rnd(2, 30), a = b + d; return num(`Số ${a} hơn số ${b} bao nhiêu đơn vị?`, d, { explain: `${a} − ${b} = ${d}.` }); },
      (lv) => { const b = rnd(10, 60), d = rnd(2, 30), a = b + d; return num(`Số ${b} kém số ${a} bao nhiêu đơn vị?`, d, { explain: `${a} − ${b} = ${d}.` }); },
      (lv) => { const [x, y] = shuffle(NAMES).slice(0, 2), it = pick(ITEMS); let a, b; do { a = rnd(12, 48); b = rnd(10, a - 1); } while (a % 10 < b % 10); return num(`${x} có ${a} ${it[0]}, ${y} có ${b} ${it[0]}. Hỏi ${x} có nhiều hơn ${y} bao nhiêu ${it[1]}?`, a - b, { explain: `${a} − ${b} = ${a - b} (${it[1]}).` }); }
    ]
  });

  T.push({
    id: 'm5', chu: 'Ôn tập và bổ sung', name: 'Cộng, trừ (không nhớ) trong phạm vi 100', sgk: 'Bài 5–6 · trang 19',
    gens: [
      (lv) => { const [a, b] = noCarryAdd(lv === 1 ? 59 : 99); return num(`${a} + ${b} = ?`, a + b, { explain: `Cộng đơn vị với đơn vị, chục với chục: ${a} + ${b} = ${a + b}.` }); },
      (lv) => { const [a, b] = noBorrowSub(); return num(`${a} − ${b} = ?`, a - b, { explain: `Trừ đơn vị với đơn vị, chục với chục: ${a} − ${b} = ${a - b}.` }); },
      (lv) => { const [a, b] = noCarryAdd(99); return num('Đặt tính rồi tính:', a + b, { visual: column(a, '+', b), explain: `${a} + ${b} = ${a + b}.` }); },
      (lv) => { const [a, b] = noBorrowSub(); return num('Đặt tính rồi tính:', a - b, { visual: column(a, '−', b), explain: `${a} − ${b} = ${a - b}.` }); },
      (lv) => { const [a, b] = noCarryAdd(99); const x = pick(NAMES); return num(`Lớp của ${x} có ${a} bạn nam và ${b} bạn nữ. Hỏi lớp có tất cả bao nhiêu bạn?`, a + b, { explain: `${a} + ${b} = ${a + b} (bạn).` }); }
    ]
  });

  const qua10 = (lv) => { let a, b; do { a = lv === 1 ? 9 : lv === 2 ? pick([8, 7, 9]) : rnd(3, 9); b = rnd(2, 9); } while (a + b <= 10); return [a, b]; };
  T.push({
    id: 'm6', chu: 'Phép cộng, phép trừ trong phạm vi 20', name: 'Phép cộng (qua 10) trong phạm vi 20', sgk: 'Bài 7–8 · trang 26',
    gens: [
      (lv) => { const [a, b] = qua10(lv); return num(`${a} + ${b} = ?`, a + b, { explain: `Tách ${b} = ${10 - a} + ${b - (10 - a)}; ${a} + ${10 - a} = 10; 10 + ${b - (10 - a)} = ${a + b}.` }); },
      (lv) => { const [a, b] = qua10(lv); const need = 10 - a; return num(`${a} + ${b} = ${a} + ${need} + ?`, b - need, { explain: `${b} = ${need} + ${b - need}, nên ${a} + ${b} = ${a} + ${need} + ${b - need}.` }); },
      (lv) => { const [a, b] = qua10(lv); return num(`${a} + ? = ${a + b}`, b, { explain: `${a} + ${b} = ${a + b}.` }); },
      (lv) => { const [a, b] = qua10(lv); const c = Math.random() < .5 ? a + b : a + b + pick([-1, 1]); const s = a + b > c ? '>' : a + b < c ? '<' : '='; return mc(`${a} + ${b} ☐ ${c}`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: `${a} + ${b} = ${a + b}, mà ${a + b} ${s} ${c}.` }); }
    ]
  });

  const ADD_STORIES = [
    (a, b) => [`Trong vườn có ${a} con gà, mẹ mua thêm ${b} con gà nữa. Hỏi trong vườn có tất cả bao nhiêu con gà?`, 'con gà'],
    (a, b) => [`Trên cành có ${a} con chim, có thêm ${b} con chim bay đến. Hỏi trên cành có tất cả bao nhiêu con chim?`, 'con chim'],
    (a, b) => [`Bình có ${a} viên bi, anh cho Bình thêm ${b} viên bi. Hỏi Bình có tất cả bao nhiêu viên bi?`, 'viên bi']
  ];
  const SUB_STORIES = [
    (a, b) => [`Trong giỏ có ${a} quả cam, mẹ lấy ra ${b} quả. Hỏi trong giỏ còn lại bao nhiêu quả cam?`, 'quả cam'],
    (a, b) => [`Trên bến có ${a} chiếc thuyền, ${b} chiếc thuyền rời bến. Hỏi trên bến còn lại bao nhiêu chiếc thuyền?`, 'chiếc thuyền'],
    (a, b) => [`Lan có ${a} cái kẹo, Lan cho bạn ${b} cái. Hỏi Lan còn lại bao nhiêu cái kẹo?`, 'cái kẹo']
  ];
  T.push({
    id: 'm7', chu: 'Phép cộng, phép trừ trong phạm vi 20', name: 'Bài toán thêm, bớt một số đơn vị', sgk: 'Bài 9 · trang 36',
    gens: [
      (lv) => { const [a, b] = qua10(lv); const [q, u] = pick(ADD_STORIES)(a, b); return num(q, a + b, { explain: `${a} + ${b} = ${a + b} (${u}).` }); },
      (lv) => { const a = rnd(11, 18), b = rnd(a - 9, 9); const [q, u] = pick(SUB_STORIES)(a, b); return num(q, a - b, { explain: `${a} − ${b} = ${a - b} (${u}).` }); },
      (lv) => { const a = rnd(11, 18), b = rnd(a - 9, 9); const add = Math.random() < .5; return mc(`Có ${add ? a - b : a} con vịt, ${add ? `thêm ${b} con nữa` : `bớt đi ${b} con`}. Phép tính đúng là:`, add ? `${a - b} + ${b}` : `${a} − ${b}`, add ? [`${a - b} − ${b}`, `${b} − ${a - b}`, `${a} + ${b}`] : [`${a} + ${b}`, `${b} − ${a}`, `${a - b} + ${b}`], { explain: add ? 'Thêm thì làm phép cộng.' : 'Bớt thì làm phép trừ.' }); }
    ]
  });

  const qua10sub = (lv) => { let a, b; do { a = lv === 1 ? rnd(11, 13) : rnd(11, 18); b = rnd(2, 9); } while (a - b >= 10 || a - b < 1 || a % 10 >= b); return [a, b]; };
  T.push({
    id: 'm8', chu: 'Phép cộng, phép trừ trong phạm vi 20', name: 'Phép trừ (qua 10) trong phạm vi 20', sgk: 'Bài 11–12 · trang 41',
    gens: [
      (lv) => { const [a, b] = qua10sub(lv); return num(`${a} − ${b} = ?`, a - b, { explain: `Tách ${b} = ${a - 10} + ${b - (a - 10)}; ${a} − ${a - 10} = 10; 10 − ${b - (a - 10)} = ${a - b}.` }); },
      (lv) => { const [a, b] = qua10sub(lv); return num(`${a} − ? = ${a - b}`, b, { explain: `${a} − ${b} = ${a - b}.` }); },
      (lv) => { const [a, b] = qua10sub(lv); return num(`? − ${b} = ${a - b}`, a, { explain: `Lấy hiệu cộng số trừ: ${a - b} + ${b} = ${a}.` }); },
      (lv) => { const [a, b] = qua10sub(lv); const [c, d] = qua10sub(lv); const x = a - b, y = c - d; const s = x > y ? '>' : x < y ? '<' : '='; return mc(`${a} − ${b} ☐ ${c} − ${d}`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: `${a} − ${b} = ${x}; ${c} − ${d} = ${y}.` }); }
    ]
  });

  T.push({
    id: 'm9', chu: 'Phép cộng, phép trừ trong phạm vi 20', name: 'Bài toán về nhiều hơn, ít hơn', sgk: 'Bài 13 · trang 50',
    gens: [
      (lv) => { const a = rnd(5, 12), d = rnd(2, 8); return num(`Tổ Một có ${a} bạn, tổ Hai có nhiều hơn tổ Một ${d} bạn. Hỏi tổ Hai có bao nhiêu bạn?`, a + d, { explain: `Nhiều hơn thì cộng: ${a} + ${d} = ${a + d} (bạn).` }); },
      (lv) => { const a = rnd(11, 18), d = rnd(2, a - 3); return num(`Hà gấp được ${a} ngôi sao, Mai gấp được ít hơn Hà ${d} ngôi sao. Hỏi Mai gấp được bao nhiêu ngôi sao?`, a - d, { explain: `Ít hơn thì trừ: ${a} − ${d} = ${a - d} (ngôi sao).` }); },
      (lv) => { const a = rnd(7, 12), d = rnd(3, 8); return num(`Cây cam có ${a} quả, cây bưởi có nhiều hơn cây cam ${d} quả. Hỏi cây bưởi có bao nhiêu quả?`, a + d, { explain: `${a} + ${d} = ${a + d} (quả).` }); },
      (lv) => { const a = rnd(11, 17), d = rnd(2, 8); const more = Math.random() < .5; return mc(`Đội Đỏ có ${a} bạn. Đội Xanh ${more ? 'nhiều hơn' : 'ít hơn'} đội Đỏ ${d} bạn. Phép tính tìm số bạn đội Xanh là:`, more ? `${a} + ${d}` : `${a} − ${d}`, more ? [`${a} − ${d}`, `${d} − ${a}`] : [`${a} + ${d}`, `${d} + ${a}`], { explain: more ? 'Nhiều hơn thì cộng.' : 'Ít hơn thì trừ.' }); }
    ]
  });

  T.push({
    id: 'm10', chu: 'Làm quen với khối lượng, dung tích', name: 'Ki-lô-gam (kg)', sgk: 'Bài 15 · trang 57',
    gens: [
      (lv) => { const items = shuffle([['Quả dưa', 'Quả cam'], ['Bao gạo', 'Túi kẹo'], ['Quả bí', 'Quả táo']])[0]; const leftHeavy = Math.random() < .5; const [L, R] = leftHeavy ? items : [items[1], items[0]]; return mc('Vật nào nặng hơn?', items[0], [items[1]], { visual: SVG.balance(L, R, leftHeavy ? 1 : -1), explain: 'Đĩa cân thấp hơn là đĩa có vật nặng hơn.' }); },
      (lv) => { const a = rnd(5, 40), b = rnd(2, 30); return num(`${a} kg + ${b} kg = ? kg`, a + b, { unit: 'kg', explain: `${a} + ${b} = ${a + b}, nên ${a} kg + ${b} kg = ${a + b} kg.` }); },
      (lv) => { const a = rnd(20, 60), b = rnd(2, a - 5); return num(`${a} kg − ${b} kg = ? kg`, a - b, { unit: 'kg', explain: `${a} − ${b} = ${a - b}.` }); },
      (lv) => { const a = rnd(10, 30), b = rnd(5, 20); return num(`Bao gạo nặng ${a} kg, bao đường nặng ${b} kg. Hỏi cả hai bao nặng bao nhiêu ki-lô-gam?`, a + b, { unit: 'kg', explain: `${a} + ${b} = ${a + b} (kg).` }); },
      (lv) => { const w = rnd(2, 9); return mc(`Quả bí đặt trên cân thăng bằng với các quả cân: 1 kg và ${w - 1} kg. Quả bí nặng bao nhiêu?`, `${w} kg`, [`${w - 1} kg`, `${w + 1} kg`, `1 kg`], { visual: SVG.balance('Quả bí', `1 kg, ${w - 1} kg`, 0), explain: `1 + ${w - 1} = ${w}, nên quả bí nặng ${w} kg.` }); }
    ]
  });

  T.push({
    id: 'm11', chu: 'Làm quen với khối lượng, dung tích', name: 'Lít (l)', sgk: 'Bài 16–18 · trang 62',
    gens: [
      (lv) => { const a = rnd(3, 40), b = rnd(2, 30); return num(`${a} l + ${b} l = ? l`, a + b, { unit: 'l', explain: `${a} + ${b} = ${a + b}.` }); },
      (lv) => { const a = rnd(10, 50), b = rnd(2, a - 2); return num(`${a} l − ${b} l = ? l`, a - b, { unit: 'l', explain: `${a} − ${b} = ${a - b}.` }); },
      (lv) => { const a = rnd(10, 20), b = rnd(2, 9); return num(`Can to đựng ${a} l nước, đã rót ra ${b} l. Hỏi trong can còn lại bao nhiêu lít nước?`, a - b, { unit: 'l', explain: `${a} − ${b} = ${a - b} (l).` }); },
      (lv) => { const a = rnd(2, 9), b = rnd(2, 9); return num(`Thùng thứ nhất có ${a} l dầu, thùng thứ hai có ${b} l dầu. Cả hai thùng có bao nhiêu lít dầu?`, a + b, { unit: 'l', explain: `${a} + ${b} = ${a + b} (l).` }); },
      (lv) => { const a = rnd(2, 9); let b; do { b = rnd(2, 9); } while (b === a); return mc(`Bình xanh chứa ${a} l nước, bình đỏ chứa ${b} l nước. Bình nào chứa nhiều nước hơn?`, a > b ? 'Bình xanh' : 'Bình đỏ', [a > b ? 'Bình đỏ' : 'Bình xanh', 'Hai bình bằng nhau'], { explain: `${Math.max(a, b)} l nhiều hơn ${Math.min(a, b)} l.` }); }
    ]
  });

  T.push({
    id: 'm12', chu: 'Phép cộng, phép trừ (có nhớ) trong phạm vi 100', name: 'Phép cộng có nhớ trong phạm vi 100', sgk: 'Bài 19–21 · trang 72',
    gens: [
      (lv) => { const [a, b] = carryAdd(lv); return num(`${a} + ${b} = ?`, a + b, { explain: `${a % 10} + ${b % 10} = ${a % 10 + b % 10}, viết ${(a + b) % 10} nhớ 1; ${Math.floor(a / 10)} + ${Math.floor(b / 10)} + 1 = ${Math.floor(a / 10) + Math.floor(b / 10) + 1}. Vậy ${a} + ${b} = ${a + b}.` }); },
      (lv) => { const [a, b] = carryAdd(Math.max(lv, 2)); return num('Đặt tính rồi tính:', a + b, { visual: column(a, '+', b), explain: `${a} + ${b} = ${a + b} (nhớ 1 sang hàng chục).` }); },
      (lv) => { const [a, b] = carryAdd(lv); const x = pick(NAMES); return num(`Thư viện có ${a} quyển truyện, ${x} mang tặng thêm ${b} quyển. Hỏi thư viện có tất cả bao nhiêu quyển truyện?`, a + b, { explain: `${a} + ${b} = ${a + b} (quyển).` }); },
      (lv) => { const [a, b] = carryAdd(lv); const wrong = a + b - 10; return mc(`Bạn Tí tính ${a} + ${b} = ${wrong}. Tí tính đúng hay sai?`, 'Sai', ['Đúng'], { keepOrder: ['Đúng', 'Sai'], explain: `Tí quên nhớ 1. Đúng là ${a} + ${b} = ${a + b}.` }); }
    ]
  });

  T.push({
    id: 'm13', chu: 'Phép cộng, phép trừ (có nhớ) trong phạm vi 100', name: 'Phép trừ có nhớ trong phạm vi 100', sgk: 'Bài 22–24 · trang 83',
    gens: [
      (lv) => { const [a, b] = borrowSub(lv); return num(`${a} − ${b} = ?`, a - b, { explain: `${a % 10} không trừ được ${b % 10}, lấy ${a % 10 + 10} − ${b % 10} = ${a % 10 + 10 - b % 10}, viết ${(a - b) % 10} nhớ 1. Vậy ${a} − ${b} = ${a - b}.` }); },
      (lv) => { const [a, b] = borrowSub(Math.max(lv, 2)); return num('Đặt tính rồi tính:', a - b, { visual: column(a, '−', b), explain: `${a} − ${b} = ${a - b}.` }); },
      (lv) => { const [a, b] = borrowSub(lv); return num(`Một cửa hàng có ${a} chiếc áo, đã bán ${b} chiếc áo. Hỏi cửa hàng còn lại bao nhiêu chiếc áo?`, a - b, { explain: `${a} − ${b} = ${a - b} (chiếc áo).` }); },
      (lv) => { const [a, b] = borrowSub(lv); return num(`? + ${b} = ${a}`, a - b, { explain: `Lấy tổng trừ số hạng đã biết: ${a} − ${b} = ${a - b}.` }); }
    ]
  });

  T.push({
    id: 'm14', chu: 'Làm quen với hình phẳng', name: 'Điểm, đoạn thẳng, đường thẳng, đường cong', sgk: 'Bài 25 · trang 98',
    gens: [
      (lv) => { const kinds = [['doanthang', 'Đoạn thẳng AB'], ['duongthang', 'Đường thẳng AB'], ['duongcong', 'Đường cong'], ['gapkhuc', 'Đường gấp khúc']]; const [k, name] = pick(kinds); return mc('Hình vẽ dưới đây là gì?', name, kinds.map((x) => x[1]).filter((x) => x !== name), { visual: shapeSvg(k).replace('class="shape"', 'class="fig small"'), explain: `Đây là ${name.charAt(0).toLowerCase() + name.slice(1)}.` }); },
      (lv) => { const s = Math.random() < .5; return mc('Ba điểm A, B, C có thẳng hàng không?', s ? 'Có, ba điểm thẳng hàng' : 'Không thẳng hàng', [s ? 'Không thẳng hàng' : 'Có, ba điểm thẳng hàng'], { keepOrder: ['Có, ba điểm thẳng hàng', 'Không thẳng hàng'], visual: SVG.points3(s), explain: s ? 'Ba điểm cùng nằm trên một đường thẳng.' : 'Ba điểm không cùng nằm trên một đường thẳng.' }); },
      (lv) => { return num('Trên đường thẳng có ba điểm A, B, C. Có bao nhiêu đoạn thẳng có hai đầu là hai trong ba điểm đó?', 3, { visual: SVG.points3(true), explain: 'Có 3 đoạn thẳng: AB, BC, AC.' }); },
      (lv) => mc('Đoạn thẳng là đường như thế nào?', 'Đường thẳng có hai điểm đầu mút', ['Đường không thẳng, uốn lượn', 'Đường kéo dài mãi hai phía', 'Gồm nhiều đoạn nối nhau'], { explain: 'Đoạn thẳng có hai đầu là hai điểm.' })
    ]
  });

  T.push({
    id: 'm15', chu: 'Làm quen với hình phẳng', name: 'Đường gấp khúc. Hình tứ giác', sgk: 'Bài 26–28 · trang 102',
    gens: [
      (lv) => { const n = lv === 1 ? 2 : lv === 2 ? 3 : 4; const lens = Array.from({ length: n }, () => rnd(2, 9)); return num('Tính độ dài đường gấp khúc (cm):', lens.reduce((a, b) => a + b, 0), { unit: 'cm', visual: SVG.brokenLine(lens), explain: `Cộng độ dài các đoạn: ${lens.join(' + ')} = ${lens.reduce((a, b) => a + b, 0)} (cm).` }); },
      (lv) => { const n = rnd(2, 4); const lens = Array.from({ length: n }, () => rnd(2, 6)); return num('Đường gấp khúc dưới đây gồm mấy đoạn thẳng?', n, { visual: SVG.brokenLine(lens), explain: `Đường gấp khúc gồm ${n} đoạn thẳng.` }); },
      (lv) => { const right = pick(['tugiac1', 'tugiac2', 'vuong', 'chunhat']); const opts = shuffle([right, 'tamgiac', pick(['tron', 'ngugiac']), 'tamgiac2']); return { kind: 'mc', q: 'Hình nào là hình tứ giác?', options: opts.map((k) => ({ html: shapeSvg(k) })), answer: opts.indexOf(right), explain: 'Hình tứ giác có 4 cạnh và 4 đỉnh.' }; },
      (lv) => { const k = pick([['tamgiac', 3], ['tugiac1', 4], ['ngugiac', 5], ['chunhat', 4]]); return num('Hình dưới đây có mấy cạnh?', k[1], { visual: shapeSvg(k[0]).replace('class="shape"', 'class="fig small"'), explain: `Hình có ${k[1]} cạnh.` }); }
    ]
  });

  const timeText = (h, m) => m === 0 ? `${h} giờ` : m === 30 ? `${h} giờ rưỡi` : `${h} giờ ${m} phút`;
  T.push({
    id: 'm16', chu: 'Ngày – giờ, giờ – phút, ngày – tháng', name: 'Ngày – giờ, giờ – phút. Xem đồng hồ', sgk: 'Bài 29, 31 · trang 112',
    gens: [
      (lv) => { const h = rnd(1, 12); const m = lv === 1 ? 0 : lv === 2 ? pick([0, 30]) : pick([15, 30, 0]); const ans = timeText(h, m); const w = [timeText(h % 12 + 1, m), timeText(h, m === 0 ? 30 : 0), timeText((h + 10) % 12 + 1, m)]; return mc('Đồng hồ chỉ mấy giờ?', ans, w, { visual: SVG.clock(h, m), explain: `Kim ngắn chỉ giờ, kim dài chỉ phút: ${ans}.` }); },
      (lv) => pick([
        () => num('Một ngày có bao nhiêu giờ?', 24, { explain: 'Một ngày có 24 giờ.' }),
        () => num('1 giờ bằng bao nhiêu phút?', 60, { explain: '1 giờ = 60 phút.' }),
        () => { const h = rnd(13, 23); return num(`${h} giờ còn gọi là mấy giờ chiều (hoặc tối)?`, h - 12, { explain: `${h} − 12 = ${h - 12}, nên ${h} giờ là ${h - 12} giờ ${h < 18 ? 'chiều' : 'tối'}.` }); }
      ])(),
      (lv) => { const c = pick([['Em ăn sáng', 6, 'sáng'], ['Em đi ngủ', 21, 'tối'], ['Em ăn trưa', 11, 'trưa'], ['Em tan học', 16, 'chiều']]); const opts = { sáng: '6 giờ sáng', tối: '9 giờ tối', trưa: '11 giờ trưa', chiều: '4 giờ chiều' }; return mc(`${c[0]} lúc mấy giờ là hợp lí nhất?`, opts[c[2]], Object.values(opts).filter((x) => x !== opts[c[2]]), { explain: `${c[0]} thường vào ${opts[c[2]]}.` }); },
      (lv) => { const h = rnd(6, 10), d = rnd(1, 3); return num(`Em bắt đầu học lúc ${h} giờ, học xong lúc ${h + d} giờ. Em học trong mấy giờ?`, d, { explain: `${h + d} − ${h} = ${d} (giờ).` }); }
    ]
  });

  T.push({
    id: 'm17', chu: 'Ngày – giờ, giờ – phút, ngày – tháng', name: 'Ngày – tháng. Xem lịch', sgk: 'Bài 30–32 · trang 116',
    gens: [
      (lv) => { const y = new Date().getFullYear(), m = rnd(1, 12), days = new Date(y, m, 0).getDate(), d = rnd(1, days); const ans = THU[new Date(y, m - 1, d).getDay()]; return mc(`Xem tờ lịch: ngày ${d} tháng ${m} là thứ mấy?`, ans, shuffle(THU.filter((x) => x !== ans)).slice(0, 3), { visual: SVG.calendar(y, m), explain: `Tìm số ${d} trên tờ lịch rồi nhìn lên cột: ${ans}.` }); },
      (lv) => { const y = new Date().getFullYear(), m = pick([1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), days = new Date(y, m, 0).getDate(); return num(`Xem tờ lịch: tháng ${m} có bao nhiêu ngày?`, days, { visual: SVG.calendar(y, m), explain: `Tháng ${m} có ${days} ngày.` }); },
      (lv) => { const y = new Date().getFullYear(), m = rnd(1, 12); const wd = rnd(0, 6); let d = 1; while (new Date(y, m - 1, d).getDay() !== wd) d++; return num(`Xem tờ lịch: ${THU[wd].toLowerCase()} đầu tiên của tháng ${m} là ngày nào?`, d, { visual: SVG.calendar(y, m), explain: `${THU[wd]} đầu tiên là ngày ${d}.` }); },
      (lv) => { const d = rnd(1, 21), k = pick([1, 2, 7]); const label = k === 7 ? 'một tuần lễ sau' : `${k} ngày sau`; return num(`Hôm nay là ngày ${d}. ${label.charAt(0).toUpperCase() + label.slice(1)} là ngày bao nhiêu (trong cùng tháng)?`, d + k, { explain: `${d} + ${k} = ${d + k}.${k === 7 ? ' Một tuần lễ có 7 ngày.' : ''}` }); },
      (lv) => num('Một tuần lễ có mấy ngày?', 7, { explain: 'Một tuần có 7 ngày: Thứ Hai đến Chủ nhật.' })
    ]
  });

  g.TOAN = { topics: T, SVG };
})(window);
