/* Ngân hàng sinh đề Toán 2, học kì 1 – bám theo mục lục SGK Toán 2 tập một (bộ Kết nối tri thức với cuộc sống).
   Mỗi hàm sinh nhận level 1..3 (dễ → khó) và trả về một câu hỏi mới mỗi lần gọi. */
(function (g) {
  const { rnd, pick, shuffle, mc, num, numWrongs, docSo, column, pics } = g.U;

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
      (lv) => { const n = rnd(lv === 1 ? 11 : 21, lv === 3 ? 100 : 99); return mc(`Số “${docSo(n)}” viết là:`, n, [n % 10 * 10 + Math.floor(n / 10), ...numWrongs(n, 10, 6, 0)].filter((x) => x !== n && x <= 100).slice(0, 3), { explain: `“${docSo(n)}” viết là ${n}.` }); },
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
      (lv) => { const [a, b] = noCarryAdd(99); const x = pick(NAMES); return num(`Vườn nhà ${x} có ${a} cây cam và ${b} cây bưởi. Hỏi vườn nhà ${x} có tất cả bao nhiêu cây?`, a + b, { explain: `${a} + ${b} = ${a + b} (cây).` }); }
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
      (lv) => mc('Đoạn thẳng là đường như thế nào?', 'Đường thẳng, có hai đầu là hai điểm', ['Đường không thẳng, uốn lượn', 'Đường thẳng kéo dài mãi về hai phía', 'Gồm nhiều đoạn nối nhau'], { explain: 'Đoạn thẳng là đường thẳng bị giới hạn bởi hai điểm ở hai đầu. Đường thẳng thì kéo dài mãi về hai phía.' })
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

  /* ---------- Bổ sung theo bài tập trong SGK (đọc kĩ lại sách, ngày 04/12) ---------- */
  const add = (id, gens) => { const t = T.find((x) => x.id === id); t.gens.push(...gens); };
  const DS = ['Đúng', 'Sai'];
  const ds = (q, ok, explain) => mc(q, ok ? 'Đúng' : 'Sai', DS, { keepOrder: DS, explain });
  const tomTat = (lines) => lines.map((l) => `${l[0]}: ${l[1]}`).join(' · ');

  add('m1', [
    (lv) => { const c = rnd(2, 9), d = rnd(1, 9), n = c * 10 + d; return pick([
      () => num(`Viết số thành tổng: ${n} = ${c * 10} + ?`, d, { explain: `${n} gồm ${c} chục và ${d} đơn vị, nên ${n} = ${c * 10} + ${d}.` }),
      () => num(`Viết số thành tổng: ${n} = ? + ${d}`, c * 10, { explain: `${n} = ${c * 10} + ${d}.` }),
      () => num(`Số nào bằng ${c * 10} + ${d}?`, n, { explain: `${c} chục và ${d} đơn vị là ${n}.` })
    ])(); },
    (lv) => { const arr = U_distinct(4, 10, 99); const asc = Math.random() < 0.5; const right = arr.slice().sort((a, b) => asc ? a - b : b - a); const w1 = right.slice().reverse(), w2 = [right[1], right[0], right[2], right[3]], w3 = [right[0], right[2], right[1], right[3]]; return mc(`Các số ${arr.join(', ')} viết theo thứ tự từ ${asc ? 'bé đến lớn' : 'lớn đến bé'} là:`, right.join(', '), [w1.join(', '), w2.join(', '), w3.join(', ')], { explain: `Thứ tự đúng: ${right.join(', ')}.` }); },
    (lv) => { const zero = lv === 3 && Math.random() < 0.5; const ds3 = zero ? [0, ...U_distinct(2, 1, 9)] : U_distinct(3, 1, 9); const nums = []; ds3.forEach((a) => ds3.forEach((b) => { if (a !== b && a !== 0) nums.push(a * 10 + b); })); const ask = pick(['count', 'max', 'min']); const cards = ds3.join(', ');
      if (ask === 'count') return mc(`Ghép hai trong ba thẻ số ${cards} được tất cả bao nhiêu số có hai chữ số khác nhau?`, nums.length, [6, 5, 4, 3].filter((x) => x !== nums.length), { explain: `Các số ghép được: ${nums.sort((a, b) => a - b).join(', ')}${zero ? ' (chữ số 0 không đứng đầu)' : ''}.` });
      const v = ask === 'max' ? Math.max(...nums) : Math.min(...nums); return num(`Ghép hai trong ba thẻ số ${cards}, số ${ask === 'max' ? 'lớn nhất' : 'bé nhất'} có hai chữ số ghép được là số nào?`, v, { explain: `Các số ghép được: ${nums.sort((a, b) => a - b).join(', ')}.` }); }
  ]);
  const U_distinct = (n, a, b) => { const set = new Set(); while (set.size < n) set.add(rnd(a, b)); return shuffle([...set]); };

  add('m2', [
    (lv) => { const n = rnd(2, 98); const kind = pick(['trước', 'sau']); const real = kind === 'trước' ? n - 1 : n + 1; const shown = Math.random() < 0.5 ? real : (kind === 'trước' ? n + 1 : n - 1); return ds(`Đúng hay sai: Số liền ${kind} của ${n} là ${shown}.`, shown === real, `Số liền ${kind} của ${n} là ${real}.`); },
    (lv) => pick([
      () => num('Số liền trước của số bé nhất có hai chữ số là số nào?', 9, { explain: 'Số bé nhất có hai chữ số là 10, số liền trước của 10 là 9.' }),
      () => num('Số liền sau của số lớn nhất có hai chữ số là số nào?', 100, { explain: 'Số lớn nhất có hai chữ số là 99, số liền sau của 99 là 100.' }),
      () => num('Số liền sau của số lớn nhất có một chữ số là số nào?', 10, { explain: 'Số lớn nhất có một chữ số là 9, liền sau 9 là 10.' }),
      () => num('Số liền trước của số tròn chục lớn nhất có hai chữ số là số nào?', 89, { explain: 'Số tròn chục lớn nhất có hai chữ số là 90, liền trước 90 là 89.' })
    ])(),
    (lv) => { const n = rnd(20, 90); return mc(`Ở giữa ${n} và ${n + 3} là những số nào?`, `${n + 1} và ${n + 2}`, [`${n} và ${n + 1}`, `${n + 2} và ${n + 3}`, `${n + 1} và ${n + 3}`], { explain: `${n}, ${n + 1}, ${n + 2}, ${n + 3}.` }); }
  ]);

  add('m4', [
    (lv) => { const kid = rnd(6, 9), who = pick([['bố', 28, 45], ['mẹ', 26, 40], ['anh', 10, 15], ['ông', 60, 75]]), age = rnd(who[1], who[2]); const x = pick(NAMES); return num(`${x} ${kid} tuổi, ${who[0]} của ${x} ${age} tuổi. Hỏi ${who[0]} hơn ${x} bao nhiêu tuổi?`, age - kid, { explain: `Bài giải: Số tuổi ${who[0]} hơn ${x} là: ${age} − ${kid} = ${age - kid} (tuổi).` }); },
    (lv) => { const a = rnd(5, 15), d = rnd(2, 8), b = a + d; const [c1, c2] = shuffle(['xanh', 'đỏ', 'vàng', 'tím']).slice(0, 2); return num(`Băng giấy màu ${c1} dài ${a} cm, băng giấy màu ${c2} dài ${b} cm. Băng giấy màu ${c1} ngắn hơn băng giấy màu ${c2} mấy xăng-ti-mét?`, d, { unit: 'cm', explain: `${b} cm − ${a} cm = ${d} cm.` }); },
    (lv) => { const a = rnd(50, 70), d = rnd(1, 9); return num(`Rô-bốt A cao ${a + d} cm, rô-bốt B cao ${a} cm. Rô-bốt A cao hơn rô-bốt B bao nhiêu xăng-ti-mét?`, d, { unit: 'cm', explain: `${a + d} − ${a} = ${d} (cm).` }); }
  ]);

  add('m5', [
    (lv) => { const a = rnd(1, 9) * 10, b = rnd(1, 10 - a / 10) * 10; return Math.random() < 0.5 ? num(`Tính nhẩm: ${a} + ${b} = ?`, a + b, { explain: `${a / 10} chục + ${b / 10} chục = ${(a + b) / 10} chục, nên ${a} + ${b} = ${a + b}.` }) : num(`Tính nhẩm: ${a + b} − ${b} = ?`, a, { explain: `${(a + b) / 10} chục − ${b / 10} chục = ${a / 10} chục, nên ${a + b} − ${b} = ${a}.` }); },
    (lv) => { let a, b, c; do { a = rnd(10, 60); b = rnd(5, 30); c = rnd(5, a + b - 1); } while ((a % 10) + (b % 10) >= 10 || ((a + b) % 10) < (c % 10) || a + b > 99); return num(`Tính: ${a} + ${b} − ${c} = ?`, a + b - c, { explain: `Tính từ trái sang phải: ${a} + ${b} = ${a + b}; ${a + b} − ${c} = ${a + b - c}.` }); },
    (lv) => { const t = rnd(2, 9) * 10, x = rnd(1, t / 10 - 1) * 10; return Math.random() < 0.5 ? num(`Số? ${t - x} + ? = ${t}`, x, { explain: `${t} − ${t - x} = ${x}.` }) : num(`Số? ${t} − ? = ${t - x}`, x, { explain: `${t} − ${t - x} = ${x}.` }); },
    (lv) => { const [a, b] = noBorrowSub(); const [c, d] = noCarryAdd(99); const x = a - b, y = c + d; const sg = x > y ? '>' : x < y ? '<' : '='; return mc(`${a} − ${b} ☐ ${c} + ${d}`, sg, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: `${a} − ${b} = ${x}; ${c} + ${d} = ${y}.` }); },
    (lv) => { let tot, used; do { tot = rnd(60, 99); used = rnd(20, tot - 10); } while ((tot % 10) < (used % 10)); return num(`Một rạp xiếc có ${tot} ghế, trong đó ${used} ghế đã có khán giả ngồi. Hỏi còn bao nhiêu ghế trống?`, tot - used, { explain: `Số ghế trống là: ${tot} − ${used} = ${tot - used} (ghế).` }); },
    (lv) => { let tot, a; do { tot = rnd(20, 39); a = rnd(10, tot - 5); } while ((tot % 10) < (a % 10)); if (Math.random() < 0.5) { const b = tot - a; return num(`Đàn trâu và bò nhà bác Bình có ${tot} con, trong đó có ${b} con bò. Hỏi có bao nhiêu con trâu?`, a, { explain: `${tot} − ${b} = ${a} (con).` }); } return num(`Đàn trâu và bò nhà bác Bình có ${tot} con, trong đó có ${a} con trâu. Hỏi có bao nhiêu con bò?`, tot - a, { explain: `Số con bò là: ${tot} − ${a} = ${tot - a} (con).` }); }
  ]);

  add('m6', [
    (lv) => { const target = rnd(11, 16); const right = (() => { const a = rnd(target - 9, 9); return `${a} + ${target - a}`; })(); const wr = []; while (wr.length < 3) { const a = rnd(3, 9), b = rnd(3, 9); if (a + b !== target && a + b > 10 && !wr.includes(`${a} + ${b}`)) wr.push(`${a} + ${b}`); } return mc(`Phép tính nào có kết quả bằng ${target}?`, right, wr, { explain: `${right} = ${target}.` }); },
    (lv) => { const [a, b] = qua10(lv); const st = pick([[`Trong ca-bin thứ nhất có ${a} người, ca-bin thứ hai có ${b} người. Hỏi hai ca-bin có tất cả bao nhiêu người?`, 'người'], [`Lớp em quyên góp được ${a} thùng quần áo và ${b} thùng sách vở. Hỏi lớp em quyên góp được tất cả bao nhiêu thùng?`, 'thùng'], [`Đoàn tàu có ${a} toa đã ra khỏi đường hầm, còn ${b} toa ở trong đường hầm. Hỏi đoàn tàu có tất cả bao nhiêu toa?`, 'toa']]); return num(st[0], a + b, { explain: `${a} + ${b} = ${a + b} (${st[1]}).` }); }
  ]);

  add('m7', [
    (lv) => { const add1 = Math.random() < 0.5; const a = add1 ? rnd(5, 9) : rnd(11, 18), b = add1 ? rnd(11 - a, 9) : rnd(a - 9, 9); const it = pick(['thuyền', 'quả trứng', 'bông hoa', 'con chim', 'bạn']); return num(`Giải bài toán theo tóm tắt: ${add1 ? tomTat([['Có', `${a} ${it}`], ['Thêm', `${b} ${it}`], ['Có tất cả', `… ${it}?`]]) : tomTat([['Có', `${a} ${it}`], ['Bớt', `${b} ${it}`], ['Còn lại', `… ${it}?`]])}`, add1 ? a + b : a - b, { explain: `${add1 ? `Số ${it} có tất cả là: ${a} + ${b} = ${a + b}` : `Số ${it} còn lại là: ${a} − ${b} = ${a - b}`}.` }); },
    (lv) => { const a = rnd(11, 18), b = rnd(a - 9, 9); const right = `Số con lợn còn lại là:`; return mc(`Đàn lợn nhà An có ${a} con, mẹ đã bán ${b} con. Hỏi đàn lợn còn lại bao nhiêu con? Câu lời giải nào đúng?`, right, ['Số con lợn có tất cả là:', 'Số con lợn mẹ bán là:', 'Số con lợn nhiều hơn là:'], { explain: `Bài hỏi “còn lại” nên lời giải là: Số con lợn còn lại là: ${a} − ${b} = ${a - b} (con).` }); },
    (lv) => { const a = rnd(10, 15), b = rnd(2, 5); return num(`Trên xe có ${a} bạn, đến điểm dừng có ${b} bạn xuống xe. Hỏi trên xe còn lại bao nhiêu bạn?`, a - b, { explain: `${a} − ${b} = ${a - b} (bạn).` }); }
  ]);

  add('m8', [
    (lv) => { const a = rnd(12, 18), b = a - 10, c = rnd(1, 9); return num(`Tính nhẩm: ${a} − ${b} − ${c} = ?`, 10 - c, { explain: `${a} − ${b} = 10; 10 − ${c} = ${10 - c}.` }); },
    (lv) => { const a = rnd(11, 16), b = rnd(a - 9, 9); return num(`Có ${a} bạn và ${b} quả bóng, mỗi bạn lấy một quả. Hỏi có bao nhiêu bạn không lấy được bóng?`, a - b, { explain: `${a} − ${b} = ${a - b} (bạn).` }); },
    (lv) => { const target = rnd(5, 9); const right = (() => { const a = rnd(11, 9 + target); return `${a} − ${a - target}`; })(); const wr = []; while (wr.length < 3) { const a = rnd(11, 18), b = rnd(a - 9, 9); if (a - b !== target && !wr.includes(`${a} − ${b}`) && a - b < 10) wr.push(`${a} − ${b}`); } return mc(`Phép trừ nào có hiệu bằng ${target}?`, right, wr, { explain: `${right} = ${target}.` }); }
  ]);

  add('m9', [
    (lv) => { const more = Math.random() < 0.5; const a = rnd(8, more ? 18 : 20), d = rnd(2, Math.min(8, more ? 20 - a : a - 2)); const [x, y, u] = pick([['Nam', 'Nữ', 'bạn'], ['Gà', 'Vịt', 'con'], ['Tàu thứ nhất', 'Tàu thứ hai', 'thùng hàng'], ['Đội Một', 'Đội Hai', 'người']]); return num(`Giải bài toán theo tóm tắt: ${tomTat([[x, `${a} ${u}`], [`${y} ${more ? 'nhiều hơn' : 'ít hơn'} ${x.charAt(0).toLowerCase() + x.slice(1)}`, `${d} ${u}`], [y, `… ${u}?`]])}`, more ? a + d : a - d, { explain: `${more ? 'Nhiều hơn thì cộng' : 'Ít hơn thì trừ'}: ${a} ${more ? '+' : '−'} ${d} = ${more ? a + d : a - d} (${u}).` }); }
  ]);

  add('m10', [
    (lv) => { const an = shuffle([['Mèo', 3], ['Chó', 9], ['Thỏ', 2], ['Gà', 2], ['Ngỗng', 5]].filter((x, i, arr) => arr.findIndex((y) => y[1] === x[1]) === i)).slice(0, 3); const heavy = Math.random() < 0.5; const ans = an.slice().sort((a, b) => heavy ? b[1] - a[1] : a[1] - b[1])[0][0]; return mc(`${an.map((x) => `${x[0]} nặng ${x[1]} kg`).join(', ')}. Con nào ${heavy ? 'nặng nhất' : 'nhẹ nhất'}?`, ans, an.map((x) => x[0]).filter((x) => x !== ans), { explain: `So sánh số ki-lô-gam: con ${ans.toLowerCase()} ${heavy ? 'nặng nhất' : 'nhẹ nhất'}.` }); },
    (lv) => { const a = rnd(20, 40), d = rnd(2, 6); const heavier = Math.random() < 0.5; return num(`Rô-bốt A cân nặng ${a} kg, rô-bốt B ${heavier ? 'nặng hơn' : 'nhẹ hơn'} rô-bốt A ${d} kg. Hỏi rô-bốt B cân nặng bao nhiêu ki-lô-gam?`, heavier ? a + d : a - d, { unit: 'kg', explain: `${a} ${heavier ? '+' : '−'} ${d} = ${heavier ? a + d : a - d} (kg).` }); },
    (lv) => { const k = rnd(2, 4); return mc(`Quả dưa hấu nặng bằng ${k} quả bưởi. Câu nào đúng?`, 'Quả dưa hấu nặng hơn 1 quả bưởi', ['Quả dưa hấu nhẹ hơn 1 quả bưởi', 'Quả dưa hấu nặng bằng 1 quả bưởi'], { explain: `Dưa hấu nặng bằng ${k} quả bưởi nên nặng hơn 1 quả bưởi.` }); },
    (lv) => { const it = pick([['Quả bóng bay', false], ['Bao gạo to', true], ['Chiếc lá', false], ['Quả dưa hấu to', true], ['Cái bút chì', false]]); const say = Math.random() < 0.5; return ds(`Đúng hay sai: ${it[0]} ${say ? 'nặng hơn' : 'nhẹ hơn'} 1 kg.`, say === it[1], `${it[0]} ${it[1] ? 'nặng hơn' : 'nhẹ hơn'} 1 kg.`); }
  ]);

  add('m11', [
    (lv) => { const a = rnd(5, 12), b = rnd(3, 12); const ask = pick(['tổng', 'hơn']); if (ask === 'hơn' && a === b) return num(`Bình A đựng ${a} cốc nước, bình B đựng ${b} cốc nước. Cả hai bình đựng bao nhiêu cốc nước?`, a + b, { explain: `${a} + ${b} = ${a + b} (cốc).` }); return ask === 'tổng' ? num(`Rót hết nước từ bình A được ${a} cốc, từ bình B được ${b} cốc. Cả hai bình có bao nhiêu cốc nước?`, a + b, { explain: `${a} + ${b} = ${a + b} (cốc).` }) : num(`Bình A đựng ${a} cốc nước, bình B đựng ${b} cốc nước. Bình ${a > b ? 'A' : 'B'} đựng nhiều hơn bình ${a > b ? 'B' : 'A'} mấy cốc?`, Math.abs(a - b), { explain: `${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)} (cốc).` }); },
    (lv) => { const can = rnd(11, 20), rot = rnd(can - 9, 9); return num(`Trong can có ${can} l nước mắm. Mẹ đã rót ${rot} l vào các chai. Hỏi trong can còn lại bao nhiêu lít nước mắm?`, can - rot, { unit: 'l', explain: `${can} − ${rot} = ${can - rot} (l).` }); },
    (lv) => mc('Đổ hết nước từ ca 1 l được đầy một chai và còn thừa một cốc. Câu nào đúng?', 'Chai đựng ít hơn 1 l nước', ['Chai đựng đúng 1 l nước', 'Chai đựng nhiều hơn 1 l nước'], { explain: 'Ca 1 l rót đầy chai mà vẫn còn nước, nên chai đựng ít hơn 1 l.' })
  ]);

  add('m12', [
    (lv) => { const [a, b] = carryAdd(2); const st = pick([[`Con bê cân nặng ${a} kg. Con nghé nặng hơn con bê ${b} kg. Hỏi con nghé cân nặng bao nhiêu ki-lô-gam?`, 'kg', 'kg'], [`Nam có ${a} viên bi. Mai cho Nam thêm ${b} viên bi. Hỏi lúc này Nam có bao nhiêu viên bi?`, 'viên bi', ''], [`Buổi sáng bác Mạnh thu hoạch được ${a} bao thóc. Buổi chiều thu hoạch được nhiều hơn buổi sáng ${b} bao. Hỏi buổi chiều bác thu hoạch được bao nhiêu bao thóc?`, 'bao', ''], [`Đội đồng diễn có ${a} người mặc áo đỏ và ${b} người mặc áo vàng. Hỏi đội có tất cả bao nhiêu người?`, 'người', '']]); return num(st[0], a + b, { unit: st[2] || undefined, explain: `${a} + ${b} = ${a + b} (${st[1]}).` }); },
    (lv) => { const mk = () => carryAdd(2); const rows = [mk(), mk(), mk()]; const wrongIdx = rnd(0, 2); const opts = rows.map(([a, b], i) => `${a} + ${b} = ${i === wrongIdx ? a + b : a + b - 10 * (Math.random() < 0.5 ? 1 : -1)}`); const right = opts[wrongIdx]; return mc('Phép tính nào đúng?', right, opts.filter((o) => o !== right), { explain: `${right}. Các phép tính kia quên nhớ hoặc nhớ thừa.` }); },
    (lv) => { const [a, b] = carryAdd(2); const sum = a + b; const hideA = Math.random() < 0.5; const d = hideA ? a % 10 : Math.floor(b / 10); return num(`Tìm chữ số thích hợp: ${hideA ? `${Math.floor(a / 10)}?` : a} + ${hideA ? b : `?${b % 10}`} = ${sum}`, d, { explain: `${a} + ${b} = ${sum}, nên chữ số cần tìm là ${d}.` }); }
  ]);

  const PART_STORIES = [
    (t, p) => [`Trong vườn có ${t} cây hoa hồng và hoa cúc, trong đó có ${p} cây hoa cúc. Hỏi trong vườn có bao nhiêu cây hoa hồng?`, 'cây'],
    (t, p) => [`Bức tranh có ${t} bông hoa. Mèo làm đổ mực nên chỉ còn nhìn thấy ${p} bông hoa. Hỏi có bao nhiêu bông hoa bị mực che khuất?`, 'bông hoa'],
    (t, p) => [`Cầu thang lên nhà sóc có ${t} bậc. Sóc đã leo được ${p} bậc. Hỏi sóc cần leo thêm bao nhiêu bậc nữa?`, 'bậc'],
    (t, p) => [`Trên cây khế có ${t} quả. Chim đã ăn mất ${p} quả. Hỏi trên cây còn lại bao nhiêu quả khế?`, 'quả'],
    (t, p) => [`Bình xăng của ô tô có ${t} l xăng. Ô tô đi một quãng đường hết ${p} l. Hỏi bình xăng còn lại bao nhiêu lít?`, 'l'],
    (t, p) => [`Toà nhà có ${t} căn phòng, ${p} phòng đã bật đèn. Hỏi còn bao nhiêu phòng chưa bật đèn?`, 'phòng'],
    (t, p) => [`Đàn gà có ${t} con gồm gà trống và gà mái, trong đó có ${p} con gà mái. Hỏi có bao nhiêu con gà trống?`, 'con'],
    (t, p) => [`Thanh gỗ dài ${t} cm. Bác thợ mộc cưa đi ${p} cm. Hỏi thanh gỗ còn lại dài bao nhiêu xăng-ti-mét?`, 'cm']
  ];
  add('m13', [
    (lv) => { const [t, p] = borrowSub(lv); const [q, u] = pick(PART_STORIES)(t, p); return num(q, t - p, { unit: u === 'l' || u === 'cm' ? u : undefined, explain: `${t} − ${p} = ${t - p} (${u}).` }); },
    (lv) => { const [a, b] = borrowSub(2); const st = pick([[`Mai cân nặng ${a} kg. Mi nhẹ hơn Mai ${b} kg. Hỏi Mi cân nặng bao nhiêu ki-lô-gam?`, 'kg'], [`Lớp 2A quyên góp được ${a} quyển sách, lớp 2B quyên góp được ít hơn lớp 2A ${b} quyển. Hỏi lớp 2B quyên góp được bao nhiêu quyển sách?`, 'quyển']]); return num(st[0], a - b, { unit: st[1] === 'kg' ? 'kg' : undefined, explain: `Ít hơn (nhẹ hơn) thì trừ: ${a} − ${b} = ${a - b} (${st[1]}).` }); },
    (lv) => { const [a, b] = borrowSub(2); const wrong = a - b + 10; return mc(`Bạn Tí đặt tính ${a} − ${b} = ${wrong}. Tí làm đúng hay sai?`, 'Sai', ['Đúng'], { keepOrder: DS, explain: `Tí quên trả 1 ở hàng chục. Đúng là ${a} − ${b} = ${a - b}.` }); }
  ]);

  add('m14', [
    (lv) => { const hi = lv === 1 ? 9 : lv === 2 ? 15 : 40; let a, b; do { a = rnd(2, hi); b = rnd(2, hi); } while (a === b); return num(`Đoạn thẳng AB dài ${a} cm, đoạn thẳng CD dài ${b} cm. Đoạn thẳng dài hơn thì dài hơn đoạn kia mấy xăng-ti-mét?`, Math.abs(a - b), { unit: 'cm', explain: `Đoạn thẳng ${a > b ? 'AB' : 'CD'} dài hơn: ${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)} (cm).` }); },
    (lv) => { const hi = lv === 1 ? 9 : lv === 2 ? 20 : 45; const a = rnd(2, hi), b = rnd(2, hi); return num(`Ba điểm A, B, C thẳng hàng, điểm B nằm giữa hai điểm A và C. Đoạn thẳng AB dài ${a} cm, đoạn thẳng BC dài ${b} cm. Đoạn thẳng AC dài mấy xăng-ti-mét?`, a + b, { unit: 'cm', explain: `B nằm giữa A và C nên AC = AB + BC = ${a} + ${b} = ${a + b} (cm).` }); },
    (lv) => { const n = lv === 1 ? 3 : 4; const names = 'ABCD'.slice(0, n).split(''); const segs = []; names.forEach((x, i) => names.slice(i + 1).forEach((y) => segs.push(x + y))); return num(`Trên một đường thẳng có ${n} điểm ${names.join(', ')}. Có bao nhiêu đoạn thẳng có hai đầu là hai trong các điểm đó?`, segs.length, { explain: `Các đoạn thẳng: ${segs.join(', ')}.` }); },
    (lv) => { const len = rnd(3, 12); return mc(`Vẽ đoạn thẳng dài ${len} cm. Đặt vạch số 0 của thước trùng với điểm đầu, điểm cuối chấm ở vạch nào?`, `Vạch ${len}`, [`Vạch ${len + 1}`, `Vạch ${len - 1}`, 'Vạch 1'], { explain: `Từ vạch 0 đến vạch ${len} là ${len} cm.` }); }
  ]);

  add('m15', [
    (lv) => { const a = [rnd(2, 6), rnd(2, 6)], b = [rnd(1, 5), rnd(1, 5), rnd(1, 5)]; const A = a[0] + a[1], B = b[0] + b[1] + b[2]; if (A === B) b[0]++; const B2 = b[0] + b[1] + b[2]; return mc(`Đường gấp khúc ABC có AB = ${a[0]} cm, BC = ${a[1]} cm. Đường gấp khúc MNPQ có MN = ${b[0]} cm, NP = ${b[1]} cm, PQ = ${b[2]} cm. Đường nào dài hơn?`, A > B2 ? 'Đường ABC' : 'Đường MNPQ', [A > B2 ? 'Đường MNPQ' : 'Đường ABC', 'Hai đường dài bằng nhau'], { explain: `ABC dài ${a.join(' + ')} = ${A} cm; MNPQ dài ${b.join(' + ')} = ${B2} cm.` }); },
    (lv) => { const n = rnd(3, 5), names = 'MNPQRS'.slice(0, n + 1); return num(`Đường gấp khúc ${names} gồm mấy đoạn thẳng?`, n, { explain: `${names.split('').slice(0, -1).map((c, i) => c + names[i + 1]).join(', ')}: ${n} đoạn.` }); }
  ]);

  add('m16', [
    (lv) => { const h = rnd(13, 23); const part = h <= 18 ? 'chiều' : h <= 21 ? 'tối' : 'đêm'; return mc(`${h} giờ còn gọi là:`, `${h - 12} giờ ${part}`, [`${h - 12} giờ sáng`, `${h - 10} giờ ${part}`, `${h - 2} giờ ${part}`], { explain: `${h} − 12 = ${h - 12}, nên ${h} giờ là ${h - 12} giờ ${part}.` }); },
    (lv) => { const h = rnd(1, 11), m = pick([15, 30]); return mc(`Kim ngắn chỉ quá số ${h} một chút, kim dài chỉ vào số ${m / 5}. Đồng hồ chỉ:`, `${h} giờ ${m} phút`, [`${m / 5} giờ ${h * 5} phút`, `${h} giờ ${m / 5} phút`, `${h + 1} giờ ${m} phút`], { visual: SVG.clock(h, m), explain: `Kim dài chỉ số ${m / 5} là ${m} phút.` }); },
    (lv) => { const open = 8, close = 16; const arr = rnd(6, 18); const ok = arr >= open && arr < close; return ds(`Bảo tàng mở cửa từ 8 giờ đến 16 giờ 30 phút. Bạn Nam đến lúc ${arr} giờ. Nam được vào thăm bảo tàng. Đúng hay sai?`, ok, ok ? `${arr} giờ nằm trong giờ mở cửa.` : `${arr} giờ là ${arr < open ? 'trước giờ mở cửa' : 'sau giờ đóng cửa'}.`); }
  ]);

  const SPECIAL = [[1, 1, 'Tết Dương lịch'], [27, 2, 'Ngày Thầy thuốc Việt Nam'], [8, 3, 'Ngày Quốc tế Phụ nữ'], [30, 4, 'Ngày Giải phóng miền Nam'], [19, 5, 'Ngày sinh nhật Bác Hồ'], [1, 6, 'Ngày Quốc tế Thiếu nhi'], [2, 9, 'Ngày Quốc khánh'], [20, 11, 'Ngày Nhà giáo Việt Nam'], [22, 12, 'Ngày thành lập Quân đội nhân dân Việt Nam']];
  add('m17', [
    (lv) => { const d = rnd(1, 20), wd = rnd(1, 6), k = rnd(1, 4); const ans = THU[(wd + k) % 7]; return mc(`Nếu ngày ${d} tháng 12 là ${THU[wd].toLowerCase()} thì ngày ${d + k} tháng 12 là thứ mấy?`, ans, shuffle(THU.filter((x) => x !== ans)).slice(0, 3), { explain: `Đếm thêm ${k} ngày từ ${THU[wd].toLowerCase()}: ${Array.from({ length: k }, (_, i) => THU[(wd + i + 1) % 7]).join(', ')}.` }); },
    (lv) => { const d = rnd(8, 23); const before = Math.random() < 0.5; return num(`Hôm nay là thứ Năm ngày ${d}. Thứ Năm tuần ${before ? 'trước' : 'sau'} là ngày nào?`, before ? d - 7 : d + 7, { explain: `Một tuần có 7 ngày: ${d} ${before ? '−' : '+'} 7 = ${before ? d - 7 : d + 7}.` }); },
    (lv) => { const [d, m, name] = pick(SPECIAL); const y = new Date().getFullYear(); const ans = THU[new Date(y, m - 1, d).getDay()]; return mc(`Xem tờ lịch: ${name} (ngày ${d} tháng ${m}) năm nay là thứ mấy?`, ans, shuffle(THU.filter((x) => x !== ans)).slice(0, 3), { visual: SVG.calendar(y, m), explain: `Tìm ngày ${d} trên tờ lịch tháng ${m}: ${ans}.` }); },
    (lv) => { const m = rnd(1, 12); const days = m === 2 ? null : new Date(2025, m, 0).getDate(); if (!days) return mc('Tháng 2 có bao nhiêu ngày?', '28 hoặc 29 ngày', ['30 ngày', '31 ngày'], { explain: 'Tháng 2 có 28 hoặc 29 ngày.' }); return mc(`Tháng ${m} có bao nhiêu ngày?`, `${days} ngày`, [`${days === 31 ? 30 : 31} ngày`, '28 hoặc 29 ngày'], { explain: 'Tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày; tháng 4, 6, 9, 11 có 30 ngày.' }); }
  ]);

  /* Ôn tập học kì 1: bài tổng hợp nhiều bước */
  T.push({
    id: 'm18', chu: 'Ôn tập học kì 1', name: 'Ôn tập tổng hợp (bài nâng cao)', sgk: 'Bài 33–36 · trang 124',
    gens: [
      (lv) => { const g = shuffle([rnd(11, 19), rnd(11, 19), rnd(11, 19)]); const max = rnd(Math.min(g[0] + g[1], g[0] + g[2], g[1] + g[2]), 38); const pairs = [[0, 1], [0, 2], [1, 2]].filter(([i, j]) => g[i] + g[j] <= max); if (pairs.length !== 1) return num(`Ba con dê cân nặng ${g.join(' kg, ')} kg. Tổng cân nặng của cả ba con là bao nhiêu ki-lô-gam?`, g[0] + g[1] + g[2], { unit: 'kg', explain: `${g.join(' + ')} = ${g[0] + g[1] + g[2]} (kg).` }); const [i, j] = pairs[0]; const right = `Con ${g[i]} kg và con ${g[j]} kg`; return mc(`Ba con dê cân nặng ${g.join(' kg, ')} kg. Thuyền chỉ chở được nhiều nhất ${max} kg. Hai con dê nào có thể cùng sang sông?`, right, [[0, 1], [0, 2], [1, 2]].filter((x) => x[0] !== i || x[1] !== j).map(([a, b]) => `Con ${g[a]} kg và con ${g[b]} kg`), { explain: `${g[i]} + ${g[j]} = ${g[i] + g[j]} kg, không quá ${max} kg; hai cặp còn lại nặng hơn ${max} kg.` }); },
      (lv) => { let a, b, x, c; do { a = rnd(5, 9); b = rnd(2, 5); x = rnd(2, 9); c = a + b; } while (a === b || x === a || x === b || a + x === c || b + x === c); const bags = shuffle([a, b, x]); const lab = (u, v) => `Túi ${u} kg và túi ${v} kg`; return mc(`Đĩa cân bên trái có túi gạo ${c} kg. Lấy hai trong ba túi ${bags.join(' kg, ')} kg nào đặt lên đĩa bên phải để cân thăng bằng?`, lab(a, b), [lab(a, x), lab(b, x)], { explain: `${a} + ${b} = ${c} (kg).` }); },
      (lv) => { let nums; do { nums = [rnd(1, 3) * 10, rnd(2, 5) * 10, rnd(1, 6) * 10]; } while (new Set(nums).size < 3 || nums.reduce((x, y) => x + y, 0) > 100); return num(`Tính tổng các số tròn chục: ${nums.join(' + ')} = ?`, nums.reduce((x, y) => x + y, 0), { explain: `${nums.join(' + ')} = ${nums.reduce((x, y) => x + y, 0)}.` }); },
      (lv) => { const h = rnd(80, 90), d = rnd(5, 9); return num(`Rô-bốt cao ${h} cm, Mi cao hơn Rô-bốt ${d} cm. Hỏi Mi cao bao nhiêu xăng-ti-mét?`, h + d, { unit: 'cm', explain: `${h} + ${d} = ${h + d} (cm).` }); },
      (lv) => { const a = rnd(10, 30), b = rnd(10, 30); return num(`Mẹ mua con lợn nặng ${a} kg về nuôi. Sau một thời gian, con lợn tăng thêm ${b} kg. Hỏi lúc này con lợn nặng bao nhiêu ki-lô-gam?`, a + b, { unit: 'kg', explain: `${a} + ${b} = ${a + b} (kg).` }); },
      (lv) => { const x = rnd(11, 20), y = rnd(x + 1, 30), z = y + 5, ok = rnd(x + 1, z - 1); return mc(`Tớ có ${x} cái nhãn vở. Bạn Mai có ${z} cái. Số nhãn vở của Rô-bốt nhiều hơn của tớ nhưng ít hơn của Mai. Rô-bốt có thể có bao nhiêu nhãn vở?`, ok, [x, z, z + rnd(1, 5)], { explain: `Số đó phải lớn hơn ${x} và bé hơn ${z}, nên ${ok} phù hợp.` }); }
    ]
  });

  /* ---------- Bài có tranh minh hoạ (hình Fluent Emoji, MIT) ---------- */
  const THINGS = [['apple', 'quả táo'], ['orange', 'quả cam'], ['mango', 'quả xoài'], ['strawberry', 'quả dâu'], ['pencil', 'cái bút chì'], ['ball', 'quả bóng'], ['balloon', 'quả bóng bay'], ['star', 'ngôi sao'], ['fish', 'con cá'], ['duck', 'con vịt'], ['flower', 'bông hoa'], ['candy', 'cái kẹo'], ['egg', 'quả trứng'], ['book', 'quyển sách'], ['butterfly', 'con bướm'], ['chick', 'chú gà con']];
  /* Gạch chéo b hình cuối cùng (bài bớt đi) */
  const crossLast = (html, b) => { const total = (html.match(/<img class="pic"/g) || []).length; let i = 0; return html.replace(/<img class="pic"[^>]*>/g, (m) => (i++ >= total - b ? `<span class="cross">${m}</span>` : m)); };
  const fig = (html) => `<div class="pic-math">${html}</div>`;
  add('m1', [
    (lv) => { const [k, n] = pick(THINGS), c = rnd(lv === 1 ? 6 : 11, lv === 1 ? 10 : 20); return num(`Đếm xem trong tranh có bao nhiêu ${n}?`, c, { visual: fig(pics(k, c, `${c} ${n}`)), explain: `Đếm theo từng hàng 5: có ${c} ${n}.` }); }
  ]);
  add('m6', [
    (lv) => { const [k, n] = pick(THINGS), a = rnd(5, 9), b = rnd(11 - a, 9); return num(`Nhóm thứ nhất có ${a} ${n}, nhóm thứ hai có ${b} ${n}. Cả hai nhóm có tất cả bao nhiêu ${n}?`, a + b, { visual: fig(`<div class="pic-sum">${pics(k, a, a + ' ' + n)}<b class="op">+</b>${pics(k, b, b + ' ' + n)}</div>`), explain: `${a} + ${b} = ${a + b}. Mẹo: tách ${b} = ${10 - a} + ${a + b - 10} để được 10 rồi cộng tiếp.` }); }
  ]);
  add('m8', [
    (lv) => { const [k, n] = pick(THINGS), a = rnd(11, 18), b = rnd(a - 9, 9); return num(`Có ${a} ${n}, bớt đi ${b} ${n} (các hình bị gạch). Còn lại bao nhiêu ${n}?`, a - b, { visual: fig(crossLast(pics(k, a, `${a} ${n}, gạch đi ${b}`), b)), explain: `${a} − ${b} = ${a - b}.` }); }
  ]);

  g.TOAN = { topics: T, SVG };
})(window);
