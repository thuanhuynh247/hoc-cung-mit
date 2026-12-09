/* Ngân hàng sinh đề Toán 1, học kì 1 – bám theo mục lục SGK Toán 1 tập một (Kết nối tri thức với cuộc sống).
   Học sinh lớp 1 mới tập đọc: câu hỏi ngắn, có tranh, số trong phạm vi 10. Mỗi hàm sinh nhận level 1..3 (dễ → khó). */
(function (g) {
  const { rnd, pick, shuffle, sample, mc, num, numWrongs, pics, img } = g.U;
  const w10 = (c) => [c - 1, c + 1, c - 2, c + 2, c - 3, c + 3, c + 4, c - 4].filter((x) => x >= 0 && x <= 10).slice(0, 3);
  const DOC = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  const THINGS = [['apple', 'quả táo'], ['orange', 'quả cam'], ['strawberry', 'quả dâu'], ['ball', 'quả bóng'], ['balloon', 'quả bóng bay'], ['star', 'ngôi sao'], ['fish', 'con cá'], ['duck', 'con vịt'], ['flower', 'bông hoa'], ['candy', 'cái kẹo'], ['egg', 'quả trứng'], ['butterfly', 'con bướm'], ['chick', 'chú gà con'], ['pencil', 'cái bút chì'], ['bee', 'con ong'], ['rabbit', 'chú thỏ'], ['cupcake', 'cái bánh'], ['car', 'chiếc ô tô']];
  const fig = (html) => `<div class="pic-math">${html}</div>`;
  const row = (k, n) => (n === 0 ? '<span class="pics empty">(không có)</span>' : pics(k, n, `${n} hình`));
  const crossLast = (html, b) => { const total = (html.match(/<img class="pic"/g) || []).length; let i = 0; return html.replace(/<img class="pic"[^>]*>/g, (m) => (i++ >= total - b ? `<span class="cross">${m}</span>` : m)); };
  /* Trắc nghiệm có hình ở đáp án */
  const picMc = (q, htmls, ans, extra = {}) => { const idx = shuffle(htmls.map((_, i) => i)); return Object.assign({ kind: 'mc', q, options: idx.map((i) => ({ html: htmls[i] })), answer: idx.indexOf(ans) }, extra); };
  const range = (lv) => (lv === 1 ? 5 : 10);

  /* ---------- Hình phẳng, hình khối (tự vẽ SVG) ---------- */
  const COLORS = ['#e8a521', '#2e6fb8', '#c8473f', '#2e7a4b', '#8e5bc8'];
  const shape = (k, c = pick(COLORS), w = 90) => {
    const st = `fill="${c}" fill-opacity=".85" stroke="currentColor" stroke-width="2.5"`;
    const inner = { vuong: `<rect x="20" y="10" width="60" height="60" ${st}/>`, tron: `<circle cx="50" cy="40" r="31" ${st}/>`, tamgiac: `<polygon points="50,8 88,72 12,72" ${st}/>`, chunhat: `<rect x="8" y="20" width="84" height="42" ${st}/>` }[k];
    return `<svg class="shape" width="${w}" viewBox="0 0 100 80" role="img" aria-label="hình">${inner}</svg>`;
  };
  const SHAPE_NAME = { vuong: 'hình vuông', tron: 'hình tròn', tamgiac: 'hình tam giác', chunhat: 'hình chữ nhật' };
  const SHAPES = Object.keys(SHAPE_NAME);
  /* Khối lập phương và khối hộp chữ nhật vẽ theo phối cảnh */
  const block = (k, c = pick(COLORS)) => {
    const W = k === 'lapphuong' ? 46 : 74, H = k === 'lapphuong' ? 46 : 34, d = 18;
    const x = 14, y = 22;
    return `<svg class="shape" width="96" viewBox="0 0 110 90" role="img" aria-label="khối"><g stroke="currentColor" stroke-width="2.2" stroke-linejoin="round">
      <polygon points="${x},${y} ${x + d},${y - d + 6} ${x + W + d},${y - d + 6} ${x + W},${y}" fill="${c}" fill-opacity=".55"/>
      <polygon points="${x + W},${y} ${x + W + d},${y - d + 6} ${x + W + d},${y + H - d + 6} ${x + W},${y + H}" fill="${c}" fill-opacity=".7"/>
      <rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${c}" fill-opacity=".9"/></g></svg>`;
  };
  const BLOCK_NAME = { lapphuong: 'khối lập phương', hopchunhat: 'khối hộp chữ nhật' };

  const T = [];
  /* Bài 1–2: Các số 0 → 10 */
  T.push({
    id: 'a1', chu: 'Các số từ 0 đến 10', name: 'Các số 0, 1, 2, …, 10', sgk: 'Bài 1–2 · trang 8',
    gens: [
      (lv) => { const [k, n] = pick(THINGS), c = rnd(lv === 1 ? 1 : 4, range(lv)); return num(`Có mấy ${n}?`, c, { visual: fig(row(k, c)), explain: `Đếm từng hình: có ${c} ${n}.` }); },
      (lv) => { const [k, n] = pick(THINGS), c = rnd(1, range(lv)); return mc(`Có mấy ${n}? Chọn số đúng.`, c, w10(c), { visual: fig(row(k, c)), explain: `Có ${c} ${n}.` }); },
      (lv) => { const c = rnd(0, 10); return mc(`Số “${DOC[c]}” viết là số nào?`, c, w10(c), { explain: `“${DOC[c]}” viết là ${c}.` }); },
      (lv) => { const s = rnd(0, lv === 1 ? 6 : 7), miss = rnd(1, 3); const seq = [s, s + 1, s + 2, s + 3].map((x, i) => (i === miss ? '☐' : x)); return num(`Đếm tiếp: ${seq.join(', ')}. Số nào ở ô trống?`, s + miss, { explain: `Đếm thêm 1: ${s}, ${s + 1}, ${s + 2}, ${s + 3}.` }); },
      (lv) => { const s = rnd(4, 10), miss = rnd(1, 2); const seq = [s, s - 1, s - 2, s - 3].map((x, i) => (i === miss ? '☐' : x)); return num(`Đếm lùi: ${seq.join(', ')}. Số nào ở ô trống?`, s - miss, { explain: `Đếm lùi 1: ${s}, ${s - 1}, ${s - 2}, ${s - 3}.` }); },
      (lv) => { const [k, n] = pick(THINGS), want = rnd(3, 8), has = rnd(1, want - 1); return num(`Trong đĩa có ${has} ${n}. Cần thêm mấy ${n} nữa để có ${want} ${n}?`, want - has, { visual: fig(row(k, has)), explain: `Đếm tiếp từ ${has} đến ${want}: thêm ${want - has}.` }); },
      (lv) => { const k = pick(THINGS)[0]; return mc('Hình nào có 0 (không có) đồ vật nào?', 'Đĩa trống', ['Đĩa có 1 đồ vật', 'Đĩa có 2 đồ vật'], { visual: fig(`<div class="pic-sum">${row(k, 1)}<span class="pics empty">(trống)</span>${row(k, 2)}</div>`), explain: 'Đĩa trống không có đồ vật nào: số 0.' }); }
    ]
  });
  /* Bài 3: Nhiều hơn, ít hơn, bằng nhau */
  T.push({
    id: 'a2', chu: 'Các số từ 0 đến 10', name: 'Nhiều hơn, ít hơn, bằng nhau', sgk: 'Bài 3 · trang 20',
    gens: [
      (lv) => { const [[k1, n1], [k2, n2]] = sample(THINGS, 2); const a = rnd(1, range(lv)), b = Math.random() < 0.25 ? a : rnd(1, range(lv)); const right = a > b ? `Số ${n1} nhiều hơn số ${n2}.` : a < b ? `Số ${n1} ít hơn số ${n2}.` : `Số ${n1} bằng số ${n2}.`; return mc('Câu nào đúng?', right, [`Số ${n1} nhiều hơn số ${n2}.`, `Số ${n1} ít hơn số ${n2}.`, `Số ${n1} bằng số ${n2}.`].filter((x) => x !== right), { visual: fig(`<div class="pic-stack">${row(k1, a)}${row(k2, b)}</div>`), explain: `Có ${a} ${n1} và ${b} ${n2}.` }); },
      (lv) => { const [[k1, n1], [k2, n2]] = sample(THINGS, 2); let a = rnd(2, range(lv)), b = rnd(1, range(lv)); if (a === b) b = a - 1; return mc(`Hàng nào có nhiều hơn?`, a > b ? `Hàng ${n1}` : `Hàng ${n2}`, [a > b ? `Hàng ${n2}` : `Hàng ${n1}`, 'Hai hàng bằng nhau'], { keepOrder: [`Hàng ${n1}`, `Hàng ${n2}`, 'Hai hàng bằng nhau'], visual: fig(`<div class="pic-stack">${row(k1, a)}${row(k2, b)}</div>`), explain: `${a} ${n1}, ${b} ${n2}.` }); },
      (lv) => { const [k, n] = pick(THINGS), a = rnd(2, 8), b = rnd(a + 1, 10); return num(`Bạn Hà có ${a} ${n}, bạn Nam có ${b} ${n}. Cần thêm cho Hà mấy ${n} để số ${n} của hai bạn bằng nhau?`, b - a, { explain: `Hà cần thêm ${b - a} ${n} (${a} thêm ${b - a} được ${b}).` }); }
    ]
  });
  /* Bài 4: So sánh số */
  T.push({
    id: 'a3', chu: 'Các số từ 0 đến 10', name: 'So sánh số, dấu >, <, =', sgk: 'Bài 4 · trang 24',
    gens: [
      (lv) => { const a = rnd(0, 10), b = Math.random() < 0.2 ? a : rnd(0, 10); const s = a > b ? '>' : a < b ? '<' : '='; return mc(`Chọn dấu: ${a} ☐ ${b}`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: s === '>' ? `${a} lớn hơn ${b}.` : s === '<' ? `${a} bé hơn ${b}.` : `${a} bằng ${b}.` }); },
      (lv) => { const [k, n] = pick(THINGS), a = rnd(1, 9), b = rnd(1, 9); const s = a > b ? '>' : a < b ? '<' : '='; return mc(`Đếm rồi so sánh: ${a} ☐ ${b}`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], visual: fig(`<div class="pic-sum">${row(k, a)}<b class="op">?</b>${row(k, b)}</div>`), explain: `${a} ${s} ${b}.` }); },
      (lv) => { const xs = sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], lv === 1 ? 3 : 4); const big = Math.random() < 0.5; const ans = big ? Math.max(...xs) : Math.min(...xs); return mc(`Trong các số ${xs.join(', ')}, số nào ${big ? 'lớn nhất' : 'bé nhất'}?`, ans, xs.filter((x) => x !== ans), { keepOrder: xs, explain: `Số ${big ? 'lớn nhất' : 'bé nhất'} là ${ans}.` }); },
      (lv) => { const a = rnd(1, 8); return mc(`Số nào lớn hơn ${a} nhưng bé hơn ${a + 2}?`, a + 1, [a, a + 2, a - 1 >= 0 ? a - 1 : a + 3], { explain: `${a} < ${a + 1} < ${a + 2}.` }); },
      (lv) => { const xs = sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 4); const asc = xs.slice().sort((p, q) => p - q); const wrong1 = asc.slice().reverse(), wrong2 = [asc[1], asc[0], asc[2], asc[3]], wrong3 = [asc[0], asc[2], asc[1], asc[3]]; return mc(`Xếp các số ${xs.join(', ')} theo thứ tự từ bé đến lớn:`, asc.join(', '), [wrong1, wrong2, wrong3].map((x) => x.join(', ')), { explain: `Từ bé đến lớn: ${asc.join(', ')}.` }); }
    ]
  });
  /* Bài 5: Mấy và mấy */
  T.push({
    id: 'a4', chu: 'Các số từ 0 đến 10', name: 'Mấy và mấy (tách, gộp số)', sgk: 'Bài 5 · trang 32',
    gens: [
      (lv) => { const n = rnd(lv === 1 ? 3 : 5, lv === 1 ? 6 : 10), a = rnd(1, n - 1); return num(`${n} gồm ${a} và mấy?`, n - a, { explain: `${n} gồm ${a} và ${n - a}.` }); },
      (lv) => { const [k, nm] = pick(THINGS), n = rnd(4, range(lv) < 6 ? 6 : 10), a = rnd(1, n - 1); return num(`Có ${n} ${nm}, trong đó có ${a} ${nm} ở hàng trên. Hàng dưới có mấy ${nm}?`, n - a, { visual: fig(`<div class="pic-stack">${row(k, a)}${row(k, n - a)}</div>`), explain: `${n} gồm ${a} và ${n - a}.` }); },
      (lv) => { const a = rnd(1, 5), b = rnd(1, 5); return num(`${a} và ${b} gộp lại là mấy?`, a + b, { explain: `${a} và ${b} là ${a + b}.` }); },
      (lv) => { const n = rnd(5, 10); const ok = rnd(1, n - 1); const wrongs = [[ok, n - ok + 1], [ok + 1, n - ok + 1], [ok, n - ok - 1]].filter(([x, y]) => x >= 0 && y >= 0).map(([x, y]) => `${x} và ${y}`); return mc(`${n} gồm mấy và mấy?`, `${ok} và ${n - ok}`, wrongs, { explain: `${ok} và ${n - ok} gộp lại được ${n}.` }); }
    ]
  });
  /* Bài 7–9: Hình phẳng */
  T.push({
    id: 'a5', chu: 'Làm quen với một số hình phẳng', name: 'Hình vuông, tròn, tam giác, chữ nhật', sgk: 'Bài 7–9 · trang 46',
    gens: [
      (lv) => { const k = pick(SHAPES); const others = SHAPES.filter((x) => x !== k); return picMc(`Hình nào là ${SHAPE_NAME[k]}?`, [shape(k), ...others.map((x) => shape(x))], 0, { explain: `Đó là ${SHAPE_NAME[k]}.` }); },
      (lv) => { const k = pick(SHAPES); return mc('Đây là hình gì?', SHAPE_NAME[k], SHAPES.filter((x) => x !== k).map((x) => SHAPE_NAME[x]), { visual: fig(shape(k, pick(COLORS), 130)), explain: `Đây là ${SHAPE_NAME[k]}.` }); },
      (lv) => { const k = pick(SHAPES); const list = shuffle(Array.from({ length: rnd(5, 8) }, (_, i) => (i < 2 + rnd(0, 2) ? k : pick(SHAPES.filter((x) => x !== k))))); const n = list.filter((x) => x === k).length; return num(`Có mấy ${SHAPE_NAME[k]}?`, n, { visual: `<div class="shape-row">${list.map((x) => shape(x, pick(COLORS), 58)).join('')}</div>`, explain: `Đếm các ${SHAPE_NAME[k]}: có ${n} hình.` }); },
      (lv) => { const OBJ = [['clock', 'Mặt đồng hồ', 'tron'], ['notebook', 'Quyển vở', 'chunhat'], ['book', 'Quyển sách', 'chunhat'], ['orange', 'Quả cam (nhìn từ trên xuống)', 'tron'], ['sun', 'Ông mặt trời', 'tron'], ['ball', 'Quả bóng (nhìn từ phía trước)', 'tron']]; const [im, nm, k] = pick(OBJ); return mc(`${nm} có dạng hình gì?`, SHAPE_NAME[k], SHAPES.filter((x) => x !== k).map((x) => SHAPE_NAME[x]), { visual: `<div class="pic-hero">${img(im, nm, 'pic big')}</div>`, explain: `${nm} có dạng ${SHAPE_NAME[k]}.` }); },
      (lv) => { const tri = rnd(2, 4); return mc(`Ghép ${tri * 2} miếng bìa hình tam giác giống nhau thành từng cặp. Mỗi cặp ghép được một hình vuông. Ghép được mấy hình vuông?`, tri, [tri * 2, tri + 1, tri - 1].filter((x) => x > 0), { explain: `Cứ 2 hình tam giác ghép thành 1 hình vuông: ${tri * 2} hình tam giác ghép được ${tri} hình vuông.` }); }
    ]
  });
  /* Bài 10: Phép cộng trong phạm vi 10 */
  const addPair = (lv) => { const s = rnd(lv === 1 ? 2 : 3, lv === 1 ? 5 : 10), a = rnd(lv === 3 ? 0 : 1, s); return [a, s - a]; };
  T.push({
    id: 'a6', chu: 'Phép cộng, phép trừ trong phạm vi 10', name: 'Phép cộng trong phạm vi 10', sgk: 'Bài 10 · trang 56',
    gens: [
      (lv) => { const [k, n] = pick(THINGS), [a, b] = addPair(Math.min(lv, 2)); return num(`Có ${a} ${n}, thêm ${b} ${n}. Có tất cả mấy ${n}?`, a + b, { visual: fig(`<div class="pic-sum">${row(k, a)}<b class="op">+</b>${row(k, b)}</div>`), explain: `${a} + ${b} = ${a + b}.` }); },
      (lv) => { const [a, b] = addPair(lv); return num(`Tính: ${a} + ${b} = ?`, a + b, { explain: `${a} + ${b} = ${a + b}. Mẹo: đếm thêm ${b} từ ${a}.` }); },
      (lv) => { const a = rnd(0, 10); return num(Math.random() < 0.5 ? `Tính: ${a} + 0 = ?` : `Tính: 0 + ${a} = ?`, a, { explain: `Số nào cộng với 0 cũng bằng chính số đó.` }); },
      (lv) => { const [a, b] = addPair(Math.max(2, lv)); return num(`Số nào? ${a} + ☐ = ${a + b}`, b, { explain: `${a} + ${b} = ${a + b}.` }); },
      (lv) => { const t = rnd(5, 10); const [a, b] = [rnd(0, t), 0]; const right = `${a} + ${t - a}`; const wrongs = [`${a} + ${t - a + 1}`, `${Math.max(0, a - 1)} + ${t - a - 1 >= 0 ? t - a - 1 : 0}`, `${a + 1} + ${t - a}`]; return mc(`Phép tính nào có kết quả bằng ${t}?`, right, wrongs, { explain: `${a} + ${t - a} = ${t}.` }); },
      (lv) => { const [a, b] = addPair(2); return mc(`${a} + ${b} = ${b} + ☐. Số ở ô trống là:`, a, [b, a + b, a + 1].filter((x) => x !== a), { explain: `Đổi chỗ hai số trong phép cộng, kết quả không đổi: ${a} + ${b} = ${b} + ${a}.` }); }
    ]
  });
  /* Bài 11: Phép trừ trong phạm vi 10 */
  const subPair = (lv) => { const a = rnd(lv === 1 ? 2 : 3, lv === 1 ? 5 : 10), b = rnd(lv === 3 ? 0 : 1, a); return [a, b]; };
  T.push({
    id: 'a7', chu: 'Phép cộng, phép trừ trong phạm vi 10', name: 'Phép trừ trong phạm vi 10', sgk: 'Bài 11 · trang 68',
    gens: [
      (lv) => { const [k, n] = pick(THINGS), [a, b] = subPair(Math.min(lv, 2)); return num(`Có ${a} ${n}, bớt đi ${b} ${n} (các hình bị gạch). Còn lại mấy ${n}?`, a - b, { visual: fig(crossLast(row(k, a), b)), explain: `${a} − ${b} = ${a - b}.` }); },
      (lv) => { const [a, b] = subPair(lv); return num(`Tính: ${a} − ${b} = ?`, a - b, { explain: `${a} − ${b} = ${a - b}. Mẹo: đếm lùi ${b} từ ${a}.` }); },
      (lv) => { const a = rnd(0, 10); return Math.random() < 0.5 ? num(`Tính: ${a} − 0 = ?`, a, { explain: 'Số nào trừ đi 0 cũng bằng chính số đó.' }) : num(`Tính: ${a} − ${a} = ?`, 0, { explain: 'Một số trừ đi chính nó thì bằng 0.' }); },
      (lv) => { const [a, b] = subPair(Math.max(2, lv)); return num(`Số nào? ${a} − ☐ = ${a - b}`, b, { explain: `${a} − ${b} = ${a - b}.` }); },
      (lv) => { const n = rnd(5, 10), a = rnd(1, n - 1); return num(`Có ${n} con gấu bông và sóc bông, trong đó có ${a} gấu bông. Hỏi có mấy sóc bông?`, n - a, { explain: `${n} − ${a} = ${n - a}.` }); },
      (lv) => { const n = rnd(4, 10), b = rnd(1, n - 1); return num(`Trên cây có ${n} quả bưởi. Mẹ hái ${b} quả. Còn lại mấy quả bưởi trên cây?`, n - b, { explain: `${n} − ${b} = ${n - b}.` }); }
    ]
  });
  /* Bài 12–13: Bảng cộng, bảng trừ, luyện tập chung */
  T.push({
    id: 'a8', chu: 'Phép cộng, phép trừ trong phạm vi 10', name: 'Bảng cộng, bảng trừ trong phạm vi 10', sgk: 'Bài 12–13 · trang 80',
    gens: [
      (lv) => { const plus = Math.random() < 0.5; const [a, b] = plus ? addPair(3) : subPair(3); return num(`Tính nhẩm: ${a} ${plus ? '+' : '−'} ${b} = ?`, plus ? a + b : a - b, { explain: `${a} ${plus ? '+' : '−'} ${b} = ${plus ? a + b : a - b}.` }); },
      (lv) => { const [a, b] = addPair(3); const plus = Math.random() < 0.5; const c = plus ? a + b : a; return mc(plus ? `Có ${a} bạn đang chơi, thêm ${b} bạn đến chơi cùng. Phép tính đúng là:` : `Có ${a + b} bạn đang chơi, ${b} bạn về nhà. Phép tính đúng là:`, plus ? `${a} + ${b} = ${a + b}` : `${a + b} − ${b} = ${a}`, plus ? [`${a} − ${b} = ${Math.abs(a - b)}`, `${a + b} − ${b} = ${a}`] : [`${a + b} + ${b} = ${a + 2 * b}`, `${a} + ${b} = ${a + b}`], { explain: plus ? 'Thêm vào thì làm phép cộng.' : 'Bớt đi thì làm phép trừ.' }); },
      (lv) => { const [a, b] = addPair(3), [c, d] = subPair(3); const x = a + b, y = c - d; const s = x > y ? '>' : x < y ? '<' : '='; return mc(`So sánh: ${a} + ${b} ☐ ${c} − ${d}`, s, ['>', '<', '='], { keepOrder: ['>', '<', '='], explain: `${a} + ${b} = ${x}; ${c} − ${d} = ${y}; ${x} ${s} ${y}.` }); },
      (lv) => { const [a, b] = addPair(3); const s = a + b; return mc(`${a} + ${b} = ${s}. Vậy ${s} − ${b} bằng mấy?`, a, [b, s, a + 1].filter((x) => x !== a), { explain: `Phép trừ ngược lại với phép cộng: ${s} − ${b} = ${a}.` }); },
      (lv) => { const t = rnd(3, 9); const ops = [[`${t + 1} − 1`, t], [`${t - 1} + 1`, t], [`${t} + 1`, t + 1], [`${t} − 1`, t - 1]]; const pair = shuffle(ops.slice(0, 2)); return mc(`Phép tính nào có cùng kết quả với ${pair[0][0]}?`, pair[1][0], [`${t} + 1`, `${t} − 1`, `${t} + 2`], { explain: `${pair[0][0]} = ${t} và ${pair[1][0]} = ${t}.` }); },
      (lv) => { const a = rnd(1, 4), b = rnd(1, 3), c = rnd(1, 3); return num(`Tính: ${a} + ${b} + ${c} = ?`, a + b + c, { explain: `${a} + ${b} = ${a + b}; ${a + b} + ${c} = ${a + b + c}.` }); },
      (lv) => { const a = rnd(6, 10), b = rnd(1, 3), c = rnd(1, 3); return num(`Tính: ${a} − ${b} − ${c} = ?`, a - b - c, { explain: `${a} − ${b} = ${a - b}; ${a - b} − ${c} = ${a - b - c}.` }); }
    ]
  });
  /* Bài 14: Khối lập phương, khối hộp chữ nhật */
  T.push({
    id: 'a9', chu: 'Làm quen với một số hình khối', name: 'Khối lập phương, khối hộp chữ nhật', sgk: 'Bài 14 · trang 92',
    gens: [
      (lv) => { const k = pick(['lapphuong', 'hopchunhat']); return mc('Đây là khối gì?', BLOCK_NAME[k], [BLOCK_NAME[k === 'lapphuong' ? 'hopchunhat' : 'lapphuong'], 'hình vuông'], { visual: fig(block(k)), explain: k === 'lapphuong' ? 'Khối lập phương có các mặt là hình vuông giống nhau.' : 'Khối hộp chữ nhật dài như cái hộp, các mặt là hình chữ nhật.' }); },
      (lv) => { const k = pick(['lapphuong', 'hopchunhat']); return picMc(`Hình nào là ${BLOCK_NAME[k]}?`, [block(k), block(k === 'lapphuong' ? 'hopchunhat' : 'lapphuong'), shape(pick(['vuong', 'chunhat']))], 0, { explain: k === 'lapphuong' ? 'Khối lập phương có 6 mặt đều là hình vuông bằng nhau. Hình vuông, hình chữ nhật là hình phẳng, không phải khối.' : 'Khối hộp chữ nhật có các mặt là hình chữ nhật. Hình vuông, hình chữ nhật là hình phẳng, không phải khối.' }); },
      (lv) => { const OBJ = [['Con xúc xắc', 'lapphuong'], ['Hộp phấn', 'hopchunhat'], ['Viên gạch', 'hopchunhat'], ['Hộp sữa', 'hopchunhat'], ['Khối rubik', 'lapphuong'], ['Bao diêm', 'hopchunhat'], ['Thùng các-tông vuông vức có các mặt bằng nhau', 'lapphuong']]; const [nm, k] = pick(OBJ); return mc(`${nm} có dạng khối gì?`, BLOCK_NAME[k], [BLOCK_NAME[k === 'lapphuong' ? 'hopchunhat' : 'lapphuong'], 'hình tròn'], { explain: `${nm} có dạng ${BLOCK_NAME[k]}.` }); },
      (lv) => { const a = rnd(1, 4), b = rnd(1, 4); return num(`Bạn Mai xếp ${a} khối lập phương và ${b} khối hộp chữ nhật thành một ngôi nhà. Bạn Mai đã dùng tất cả mấy khối?`, a + b, { visual: fig(`<div class="shape-row">${Array.from({ length: a }, () => block('lapphuong')).join('')}${Array.from({ length: b }, () => block('hopchunhat')).join('')}</div>`), explain: `${a} + ${b} = ${a + b} khối.` }); }
    ]
  });
  /* Bài 15: Vị trí, định hướng trong không gian */
  const ANIMALS = [['rabbit', 'thỏ'], ['cat', 'mèo'], ['dog', 'chó'], ['bear', 'gấu'], ['monkey', 'khỉ'], ['frog', 'ếch'], ['turtle', 'rùa'], ['penguin', 'chim cánh cụt'], ['fox', 'cáo'], ['panda', 'gấu trúc']];
  const lineup = (list) => `<div class="lineup">${list.map(([k, n]) => `<span>${img(k, n, 'pic big')}<small>${n}</small></span>`).join('')}</div>`;
  T.push({
    id: 'a10', chu: 'Làm quen với một số hình khối', name: 'Vị trí: trên, dưới, trái, phải, trước, sau, ở giữa', sgk: 'Bài 15 · trang 96',
    gens: [
      (lv) => { const L = sample(ANIMALS, 3); return mc(`Con vật nào ở giữa ${L[0][1]} và ${L[2][1]}?`, L[1][1], [L[0][1], L[2][1], pick(ANIMALS.filter((x) => !L.includes(x)))[1]], { visual: lineup(L), explain: `${L[1][1][0].toUpperCase() + L[1][1].slice(1)} ở giữa.` }); },
      (lv) => { const L = sample(ANIMALS, 3); const i = rnd(0, 2), fromLeft = lv === 1 || Math.random() < 0.6; const pos = fromLeft ? i + 1 : 3 - i; return mc(`${fromLeft ? 'Từ trái sang phải' : 'Từ phải sang trái'}, ${L[i][1]} đứng thứ mấy?`, `Thứ ${['nhất', 'hai', 'ba'][pos - 1]}`, ['Thứ nhất', 'Thứ hai', 'Thứ ba'].filter((x) => x !== `Thứ ${['nhất', 'hai', 'ba'][pos - 1]}`), { keepOrder: ['Thứ nhất', 'Thứ hai', 'Thứ ba'], visual: lineup(L), explain: `Đếm ${fromLeft ? 'từ trái sang phải' : 'từ phải sang trái'}: ${L[i][1]} đứng thứ ${['nhất', 'hai', 'ba'][pos - 1]}.` }); },
      (lv) => { const L = sample(ANIMALS, 2); const left = Math.random() < 0.5; return mc(`Bên ${left ? 'trái' : 'phải'} là con vật nào?`, left ? L[0][1] : L[1][1], [left ? L[1][1] : L[0][1]], { visual: lineup(L), explain: `Bên trái là ${L[0][1]}, bên phải là ${L[1][1]}.` }); },
      (lv) => { const [top, bot] = sample(ANIMALS, 2); const askTop = Math.random() < 0.5; return mc(`Con vật nào ở ${askTop ? 'trên' : 'dưới'}?`, askTop ? top[1] : bot[1], [askTop ? bot[1] : top[1]], { visual: `<div class="stackup"><span>${img(top[0], top[1], 'pic big')}</span><span class="shelf"></span><span>${img(bot[0], bot[1], 'pic big')}</span></div>`, explain: `${top[1]} ở trên, ${bot[1]} ở dưới.` }); },
      (lv) => { const L = sample(ANIMALS, 3); return mc(`Các bạn xếp hàng đi vào lớp theo thứ tự trong tranh (bạn bên trái đi đầu). Bạn nào đi ngay sau ${L[0][1]}?`, L[1][1], [L[2][1], L[0][1]], { visual: lineup(L), explain: `${L[0][1]} đi đầu, ngay sau là ${L[1][1]}.` }); }
    ]
  });
  /* Bài 17–20: Ôn tập học kì 1 */
  T.push({
    id: 'a11', chu: 'Ôn tập học kì 1', name: 'Ôn tập chung (bài nâng cao)', sgk: 'Bài 17–20 · trang 102',
    gens: [
      (lv) => { const xs = sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5); const lo = rnd(2, 5), hi = lo + 3; const ok = xs.filter((x) => x > lo && x < hi); if (!ok.length) return num(`Có mấy số vừa lớn hơn ${lo} vừa bé hơn ${hi}?`, 2, { explain: `Đó là ${lo + 1} và ${lo + 2}.` }); return num(`Cho các số ${xs.join(', ')}. Có mấy số vừa lớn hơn ${lo} vừa bé hơn ${hi}?`, ok.length, { explain: `Các số đó là: ${ok.join(', ')}.` }); },
      (lv) => { const n = rnd(4, 9); return mc(`Có ${n} bạn thỏ chạy vào hai chuồng. Chuồng A có nhiều hơn chuồng B. Chuồng A có thể có mấy bạn thỏ?`, Math.ceil((n + 1) / 2), [Math.floor((n - 1) / 2) > 0 ? Math.floor((n - 1) / 2) : 0, 0, n + 1], { explain: `Chuồng A nhiều hơn nên có thể có ${Math.ceil((n + 1) / 2)} bạn, chuồng B có ${n - Math.ceil((n + 1) / 2)} bạn.` }); },
      (lv) => { let a, b; do { [a, b] = addPair(3); } while (a === 0 || b === 0); const c = a + b; return mc(`Từ ba số ${a}, ${b}, ${c}, phép tính nào đúng?`, `${c} − ${a} = ${b}`, [`${a} − ${b} = ${c}`, `${a} + ${c} = ${b}`, `${b} − ${c} = ${a}`], { explain: `${a} + ${b} = ${c}, nên ${c} − ${a} = ${b}.` }); },
      (lv) => { const a = rnd(1, 4), b = rnd(1, 4), c = rnd(1, Math.min(3, a + b)); return num(`Hà có ${a} cái kẹo, mẹ cho thêm ${b} cái. Hà cho em ${c} cái. Hà còn mấy cái kẹo?`, a + b - c, { explain: `${a} + ${b} = ${a + b}; ${a + b} − ${c} = ${a + b - c}.` }); },
      (lv) => { const x = rnd(1, 9); const s = rnd(x, 10); return num(`Số nào? ☐ + ${s - x} = ${s}`, x, { explain: `${x} + ${s - x} = ${s}.` }); },
      (lv) => { const [a, b] = addPair(3); const plus = Math.random() < 0.5; const res = plus ? a + b : a; return mc(plus ? `${a} ☐ ${b} = ${a + b}. Dấu ở ô trống là:` : `${a + b} ☐ ${b} = ${a}. Dấu ở ô trống là:`, plus ? '+' : '−', [plus ? '−' : '+', '='], { keepOrder: ['+', '−', '='], explain: plus ? `${a} + ${b} = ${a + b}.` : `${a + b} − ${b} = ${a}.` }); }
    ]
  });

  /* Minh hoạ tự động cho câu chỉ có số (phép cộng, trừ, so sánh, tách gộp): thêm hình đồ vật để bé lớp 1 đếm được, dùng cả trong app và phiếu in */
  const crossed = (k, a, b) => {
    const rows = [];
    for (let i = 0; i < a; i += 5) rows.push(`<span class="pic-row">${Array.from({ length: Math.min(5, a - i) }, (_, j) => (i + j >= a - b ? `<span class="pic-gone">${img(k, '', 'pic')}</span>` : img(k, '', 'pic'))).join('')}</span>`);
    return `<span class="pics" role="img" aria-label="${a} hình, gạch đi ${b} hình">${rows.join('')}</span>`;
  };
  const thingOf = (name) => { const th = THINGS.find((x) => x[1] === name || name.endsWith(x[1].split(' ').slice(1).join(' ')) && x[1].split(' ').length > 1); return th ? th[0] : (g.U.picWords(name)[0] || null); };
  const op = (t) => `<span class="op">${t}</span>`;
  const autoPic = (q) => {
    if (!q || q.visual || q.passage) return q;
    const t = q.q || '', k = pick(THINGS)[0], k2 = pick(THINGS)[0], ok = (...n) => n.every((x) => x <= 10);
    let m, v = null;
    if ((m = t.match(/^Tính(?: nhẩm)?: (\d+) \+ (\d+) = \?$/)) && ok(+m[1] + +m[2])) v = row(k, +m[1]) + op('+') + row(k, +m[2]);
    else if ((m = t.match(/^Tính(?: nhẩm)?: (\d+) − (\d+) = \?$/)) && ok(+m[1]) && +m[1] > 0) v = crossed(k, +m[1], +m[2]);
    else if ((m = t.match(/^Chọn dấu: (\d+) ☐ (\d+)$/)) && ok(+m[1], +m[2])) v = row(k, +m[1]) + op('?') + row(k2, +m[2]);
    else if ((m = t.match(/^(\d+) và (\d+) gộp lại là mấy\?$/)) && ok(+m[1] + +m[2])) v = row(k, +m[1]) + op('và') + row(k2, +m[2]);
    else if ((m = t.match(/^(\d+) gồm (\d+) và mấy\?$/)) && ok(+m[1]) && +m[2] <= +m[1]) v = row(k, +m[2]) + op('và') + '<span class="pics q-box">?</span>' + op('=') + row(k, +m[1]);
    else if ((m = t.match(/(\d+) \+ ☐ = (\d+)/)) && ok(+m[2]) && +m[2] >= +m[1]) v = row(k, +m[1]) + op('+') + '<span class="pics q-box">?</span>' + op('=') + row(k, +m[2]);
    else if ((m = t.match(/(\d+) − ☐ = (\d+)/)) && ok(+m[1]) && +m[1] > 0 && +m[2] <= +m[1]) v = crossed(k, +m[1], +m[1] - +m[2]) + op('còn') + row(k, +m[2]);
    else if ((m = t.match(/^Có (\d+) bạn đang chơi, (\d+) bạn về nhà/)) && ok(+m[1]) && +m[1] > 0) v = crossed('boy', +m[1], +m[2]);
    else if ((m = t.match(/^Có (\d+) bạn đang chơi, thêm (\d+) bạn/)) && ok(+m[1] + +m[2])) v = row('boy', +m[1]) + op('+') + row('girl', +m[2]);
    else if ((m = t.match(/^Bạn Hà có (\d+) (.+?), bạn Nam có (\d+) /)) && ok(+m[1], +m[3])) { const th = thingOf(m[2]); if (th) v = `<div class="pic-stack"><div><b>Hà</b> ${row(th, +m[1])}</div><div><b>Nam</b> ${row(th, +m[3])}</div></div>`; }
    else if ((m = t.match(/^Có (\d+) con gấu bông và sóc bông, trong đó có (\d+) gấu bông/)) && ok(+m[1])) v = row('teddy', +m[2]) + op('+') + '<span class="pics q-box">?</span>' + op('=') + `<span class="op">${m[1]}</span>`;
    else if ((m = t.match(/^Tính: (\d+) \+ (\d+) \+ (\d+) = \?$/)) && ok(+m[1] + +m[2] + +m[3])) v = row(k, +m[1]) + op('+') + row(k, +m[2]) + op('+') + row(k, +m[3]);
    else if ((m = t.match(/^Tính: (\d+) − (\d+) − (\d+) = \?$/)) && ok(+m[1]) && +m[1] > 0) v = crossed(k, +m[1], +m[2] + +m[3]);
    else if ((m = t.match(/^Hà có (\d+) cái kẹo, mẹ cho thêm (\d+) cái\. Hà cho em (\d+) cái/)) && ok(+m[1] + +m[2])) v = row('candy', +m[1]) + op('+') + row('candy', +m[2]) + op('−') + `<span class="op">${m[3]}</span>`;
    else if ((m = t.match(/☐ \+ (\d+) = (\d+)/)) && ok(+m[2]) && +m[2] >= +m[1]) v = '<span class="pics q-box">?</span>' + op('+') + row(k, +m[1]) + op('=') + row(k, +m[2]);
    if (v) q.visual = fig(`<div class="pic-sum">${v}</div>`);
    return q;
  };
  T.filter((t) => ['a2', 'a3', 'a4', 'a6', 'a7', 'a8', 'a11'].includes(t.id)).forEach((t) => { t.gens = t.gens.map((f) => (lv) => autoPic(f(lv))); });

  g.TOAN1 = { topics: T };
})(window);
