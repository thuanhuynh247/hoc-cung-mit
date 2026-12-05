/* Ngân hàng sinh đề Toán 5, học kì 1 – bám theo mục lục SGK Toán 5 tập một (Kết nối tri thức với cuộc sống).
   Câu hỏi tự soạn, số sinh ngẫu nhiên. Câu điền số thập phân có dec: true (bàn phím có thêm dấu phẩy),
   đáp án lưu dạng số JS, hiển thị bằng dấu phẩy như sách (3,25). Mã chủ đề: i1…i16. */
(function (g) {
  const { rnd, pick, shuffle, sample, mc, num, column } = g.U;
  const N = (q, a, x = {}) => num(q, a, Object.assign({ digits: 9 }, x));
  const D = (q, a, x = {}) => num(q, Math.round(a * 1000) / 1000, Object.assign({ digits: 9, dec: true }, x));
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  /* Viết số thập phân kiểu Việt Nam: 1234.5 -> 1 234,5 */
  const vd = (x) => { const r = Math.round(x * 1000) / 1000; const [a, b] = String(r).split('.'); return fmt(a) + (b ? ',' + b : ''); };
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const fr = (a, b) => `${a}/${b}`;
  const simp = (a, b) => { const d = gcd(a, b); return [a / d, b / d]; };
  const frS = (a, b) => { const [x, y] = simp(a, b); return y === 1 ? String(x) : fr(x, y); };
  const dec1 = (lo, hi, k = 1) => { let v; do { v = rnd(lo * 10 ** k, hi * 10 ** k); } while (v % 10 === 0); return v / 10 ** k; };
  const nearD = (x, step) => [x + step, x - step, x * 10, x / 10].filter((v) => v > 0 && v !== x).map((v) => Math.round(v * 1000) / 1000);

  /* ---------- Hình vẽ ---------- */
  const SVG = {};
  SVG.tri = (a, h) => `<svg class="fig" viewBox="0 0 300 160" role="img" aria-label="Hình tam giác"><polygon points="30,130 270,130 110,25" fill="var(--hi)" stroke="currentColor" stroke-width="3"/><line x1="110" y1="25" x2="110" y2="130" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/><path d="M110 118 L122 118 L122 130" fill="none" stroke="var(--accent)" stroke-width="1.5"/><text x="150" y="152" text-anchor="middle" font-size="14" fill="currentColor">đáy ${a} cm</text><text x="116" y="85" font-size="14" fill="var(--accent-ink)">cao ${h} cm</text></svg>`;
  SVG.trap = (a, b, h) => `<svg class="fig" viewBox="0 0 300 160" role="img" aria-label="Hình thang"><polygon points="80,30 210,30 270,125 30,125" fill="var(--hi)" stroke="currentColor" stroke-width="3"/><line x1="120" y1="30" x2="120" y2="125" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/><text x="145" y="22" text-anchor="middle" font-size="14" fill="currentColor">${b} cm</text><text x="150" y="148" text-anchor="middle" font-size="14" fill="currentColor">${a} cm</text><text x="126" y="85" font-size="14" fill="var(--accent-ink)">cao ${h} cm</text></svg>`;
  SVG.circ = (r, useD) => `<svg class="fig" viewBox="0 0 200 160" role="img" aria-label="Hình tròn"><circle cx="100" cy="80" r="62" fill="var(--hi)" stroke="currentColor" stroke-width="3"/><circle cx="100" cy="80" r="3.5" fill="currentColor"/>${useD ? `<line x1="38" y1="80" x2="162" y2="80" stroke="var(--accent)" stroke-width="2.5"/><text x="100" y="72" text-anchor="middle" font-size="14" fill="var(--accent-ink)">d = ${vd(2 * r)} cm</text>` : `<line x1="100" y1="80" x2="162" y2="80" stroke="var(--accent)" stroke-width="2.5"/><text x="131" y="72" text-anchor="middle" font-size="14" fill="var(--accent-ink)">r = ${vd(r)} cm</text>`}</svg>`;
  SVG.frac = (a, b) => {
    const w = 260; let s = `<svg class="fig" viewBox="0 0 ${w + 20} 70" role="img" aria-label="Hình chia phần">`;
    for (let i = 0; i < b; i++) s += `<rect x="${10 + (w * i) / b}" y="10" width="${w / b}" height="50" fill="${i < a ? 'var(--warm)' : 'var(--card)'}" stroke="currentColor" stroke-width="2"/>`;
    return s + '</svg>';
  };

  const T = [];

  /* ---------- Chủ đề 1: Ôn tập và bổ sung ---------- */
  T.push({
    id: 'i1', chu: 'Ôn tập và bổ sung', name: 'Ôn tập số tự nhiên và các phép tính', sgk: 'Bài 1, 2 · trang 6–10',
    gens: [
      (lv) => { const n = rnd(1000000, 99999999); const p = rnd(0, 7); const d = Math.floor(n / 10 ** p) % 10; return N(`Trong số ${fmt(n)}, chữ số ${d} ở hàng ${['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn', 'trăm nghìn', 'triệu', 'chục triệu'][p]} có giá trị là bao nhiêu?`, d * 10 ** p, { explain: `Giá trị = ${d} × ${fmt(10 ** p)} = ${fmt(d * 10 ** p)}.` }); },
      (lv) => { const a = rnd(100000, 900000), b = rnd(10000, 99999); return N('Đặt tính rồi tính:', a + b, { visual: column(a, '+', b), explain: `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}.` }); },
      (lv) => { const a = rnd(200000, 999999), b = rnd(10000, a - 1000); return N('Đặt tính rồi tính:', a - b, { visual: column(a, '−', b), explain: `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)}.` }); },
      (lv) => { const a = rnd(100, 999), b = rnd(11, 99); return N('Đặt tính rồi tính:', a * b, { visual: column(a, '×', b), explain: `${a} × ${b} = ${fmt(a * b)}.` }); },
      (lv) => { const b = rnd(11, 45), q = rnd(12, 300); return N(`${fmt(b * q)} : ${b} = ?`, q, { explain: `${fmt(b * q)} : ${b} = ${q}.` }); },
      (lv) => { const n = rnd(1000, 99999) * 10 + rnd(0, 9); const k = pick([2, 5, 3, 9]); const ok = n % k === 0; return mc(`Số ${fmt(n)} có chia hết cho ${k} không?`, ok ? 'Có' : 'Không', ['Có', 'Không'], { keepOrder: ['Có', 'Không'], explain: { 2: 'Số chia hết cho 2 có chữ số tận cùng là 0, 2, 4, 6, 8.', 5: 'Số chia hết cho 5 có chữ số tận cùng là 0 hoặc 5.', 3: `Tổng các chữ số là ${String(n).split('').reduce((s, c) => s + +c, 0)}; số chia hết cho 3 khi tổng các chữ số chia hết cho 3.`, 9: `Tổng các chữ số là ${String(n).split('').reduce((s, c) => s + +c, 0)}; số chia hết cho 9 khi tổng các chữ số chia hết cho 9.` }[k] }); },
      (lv) => { const n = rnd(1000000, 9999999); const r = Math.round(n / 100000) * 100000; return mc(`Làm tròn số ${fmt(n)} đến hàng trăm nghìn ta được:`, fmt(r), [r + 100000, r - 100000, Math.round(n / 10000) * 10000].filter((x) => x !== r && x > 0).map(fmt), { explain: `${fmt(n)} → ${fmt(r)}.` }); }
    ]
  });

  T.push({
    id: 'i2', chu: 'Ôn tập và bổ sung', name: 'Ôn tập phân số. Phân số thập phân', sgk: 'Bài 3, 4 · trang 11–15',
    gens: [
      (lv) => { const b = rnd(3, 9), a = rnd(1, b - 1); return mc('Phần tô màu là phân số nào của hình?', fr(a, b), [fr(b, a), fr(a, b + 1), fr(b - a, b)].filter((x) => x !== fr(a, b)), { visual: SVG.frac(a, b), explain: `Hình chia ${b} phần bằng nhau, tô ${a} phần: ${fr(a, b)}.` }); },
      (lv) => { const [a, b] = pick([[2, 4], [3, 6], [4, 8], [6, 9], [5, 10], [8, 12], [10, 15], [12, 16], [9, 12], [14, 21]]); return mc(`Rút gọn phân số ${fr(a, b)} được:`, frS(a, b), [fr(a / 2 | 0 || 1, b), fr(1, b - a), fr(b, a)].filter((x) => x !== frS(a, b)), { explain: `Chia cả tử và mẫu cho ${gcd(a, b)}: ${fr(a, b)} = ${frS(a, b)}.` }); },
      (lv) => { const b = rnd(3, 9), a = rnd(1, b - 1), c = rnd(1, b - 1); const s = a > c ? '>' : a < c ? '<' : '='; return mc(`Chọn dấu thích hợp: ${fr(a, b)} ☐ ${fr(c, b)}`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: 'Hai phân số cùng mẫu số: phân số nào có tử số lớn hơn thì lớn hơn.' }); },
      (lv) => { const x = pick([[1, 2, 5], [1, 4, 25], [3, 5, 20], [1, 5, 2], [3, 4, 25], [2, 5, 4], [7, 20, 5], [3, 25, 4], [9, 50, 2]]); const [a, b, k] = x; const den = b * k; return N(`Viết phân số ${fr(a, b)} thành phân số thập phân có mẫu số ${den}. Tử số là bao nhiêu?`, a * k, { explain: `Nhân cả tử và mẫu với ${k}: ${fr(a, b)} = ${fr(a * k, den)}.` }); },
      (lv) => { const right = pick(['3/10', '7/100', '29/1000', '1/10', '45/100']); return mc('Phân số nào là phân số thập phân?', right, sample(['3/7', '5/12', '9/20', '1/3', '11/25', '4/9'], 3), { explain: 'Phân số thập phân có mẫu số là 10, 100, 1 000, …' }); },
      (lv) => { const b = rnd(2, 9), k = rnd(2, 9); return N(`${fr(1, b)} của ${b * k} là bao nhiêu?`, k, { explain: `${b * k} : ${b} = ${k}.` }); }
    ]
  });

  T.push({
    id: 'i3', chu: 'Ôn tập và bổ sung', name: 'Phép tính với phân số. Cộng, trừ khác mẫu số', sgk: 'Bài 5, 6 · trang 16–22',
    gens: [
      (lv) => { const b = rnd(5, 15), a = rnd(1, b - 2), c = rnd(1, b - a - 1); return mc(`${fr(a, b)} + ${fr(c, b)} = ?`, frS(a + c, b), [fr(a + c, b + b), frS(a + c + 1, b), fr(a * c, b)].filter((x) => x !== frS(a + c, b)), { explain: `Cùng mẫu số: cộng tử số, giữ nguyên mẫu số. ${fr(a, b)} + ${fr(c, b)} = ${fr(a + c, b)}${frS(a + c, b) !== fr(a + c, b) ? ' = ' + frS(a + c, b) : ''}.` }); },
      (lv) => { const [b, d] = pick([[2, 3], [2, 5], [3, 4], [4, 5], [3, 5], [2, 7], [3, 7]]); const a = rnd(1, b - 1), c = rnd(1, d - 1); const t = a * d + c * b, m = b * d; return mc(`${fr(a, b)} + ${fr(c, d)} = ?`, frS(t, m), [fr(a + c, b + d), frS(t + 1, m), frS(Math.abs(a * d - c * b) || 1, m)].filter((x) => x !== frS(t, m)), { explain: `Quy đồng mẫu số ${m}: ${fr(a * d, m)} + ${fr(c * b, m)} = ${fr(t, m)}${frS(t, m) !== fr(t, m) ? ' = ' + frS(t, m) : ''}.` }); },
      (lv) => { let [b, d] = pick([[2, 3], [2, 5], [3, 4], [4, 5], [3, 5], [2, 7]]); let a = rnd(1, b - 1), c = rnd(1, d - 1); if (a * d < c * b) [a, b, c, d] = [c, d, a, b]; if (a * d === c * b) a = b - 1 || 1; const t = a * d - c * b, m = b * d; if (t <= 0) return mc(`${fr(3, 4)} − ${fr(1, 2)} = ?`, '1/4', ['2/2', '1/2', '2/4'], { explain: '3/4 − 2/4 = 1/4.' }); return mc(`${fr(a, b)} − ${fr(c, d)} = ?`, frS(t, m), [fr(Math.abs(a - c) || 1, Math.abs(b - d) || 1), frS(t + 1, m), frS(a * d + c * b, m)].filter((x) => x !== frS(t, m)), { explain: `Quy đồng mẫu số ${m}: ${fr(a * d, m)} − ${fr(c * b, m)} = ${fr(t, m)}${frS(t, m) !== fr(t, m) ? ' = ' + frS(t, m) : ''}.` }); },
      (lv) => { const a = rnd(1, 5), b = rnd(a + 1, 9), c = rnd(1, 5), d = rnd(c + 1, 9); return mc(`${fr(a, b)} × ${fr(c, d)} = ?`, frS(a * c, b * d), [fr(a + c, b + d), frS(a * d, b * c), fr(a * c, b + d)].filter((x) => x !== frS(a * c, b * d)), { explain: `Nhân tử với tử, mẫu với mẫu: ${fr(a * c, b * d)}${frS(a * c, b * d) !== fr(a * c, b * d) ? ' = ' + frS(a * c, b * d) : ''}.` }); },
      (lv) => { const a = rnd(1, 5), b = rnd(a + 1, 9), c = rnd(1, 5), d = rnd(c + 1, 9); return mc(`${fr(a, b)} : ${fr(c, d)} = ?`, frS(a * d, b * c), [frS(a * c, b * d), fr(a + d, b + c), frS(b * c, a * d)].filter((x) => x !== frS(a * d, b * c)), { explain: `Chia cho một phân số là nhân với phân số đảo ngược: ${fr(a, b)} × ${fr(d, c)} = ${fr(a * d, b * c)}${frS(a * d, b * c) !== fr(a * d, b * c) ? ' = ' + frS(a * d, b * c) : ''}.` }); },
      (lv) => { const [b, d] = pick([[3, 6], [2, 4], [4, 8], [5, 10], [3, 9]]); const k = d / b; return N(`Quy đồng mẫu số hai phân số ${fr(1, b)} và ${fr(1, d)} với mẫu số chung ${d}. Tử số mới của ${fr(1, b)} là bao nhiêu?`, k, { explain: `${d} : ${b} = ${k}, nhân cả tử và mẫu của ${fr(1, b)} với ${k}: ${fr(k, d)}.` }); }
    ]
  });

  T.push({
    id: 'i4', chu: 'Ôn tập và bổ sung', name: 'Hỗn số', sgk: 'Bài 7 · trang 23',
    gens: [
      (lv) => { const w = rnd(1, 5), b = rnd(2, 9); let a = rnd(1, b - 1); while (gcd(a, b) > 1) a = rnd(1, b - 1); return mc(`Chuyển hỗn số ${w} ${fr(a, b)} thành phân số:`, fr(w * b + a, b), [fr(w + a, b), fr(w * a + b, b), fr(w * b, a)].filter((x) => x !== fr(w * b + a, b)), { explain: `Lấy phần nguyên nhân mẫu số rồi cộng tử số: ${w} × ${b} + ${a} = ${w * b + a}, giữ mẫu số ${b}.` }); },
      (lv) => { const w = rnd(1, 5), b = rnd(2, 9); let a = rnd(1, b - 1); while (gcd(a, b) > 1) a = rnd(1, b - 1); return N(`Phân số ${fr(w * b + a, b)} viết thành hỗn số ${'?'} ${fr(a, b)}. Phần nguyên là bao nhiêu?`, w, { explain: `${w * b + a} : ${b} = ${w} (dư ${a}), nên ${fr(w * b + a, b)} = ${w} ${fr(a, b)}.` }); },
      (lv) => mc('Hỗn số gồm:', 'Phần nguyên và phần phân số bé hơn 1', ['Hai phân số', 'Một số thập phân', 'Phần nguyên lớn hơn 10'], { explain: 'Ví dụ 2 3/4 gồm phần nguyên 2 và phần phân số 3/4.' }),
      (lv) => { const w1 = rnd(1, 4), w2 = rnd(1, 4), b = pick([3, 4, 5, 7, 8, 9]); const a1 = rnd(1, b - 1), a2 = rnd(1, b - 1); const L = w1 * b + a1, R = w2 * b + a2; const s = L > R ? '>' : L < R ? '<' : '='; return mc(`Chọn dấu: ${w1} ${fr(a1, b)} ☐ ${w2} ${fr(a2, b)}`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: `So sánh phần nguyên trước, nếu bằng thì so sánh phần phân số. (${fr(L, b)} ${s} ${fr(R, b)})` }); }
    ]
  });

  T.push({
    id: 'i5', chu: 'Ôn tập và bổ sung', name: 'Ôn tập hình học và đo lường', sgk: 'Bài 8 · trang 26',
    gens: [
      (lv) => { const a = rnd(5, 40), b = rnd(3, a); return N(`Hình chữ nhật dài ${a} m, rộng ${b} m. Diện tích là bao nhiêu mét vuông?`, a * b, { explain: `${a} × ${b} = ${a * b} (m²).` }); },
      (lv) => { const a = rnd(5, 40), h = rnd(3, 30); return N(`Hình bình hành có độ dài đáy ${a} cm, chiều cao ${h} cm. Diện tích là bao nhiêu xăng-ti-mét vuông?`, a * h, { explain: `Diện tích hình bình hành = đáy × chiều cao = ${a} × ${h} = ${a * h} (cm²).` }); },
      (lv) => { const q = pick([['1 tấn = ? kg', 1000], ['1 km = ? m', 1000], ['1 m² = ? dm²', 100], ['1 giờ = ? phút', 60], ['1 thế kỉ = ? năm', 100], ['1 tạ = ? kg', 100]]); return N(q[0], q[1], { explain: `${q[0].replace('?', q[1])}.` }); },
      (lv) => { const a = rnd(2, 9), b = rnd(1, 9) * 100; return N(`${a} km ${b} m = ? m`, a * 1000 + b, { explain: `${a} km = ${fmt(a * 1000)} m; ${fmt(a * 1000)} + ${b} = ${fmt(a * 1000 + b)} (m).` }); },
      (lv) => { const d1 = rnd(4, 20) * 2, d2 = rnd(3, 15) * 2; return N(`Hình thoi có hai đường chéo dài ${d1} cm và ${d2} cm. Diện tích là bao nhiêu xăng-ti-mét vuông?`, d1 * d2 / 2, { explain: `Diện tích hình thoi = tích hai đường chéo : 2 = ${d1} × ${d2} : 2 = ${d1 * d2 / 2} (cm²).` }); }
    ]
  });

  /* ---------- Chủ đề 2: Số thập phân ---------- */
  T.push({
    id: 'i6', chu: 'Số thập phân', name: 'Khái niệm số thập phân. Đọc, viết, hàng', sgk: 'Bài 10 · trang 32',
    gens: [
      (lv) => { const k = pick([10, 100, 1000]); const a = rnd(1, k - 1); return D(`Viết phân số thập phân ${fr(a, k)} thành số thập phân:`, a / k, { explain: `${fr(a, k)} = ${vd(a / k)}.` }); },
      (lv) => { const x = dec1(1, 99, pick([1, 2, 3])); const [i, f] = String(x).split('.'); return mc(`Số thập phân ${vd(x)} có phần nguyên và phần thập phân là:`, `Phần nguyên ${i}, phần thập phân ${f}`, [`Phần nguyên ${f}, phần thập phân ${i}`, `Phần nguyên ${i}${f}, phần thập phân 0`, `Phần nguyên 0, phần thập phân ${i}${f}`], { explain: 'Phần nguyên đứng trước dấu phẩy, phần thập phân đứng sau dấu phẩy.' }); },
      null,
      (lv) => { const w = rnd(1, 50), t = rnd(0, 9), h = rnd(1, 9); const x = w + t / 10 + h / 100; return D(`Viết số gồm ${w} đơn vị, ${t} phần mười, ${h} phần trăm:`, x, { explain: `${w} + ${vd(t / 10)} + ${vd(h / 100)} = ${vd(x)}.` }); },
      (lv) => { const x = pick([0.5, 0.25, 0.75, 0.2, 0.4, 0.6, 0.8, 0.125]); const m = { 0.5: '1/2', 0.25: '1/4', 0.75: '3/4', 0.2: '1/5', 0.4: '2/5', 0.6: '3/5', 0.8: '4/5', 0.125: '1/8' }; return mc(`Số thập phân ${vd(x)} bằng phân số nào?`, m[x], sample(Object.values(m).filter((v) => v !== m[x]), 3), { explain: `${vd(x)} = ${m[x]}.` }); },
      (lv) => { const x = dec1(1, 50, 2); return mc(`Số ${vd(x)} đọc là:`, `${String(x).split('.')[0]} phẩy ${String(x).split('.')[1]}`, [`${String(x).split('.')[1]} phẩy ${String(x).split('.')[0]}`, `${String(x).replace('.', '')}`, `${String(x).split('.')[0]} chấm ${String(x).split('.')[1]}`], { explain: 'Đọc phần nguyên, đọc “phẩy”, rồi đọc phần thập phân.' }); }
    ]
  });
  T[T.length - 1].gens[2] = (lv) => { const s = (rnd(1000, 99999) / 1000).toFixed(3); const p = rnd(1, 3); return mc(`Trong số ${s.replace('.', ',')}, chữ số thứ ${p} sau dấu phẩy thuộc hàng nào?`, ['', 'Hàng phần mười', 'Hàng phần trăm', 'Hàng phần nghìn'][p], ['Hàng phần mười', 'Hàng phần trăm', 'Hàng phần nghìn', 'Hàng chục'].filter((_, k) => k !== p - 1), { explain: 'Sau dấu phẩy lần lượt là hàng phần mười, phần trăm, phần nghìn.' }); };

  T.push({
    id: 'i7', chu: 'Số thập phân', name: 'So sánh và làm tròn số thập phân', sgk: 'Bài 11, 13 · trang 38–50',
    gens: [
      (lv) => { const a = dec1(1, 20, 2); let b = Math.random() < 0.5 ? Math.round((a + pick([0.01, -0.01, 0.1, -0.1])) * 100) / 100 : dec1(1, 20, 1); if (Math.random() < 0.15) b = a; const s = a > b ? '>' : a < b ? '<' : '='; return mc(`Chọn dấu thích hợp: ${vd(a)} ☐ ${vd(b)}`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: `So sánh phần nguyên trước, rồi lần lượt hàng phần mười, phần trăm: ${vd(a)} ${s} ${vd(b)}.` }); },
      (lv) => { const w = rnd(1, 9); const arr = shuffle([w + 0.5, w + 0.45, w + 0.054, w + 0.405]).map((x) => Math.round(x * 1000) / 1000); const bigQ = Math.random() < 0.5; const ans = bigQ ? Math.max(...arr) : Math.min(...arr); return mc(`Số ${bigQ ? 'lớn nhất' : 'bé nhất'} trong các số sau là:`, vd(ans), arr.filter((x) => x !== ans).map(vd), { explain: `So sánh từng hàng sau dấu phẩy: ${vd(ans)}.` }); },
      null,
      (lv) => { const x = rnd(100, 9999) / 100; const r = Math.round(x); return N(`Làm tròn số ${vd(x)} đến hàng đơn vị ta được số nào?`, r, { explain: `Chữ số hàng phần mười là ${Math.floor(x * 10) % 10}: ${Math.floor(x * 10) % 10 < 5 ? 'bé hơn 5, làm tròn xuống' : 'từ 5 trở lên, làm tròn lên'}. ${vd(x)} ≈ ${r}.` }); },
      (lv) => { const x = rnd(1000, 99999) / 1000; const r = Math.round(x * 10) / 10; return D(`Làm tròn số ${vd(x)} đến hàng phần mười:`, r, { explain: `Nhìn chữ số hàng phần trăm để làm tròn: ${vd(x)} ≈ ${vd(r)}.` }); },
      (lv) => { const x = rnd(1000, 99999) / 1000; const r = Math.round(x * 100) / 100; return D(`Làm tròn số ${vd(x)} đến hàng phần trăm:`, r, { explain: `Nhìn chữ số hàng phần nghìn để làm tròn: ${vd(x)} ≈ ${vd(r)}.` }); }
    ]
  });
  T[T.length - 1].gens[2] = (lv) => { const x = pick([2.5, 7.3, 4.8, 12.6]); return mc(`Số ${vd(x)} bằng số nào dưới đây?`, vd(x).replace(/(\d)$/, '$10'), [vd(x * 10), vd(x / 10), vd(x + 0.5)], { explain: 'Viết thêm chữ số 0 vào bên phải phần thập phân thì giá trị số không đổi.' }); };

  T.push({
    id: 'i8', chu: 'Số thập phân', name: 'Viết số đo đại lượng dưới dạng số thập phân', sgk: 'Bài 12 · trang 42',
    gens: [
      (lv) => { const m = rnd(1, 9), cm = rnd(1, 99); return D(`${m} m ${cm} cm = ? m`, m + cm / 100, { explain: `${cm} cm = ${vd(cm / 100)} m, nên ${m} m ${cm} cm = ${vd(m + cm / 100)} m.` }); },
      (lv) => { const kg = rnd(1, 9), g2 = rnd(1, 999); return D(`${kg} kg ${g2} g = ? kg`, kg + g2 / 1000, { explain: `${g2} g = ${vd(g2 / 1000)} kg, nên ${kg} kg ${g2} g = ${vd(kg + g2 / 1000)} kg.` }); },
      (lv) => { const t = rnd(1, 9), kg = rnd(1, 999); return D(`${t} tấn ${kg} kg = ? tấn`, t + kg / 1000, { explain: `1 tấn = 1 000 kg: ${vd(t + kg / 1000)} tấn.` }); },
      (lv) => { const km = rnd(1, 20), m = rnd(1, 999); return D(`${km} km ${m} m = ? km`, km + m / 1000, { explain: `${m} m = ${vd(m / 1000)} km.` }); },
      (lv) => { const x = dec1(1, 9, 2); return N(`${vd(x)} m = ? cm`, Math.round(x * 100), { explain: `1 m = 100 cm: ${vd(x)} × 100 = ${Math.round(x * 100)} (cm).` }); },
      (lv) => { const x = dec1(1, 9, 3); return N(`${vd(x)} kg = ? g`, Math.round(x * 1000), { explain: `1 kg = 1 000 g: ${vd(x)} × 1 000 = ${fmt(Math.round(x * 1000))} (g).` }); }
    ]
  });

  /* ---------- Chủ đề 3: Đơn vị đo diện tích ---------- */
  T.push({
    id: 'i9', chu: 'Một số đơn vị đo diện tích', name: 'Ki-lô-mét vuông. Héc-ta. Các đơn vị đo diện tích', sgk: 'Bài 15, 16 · trang 53–59',
    gens: [
      (lv) => { const q = pick([['1 km² = ? m²', 1000000], ['1 ha = ? m²', 10000], ['1 km² = ? ha', 100], ['1 m² = ? dm²', 100], ['1 dm² = ? cm²', 100], ['1 m² = ? cm²', 10000]]); return N(q[0], q[1], { explain: 'Hai đơn vị đo diện tích liền nhau gấp, kém nhau 100 lần. 1 ha = 1 hm² = 10 000 m²; 1 km² = 100 ha.' }); },
      (lv) => { const n = rnd(2, 9); return N(`${n} ha = ? m²`, n * 10000, { explain: `1 ha = 10 000 m²: ${n} × 10 000 = ${fmt(n * 10000)} (m²).` }); },
      (lv) => { const n = rnd(2, 9); return N(`${n} km² = ? ha`, n * 100, { explain: `1 km² = 100 ha: ${n * 100} ha.` }); },
      (lv) => { const n = rnd(1, 9) * 10000; return N(`${fmt(n)} m² = ? ha`, n / 10000, { explain: `10 000 m² = 1 ha: ${fmt(n)} m² = ${n / 10000} ha.` }); },
      (lv) => { const o = pick([['Diện tích một tỉnh khoảng 5 000', 'km²'], ['Diện tích một khu vườn cây ăn quả khoảng 3', 'ha'], ['Diện tích phòng học khoảng 50', 'm²'], ['Diện tích con tem khoảng 4', 'cm²']]); return mc(`Chọn đơn vị thích hợp: ${o[0]} …`, o[1], ['km²', 'ha', 'm²', 'cm²'].filter((x) => x !== o[1]), { explain: `${o[0]} ${o[1]}.` }); },
      (lv) => { const a = rnd(2, 9) * 100, b = rnd(1, 9) * 100; return N(`Một thửa ruộng hình chữ nhật dài ${a} m, rộng ${b} m. Diện tích thửa ruộng là bao nhiêu héc-ta?`, a * b / 10000, { explain: `${a} × ${b} = ${fmt(a * b)} (m²) = ${a * b / 10000} ha.` }); }
    ]
  });

  /* ---------- Chủ đề 4: Các phép tính với số thập phân ---------- */
  T.push({
    id: 'i10', chu: 'Các phép tính với số thập phân', name: 'Cộng, trừ số thập phân', sgk: 'Bài 19, 20 · trang 65–70',
    gens: [
      (lv) => { const a = dec1(1, 90, 2), b = dec1(1, 90, lv === 1 ? 2 : 1); return D(`${vd(a)} + ${vd(b)} = ?`, a + b, { explain: `Đặt dấu phẩy thẳng cột rồi cộng như số tự nhiên: ${vd(a + b)}.` }); },
      (lv) => { const a = dec1(20, 99, 2), b = dec1(1, 19, lv === 1 ? 2 : 1); return D(`${vd(a)} − ${vd(b)} = ?`, a - b, { explain: `Đặt dấu phẩy thẳng cột rồi trừ: ${vd(a - b)}.` }); },
      (lv) => { const a = dec1(1, 9, 1), b = dec1(1, 9, 1), c = Math.round((10 - a) * 10) / 10; return D(`Tính bằng cách thuận tiện: ${vd(a)} + ${vd(b)} + ${vd(c)}`, a + b + c, { explain: `Ghép ${vd(a)} + ${vd(c)} = 10 rồi cộng ${vd(b)}: ${vd(a + b + c)}.` }); },
      (lv) => { const a = dec1(10, 60, 1), b = dec1(5, 40, 1); return D(`Một bao gạo nặng ${vd(a)} kg, bao ngô nặng hơn bao gạo ${vd(b)} kg. Hỏi bao ngô nặng bao nhiêu ki-lô-gam?`, a + b, { explain: `${vd(a)} + ${vd(b)} = ${vd(a + b)} (kg).` }); },
      (lv) => { const a = dec1(1, 9, 2), s = dec1(10, 30, 2); return D(`Tìm x: x + ${vd(a)} = ${vd(s)}`, s - a, { explain: `x = ${vd(s)} − ${vd(a)} = ${vd(s - a)}.` }); }
    ]
  });

  T.push({
    id: 'i11', chu: 'Các phép tính với số thập phân', name: 'Nhân, chia số thập phân. Nhân, chia với 10; 100; 0,1…', sgk: 'Bài 21, 22, 23 · trang 71–87',
    gens: [
      (lv) => { const a = dec1(1, 50, lv === 1 ? 1 : 2), b = rnd(2, 9); return D(`${vd(a)} × ${b} = ?`, a * b, { explain: `Nhân như số tự nhiên rồi đặt dấu phẩy, phần thập phân có bao nhiêu chữ số thì tách bấy nhiêu: ${vd(a * b)}.` }); },
      (lv) => { const a = dec1(1, 9, 1), b = dec1(1, 9, 1); return D(`${vd(a)} × ${vd(b)} = ?`, a * b, { explain: `Nhân như số tự nhiên, rồi tách ở tích 2 chữ số phần thập phân: ${vd(a * b)}.` }); },
      (lv) => { const k = pick([10, 100, 1000]); const a = dec1(1, 99, 3); return D(`${vd(a)} × ${fmt(k)} = ?`, a * k, { explain: `Nhân với ${fmt(k)}: chuyển dấu phẩy sang phải ${String(k).length - 1} chữ số. ${vd(a * k)}.` }); },
      (lv) => { const k = pick([10, 100, 1000]); const a = dec1(1, 999, 1); return D(`${vd(a)} : ${fmt(k)} = ?`, a / k, { explain: `Chia cho ${fmt(k)}: chuyển dấu phẩy sang trái ${String(k).length - 1} chữ số. ${vd(a / k)}.` }); },
      (lv) => { const k = pick([0.1, 0.01]); const a = dec1(1, 99, 1); return D(`${vd(a)} × ${vd(k)} = ?`, a * k, { explain: `Nhân với ${vd(k)} cũng như chia cho ${k === 0.1 ? 10 : 100}: ${vd(a * k)}.` }); },
      (lv) => { const b = rnd(2, 9), q = dec1(1, 30, 2); const a = Math.round(b * q * 100) / 100; return D(`${vd(a)} : ${b} = ?`, q, { explain: `Chia như số tự nhiên, khi chia đến phần thập phân thì đánh dấu phẩy ở thương: ${vd(q)}.` }); },
      (lv) => { const b = pick([0.5, 0.2, 0.25, 0.4, 1.5, 2.5]); const q = rnd(2, 40); const a = Math.round(b * q * 100) / 100; return N(`${vd(a)} : ${vd(b)} = ?`, q, { explain: `Chuyển dấu phẩy ở số chia và số bị chia sang phải cùng số chữ số rồi chia: ${q}.` }); },
      (lv) => { const p = dec1(5, 30, 1), n = rnd(2, 9); return D(`Mỗi mét vải giá ${vd(p)} nghìn đồng. Hỏi mua ${n} m vải hết bao nhiêu nghìn đồng?`, p * n, { explain: `${vd(p)} × ${n} = ${vd(p * n)} (nghìn đồng).` }); }
    ]
  });

  /* ---------- Chủ đề 5: Hình phẳng. Chu vi, diện tích ---------- */
  T.push({
    id: 'i12', chu: 'Một số hình phẳng. Chu vi và diện tích', name: 'Diện tích hình tam giác, hình thang', sgk: 'Bài 25, 26 · trang 91–104',
    gens: [
      (lv) => { const a = rnd(3, 30), h = rnd(2, 20) ; const S = a * h / 2; return (S % 1 ? D : N)('Tính diện tích hình tam giác (đơn vị cm²):', S, { visual: SVG.tri(a, h), explain: `S = đáy × chiều cao : 2 = ${a} × ${h} : 2 = ${vd(S)} (cm²).` }); },
      (lv) => { const a = rnd(8, 30), b = rnd(3, a - 2), h = rnd(2, 20); const S = (a + b) * h / 2; return (S % 1 ? D : N)('Tính diện tích hình thang (đơn vị cm²):', S, { visual: SVG.trap(a, b, h), explain: `S = (đáy lớn + đáy bé) × chiều cao : 2 = (${a} + ${b}) × ${h} : 2 = ${vd(S)} (cm²).` }); },
      (lv) => mc('Công thức tính diện tích hình tam giác là:', 'S = a × h : 2', ['S = a × h', 'S = (a + b) × h : 2', 'S = a × a'], { explain: 'Diện tích tam giác bằng độ dài đáy nhân chiều cao (cùng đơn vị) rồi chia 2.' }),
      (lv) => mc('Công thức tính diện tích hình thang là:', 'S = (a + b) × h : 2', ['S = a × h : 2', 'S = (a + b) × 2', 'S = a × b'], { explain: 'Diện tích hình thang bằng tổng hai đáy nhân chiều cao rồi chia 2.' }),
      (lv) => { const a = rnd(3, 20), b = rnd(3, 20); return N(`Tam giác vuông có hai cạnh góc vuông dài ${a} cm và ${b * 2} cm. Diện tích là bao nhiêu xăng-ti-mét vuông?`, a * b, { explain: `Lấy hai cạnh góc vuông nhân với nhau rồi chia 2: ${a} × ${b * 2} : 2 = ${a * b} (cm²).` }); },
      (lv) => { const S = rnd(5, 60) * 2, a = pick([4, 5, 6, 8, 10, 12].filter((x) => (2 * S) % x === 0) .concat([2])); return N(`Hình tam giác có diện tích ${S} cm², độ dài đáy ${a} cm. Chiều cao là bao nhiêu xăng-ti-mét?`, 2 * S / a, { explain: `h = S × 2 : a = ${S} × 2 : ${a} = ${2 * S / a} (cm).` }); }
    ]
  });

  T.push({
    id: 'i13', chu: 'Một số hình phẳng. Chu vi và diện tích', name: 'Đường tròn. Chu vi và diện tích hình tròn', sgk: 'Bài 27 · trang 105',
    gens: [
      (lv) => { const r = rnd(1, 10); return D('Tính chu vi hình tròn (đơn vị cm):', r * 2 * 3.14, { visual: SVG.circ(r, false), explain: `C = r × 2 × 3,14 = ${r} × 2 × 3,14 = ${vd(r * 2 * 3.14)} (cm).` }); },
      (lv) => { const d = rnd(2, 20); return D('Tính chu vi hình tròn (đơn vị cm):', d * 3.14, { visual: SVG.circ(d / 2, true), explain: `C = d × 3,14 = ${d} × 3,14 = ${vd(d * 3.14)} (cm).` }); },
      (lv) => { const r = rnd(1, 10); return D(`Tính diện tích hình tròn có bán kính ${r} cm (đơn vị cm²):`, r * r * 3.14, { explain: `S = r × r × 3,14 = ${r} × ${r} × 3,14 = ${vd(r * r * 3.14)} (cm²).` }); },
      (lv) => { const q = pick([['Công thức tính chu vi hình tròn khi biết bán kính r là:', 'C = r × 2 × 3,14', ['C = r × r × 3,14', 'C = r × 3,14', 'C = r × 4']], ['Công thức tính diện tích hình tròn là:', 'S = r × r × 3,14', ['S = r × 2 × 3,14', 'S = d × 3,14', 'S = r × 2']]]); return mc(q[0], q[1], q[2], { explain: 'Chu vi C = d × 3,14 = r × 2 × 3,14. Diện tích S = r × r × 3,14.' }); },
      (lv) => { const r = rnd(2, 15); return N(`Đường tròn có bán kính ${r} cm thì đường kính dài bao nhiêu xăng-ti-mét?`, 2 * r, { explain: `d = r × 2 = ${2 * r} (cm).` }); }
    ]
  });

  /* ---------- Ôn tập học kì 1 ---------- */
  T.push({
    id: 'i14', chu: 'Ôn tập học kì 1', name: 'Ôn tập tổng hợp (bài nâng cao)', sgk: 'Bài 30–35 · trang 120–138',
    gens: [
      (lv) => { const a = dec1(2, 9, 1), b = dec1(1, 9, 1), c = rnd(2, 9); return D(`Tính giá trị biểu thức: ${vd(a)} + ${vd(b)} × ${c}`, a + b * c, { explain: `Nhân trước: ${vd(b)} × ${c} = ${vd(b * c)}; rồi cộng: ${vd(a + b * c)}.` }); },
      (lv) => { const a = dec1(10, 40, 1), b = dec1(5, a - 1, 1); return D(`Một mảnh vườn hình chữ nhật dài ${vd(a)} m, rộng ${vd(b)} m. Tính chu vi mảnh vườn (m).`, (a + b) * 2, { explain: `(${vd(a)} + ${vd(b)}) × 2 = ${vd((a + b) * 2)} (m).` }); },
      (lv) => { const n = rnd(3, 9), t = dec1(10, 50, 1); const s = Math.round(n * t * 10) / 10; return D(`${n} bao gạo nặng ${vd(s)} kg. Hỏi mỗi bao nặng bao nhiêu ki-lô-gam (các bao nặng bằng nhau)?`, t, { explain: `${vd(s)} : ${n} = ${vd(t)} (kg).` }); },
      (lv) => { const s = rnd(10, 60), d = rnd(1, s - 1); const big = s + d, small = s - d; return N(`Tổng hai số là ${big + small}, hiệu là ${big - small}. Tìm số bé.`, small, { explain: `Số bé = (${big + small} − ${big - small}) : 2 = ${small}.` }); },
      (lv) => { const n = rnd(2, 9); return D(`${fr(n, 4)} viết dưới dạng số thập phân là:`, n / 4, { explain: `${n} : 4 = ${vd(n / 4)}.` }); },
      (lv) => mc('Số thập phân 0,5 bằng bao nhiêu phần trăm?', '50%', ['5%', '0,5%', '500%'], { explain: '0,5 = 50/100 = 50%.' })
    ]
  });

  
  g.TOAN5 = { topics: T, vd };
})(window);
