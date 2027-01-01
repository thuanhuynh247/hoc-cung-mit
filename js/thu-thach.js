'use strict';
/* Thử thách của Mít: bài Toán nâng cao cho lớp 1-5, trong phạm vi học kì 1.
   "Nâng cao" = nhiều bước suy luận hơn (Mức 3, Thông tư 27/2020), KHÔNG dạy trước kiến thức kì sau.
   Mỗi dạng: { id, name, req (chủ đề phải đạt 2 sao để mở), gens, verify }.
   - gens[i](lv) trả về câu hỏi như các chủ đề thường, thêm:
       p      : tham số để hàm verify tự giải lại độc lập (dùng trong tests/kiem-tra.js)
       hints  : 3 bậc gợi ý (HTML): 1) đề cho gì, hỏi gì  2) sơ đồ, hình  3) lời giải mẫu, bước cuối để trống
       why    : lời nhắc theo lỗi hay gặp, khoá là đáp án sai (chuỗi) bé đã chọn hoặc gõ
   - verify(q) giải lại bằng cách khác (thường là thử hết) và trả về true nếu đáp án đúng, duy nhất.
   Câu hỏi tự soạn, không chép sách giáo khoa. */
(function (g) {
  const { rnd, pick, shuffle, mc, num, esc } = g.U;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const vd = (x) => { const [a, b] = String(Math.round(x * 1000) / 1000).split('.'); return fmt(a) + (b ? ',' + b : ''); };
  const r3 = (x) => Math.round(x * 1000) / 1000;
  const optVal = (q) => q.options[q.answer];

  /* Trắc nghiệm / điền số kèm lời nhắc theo lỗi sai */
  const mcw = (q, correct, traps, extra = {}) => {
    const o = mc(q, correct, traps.map((t) => t[0]), extra);
    o.why = {}; traps.forEach(([v, m]) => { if (String(v) !== String(correct)) o.why[String(v)] = m; });
    return o;
  };
  const numw = (q, ans, traps, extra = {}) => {
    const o = num(q, ans, extra);
    o.why = {}; traps.forEach(([v, m]) => { if (v !== ans && v >= 0) o.why[o.dec ? vd(v) : String(v)] = m; });
    return o;
  };

  /* Sơ đồ đoạn thẳng. rows: [{ name, len, txt, ext: { len, txt } }], right: chữ ở ngoặc bên phải (tổng) */
  const bar = (rows, right) => {
    const max = Math.max(...rows.map((r) => r.len + (r.ext ? r.ext.len : 0)));
    const X = 70, W = 300, sc = (W - X - (right ? 56 : 10)) / max, H = rows.length * 40 + 12;
    let s = '';
    rows.forEach((r, i) => {
      const y = 10 + i * 40, w = r.len * sc;
      s += `<text x="0" y="${y + 17}" font-size="13" font-weight="700" fill="currentColor">${esc(r.name)}</text>`;
      s += `<rect x="${X}" y="${y}" width="${w}" height="24" rx="4" fill="#cfe7d5" stroke="#2e7a4b" stroke-width="1.5"/>`;
      if (r.txt) s += `<text x="${X + w / 2}" y="${y + 17}" font-size="13" text-anchor="middle" fill="#1d2a1b">${esc(r.txt)}</text>`;
      if (r.ext) {
        const ew = r.ext.len * sc;
        s += `<rect x="${X + w}" y="${y}" width="${ew}" height="24" rx="4" fill="#fff2c8" stroke="#e8a521" stroke-width="1.5" stroke-dasharray="4 3"/>`;
        s += `<text x="${X + w + ew / 2}" y="${y + 17}" font-size="13" text-anchor="middle" fill="#1d2a1b">${esc(r.ext.txt)}</text>`;
      }
    });
    if (right) {
      const xr = X + max * sc + 6;
      s += `<path d="M${xr} 10 q8 0 8 8 V${H / 2 - 6} q0 6 6 6 q-6 0 -6 6 V${H - 20} q0 8 -8 8" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
      s += `<text x="${xr + 16}" y="${H / 2 + 4}" font-size="13" font-weight="700" fill="currentColor">${esc(right)}</text>`;
    }
    return `<svg class="bar-model" viewBox="0 0 ${W} ${H}" width="100%" style="max-width:340px" role="img" aria-label="Sơ đồ đoạn thẳng">${s}</svg>`;
  };
  /* Hàng chấm tròn (hàng người, hàng cây), tô màu một vị trí */
  const dots = (n, hi = [], gaps = false) => {
    const w = Math.min(28, 300 / n);
    let s = '';
    for (let i = 0; i < n; i++) s += `<circle cx="${10 + i * w + w / 2}" cy="18" r="${Math.min(9, w / 2 - 2)}" fill="${hi.includes(i) ? '#e8a521' : '#cfe7d5'}" stroke="#2e7a4b" stroke-width="1.5"/>`;
    if (gaps) for (let i = 0; i < n - 1; i++) s += `<path d="M${10 + i * w + w / 2 + 6} 34 q${w / 2 - 6} 8 ${w - 12} 0" fill="none" stroke="#e8a521" stroke-width="1.5"/>`;
    return `<svg viewBox="0 0 ${20 + n * w} 44" width="100%" style="max-width:340px" role="img" aria-label="Hình minh hoạ">${s}</svg>`;
  };

  /* Hình cho bài đếm hình (giai đoạn 3b) */
  const SV = (w, h, inner, label) => `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:300px" role="img" aria-label="${label}">${inner}</svg>`;
  const LN = 'stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" fill="none"';
  const gridSvg = (r, c, label) => { const u = Math.min(260 / c, 160 / r); let t = ''; for (let i = 0; i <= r; i++) t += `<line x1="10" y1="${10 + i * u}" x2="${10 + c * u}" y2="${10 + i * u}" ${LN}/>`; for (let j = 0; j <= c; j++) t += `<line x1="${10 + j * u}" y1="10" x2="${10 + j * u}" y2="${10 + r * u}" ${LN}/>`; return SV(20 + c * u, 20 + r * u, `<rect x="10" y="10" width="${c * u}" height="${r * u}" fill="#fff7dc"/>` + t, label); };
  const countRect = (r, c, square) => { let n = 0; for (let a = 0; a < r; a++) for (let b = a + 1; b <= r; b++) for (let x = 0; x < c; x++) for (let y = x + 1; y <= c; y++) if (!square || b - a === y - x) n++; return n; };
  const pan = (x, items) => items.map((it, i) => { const ix = x - (items.length - 1) * 19 + i * 38; return it.kg ? `<path d="M${ix - 14} 92 L${ix - 10} 70 H${ix + 10} L${ix + 14} 92 Z" fill="#8a8f98"/><text x="${ix}" y="88" font-size="12" font-weight="700" text-anchor="middle" fill="#fff">${it.kg}kg</text>` : `<image href="img/e/${it.f}.svg" x="${ix - 17}" y="58" width="34" height="34"/>`; }).join('');
  const scale = (L, R, label) => SV(300, 130, `<path d="M150 40 V118 M118 118 H182" ${LN}/><line x1="40" y1="94" x2="260" y2="94" ${LN}/><path d="M150 32 l-8 10 h16 z" fill="currentColor"/><path d="M20 94 h80 M200 94 h80" stroke="#2e7a4b" stroke-width="5" stroke-linecap="round"/>${pan(60, L)}${pan(240, R)}`, label);
  const step = (lines) => '<ol class="hint-steps">' + lines.map((l) => `<li>${l}</li>`).join('') + '</ol>';
  const ask = (cho, hoi) => `Đề cho biết: ${cho}. Đề hỏi: ${hoi}.`;

  const NAMES = ['An', 'Bình', 'Lan', 'Hoa', 'Minh', 'Mai'];   /* ít tên để đủ tệp giọng thu sẵn (tools/xuat-cau-thu-thach.js) */
  const two = () => { const a = pick(NAMES); let b; do { b = pick(NAMES); } while (b === a); return [a, b]; };
  const THU = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const ROMAN = (n) => [['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1]].reduce((a, [r, v]) => { while (n >= v) { a.s += r; n -= v; } return a; }, { s: '' }).s;

  /* ============================== LỚP 1 (trong phạm vi 10) ============================== */
  const L1 = [
    { id: 'x1a', name: 'Tìm quy luật dãy số', req: ['a1'],
      gens: [(lv) => {
        let d, a, n = 5, seq;
        do { d = lv === 1 ? pick([1, -1]) : pick([2, -2, 1, -1]); a = rnd(0, 10); seq = range(0, n - 1).map((i) => a + i * d); } while (seq.some((x) => x < 0 || x > 10) || a + n * d < 0 || a + n * d > 10);
        const ans = a + n * d;
        return numw(`Tìm số tiếp theo của dãy: ${seq.join(', ')}, ?`, ans, [[seq[n - 1] + (d > 0 ? 1 : -1), 'Hai số liền nhau trong dãy hơn kém nhau bao nhiêu? Em thử đếm lại nhé.']],
          { p: { seq }, explain: `Mỗi số ${d > 0 ? 'thêm' : 'bớt'} ${Math.abs(d)} so với số trước, nên số tiếp theo là ${seq[n - 1]} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${ans}.`,
            hints: [ask('một dãy số theo quy luật', 'số đứng sau cùng'), `So sánh hai số đầu: ${seq[0]} và ${seq[1]}. Số sau ${d > 0 ? 'hơn' : 'kém'} số trước mấy?`, `Mỗi lần ${d > 0 ? 'thêm' : 'bớt'} ${Math.abs(d)}. Vậy số tiếp theo là ${seq[n - 1]} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ?`] });
      }],
      verify: (q) => { const s = q.p.seq, d = s[1] - s[0]; return s.every((x, i) => i === 0 || x - s[i - 1] === d) && q.answer === s[s.length - 1] + d; } },

    { id: 'x1b', name: 'Xếp hàng: thứ mấy từ đầu, từ cuối', req: ['a10'],
      gens: [(lv) => {
        const n = rnd(lv === 1 ? 4 : 5, 10), pos = rnd(2, n - 1), name = pick(NAMES);
        if (lv === 3 || Math.random() < 0.5) {
          const back = n - pos + 1;
          return numw(`${name} đứng thứ ${pos} tính từ đầu hàng, thứ ${back} tính từ cuối hàng. Hàng có bao nhiêu bạn?`, n,
            [[pos + back, `Bạn ${name} được đếm hai lần (một lần từ đầu, một lần từ cuối). Phải bớt đi 1 bạn.`]],
            { p: { mode: 'n', pos, back }, explain: `${pos} + ${back} = ${pos + back}, nhưng ${name} bị đếm hai lần, nên hàng có ${pos + back} − 1 = ${n} bạn.`,
              hints: [ask(`${name} đứng thứ ${pos} từ đầu và thứ ${back} từ cuối`, 'cả hàng có mấy bạn'), dots(n, [pos - 1]) + `<br>Bạn tô vàng là ${name}. Đếm cả hàng xem.`, `Đếm từ đầu đến ${name}: ${pos} bạn. Đếm từ ${name} đến cuối: ${back} bạn. ${name} bị đếm hai lần, nên hàng có ${pos} + ${back} − 1 = ?`] });
        }
        return numw(`Hàng có ${n} bạn. ${name} đứng thứ ${pos} tính từ đầu hàng. Hỏi ${name} đứng thứ mấy tính từ cuối hàng?`, n - pos + 1,
          [[n - pos, `Em nhớ đếm cả ${name} nữa nhé.`]],
          { p: { mode: 'back', n, pos }, explain: `Tính từ cuối, ${name} đứng thứ ${n} − ${pos} + 1 = ${n - pos + 1}.`,
            hints: [ask(`hàng có ${n} bạn, ${name} đứng thứ ${pos} từ đầu`, `${name} đứng thứ mấy từ cuối`), dots(n, [pos - 1]) + '<br>Đếm từ bên phải sang.', `Sau ${name} có ${n} − ${pos} = ${n - pos} bạn. Tính cả ${name} thì ${name} đứng thứ ?`] });
      }],
      verify: (q) => { const p = q.p; if (p.mode === 'n') { for (let n = 1; n <= 20; n++) if (p.pos <= n && n - p.pos + 1 === p.back) return q.answer === n; return false; } return q.answer === range(1, p.n).reverse().indexOf(p.pos) + 1; } },

    { id: 'x1c', name: 'Điền dấu +, − cho đúng', req: ['a8'],
      gens: [(lv) => {
        const OPS = [['+', '+'], ['+', '−'], ['−', '+'], ['−', '−']];
        const any = (a, b, c, o) => { const t = o[0] === '+' ? a + b : a - b; if (t < 0) return null; return o[1] === '+' ? t + c : t - c; };
        const val = (a, b, c, o) => { const t = o[0] === '+' ? a + b : a - b; if (t < 0 || t > 10) return null; const r = o[1] === '+' ? t + c : t - c; return r < 0 || r > 10 ? null : r; };
        let a, b, c, d, ok;
        do { a = rnd(1, 9); b = rnd(1, lv === 1 ? 3 : 6); c = rnd(1, lv === 1 ? 3 : 6); const o = pick(OPS); d = val(a, b, c, o); ok = d !== null && OPS.filter((x) => any(a, b, c, x) === d).length === 1; } while (!ok);
        const right = OPS.find((x) => val(a, b, c, x) === d).join(' và ');
        return mc(`Điền dấu thích hợp vào ô trống: ${a} ☐ ${b} ☐ ${c} = ${d}`, right, OPS.map((x) => x.join(' và ')).filter((x) => x !== right),
          { p: { a, b, c, d }, explain: `${a} ${right.split(' và ')[0]} ${b} ${right.split(' và ')[1]} ${c} = ${d}.`,
            hints: [ask(`ba số ${a}, ${b}, ${c} và kết quả ${d}`, 'hai dấu cần điền'), `Kết quả ${d} ${d > a ? 'lớn hơn' : d < a ? 'bé hơn' : 'bằng'} số đầu ${a}. Vậy có khả năng phải cộng thêm hay bớt đi?`, `Thử lần lượt: ${a} + ${b} = ${a + b}, ${a} − ${b} = ${a - b >= 0 ? a - b : '(không trừ được)'}. Rồi thử tiếp với ${c} xem lúc nào ra ${d}.`] });
      }],
      verify: (q) => { const { a, b, c, d } = q.p; const ok = []; for (const o1 of '+-') for (const o2 of '+-') { const t = o1 === '+' ? a + b : a - b; if (t < 0) continue; const r = o2 === '+' ? t + c : t - c; if (r === d) ok.push(o1 + o2); } const pk = optVal(q).replace(/ và /, '').replace(/−/g, '-'); return ok.length === 1 && ok[0] === pk; } },

    { id: 'x1d', name: 'So sánh hai phép tính', req: ['a3', 'a8'],
      gens: [(lv) => {
        let a, b, c, d, s1, s2;
        do { a = rnd(0, 9); b = rnd(0, 10 - a); c = rnd(0, 9); d = rnd(0, 10 - c); s1 = a + b; s2 = c + d; } while (a === c || (lv === 3 && Math.abs(s1 - s2) > 1) || (lv === 1 && Math.random() < 0.4 && s1 !== s2));
        const sign = s1 > s2 ? '>' : s1 < s2 ? '<' : '=';
        return mc(`Điền dấu >, <, = : ${a} + ${b} ☐ ${c} + ${d}`, sign, ['>', '<', '='].filter((x) => x !== sign), { keepOrder: ['>', '<', '='], p: { a, b, c, d },
          explain: `${a} + ${b} = ${s1}, ${c} + ${d} = ${s2}, nên ${s1} ${sign} ${s2}.`,
          hints: [ask('hai phép cộng', 'phép nào có kết quả lớn hơn'), 'Tính kết quả từng bên trước, rồi mới so sánh hai kết quả.', `Bên trái bằng ${s1}. Bên phải bằng ${c} + ${d} = ? Rồi so sánh.`] });
      }],
      verify: (q) => { const { a, b, c, d } = q.p; const x = a + b, y = c + d; return optVal(q) === (x > y ? '>' : x < y ? '<' : '='); } },

    { id: 'x1e', name: 'Hình thay cho số', req: ['a6', 'a7'],
      gens: [(lv) => {
        const F = shuffle(['apple', 'pear', 'orange', 'strawberry', 'banana', 'cherries']).slice(0, 2), A = g.U.img(F[0], '', 'pic sm'), B = g.U.img(F[1], '', 'pic sm');
        const x = rnd(1, 5), y = rnd(1, lv === 1 ? 4 : 8 - x);
        return numw('Mỗi hình thay cho một số. Hình thứ hai thay cho số mấy?', y, [[x + y, 'Đó là tổng của hai hình. Em cần tìm riêng hình thứ hai.'], [2 * x, 'Đó là hai lần hình thứ nhất.']], {
          visual: `<div class="eq-pic">${A} + ${A} = ${2 * x}<br>${A} + ${B} = ${x + y}<br>${B} = ?</div>`, p: { s1: 2 * x, s2: x + y },
          explain: `Hai hình thứ nhất bằng ${2 * x}, nên mỗi hình bằng ${x}. ${x} + ? = ${x + y}, nên hình thứ hai bằng ${y}.`,
          hints: ['Dòng đầu chỉ có một loại hình. Tìm số của hình đó trước.', `Hai hình giống nhau cộng lại bằng ${2 * x}. Số nào cộng với chính nó bằng ${2 * x}?`, `Hình thứ nhất là ${x}. Vậy ${x} + ? = ${x + y}.`] });
      }],
      verify: (q) => { const { s1, s2 } = q.p; const sol = []; for (let a = 0; a <= 10; a++) for (let b = 0; b <= 10; b++) if (a + a === s1 && a + b === s2) sol.push(b); return sol.length === 1 && sol[0] === q.answer; } },

    { id: 'x1f', name: 'Bài toán hai bước: thêm rồi bớt', req: ['a6', 'a7'],
      gens: [(lv) => {
        let a, b, c; do { a = rnd(2, 8); b = rnd(1, 5); c = rnd(1, 6); } while (a + b > 10 || a + b - c < 0 || (lv > 1 && c <= b));
        const [n] = two(), obj = pick([['quả cam', 'ăn'], ['cái kẹo', 'cho bạn'], ['bông hoa', 'tặng cô']]);
        return numw(`${n} có ${a} ${obj[0]}. Mẹ cho thêm ${b} ${obj[0]}. ${n} ${obj[1]} ${c} ${obj[0]}. Hỏi ${n} còn lại mấy ${obj[0]}?`, a + b - c,
          [[a + b, 'Em mới làm bước thêm. Còn bước bớt nữa.'], [a - c, 'Em quên số mẹ cho thêm rồi.'], [a + b + c, 'Phần cuối là bớt đi chứ không phải thêm.']],
          { p: { a, b, c }, explain: `${a} + ${b} = ${a + b}, rồi ${a + b} − ${c} = ${a + b - c}.`,
            hints: [ask(`lúc đầu ${a}, thêm ${b}, bớt ${c}`, 'còn lại bao nhiêu'), 'Làm hai bước: bước 1 cộng số được thêm, bước 2 trừ số bớt đi.', `Bước 1: ${a} + ${b} = ${a + b}. Bước 2: ${a + b} − ${c} = ?`] });
      }],
      verify: (q) => q.answer === q.p.a + q.p.b - q.p.c },

    { id: 'x1g', name: 'Có mấy cách chia vào hai đĩa', req: ['a4'],
      gens: [(lv) => {
        const n = rnd(lv === 1 ? 3 : 4, lv === 3 ? 10 : 7), fr = pick(['quả táo', 'cái bánh', 'quả cam']);
        return numw(`Có ${n} ${fr} chia vào đĩa xanh và đĩa đỏ, mỗi đĩa có ít nhất 1 ${fr}. Có mấy cách chia khác nhau?`, n - 1,
          [[n, 'Mỗi đĩa phải có ít nhất 1, nên không có cách để một đĩa trống.'], [n + 1, 'Mỗi đĩa phải có ít nhất 1, nên không có cách để một đĩa trống.']],
          { p: { n }, explain: `Đĩa xanh có thể có 1, 2, …, ${n - 1} ${fr} (phần còn lại ở đĩa đỏ), nên có ${n - 1} cách.`,
            hints: [ask(`${n} ${fr}, hai đĩa, mỗi đĩa ít nhất 1`, 'số cách chia'), `Viết lần lượt: đĩa xanh 1, đĩa đỏ ${n - 1}; đĩa xanh 2, đĩa đỏ ${n - 2}; …`, `Đĩa xanh nhận từ 1 đến ${n - 1}. Đếm xem có mấy số từ 1 đến ${n - 1}.`] });
      }],
      verify: (q) => { let c = 0; for (let x = 1; x < q.p.n; x++) if (q.p.n - x >= 1) c++; return c === q.answer; } },
    { id: 'x1h', name: 'Đếm hình tam giác', req: ['a5'],
      gens: [(lv) => {
        const k = lv + 1, ans = k * (k + 1) / 2, xs = Array.from({ length: k + 1 }, (_, i) => 20 + i * 240 / k);
        const svg = SV(280, 150, `<path d="M140 12 L20 136 H260 Z" fill="#fff7dc" ${LN.replace('fill="none"', '')}/>${xs.slice(1, -1).map((x) => `<line x1="140" y1="12" x2="${x}" y2="136" ${LN}/>`).join('')}`, `Hình tam giác được chia bởi ${k - 1} đoạn thẳng`);
        return numw('Hình bên có bao nhiêu hình tam giác?', ans, [[k, 'Em mới đếm các tam giác nhỏ. Ghép hai, ba tam giác nhỏ cạnh nhau cũng được tam giác lớn hơn.'], [k + 1, 'Em đếm lại theo từng loại: tam giác nhỏ, tam giác ghép đôi, …']],
          { visual: svg, p: { k }, explain: `Có ${k} tam giác nhỏ${k > 1 ? `, ${k - 1} tam giác ghép từ 2 hình` : ''}${k > 2 ? `, ${k - 2} tam giác ghép từ 3 hình` : ''}${k > 3 ? ', 1 tam giác ghép từ 4 hình' : ''}. Cộng lại được ${ans} hình tam giác.`,
            hints: ['Không chỉ đếm hình nhỏ. Hai hình nhỏ nằm cạnh nhau ghép lại cũng là một hình tam giác.', `Đếm tam giác nhỏ trước: có ${k} hình. Rồi đếm tam giác ghép từ 2 hình nhỏ.`, `${Array.from({ length: k }, (_, i) => k - i).join(' + ')} = ?`] });
      }],
      verify: (q) => { let c = 0; for (let a = 0; a <= q.p.k; a++) for (let b = a + 1; b <= q.p.k; b++) c++; return c === q.answer; } },

    /* ---- Bổ sung 2026-12-11 theo đề cuối học kì 1 thật (bộ Kết nối tri thức) và báo cáo "Nâng cao Toán 1 theo đề thật". Câu tự soạn. ---- */
    { id: 'x1i', name: 'Điền số còn thiếu', req: ['a8'],
      gens: [(lv) => {
        const f = lv === 1 ? pick(['a+?', '?+b']) : lv === 2 ? pick(['s-?', '?-b', 'a+?']) : pick(['ab=?d', 'ab=?d', 's-?']);
        let a, b, ans, L, R;
        for (;;) {
          if (f === 'a+?' || f === '?+b') { const s = rnd(3, 10); a = rnd(0, s); ans = s - a; L = f === 'a+?' ? `${a} + ☐` : `☐ + ${a}`; R = String(s); b = s; }
          else if (f === 's-?') { const s = rnd(4, 10); ans = rnd(1, s - 1); L = `${s} − ☐`; R = String(s - ans); a = s; b = s - ans; }
          else if (f === '?-b') { const c = rnd(1, 8); b = rnd(1, 10 - c); ans = c + b; L = `☐ − ${b}`; R = String(c); a = c; }
          else { a = rnd(1, 8); b = rnd(1, 10 - a); const d = rnd(0, a + b); ans = a + b - d; L = `${a} + ${b}`; R = `☐ + ${d}`; if (d === a || d === b) continue; }
          if (ans >= 0 && ans <= 10) break;
        }
        const traps = f === 'ab=?d' ? [[a + b, `${a} + ${b} = ${a + b}. Nhưng bên phải còn cộng thêm nữa, nên ô trống phải bé hơn ${a + b}.`]] : f === 's-?' ? [[a + Number(R) <= 10 ? a + Number(R) : -1, 'Bớt đi số đó thì còn lại ít hơn. Ô trống không thể lớn hơn số đầu.']] : f === '?-b' ? [[a > b ? a - b : -1, `Số ở ô trống bớt đi ${b} mới còn ${a}, nên nó phải lớn hơn ${a}.`]] : [[Number(R) + a <= 10 ? Number(R) + a : -1, `Thêm vào thì được ${R}, nên ô trống phải bé hơn ${R}.`]];
        return numw(`Số nào điền vào ô trống? ${L} = ${R}`, ans, traps, { digits: 2, p: { L, R },
          explain: f === 'ab=?d' ? `${a} + ${b} = ${a + b}. Mà ${ans} + ${R.split('+ ')[1]} = ${a + b}. Vậy ô trống là ${ans}.` : `Thử lại: thay ${ans} vào ô trống thì phép tính đúng.`,
          hints: [f === 'ab=?d' ? 'Tính bên trái trước xem được mấy.' : `Đọc phép tính: ${L} = ${R}.`, f === 'ab=?d' ? `Bên trái bằng ${a + b}. Số nào cộng với ${R.split('+ ')[1]} thì được ${a + b}?` : 'Em thử lần lượt các số 0, 1, 2, … vào ô trống, hoặc nhớ bảng cộng, bảng trừ.', f === 'ab=?d' ? `${a + b} − ${R.split('+ ')[1]} = ?` : f === 'a+?' || f === '?+b' ? `${b} − ${a} = ?` : f === 's-?' ? `${a} − ${b} = ?` : `${a} + ${b} = ?`] });
      }],
      verify: (q) => { const ev = (s) => Function('"use strict";return (' + s.replace(/−/g, '-') + ')')(); const sol = []; for (let x = 0; x <= 10; x++) if (ev(q.p.L.replace('☐', x)) === ev(q.p.R.replace('☐', x))) sol.push(x); return sol.length === 1 && sol[0] === q.answer; } },

    { id: 'x1j', name: 'Số lớn nhất, bé nhất, ở giữa', req: ['a3'],
      gens: [(lv) => {
        const n = lv === 1 ? 3 : lv === 2 ? 4 : 5, xs = shuffle(range(0, 10)).slice(0, n);
        const k = lv === 1 ? pick(['max', 'min']) : lv === 2 ? pick(['max', 'min', 'second']) : pick(['between', 'second', 'secondMax']);
        const s = xs.slice().sort((x, y) => x - y);
        if (k === 'between') { let A; do { A = rnd(0, 8); } while (false); const B = A + 2;
          return numw(`Số nào lớn hơn ${A} nhưng bé hơn ${B}?`, A + 1, [[A, `${A} không lớn hơn ${A}.`], [B, `${B} không bé hơn ${B}.`]], { digits: 2, p: { k, A, B }, explain: `Đếm: ${A}, ${A + 1}, ${B}. Số ở giữa là ${A + 1}.`, hints: ['Số cần tìm nằm giữa hai số đã cho.', `Đếm từ ${A}: ${A}, …, ${B}.`, `Số đứng ngay sau ${A} là số nào?`] }); }
        const ans = k === 'max' ? s[n - 1] : k === 'min' ? s[0] : k === 'second' ? s[1] : s[n - 2];
        const lbl = { max: 'lớn nhất', min: 'bé nhất', second: 'đứng thứ hai khi xếp từ bé đến lớn', secondMax: 'đứng thứ hai khi xếp từ lớn đến bé' }[k];
        const traps = k === 'max' ? [[s[0], 'Đó là số bé nhất.'], [xs[n - 1], 'Đó chỉ là số đứng cuối. Em so sánh tất cả các số nhé.']] : k === 'min' ? [[s[n - 1], 'Đó là số lớn nhất.'], [xs[0], 'Đó chỉ là số đứng đầu. Em so sánh tất cả các số nhé.']] : [[k === 'second' ? s[0] : s[n - 1], 'Đó là số đứng thứ nhất. Đề hỏi số đứng thứ hai.'], [k === 'second' ? s[n - 2] : s[1], 'Em xem lại chiều xếp: từ bé đến lớn hay từ lớn đến bé.']];
        return numw(`Cho các số: ${xs.join(', ')}. Số nào ${lbl}?`, ans, traps, { digits: 2, p: { k, xs }, explain: `Xếp từ bé đến lớn: ${s.join(', ')}. Số ${lbl} là ${ans}.`,
          hints: [`Có ${n} số. Đề hỏi số ${lbl}.`, 'Xếp các số từ bé đến lớn trước.', `Từ bé đến lớn: ${s.join(', ')}. Số cần tìm là?`] });
      }],
      verify: (q) => { const p = q.p; if (p.k === 'between') { const c = range(0, 10).filter((x) => x > p.A && x < p.B); return c.length === 1 && c[0] === q.answer; } const s = p.xs.slice().sort((x, y) => x - y), n = s.length; return q.answer === { max: s[n - 1], min: s[0], second: s[1], secondMax: s[n - 2] }[p.k]; } },

    { id: 'x1k', name: 'Viết phép tính thích hợp', req: ['a6', 'a7'],
      gens: [(lv) => {
        const t = lv === 1 ? pick(['them', 'bot']) : lv === 2 ? pick(['them', 'bot', 'gop']) : pick(['conlai', 'gop', 'bot']);
        const [A] = two(), it = pick(['quả bóng', 'cái kẹo', 'bông hoa', 'con cá', 'quả táo']);
        let a, b; do { a = rnd(2, 9); b = rnd(1, 9); } while (t === 'them' || t === 'gop' ? a + b > 10 || a === b : b >= a);
        let q, right, op;
        if (t === 'them') { q = `${A} có ${a} ${it}, mẹ cho ${A} thêm ${b} ${it}. Phép tính nào cho biết ${A} có tất cả bao nhiêu ${it}?`; op = '+'; }
        else if (t === 'gop') { const [c1, c2] = pick([['đỏ', 'xanh'], ['to', 'nhỏ'], ['vàng', 'trắng']]); q = `Trên bàn có ${a} ${it} ${c1} và ${b} ${it} ${c2}. Phép tính nào cho biết trên bàn có tất cả bao nhiêu ${it}?`; op = '+'; }
        else if (t === 'bot') { q = `${A} có ${a} ${it}, ${A} cho bạn ${b} ${it}. Phép tính nào cho biết ${A} còn lại bao nhiêu ${it}?`; op = '-'; }
        else { const s = a; a = s; q = `Có tất cả ${s} ${it}, trong đó có ${b} ${it} màu đỏ, còn lại là màu xanh. Phép tính nào cho biết có bao nhiêu ${it} màu xanh?`; op = '-'; }
        right = op === '+' ? `${a} + ${b} = ${a + b}` : `${a} − ${b} = ${a - b}`;
        const W = op === '+' ? [[a > b ? `${a} − ${b} = ${a - b}` : `${b} − ${a} = ${b - a}`, 'Có thêm vào thì số đồ vật nhiều lên, nên làm phép cộng.'], [`${a} + ${a} = ${a + a}`, `Số thứ hai là ${b}, không phải ${a}.`], [`${a + b} − ${a} = ${b}`, `Phép tính này tìm ra ${b}, là số đã biết rồi.`]]
          : [[`${a} + ${b} = ${a + b}`, 'Cho đi (hoặc tách ra) thì còn lại ít hơn, nên làm phép trừ.'], [`${a} − ${a - b} = ${b}`, `Phép tính này tìm ra ${b}, là số đã biết rồi.`], [`${b} + ${b} = ${b + b}`, 'Em đọc lại đề: có tất cả bao nhiêu, bớt đi bao nhiêu.']];
        return mcw(q, right, W.filter((w) => w[0] !== right && !/−\s?-/.test(w[0]) && !(op === '+' && w[0] === `${b} + ${a} = ${a + b}`) && Number(w[0].split('= ')[1]) <= 10), { p: { op, a, b }, explain: `${right}.`,
          hints: [`Đề cho ${a} và ${b}. Đề hỏi ${op === '+' ? 'tất cả' : 'còn lại'}.`, op === '+' ? 'Thêm vào, gộp lại thì làm phép cộng.' : 'Cho đi, bớt đi, tách ra thì làm phép trừ.', `${a} ${op === '+' ? '+' : '−'} ${b} = ?`] });
      }],
      verify: (q) => { const { op, a, b } = q.p; return optVal(q) === (op === '+' ? `${a} + ${b} = ${a + b}` : `${a} − ${b} = ${a - b}`); } },

    { id: 'x1l', name: 'Hai phép tính liên tiếp', req: ['a8'],
      gens: [(lv) => {
        const f = lv === 1 ? '++' : lv === 2 ? pick(['+-', '--', '-+']) : pick(['-+', '--', '+-', '0']);
        let a, b, c, m, r;
        for (;;) {
          a = rnd(0, 10); b = rnd(0, lv === 1 ? 4 : 9); c = rnd(0, lv === 1 ? 4 : 9);
          if (f === '0') { b = 0; }
          const o1 = f === '0' ? pick(['+', '-']) : f[0], o2 = f === '0' ? pick(['+', '-']) : f[1];
          m = o1 === '+' ? a + b : a - b; r = o2 === '+' ? m + c : m - c;
          if (m >= 0 && m <= 10 && r >= 0 && r <= 10 && (lv === 1 || b + c > 0)) { const ex = `${a} ${o1 === '+' ? '+' : '−'} ${b} ${o2 === '+' ? '+' : '−'} ${c}`;
            const rl = o2 === '+' ? (o1 === '+' ? null : a - (b + c)) : (o1 === '+' ? a + (b - c) : a - (b - c));
            return numw(`Tính: ${ex} = ?`, r, rl !== null && rl !== r && rl >= 0 && rl <= 10 ? [[rl, 'Tính lần lượt từ trái sang phải: làm phép tính đầu tiên trước.']] : [], { digits: 2, p: { ex }, explain: `${a} ${o1 === '+' ? '+' : '−'} ${b} = ${m}; ${m} ${o2 === '+' ? '+' : '−'} ${c} = ${r}.`,
              hints: ['Có hai phép tính. Làm lần lượt từ trái sang phải.', `Làm phép tính đầu: ${a} ${o1 === '+' ? '+' : '−'} ${b} = ?`, `${a} ${o1 === '+' ? '+' : '−'} ${b} = ${m}. ${m} ${o2 === '+' ? '+' : '−'} ${c} = ?`] }); }
        }
      }],
      verify: (q) => q.answer === Function('"use strict";return (' + q.p.ex.replace(/−/g, '-') + ')')() }
  ];

  /* ============================== LỚP 2 (trong phạm vi 100) ============================== */
  const L2 = [
    { id: 'x2a', name: 'Nhiều hơn, ít hơn (đề "ngược")', req: ['m9'],
      gens: [(lv) => {
        const [A, B] = two(), a = rnd(15, lv === 1 ? 40 : 70), k = rnd(3, 25), obj = pick(['bông hoa', 'viên bi', 'quyển truyện', 'nhãn vở']);
        if (Math.random() < 0.5) {
          const ans = a + k;
          return numw(`${A} có ${a} ${obj}. ${A} có ít hơn ${B} ${k} ${obj}. Hỏi ${B} có bao nhiêu ${obj}?`, ans, [[a - k, `Đề nói ${A} ít hơn, nghĩa là ${B} nhiều hơn ${A}. Thử vẽ sơ đồ xem.`]],
            { p: { a, k, more: true }, explain: `${A} ít hơn ${B} nghĩa là ${B} nhiều hơn ${A} ${k}. ${B} có ${a} + ${k} = ${ans} ${obj}.`,
              hints: [ask(`${A} có ${a}, ${A} ÍT hơn ${B} ${k}`, `${B} có bao nhiêu`), bar([{ name: A, len: a, txt: String(a) }, { name: B, len: a, txt: '', ext: { len: Math.max(k, a / 5), txt: String(k) } }]) + `<br>${B} dài hơn ${A}.`, `${A} ít hơn, tức là ${B} nhiều hơn. ${B} có ${a} + ${k} = ?`] });
        }
        const b = a + k;
        return numw(`${A} có ${b} ${obj}. ${A} có nhiều hơn ${B} ${k} ${obj}. Hỏi ${B} có bao nhiêu ${obj}?`, a, [[b + k, `Đề nói ${A} nhiều hơn, nghĩa là ${B} ít hơn ${A}. Thử vẽ sơ đồ xem.`]],
          { p: { a: b, k, more: false }, explain: `${A} nhiều hơn ${B} nghĩa là ${B} ít hơn ${A} ${k}. ${B} có ${b} − ${k} = ${a} ${obj}.`,
            hints: [ask(`${A} có ${b}, ${A} NHIỀU hơn ${B} ${k}`, `${B} có bao nhiêu`), bar([{ name: `${A}: ${b}`, len: a, txt: '', ext: { len: Math.max(k, a / 5), txt: String(k) } }, { name: B, len: a, txt: '?' }]) + `<br>${B} ngắn hơn ${A}.`, `${A} nhiều hơn, tức là ${B} ít hơn. ${B} có ${b} − ${k} = ?`] });
      }],
      verify: (q) => q.answer === (q.p.more ? q.p.a + q.p.k : q.p.a - q.p.k) },

    { id: 'x2b', name: 'Cho bạn để hai bạn bằng nhau', req: ['m4'],
      gens: [(lv) => {
        const [A, B] = two(); let a, b; do { b = rnd(10, 50); a = b + 2 * rnd(2, lv === 1 ? 6 : 20); } while (a > 99);
        const k = (a - b) / 2;
        return numw(`${A} có ${a} viên bi, ${B} có ${b} viên bi. ${A} phải cho ${B} bao nhiêu viên bi để số bi hai bạn bằng nhau?`, k,
          [[a - b, `Nếu cho cả ${a - b} viên thì ${B} lại nhiều hơn ${A}. Phần chênh lệch phải chia đôi.`]],
          { p: { a, b }, explain: `${A} hơn ${B} ${a} − ${b} = ${a - b} viên. Cho đi một nửa phần hơn: ${a - b} : 2 = ${k} viên. Khi đó mỗi bạn có ${b + k} viên.`,
            hints: [ask(`${A} có ${a}, ${B} có ${b}`, `${A} cho ${B} mấy viên để bằng nhau`), bar([{ name: A, len: b, txt: String(b), ext: { len: a - b, txt: `hơn ${a - b}` } }, { name: B, len: b, txt: String(b) }]) + '<br>Phần màu vàng phải chia đều cho hai bạn.', `${A} hơn ${B} ${a - b} viên. Chia đôi phần hơn: ${a - b} là hai lần số nào?`] });
      }],
      verify: (q) => { for (let k = 0; k <= q.p.a; k++) if (q.p.a - k === q.p.b + k) return k === q.answer; return false; } },

    { id: 'x2c', name: 'Tìm số ở ô đầu tiên', req: ['m3'],
      gens: [(lv) => {
        let x, a, b, c; do { x = rnd(10, 60); a = rnd(5, 40); b = rnd(5, 40); c = x + a - b; } while (c < 0 || x + a > 100 || (lv === 1 && a < b));
        return numw(`Tìm số thích hợp: ☐ + ${a} − ${b} = ${c}`, x, [[c - a + b, 'Em thử lại phép tính với số đó xem có ra kết quả không. Làm ngược từ cuối lên nhé.'], [c + a - b, 'Đi ngược thì cộng đổi thành trừ, trừ đổi thành cộng.']],
          { p: { a, b, c }, explain: `Đi ngược: ${c} + ${b} = ${c + b}, rồi ${c + b} − ${a} = ${x}. Thử lại: ${x} + ${a} − ${b} = ${c}.`,
            hints: [ask(`ô trống cộng ${a}, trừ ${b} thì được ${c}`, 'số ở ô trống'), `Đi ngược từ kết quả: trước khi trừ ${b} thì số đó bằng bao nhiêu?`, `Trước khi trừ ${b}: ${c} + ${b} = ${c + b}. Trước khi cộng ${a}: ${c + b} − ${a} = ?`] });
      }],
      verify: (q) => { for (let x = 0; x <= 100; x++) if (x + q.p.a - q.p.b === q.p.c) return x === q.answer; return false; } },

    { id: 'x2d', name: 'Tuổi: hiệu số tuổi không đổi', req: ['m4'],
      gens: [(lv) => {
        const con = rnd(6, 10), me = con + rnd(22, 32), k = rnd(2, 15), d = me - con;
        if (Math.random() < 0.5) return numw(`Năm nay mẹ ${me} tuổi, con ${con} tuổi. Hỏi ${k} năm nữa mẹ hơn con bao nhiêu tuổi?`, d,
          [[d + k, 'Sau mỗi năm, mẹ và con đều thêm 1 tuổi. Mẹ hơn con có thay đổi không?'], [me + k, 'Đó là tuổi mẹ sau ' + k + ' năm, chưa phải mẹ hơn con bao nhiêu.']],
          { p: { me, con, k, mode: 'd' }, explain: `Mỗi năm hai mẹ con cùng thêm 1 tuổi, nên mẹ luôn hơn con ${me} − ${con} = ${d} tuổi.`,
            hints: [ask(`mẹ ${me} tuổi, con ${con} tuổi`, `${k} năm nữa mẹ hơn con mấy tuổi`), `Thử với 1 năm nữa: mẹ ${me + 1}, con ${con + 1}. Hiệu là bao nhiêu?`, `Hiệu số tuổi không đổi. Năm nay mẹ hơn con ${me} − ${con} = ?`] });
        const z = con + k;
        return numw(`Năm nay mẹ ${me} tuổi, con ${con} tuổi. Hỏi khi con ${z} tuổi thì mẹ bao nhiêu tuổi?`, z + d,
          [[me + z, 'Không cộng tuổi mẹ với tuổi con. Mẹ luôn hơn con một số tuổi không đổi.'], [z + me - k, 'Em thử tính lại: con thêm mấy tuổi thì mẹ cũng thêm đúng chừng ấy.']],
          { p: { me, con, z, mode: 'z' }, explain: `Mẹ luôn hơn con ${d} tuổi. Khi con ${z} tuổi, mẹ ${z} + ${d} = ${z + d} tuổi.`,
            hints: [ask(`mẹ ${me}, con ${con}`, `tuổi mẹ khi con ${z} tuổi`), `Mẹ hơn con ${me} − ${con} = ${d} tuổi, và năm nào cũng hơn đúng chừng ấy.`, `Khi con ${z} tuổi thì mẹ ${z} + ${d} = ?`] });
      }],
      verify: (q) => { const p = q.p; if (p.mode === 'd') return q.answer === (p.me + p.k) - (p.con + p.k); return q.answer === p.me + (p.z - p.con); } },

    { id: 'x2e', name: 'Lịch: ngày này là thứ mấy', req: ['m17'],
      gens: [(lv) => {
        const w = rnd(0, 6), d = rnd(1, 12), k = lv === 1 ? 7 : lv === 2 ? pick([7, 14, 21]) : pick([8, 9, 10, 15, 13]);
        const ans = THU[(w + k) % 7];
        return mcw(`Trong một tháng, ngày ${d} là ${THU[w]}. Hỏi ngày ${d + k} của tháng đó là thứ mấy?`, ans,
          [[THU[w], k % 7 ? 'Sau 7 ngày mới trở lại đúng thứ cũ. ' + k + ' ngày thì chưa tròn tuần.' : ''], [THU[(w + k + 1) % 7], 'Em đếm dư một ngày rồi.'], [THU[(w + k + 6) % 7], 'Em đếm thiếu một ngày rồi.']].filter((x) => x[1] !== ''),
          { p: { w, k }, explain: `Cứ 7 ngày lại đến đúng thứ cũ. ${k} ngày = ${Math.floor(k / 7)} tuần${k % 7 ? ` và ${k % 7} ngày` : ''}, nên ngày ${d + k} là ${ans}.`,
            hints: [ask(`ngày ${d} là ${THU[w]}`, `ngày ${d + k} là thứ mấy`), `Ngày ${d + 7} cũng là ${THU[w]} (sau đúng một tuần).`, `Từ ngày ${d} đến ngày ${d + k} là ${k} ngày. Tách thành các tuần 7 ngày, rồi đếm tiếp số ngày còn lại từ ${THU[w]}.`] });
      }],
      verify: (q) => { let x = q.p.w; for (let i = 0; i < q.p.k; i++) x = (x + 1) % 7; return optVal(q) === THU[x]; } },

    { id: 'x2f', name: 'Chữ số bị che', req: ['m12'],
      gens: [(lv) => {
        let t, u, b, s; do { t = rnd(1, 7); u = rnd(0, 9); b = rnd(11, 59); s = t * 10 + u + b; } while (s > 99 || (lv > 1 && u + b % 10 < 10));
        const hideTens = Math.random() < 0.5;
        const shown = hideTens ? `☐${u}` : `${t}☐`, ans = hideTens ? t : u;
        return numw(`Tìm chữ số bị che: ${shown} + ${b} = ${s}`, ans, [[hideTens ? t + 1 : u + 1, 'Em thử đặt chữ số đó vào rồi cộng lại xem có đúng không.'], [hideTens ? t - 1 : u - 1, 'Em thử đặt chữ số đó vào rồi cộng lại xem có đúng không.']],
          { p: { tpl: shown, b, s }, digits: 1, explain: `Lấy ${s} − ${b} = ${t * 10 + u}, nên chữ số bị che là ${ans}.`,
            hints: [ask(`${shown} + ${b} = ${s}`, 'chữ số bị che'), `Số có ô trống là số hạng. Muốn tìm số hạng ta lấy tổng trừ số hạng kia.`, `${s} − ${b} = ? Nhìn số vừa tìm được để biết chữ số bị che.`] });
      }],
      verify: (q) => { const sol = []; for (let d = 0; d <= 9; d++) { const n = +q.p.tpl.replace('☐', d); if (q.p.tpl[0] === '☐' && d === 0) continue; if (n + q.p.b === q.p.s) sol.push(d); } return sol.length === 1 && sol[0] === q.answer; } },

    { id: 'x2g', name: 'Đếm đoạn thẳng', req: ['m14'],
      gens: [(lv) => {
        const n = lv === 1 ? 3 : lv === 2 ? 4 : 5, L = 'ABCDE'.slice(0, n).split(''), ans = n * (n - 1) / 2;
        const xs = L.map((_, i) => 20 + i * (260 / (n - 1)));
        const svg = `<svg viewBox="0 0 300 50" width="100%" style="max-width:340px" role="img" aria-label="${n} điểm trên một đường thẳng"><line x1="20" y1="20" x2="280" y2="20" stroke="currentColor" stroke-width="2"/>${xs.map((x, i) => `<circle cx="${x}" cy="20" r="4" fill="currentColor"/><text x="${x}" y="42" font-size="14" text-anchor="middle" fill="currentColor">${L[i]}</text>`).join('')}</svg>`;
        return numw(`Trên hình có bao nhiêu đoạn thẳng?`, ans, [[n - 1, 'Em mới đếm các đoạn ngắn nằm cạnh nhau. Còn các đoạn dài hơn như ' + L[0] + L[2] + ' nữa.'], [n, 'Em đếm lại theo từng điểm đầu nhé.']],
          { visual: svg, p: { n }, explain: `Đoạn bắt đầu từ ${L[0]}: ${n - 1} đoạn, từ ${L[1]}: ${n - 2} đoạn, … Cộng lại được ${ans} đoạn thẳng.`,
            hints: ['Đoạn thẳng nối hai điểm bất kì, không chỉ hai điểm cạnh nhau.', `Bắt đầu từ ${L[0]}: ${L.slice(1).map((x) => L[0] + x).join(', ')}. Có ${n - 1} đoạn.`, `Từ ${L[0]}: ${n - 1}, từ ${L[1]}: ${n - 2}${n > 3 ? `, từ ${L[2]}: ${n - 3}` : ''}${n > 4 ? `, từ ${L[3]}: 1` : ''}. Cộng lại = ?`] });
      }],
      verify: (q) => { let c = 0; for (let i = 0; i < q.p.n; i++) for (let j = i + 1; j < q.p.n; j++) c++; return c === q.answer; } },

    { id: 'x2h', name: 'Tính nhanh: ghép số tròn chục', req: ['m12'],
      gens: [(lv) => {
        let a, b, c, d; do { a = rnd(11, 39); b = 10 - a % 10 + 10 * rnd(0, 3); c = rnd(11, 29); d = 10 - c % 10 + 10 * rnd(0, 2); } while (a % 10 === 0 || c % 10 === 0 || a + b + c + d > 100);
        const items = lv === 1 ? [a, b, c, d] : shuffle([a, b, c, d]), s = a + b + c + d;
        return numw(`Tính nhanh: ${items.join(' + ')}`, s, [], { p: { items }, explain: `Ghép ${a} + ${b} = ${a + b}, ${c} + ${d} = ${c + d}, rồi ${a + b} + ${c + d} = ${s}.`,
          hints: ['Tìm hai số có hàng đơn vị cộng lại bằng 10.', `${a} và ${b} ghép được số tròn chục: ${a} + ${b} = ${a + b}.`, `${a + b} + (${c} + ${d}) = ${a + b} + ${c + d} = ?`] });
      }],
      verify: (q) => q.answer === q.p.items.reduce((x, y) => x + y, 0) },
    { id: 'x2i', name: 'Cân thăng bằng', req: ['m10'],
      gens: [(lv) => {
        const [F, G2] = shuffle([['pineapple', 'quả dứa'], ['watermelon', 'quả dưa hấu'], ['coconut', 'quả dừa'], ['mango', 'quả xoài'], ['pumpkin', 'quả bí']].filter((x) => x[0] !== 'pumpkin')).slice(0, 2);
        let a, b, c, ans, two = lv > 1; do { a = rnd(1, 5); b = rnd(1, 5); c = rnd(1, lv === 3 ? 9 : 5); ans = (two ? 2 : 1) * (a + b) + c; } while (ans > (lv === 1 ? 20 : 40));
        const v1 = scale([{ f: F[0] }], [{ kg: a }, { kg: b }], `Cân 1: ${F[1]} nặng bằng ${a} kg và ${b} kg`);
        const v2 = scale([{ f: G2[0] }], (two ? [{ f: F[0] }, { f: F[0] }] : [{ f: F[0] }]).concat([{ kg: c }]), `Cân 2: ${G2[1]} nặng bằng ${two ? `hai ${F[1]}` : F[1]} và ${c} kg`);
        return numw(`Hai cân đều thăng bằng. ${G2[1][0].toUpperCase() + G2[1].slice(1)} nặng bao nhiêu ki-lô-gam?`, ans, [[a + b, `Đó là cân nặng của ${F[1]}. Em xem tiếp cân thứ hai.`], [a + b + c === ans ? -1 : a + b + c, `Ở cân 2 có tới hai ${F[1]}.`], [c, 'Em còn phải cộng cân nặng của quả bên cạnh.']],
          { visual: `<div>${v1}${v2}</div>`, p: { a, b, c, two }, explain: `Cân 1: ${F[1]} nặng ${a} + ${b} = ${a + b} kg. Cân 2: ${G2[1]} nặng ${two ? `${a + b} + ${a + b}` : a + b} + ${c} = ${ans} kg.`,
            hints: ['Cân thăng bằng thì hai đĩa nặng bằng nhau.', `Từ cân 1, tìm xem ${F[1]} nặng bao nhiêu ki-lô-gam.`, `${F[1]} nặng ${a + b} kg. Ở cân 2: ${two ? `${a + b} + ${a + b}` : a + b} + ${c} = ?`] });
      }],
      verify: (q) => { const { a, b, c, two } = q.p; for (let f = 0; f <= 20; f++) if (f === a + b) return q.answer === (two ? 2 * f : f) + c; return false; } },
    /* ---- Bổ sung 2026-12-11 theo gợi ý "mở rộng", "bồi dưỡng HS khá, giỏi" trong sách giáo viên Toán 2 (học kì 1). Câu tự soạn. ---- */
    { id: 'x2j', name: 'Quy luật hình tam giác số', req: ['m5'],
      gens: [(lv) => {
        const tri = (lim) => { let a, b, c; do { a = rnd(2, 40); b = rnd(2, 40); c = rnd(2, 40); } while (a + b + c > lim); return [a, b, c, a + b + c]; };
        const lim = lv === 1 ? 60 : 99, S = [tri(lim), tri(lim), tri(lim)], miss = lv === 1 ? 3 : rnd(0, 2), ans = S[2][miss];
        const one = (x0, t, hide) => { const v = (i) => (i === hide ? '?' : t[i]); const P = [[x0 + 50, 18], [x0 + 12, 100], [x0 + 88, 100]];
          return `<path d="M${P[0][0]} ${P[0][1]} L${P[1][0]} ${P[1][1]} L${P[2][0]} ${P[2][1]} Z" fill="#fff7dc" stroke="currentColor" stroke-width="2"/>` +
            P.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="13" fill="#cfe7d5" stroke="#2e7a4b" stroke-width="1.5"/><text x="${x}" y="${y + 5}" font-size="12" font-weight="700" text-anchor="middle" fill="#1d2a1b">${v(i)}</text>`).join('') +
            `<text x="${x0 + 50}" y="78" font-size="14" font-weight="800" text-anchor="middle" fill="#c0392b">${v(3)}</text>`; };
        const svg = SV(312, 120, one(4, S[0], -1) + one(106, S[1], -1) + one(208, S[2], miss), 'Ba hình tam giác, mỗi hình có ba số ở ba đỉnh và một số ở giữa');
        const [a, b, c, s] = S[2], others = [a, b, c].filter((_, i) => i !== miss);
        const q = `Quan sát hai hình tam giác đầu để tìm quy luật. Số nào thay cho dấu ? ở hình thứ ba?`;
        if (miss === 3) return numw(q, s, [[a + b, 'Em mới cộng hai số. Ở hai hình đầu, số ở giữa bằng tổng của cả ba số ở ba đỉnh.'], [S[0][3], 'Đó là số ở hình thứ nhất. Mỗi hình có ba số riêng.']],
          { visual: svg, p: { S, miss }, explain: `Hình 1: ${S[0][0]} + ${S[0][1]} + ${S[0][2]} = ${S[0][3]}. Hình 2: ${S[1][0]} + ${S[1][1]} + ${S[1][2]} = ${S[1][3]}. Số ở giữa bằng tổng ba số ở ba đỉnh, nên ? = ${a} + ${b} + ${c} = ${s}.`,
            hints: ['Xem hình thứ nhất: thử cộng các số ở ba đỉnh rồi so với số ở giữa.', `${S[0][0]} + ${S[0][1]} + ${S[0][2]} = ${S[0][3]}, đúng bằng số ở giữa. Hình 2 cũng vậy.`, `Hình 3: ${a} + ${b} + ${c} = ?`] });
        return numw(q, ans, [[s - others[0], `Em mới trừ một số ở đỉnh. Phải bớt cả ${others[0]} và ${others[1]}.`], [s + others[0] + others[1] > 999 ? -1 : s + others[0] + others[1], 'Số ở giữa là tổng, nên số ở đỉnh phải nhỏ hơn số ở giữa. Em thử trừ.']],
          { visual: svg, p: { S, miss }, explain: `Số ở giữa bằng tổng ba số ở ba đỉnh. Hình 3: ${others[0]} + ${others[1]} + ? = ${s}, nên ? = ${s} − ${others[0]} − ${others[1]} = ${ans}.`,
            hints: ['Xem hình thứ nhất: số ở giữa có liên quan gì đến ba số ở ba đỉnh?', `Số ở giữa bằng tổng ba số ở ba đỉnh. Hình 3: ${others[0]} + ${others[1]} + ? = ${s}.`, `? = ${s} − ${others[0]} − ${others[1]}. Tính từ trái sang phải: ${s} − ${others[0]} = ${s - others[0]}, rồi ${s - others[0]} − ${others[1]} = ?`] });
      }],
      verify: (q) => { const { S, miss } = q.p; if (!S.slice(0, 2).every((t) => t[0] + t[1] + t[2] === t[3])) return false; const t = S[2].slice(); const sol = []; for (let x = 0; x <= 300; x++) { t[miss] = x; if (t[0] + t[1] + t[2] === t[3]) sol.push(x); } return sol.length === 1 && sol[0] === q.answer; } },

    { id: 'x2k', name: 'Ghép thẻ số', req: ['m1'],
      gens: [(lv) => {
        const all = (ds) => { const r = []; ds.forEach((x, i) => ds.forEach((y, j) => { if (i !== j && x !== 0) r.push(10 * x + y); })); return r.sort((p, q) => p - q); };
        let ds, mode, ans, ns;
        do {
          ds = lv === 3 ? shuffle([0, ...shuffle(range(1, 9)).slice(0, 2)]) : shuffle(range(1, 9)).slice(0, 3);
          ns = all(ds);
          mode = lv === 1 ? pick(['max', 'min']) : lv === 2 ? pick(['hieu', 'count', 'min']) : pick(['hieu', 'tong', 'count', 'min']);
          ans = { max: ns[ns.length - 1], min: ns[0], hieu: ns[ns.length - 1] - ns[0], tong: ns[ns.length - 1] + ns[0], count: ns.length }[mode];
        } while (ans > 100);
        const cards = ds.map((d) => `[${d}]`).join(' '), mx = ns[ns.length - 1], mn = ns[0];
        const ask0 = { max: 'số lớn nhất', min: 'số bé nhất', hieu: 'hiệu của số lớn nhất và số bé nhất', tong: 'tổng của số lớn nhất và số bé nhất', count: 'có tất cả bao nhiêu số' }[mode];
        const q = `Có ba tấm thẻ ${cards}. Lấy hai tấm thẻ ghép thành số có hai chữ số. ${mode === 'count' ? 'Hỏi ghép được tất cả bao nhiêu số?' : `Tìm ${ask0} ghép được.`}`;
        const sorted = ds.slice().sort((p, q) => q - p), z = ds.includes(0);
        const traps = { max: [[10 * sorted[1] + sorted[0], 'Muốn số lớn nhất thì chữ số lớn nhất phải ở hàng chục.']],
          min: z ? [[sorted[1], 'Số có hai chữ số không thể bắt đầu bằng 0.'], [10 * sorted[1] + sorted[0], 'Chữ số 0 đứng ở hàng đơn vị được, khi đó số sẽ bé hơn.']] : [[10 * sorted[2] + sorted[0], 'Muốn số bé nhất thì chữ số hàng đơn vị cũng phải bé.']],
          hieu: [[mx + mn > 100 ? -1 : mx + mn, 'Hiệu là phép trừ, không phải phép cộng.'], [mx - (z ? 10 * sorted[1] + sorted[0] : 10 * sorted[2] + sorted[0]), 'Em kiểm tra lại số bé nhất xem đã bé nhất chưa.']],
          tong: [[mx - mn, 'Tổng là phép cộng.']],
          count: [[3, 'Mỗi tấm thẻ đứng ở hàng chục được ghép với hai tấm còn lại.'], [z ? 6 : 9, z ? 'Chữ số 0 không đứng ở hàng chục được.' : 'Mỗi tấm thẻ chỉ dùng một lần trong một số, nên không có số như 33.']] }[mode];
        return numw(q, ans, traps, { p: { ds, mode }, explain: `Các số ghép được: ${ns.join(', ')}. ${mode === 'count' ? `Có ${ans} số.` : mode === 'max' ? `Số lớn nhất là ${mx}.` : mode === 'min' ? `Số bé nhất là ${mn}.` : `Số lớn nhất ${mx}, số bé nhất ${mn}. ${mode === 'hieu' ? `${mx} − ${mn}` : `${mx} + ${mn}`} = ${ans}.`}`,
          hints: [ask(`ba thẻ ${cards}, ghép hai thẻ thành số có hai chữ số`, ask0), `Lần lượt lấy từng thẻ làm chữ số hàng chục${z ? ' (trừ thẻ 0)' : ''}, ghép với từng thẻ còn lại. Thẻ ${ds.find((d) => d) } ghép được: ${ns.filter((n) => Math.floor(n / 10) === ds.find((d) => d)).join(', ')}.`,
            mode === 'count' ? `Viết hết ra: ${ns.slice(0, 2).join(', ')}, … rồi đếm.` : mode === 'max' || mode === 'min' ? `${mode === 'max' ? 'Chữ số lớn nhất' : 'Chữ số bé nhất (khác 0)'} đứng ở hàng chục, rồi chọn chữ số hàng đơn vị.` : `Số lớn nhất là ${mx}. Tìm số bé nhất, rồi tính ${mode === 'hieu' ? 'hiệu' : 'tổng'}.`] });
      }],
      verify: (q) => { const { ds, mode } = q.p; const ns = []; for (const x of ds) for (const y of ds) if (x !== y && x !== 0) ns.push(10 * x + y); ns.sort((a, b) => a - b); const mx = ns[ns.length - 1], mn = ns[0]; return q.answer === { max: mx, min: mn, hieu: mx - mn, tong: mx + mn, count: ns.length }[mode]; } },

    { id: 'x2l', name: 'Nặng nhất, nhẹ nhất', req: ['m10'],
      gens: [(lv) => {
        const cap = (x) => x[0].toUpperCase() + x.slice(1), n = lv === 3 ? 4 : 3, B = shuffle(['hộp đỏ', 'hộp xanh', 'hộp vàng', 'hộp tím', 'hộp trắng']).slice(0, n), o = shuffle(B.slice());
        const facts = []; for (let i = 0; i < n - 1; i++) facts.push([o[i], o[i + 1]]);
        const st = (lv === 1 ? facts : shuffle(facts)).map(([h, l]) => (lv > 1 && Math.random() < 0.5 ? `${l[0].toUpperCase() + l.slice(1)} nhẹ hơn ${h}.` : `${h[0].toUpperCase() + h.slice(1)} nặng hơn ${l}.`));
        const heavy = lv === 1 || Math.random() < 0.5, ans = heavy ? o[0] : o[n - 1];
        const why = B.filter((b) => b !== ans).map((b) => { const i = o.indexOf(b); return [b, heavy ? `${cap(b)} còn nhẹ hơn ${o[i - 1]}.` : `${cap(b)} còn nặng hơn ${o[i + 1]}.`]; });
        return mcw(`${st.join(' ')} Hộp nào ${heavy ? 'nặng nhất' : 'nhẹ nhất'}?`, ans, why,
          { max: 5, p: { facts, heavy, B }, explain: `Xếp từ nặng đến nhẹ: ${o.join(' → ')}. Vậy ${ans} ${heavy ? 'nặng nhất' : 'nhẹ nhất'}.`,
            hints: [ask(st.join(' '), `hộp ${heavy ? 'nặng nhất' : 'nhẹ nhất'}`), 'Đổi mỗi câu "A nhẹ hơn B" thành "B nặng hơn A" cho dễ so sánh.', `Viết các hộp thành một hàng từ nặng đến nhẹ: ${cap(o[0])} nặng hơn ${o[1]}, … Hộp đứng ${heavy ? 'đầu' : 'cuối'} hàng là hộp nào?`] });
      }],
      verify: (q) => { const { facts, heavy, B } = q.p; const perm = (a) => a.length <= 1 ? [a] : a.flatMap((x, i) => perm(a.filter((_, j) => j !== i)).map((r) => [x, ...r]));
        const ok = perm(B).filter((p) => facts.every(([h, l]) => p.indexOf(h) < p.indexOf(l))); const ends = new Set(ok.map((p) => (heavy ? p[0] : p[p.length - 1]))); return ends.size === 1 && optVal(q) === [...ends][0]; } },

    { id: 'x2m', name: 'Bài toán hai bước: cần thêm bao nhiêu', req: ['m13'],
      gens: [(lv) => {
        const ctx = pick([['Bác Ba hái', 'quả dưa', 'hôm qua', 'hôm nay'], ['Lớp 2A gấp', 'ngôi sao', 'buổi sáng', 'buổi chiều'], ['Các bạn lớp 2B trồng', 'cây', 'ngày thứ nhất', 'ngày thứ hai'], ['Mi đọc', 'trang truyện', 'thứ Bảy', 'Chủ nhật']]);
        const [who, obj, d1, d2] = ctx;
        let a, k, b, N, mode = lv === 1 ? 'need' : lv === 2 ? pick(['more', 'need']) : pick(['less', 'needmore']);
        do { a = rnd(15, 48); k = rnd(3, 15); N = pick([60, 70, 80, 90, 100]); b = mode === 'less' ? a - k : mode === 'need' ? rnd(12, 45) : a + k; }
        while (b < 5 || a + b > (mode.startsWith('need') ? N - 3 : 100));
        const tot = a + b, ans = mode === 'more' || mode === 'less' ? tot : N - tot;
        const s2 = mode === 'need' ? `${d2} được ${b} ${obj}` : `${d2} ${mode === 'less' ? 'ít' : 'nhiều'} hơn ${d1} ${k} ${obj}`;
        const q = `${who} ${d1} được ${a} ${obj}, ${s2}. ${mode.startsWith('need') ? `Hỏi cần thêm bao nhiêu ${obj} nữa để đủ ${N} ${obj}?` : `Hỏi cả hai ${d1.split(' ')[0] === 'buổi' ? 'buổi' : 'ngày'} được bao nhiêu ${obj}?`}`;
        const traps = mode === 'need' ? [[tot, `${tot} là số đã có. Đề hỏi còn thiếu bao nhiêu để đủ ${N}.`]]
          : mode === 'needmore' ? [[N - a - k, `${k} chưa phải số ${obj} ${d2}. Phải tìm ${d2} trước: ${a} + ${k} = ${b}.`], [tot, `${tot} là số đã có, chưa phải số còn thiếu.`]]
          : [[b, `${b} mới là số ${obj} ${d2}. Đề hỏi cả hai.`], [mode === 'more' ? a + a - k : a + a + k, `Đề nói ${d2} ${mode === 'less' ? 'ít' : 'nhiều'} hơn, em xem lại phép tính tìm ${d2}.`]];
        const steps = mode === 'need' ? [`Đã có: ${a} + ${b} = ${tot}`, `Còn thiếu: ${N} − ${tot} = ?`] : mode === 'needmore' ? [`${d2}: ${a} + ${k} = ${b}`, `Cả hai: ${a} + ${b} = ${tot}`, `Còn thiếu: ${N} − ${tot} = ?`] : [`${d2}: ${a} ${mode === 'less' ? '−' : '+'} ${k} = ${b}`, `Cả hai: ${a} + ${b} = ?`];
        return numw(q, ans, traps, { p: { a, b, k, N, mode }, explain: steps.map((x) => x.replace('?', String(ans))).join('. ') + '.',
          hints: [ask(`${d1} ${a}, ${s2}`, mode.startsWith('need') ? `thiếu bao nhiêu để đủ ${N}` : 'cả hai được bao nhiêu'), mode === 'need' ? 'Bước 1: tìm số đã có. Bước 2: so với số cần có.' : `Bước 1: tìm số ${obj} ${d2}. Bước 2: ${mode === 'needmore' ? 'tìm số đã có, rồi tìm số còn thiếu' : 'cộng cả hai'}.`, step(steps)] });
      }],
      verify: (q) => { const { a, b, k, N, mode } = q.p; const d2 = mode === 'need' ? b : mode === 'less' ? a - k : a + k; if (d2 !== b) return false; return q.answer === (mode === 'more' || mode === 'less' ? a + d2 : N - a - d2); } },

    { id: 'x2n', name: 'Điền chữ số cho phép so sánh đúng', req: ['m13'],
      gens: [(lv) => {
        let x, y, v, mode, sign, ans;
        do {
          x = rnd(21, 99); y = Math.random() < 0.5 ? rnd(2, 9) : rnd(11, 59); v = x - y;
          mode = lv === 1 ? 'one' : lv === 2 ? 'count' : pick(['big', 'small', 'count']);
          sign = mode === 'big' ? '>' : mode === 'small' ? '<' : pick(['>', '<']);
        } while (x % 10 >= y % 10 || v < 10 || (sign === '>' && v % 10 === 0) || (sign === '<' && v % 10 === 9) || (mode === 'one' && !((sign === '>' && v % 10 === 1) || (sign === '<' && v % 10 === 8))));
        const t = Math.floor(v / 10), u = v % 10, okD = range(0, 9).filter((d) => (sign === '>' ? v > 10 * t + d : v < 10 * t + d));
        ans = mode === 'count' ? okD.length : mode === 'small' ? Math.min(...okD) : mode === 'big' ? Math.max(...okD) : okD[0];
        const ex = `${x} − ${y} ${sign} ${t}☐`;
        const q = mode === 'one' ? `Tìm chữ số thích hợp điền vào ô trống: ${ex}` : mode === 'count' ? `Có bao nhiêu chữ số điền được vào ô trống: ${ex}?` : `Tìm chữ số ${mode === 'big' ? 'lớn nhất' : 'bé nhất'} điền được vào ô trống: ${ex}`;
        const traps = mode === 'count' ? [[okD.length + 1, `Nếu điền ${u} thì hai bên bằng nhau, dấu ${sign} không đúng.`], [10 - okD.length, 'Em đếm nhầm phía rồi. Thử điền từng chữ số xem.']] : [[u, `Điền ${u} thì hai bên bằng nhau, mà đề cần dấu ${sign}.`], [sign === '>' ? u + 1 : u - 1, `Thử lại: ${v} ${sign} ${t}${sign === '>' ? u + 1 : u - 1} có đúng không?`]];
        return numw(q, ans, traps, { digits: mode === 'count' ? 2 : 1, p: { x, y, t, sign, mode }, explain: `${x} − ${y} = ${v}. Cần ${v} ${sign} ${t}☐, nên chữ số ở ô trống phải ${sign === '>' ? 'bé hơn' : 'lớn hơn'} ${u}: ${okD.join(', ')}. ${mode === 'count' ? `Có ${ans} chữ số.` : `Chọn ${ans}.`}`,
          hints: [ask(ex, mode === 'count' ? 'có mấy chữ số điền được' : 'chữ số ở ô trống'), `Tính vế trái trước: ${x} − ${y} = ?`, `${x} − ${y} = ${v}. Hai số cùng có ${t} chục, nên chỉ cần so hàng đơn vị: ${u} ${sign} ☐.`] });
      }],
      verify: (q) => { const { x, y, t, sign, mode } = q.p; const v = x - y; if (Math.floor(v / 10) !== t) return false; const ok = range(0, 9).filter((d) => (sign === '>' ? v > 10 * t + d : v < 10 * t + d)); if (!ok.length) return false; if (mode === 'one') return ok.length === 1 && ok[0] === q.answer; return q.answer === { count: ok.length, big: Math.max(...ok), small: Math.min(...ok) }[mode]; } },

    { id: 'x2o', name: 'Độ dài đường gấp khúc', req: ['m15'],
      gens: [(lv) => {
        const path = (L, ns, y0, hide) => { const xs = [14, 104, 194, 284]; const ys = [y0 + 40, y0, y0 + 40, y0]; let s = `<polyline points="${xs.map((x, i) => `${x},${ys[i]}`).join(' ')}" ${LN}/>`;
          xs.forEach((x, i) => { s += `<circle cx="${x}" cy="${ys[i]}" r="3.5" fill="currentColor"/><text x="${x}" y="${ys[i] + (ys[i] === y0 ? -6 : 16)}" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">${L[i]}</text>`; });
          ns.forEach((n, i) => { s += `<text x="${(xs[i] + xs[i + 1]) / 2 + (i === 1 ? 14 : -14)}" y="${y0 + 24}" font-size="12" text-anchor="middle" fill="#c0392b">${i === hide ? '?' : n} cm</text>`; }); return s; };
        const seg = () => [rnd(5, 30), rnd(5, 30), rnd(5, 30)];
        if (lv === 1) { const s = seg(), T = s[0] + s[1] + s[2];
          return numw('Tính độ dài đường gấp khúc ABCD.', T, [[s[0] + s[1], 'Đường gấp khúc ABCD có ba đoạn thẳng. Em cộng đủ cả ba nhé.']],
            { visual: SV(300, 80, path('ABCD', s, 18, -1), 'Đường gấp khúc ABCD gồm ba đoạn'), p: { mode: 'len', s }, explain: `Độ dài đường gấp khúc ABCD là ${s.join(' + ')} = ${T} cm.`,
              hints: ['Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng của nó.', `Các đoạn: AB = ${s[0]} cm, BC = ${s[1]} cm, CD = ${s[2]} cm.`, `${s[0]} + ${s[1]} + ${s[2]} = ?`] }); }
        if (lv === 2) { let s, r; do { s = seg(); r = seg(); } while (s[0] + s[1] + s[2] <= r[0] + r[1] + r[2] || s[0] + s[1] + s[2] > 100 || r[0] + r[1] + r[2] > 100 || !(r.some((x, i) => x > s[i])));
          const S = s[0] + s[1] + s[2], R = r[0] + r[1] + r[2];
          return numw('Hai bạn kiến bò theo hai đường gấp khúc ABCD và MNPQ. Đường ABCD dài hơn đường MNPQ bao nhiêu xăng-ti-mét?', S - R, [[S, 'Đó là độ dài đường ABCD. Đề hỏi dài hơn bao nhiêu.'], [R, 'Đó là độ dài đường MNPQ.']],
            { visual: SV(300, 150, path('ABCD', s, 18, -1) + path('MNPQ', r, 92, -1), 'Hai đường gấp khúc ABCD và MNPQ'), p: { mode: 'diff', s, r }, explain: `ABCD dài ${s.join(' + ')} = ${S} cm. MNPQ dài ${r.join(' + ')} = ${R} cm. ABCD dài hơn ${S} − ${R} = ${S - R} cm.`,
              hints: [ask('độ dài từng đoạn của hai đường', 'ABCD dài hơn MNPQ bao nhiêu'), 'Không so từng đoạn. Tính độ dài cả đường ABCD và cả đường MNPQ trước.', `ABCD = ${S} cm, MNPQ = ${R} cm. ${S} − ${R} = ?`] }); }
        const s = seg(), hide = rnd(0, 2), T = s[0] + s[1] + s[2];
        return numw(`Đường gấp khúc ABCD dài ${T} cm. Tìm độ dài đoạn thẳng còn thiếu (dấu ?).`, s[hide], [[T - s.find((_, i) => i !== hide), 'Em còn phải bớt thêm một đoạn nữa.']],
          { visual: SV(300, 80, path('ABCD', s, 18, hide), 'Đường gấp khúc ABCD có một đoạn chưa biết độ dài'), p: { mode: 'inv', s, hide, T }, explain: `Hai đoạn đã biết dài ${s.filter((_, i) => i !== hide).join(' + ')} = ${T - s[hide]} cm. Đoạn còn thiếu: ${T} − ${T - s[hide]} = ${s[hide]} cm.`,
            hints: [ask(`cả đường dài ${T} cm và hai đoạn`, 'đoạn còn lại'), 'Cả đường = đoạn 1 + đoạn 2 + đoạn 3. Biết tổng, tìm một số hạng.', `Hai đoạn đã biết: ${s.filter((_, i) => i !== hide).join(' + ')} = ${T - s[hide]}. Đoạn thiếu = ${T} − ${T - s[hide]} = ?`] });
      }],
      verify: (q) => { const p = q.p, sum = (a) => a.reduce((x, y) => x + y, 0); if (p.mode === 'len') return q.answer === sum(p.s); if (p.mode === 'diff') return q.answer === sum(p.s) - sum(p.r); for (let x = 0; x <= 100; x++) { const t = p.s.slice(); t[p.hide] = x; if (sum(t) === p.T) return x === q.answer; } return false; } },

    { id: 'x2p', name: 'Đồng hồ: kim chạy thêm', req: ['m16'],
      gens: [(lv) => {
        const tt = (h, m) => { const hh = ((h - 1) % 12 + 12) % 12 + 1; return m ? `${hh} giờ ${m} phút` : `${hh} giờ`; };
        const clk = (h, m) => { let s = '<circle cx="60" cy="60" r="55" fill="var(--card)" stroke="currentColor" stroke-width="3"/>'; for (let i = 1; i <= 12; i++) { const a = (i * 30 - 90) * Math.PI / 180; s += `<text x="${60 + 40 * Math.cos(a)}" y="${60 + 40 * Math.sin(a) + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${i}</text>`; }
          const hd = (ang, len, w, c) => `<line x1="60" y1="60" x2="${60 + len * Math.cos(ang * Math.PI / 180)}" y2="${60 + len * Math.sin(ang * Math.PI / 180)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
          return `<svg class="fig clock" viewBox="0 0 120 120" width="100%" style="max-width:150px" role="img" aria-label="Đồng hồ chỉ ${tt(h, m)}">${s}${hd(((h % 12) + m / 60) * 30 - 90, 24, 5, 'var(--warm)')}${hd(m * 6 - 90, 40, 3, 'var(--accent)')}<circle cx="60" cy="60" r="4" fill="currentColor"/></svg>`; };
        const h = rnd(1, 11); let m, add, say;
        if (lv === 1) { m = 0; add = 30; say = 'Kim dài chạy từ số 12 đến số 6'; }
        else if (lv === 2) { [m, add, say] = pick([[15, 15, 'Kim dài chạy tiếp đến số 6'], [30, 30, 'Kim dài chạy tiếp đến số 12'], [0, 15, 'Kim dài chạy từ số 12 đến số 3']]); }
        else { [m, add, say] = pick([[15, 60, 'Kim dài quay đúng một vòng'], [30, 60, 'Kim dài quay đúng một vòng'], [0, 120, 'Kim dài quay đúng hai vòng'], [15, 720, 'Kim ngắn quay đúng một vòng']]); }
        const tot = h * 60 + m + add, ans = tt(Math.floor(tot / 60), tot % 60);
        const traps = [[tt(h, m), 'Kim đã chạy thêm rồi, giờ phải thay đổi.'], [tt(h + 1, m + add >= 60 ? (m + add) % 60 : m + add), 'Kim ngắn chỉ nhích sang số tiếp theo khi kim dài quay đủ một vòng.'], [tt(Math.floor(tot / 60) + 1, tot % 60), 'Em đếm dư một giờ rồi.'], [tt(h, (m + add) % 60 === m ? (m + 30) % 60 : (m + add) % 60), 'Em quên rằng kim ngắn cũng chạy.']];
        return mcw(`Đồng hồ đang chỉ ${tt(h, m)}. ${say} thì đồng hồ chỉ mấy giờ?`, ans, traps.filter((t) => t[0] !== ans),
          { visual: clk(h, m), p: { h, m, add }, explain: add === 720 ? `Kim ngắn quay một vòng là 12 giờ, đồng hồ lại chỉ đúng như cũ: ${ans}.` : add >= 60 ? `Kim dài quay một vòng là 60 phút, kim ngắn nhích thêm 1 số. Sau ${add / 60} vòng, đồng hồ chỉ ${ans}.` : `Kim dài chạy thêm ${add / 5} số là ${add} phút. Đồng hồ chỉ ${ans}.`,
            hints: [ask(`đồng hồ chỉ ${tt(h, m)}, ${say.toLowerCase()}`, 'đồng hồ chỉ mấy giờ'), 'Kim dài chạy qua 1 số là 5 phút, quay đủ một vòng là 60 phút (1 giờ). Kim ngắn quay một vòng là 12 giờ.', add === 720 ? 'Sau 12 giờ, hai kim về đúng chỗ cũ.' : `${say}: thêm ${add >= 60 ? add / 60 + ' giờ' : add + ' phút'}. Lúc đó là mấy giờ?`] });
      }],
      verify: (q) => { const { h, m, add } = q.p; let H = h, M = m; for (let i = 0; i < add; i++) { M++; if (M === 60) { M = 0; H = H % 12 + 1; } } return optVal(q) === (M ? `${H} giờ ${M} phút` : `${H} giờ`); } },

    { id: 'x2q', name: 'Đếm hình tứ giác', req: ['m15'],
      gens: [(lv) => {
        const [r, c] = lv === 1 ? [1, 2] : lv === 2 ? [1, 3] : pick([[1, 4], [2, 2]]), ans = countRect(r, c, false);
        return numw('Hình bên có bao nhiêu hình tứ giác?', ans, [[r * c, 'Em mới đếm hình nhỏ. Hai, ba hình nhỏ ghép lại cũng là hình tứ giác.'], [r * c + 1, 'Em đếm thêm các hình ghép từ hai hình nhỏ nữa nhé.']],
          { visual: gridSvg(r, c, `Hình chữ nhật chia thành ${r * c} phần`), p: { r, c }, explain: r === 1 ? `Hình 1 ô: ${c}, ghép 2 ô: ${c - 1}${c > 2 ? `, ghép 3 ô: ${c - 2}` : ''}${c > 3 ? ', ghép 4 ô: 1' : ''}. Cộng lại có ${ans} hình tứ giác.` : `Hình 1 ô: 4, ghép 2 ô: 4, ghép cả 4 ô: 1. Có ${ans} hình tứ giác.`,
            hints: ['Không chỉ đếm hình nhỏ. Các hình nhỏ nằm cạnh nhau ghép lại cũng là hình tứ giác.', `Đếm hình 1 ô trước: có ${r * c} hình. Rồi đếm hình ghép từ 2 ô.`, r === 1 ? `${range(1, c).reverse().join(' + ')} = ?` : '4 + 4 + 1 = ?'] });
      }],
      verify: (q) => { let n = 0; const { r, c } = q.p; for (let a = 0; a < r; a++) for (let b = a + 1; b <= r; b++) for (let x = 0; x < c; x++) for (let y = x + 1; y <= c; y++) n++; return n === q.answer; } },
    /* ---- Bổ sung 2026-12-11 (đợt 2) theo đề cuối học kì 1 thật và báo cáo "Nâng cao Toán 2 theo đề thật". Câu tự soạn. ---- */
    { id: 'x2r', name: 'Số đặc biệt nói bằng lời', req: ['m2'],
      gens: [(lv) => {
        const two = (n) => n >= 10 && n <= 99, diff = (n) => n % 10 !== Math.floor(n / 10);
        const D = [
          ['số bé nhất có hai chữ số', 'min', two, 11, 'Số bé nhất có hai chữ số là số đầu tiên có hai chữ số khi đếm: 10.'],
          ['số lớn nhất có hai chữ số', 'max', two, 90, 'Số lớn nhất có hai chữ số không cần là số tròn chục.'],
          ['số tròn chục lớn nhất có hai chữ số', 'max', (n) => two(n) && n % 10 === 0, 99, 'Số tròn chục có hàng đơn vị là 0. 99 có phải số tròn chục không?'],
          ['số lớn nhất có hai chữ số khác nhau', 'max', (n) => two(n) && diff(n), 99, '99 có hai chữ số giống nhau (9 và 9).'],
          ['số bé nhất có hai chữ số khác nhau', 'min', (n) => two(n) && diff(n), 12, '10 gồm chữ số 1 và chữ số 0. Hai chữ số này có khác nhau không?'],
          ['số bé nhất có hai chữ số giống nhau', 'min', (n) => two(n) && !diff(n), 10, '10 có hai chữ số khác nhau (1 và 0).'],
          ['số lớn nhất có một chữ số', 'max', (n) => n <= 9, 10, 'Số có một chữ số chỉ từ 0 đến 9.']];
        const val = (i) => { const [, m, f] = D[i]; const xs = range(0, 99).filter(f); return m === 'max' ? Math.max(...xs) : Math.min(...xs); };
        let i, j, op, ans, wrongV;
        do {
          i = lv === 1 ? rnd(0, 2) : rnd(0, D.length - 1); j = rnd(0, D.length - 1);
          op = lv < 3 ? pick(['sau', 'truoc']) : pick(['tong', 'hieu']);
          const A = val(i), B = val(j), cA = D[i][3];
          ans = op === 'sau' ? A + 1 : op === 'truoc' ? A - 1 : op === 'tong' ? A + B : A - B;
          wrongV = op === 'sau' ? cA + 1 : op === 'truoc' ? cA - 1 : op === 'tong' ? cA + B : cA - B;
        } while (i === j || ans < 0 || ans > 100 || wrongV < 0 || wrongV === ans);
        const A = val(i), B = val(j);
        const q = op === 'sau' ? `Số liền sau của ${D[i][0]} là số nào?` : op === 'truoc' ? `Số liền trước của ${D[i][0]} là số nào?` : op === 'tong' ? `Tính tổng của ${D[i][0]} và ${D[j][0]}.` : `Lấy ${D[i][0]} trừ đi ${D[j][0]}. Kết quả là bao nhiêu?`;
        const traps = [[wrongV, D[i][4]]]; if (op === 'sau') traps.push([A - 1, 'Liền sau là đếm thêm 1, liền trước mới là bớt 1.']); if (op === 'truoc') traps.push([A + 1, 'Liền trước là bớt 1, liền sau mới là thêm 1.']);
        return numw(q, ans, traps, { p: { i, j, op, d: D.map((x) => [x[1], x[2]]) }, explain: `${D[i][0][0].toUpperCase() + D[i][0].slice(1)} là ${A}.${op === 'tong' || op === 'hieu' ? ` ${D[j][0][0].toUpperCase() + D[j][0].slice(1)} là ${B}. ${A} ${op === 'tong' ? '+' : '−'} ${B} = ${ans}.` : ` Số liền ${op === 'sau' ? 'sau' : 'trước'} của ${A} là ${ans}.`}`,
          hints: ['Tìm từng số được tả bằng lời trước, rồi mới tính.', `${D[i][0][0].toUpperCase() + D[i][0].slice(1)}: đếm các số ${D[i][1] === 'max' ? 'từ lớn xuống (99, 98, …)' : 'từ bé lên (10, 11, …)'}, dừng ở số đầu tiên đúng lời tả.`, `${D[i][0][0].toUpperCase() + D[i][0].slice(1)} là ${A}. ${op === 'sau' ? `${A} + 1 = ?` : op === 'truoc' ? `${A} − 1 = ?` : `Số thứ hai là ${B}. ${A} ${op === 'tong' ? '+' : '−'} ${B} = ?`}`] });
      }],
      verify: (q) => { const { i, j, op, d } = q.p; const v = (k) => { const xs = range(0, 99).filter(d[k][1]); return d[k][0] === 'max' ? Math.max(...xs) : Math.min(...xs); }; const A = v(i), B = v(j); return q.answer === { sau: A + 1, truoc: A - 1, tong: A + B, hieu: A - B }[op]; } },

    { id: 'x2s', name: 'Tìm số chưa biết (dạng khó)', req: ['m13'],
      gens: [(lv) => {
        const t = lv === 1 ? pick(['bt', 'sh', 'loi']) : pick(['bt', 'st', 'sh', 'loi', 'st']);
        let x, a, E, ok;
        do {
          x = rnd(12, 80); a = rnd(8, 60);
          E = t === 'bt' ? x - a : t === 'st' ? a - x : x + a;
          if (t === 'st' && lv === 3 && Math.random() < 0.3) { a = 100; E = 100 - x; }
          ok = E >= 5 && E <= 100 && (t !== 'st' || a > x) && (lv < 3 || (t === 'sh' ? x % 10 + a % 10 >= 10 : t === 'bt' ? x % 10 < a % 10 : true));
        } while (!ok);
        let rhs = String(E), rp = null;
        if (lv > 1 && t !== 'loi') { if (Math.random() < 0.5 && E > 12) { const p1 = rnd(5, E - 5); rhs = `${p1} + ${E - p1}`; rp = [p1, '+', E - p1]; } else if (E < 90) { const k = rnd(3, 100 - E); rhs = `${E + k} − ${k}`; rp = [E + k, '−', k]; } }
        let q, traps;
        if (t === 'loi') { const w = pick(['tru', 'cong']); if (w === 'tru') { E = x - a; if (E < 5) { x = a + rnd(5, 30); E = x - a; } } else E = x + a;
          q = w === 'tru' ? `Số nào trừ đi ${a} thì được ${E}?` : `Số nào cộng với ${a} thì bằng ${E}?`; traps = w === 'tru' ? [[E > a ? E - a : -1, `Số cần tìm trừ đi ${a} mới còn ${E}, nên nó phải lớn hơn ${E}. Em thử cộng.`]] : [[E + a, `Số cần tìm cộng ${a} mới bằng ${E}, nên nó phải nhỏ hơn ${E}. Em thử trừ.`]];
          return numw(q, x, traps, { p: { t: w === 'tru' ? 'bt' : 'sh', a, E, rp: null }, explain: w === 'tru' ? `Số cần tìm là số bị trừ: ${E} + ${a} = ${x}. Thử lại: ${x} − ${a} = ${E}.` : `Số cần tìm là số hạng: ${E} − ${a} = ${x}. Thử lại: ${x} + ${a} = ${E}.`,
            hints: [ask(w === 'tru' ? `một số trừ đi ${a} được ${E}` : `một số cộng ${a} được ${E}`, 'số đó'), `Viết thành phép tính: ${w === 'tru' ? `☐ − ${a} = ${E}` : `☐ + ${a} = ${E}`}. Ô trống là ${w === 'tru' ? 'số bị trừ' : 'số hạng'}.`, w === 'tru' ? `Số bị trừ = hiệu + số trừ = ${E} + ${a} = ?` : `Số hạng = tổng − số hạng kia = ${E} − ${a} = ?`] }); }
        const ex = t === 'bt' ? `☐ − ${a} = ${rhs}` : t === 'st' ? `${a} − ☐ = ${rhs}` : `☐ + ${a} = ${rhs}`;
        traps = t === 'bt' ? [[E - a, 'Ô trống là số bị trừ. Số bị trừ = hiệu + số trừ.']] : t === 'st' ? [[a + E, `Ô trống đứng sau dấu trừ là số trừ. Số trừ = số bị trừ − hiệu. Thử lại: ${a} trừ số em tìm có ra ${E} không?`]] : [[E + a, 'Ô trống là số hạng. Số hạng = tổng − số hạng kia.']];
        if (rp) traps.push([t === 'bt' ? rp[0] + a : t === 'st' ? a - rp[0] : rp[0] - a, 'Vế phải là cả phép tính. Tính vế phải ra một số trước rồi mới tìm ô trống.']);
        const rule = t === 'bt' ? `☐ = ${E} + ${a}` : t === 'st' ? `☐ = ${a} − ${E}` : `☐ = ${E} − ${a}`;
        return numw(`Tìm số thích hợp: ${ex}`, x, traps, { p: { t, a, E, rp }, explain: `${rp ? `Vế phải: ${rhs} = ${E}. ` : ''}${t === 'bt' ? 'Ô trống là số bị trừ' : t === 'st' ? 'Ô trống là số trừ' : 'Ô trống là số hạng'}: ${rule} = ${x}.`,
          hints: [rp ? `Vế phải có phép tính. Tính ${rhs} ra một số trước.` : ask(ex, 'số ở ô trống'), `${rp ? `${rhs} = ${E}. ` : ''}Ô trống là ${t === 'bt' ? 'số bị trừ. Số bị trừ = hiệu + số trừ' : t === 'st' ? 'số trừ. Số trừ = số bị trừ − hiệu' : 'số hạng. Số hạng = tổng − số hạng kia'}.`, `${rule} = ? Thử lại bằng cách thay số vào ô trống.`] });
      }],
      verify: (q) => { const { t, a, E, rp } = q.p; if (rp && (rp[1] === '+' ? rp[0] + rp[2] : rp[0] - rp[2]) !== E) return false; const s = []; for (let x = 0; x <= 100; x++) if ((t === 'bt' && x - a === E) || (t === 'st' && a - x === E) || (t === 'sh' && x + a === E)) s.push(x); return s.length === 1 && s[0] === q.answer; } },

    { id: 'x2t', name: 'Tìm số lúc đầu, tìm phần đã dùng', req: ['m13'],
      gens: [(lv) => {
        const C = [['Mẹ dùng', 'quả trứng làm bánh', 'Trong rổ còn', 'quả trứng', 'Lúc đầu rổ có bao nhiêu quả trứng?', 'Rổ có', 'Mẹ đã dùng bao nhiêu quả trứng?'],
          ['Cửa hàng bán', 'cái bánh', 'Cửa hàng còn', 'cái bánh', 'Lúc đầu cửa hàng có bao nhiêu cái bánh?', 'Cửa hàng có', 'Cửa hàng đã bán bao nhiêu cái bánh?'],
          ['Bác Tư tưới cây hết', 'l nước', 'Trong bể còn', 'l nước', 'Lúc đầu bể có bao nhiêu lít nước?', 'Bể có', 'Bác Tư đã dùng bao nhiêu lít nước?'],
          ['Lan tặng bạn', 'nhãn vở', 'Lan còn', 'nhãn vở', 'Lúc đầu Lan có bao nhiêu nhãn vở?', 'Lan có', 'Lan đã tặng bạn bao nhiêu nhãn vở?'],
          ['Chú Ba cắt đi', 'cm dây', 'Cuộn dây còn', 'cm', 'Lúc đầu cuộn dây dài bao nhiêu xăng-ti-mét?', 'Cuộn dây dài', 'Chú Ba đã cắt đi bao nhiêu xăng-ti-mét?']];
        const c = pick(C), A = lv === 1 || Math.random() < 0.5; let a, b;
        do { a = rnd(8, 55); b = rnd(8, 55); } while (a + b > 100 || a === b || (lv === 3 && a % 10 + b % 10 < 10) || (lv === 1 && a % 10 + b % 10 >= 10));
        if (A) return numw(`${c[0]} ${a} ${c[1]}. ${c[2]} ${b} ${c[3]}. ${c[4]}`, a + b, [[Math.abs(a - b), 'Đề hỏi số lúc đầu, tức là phần đã bớt đi và phần còn lại gộp lại. Thấy chữ "bán", "cho", "cắt" chưa chắc là phép trừ.']],
          { p: { A, a, b }, explain: `Lúc đầu = phần đã bớt + phần còn lại = ${a} + ${b} = ${a + b}. Câu lời giải: "${c[4].replace(' bao nhiêu', ' số').replace('?', ' là:')}"`,
            hints: ['Đề cho phần nào, hỏi phần nào: phần đã bớt, phần còn lại, hay lúc đầu?', bar([{ name: 'Lúc đầu', len: a, txt: `bớt ${a}`, ext: { len: b, txt: `còn ${b}` } }]) + '<br>Lúc đầu gồm cả hai phần.', `Lúc đầu = ${a} + ${b} = ?`] });
        const t = a + b;
        return numw(`${c[5]} ${t} ${c[3]}. Sau đó ${c[2].toLowerCase()} ${b} ${c[3]}. ${c[6]}`, a, [[t + b > 999 ? -1 : t + b, 'Phần đã dùng phải ít hơn số lúc đầu. Em thử trừ.']],
          { p: { A, t, b }, explain: `Phần đã bớt đi = lúc đầu − phần còn lại = ${t} − ${b} = ${a}.`,
            hints: ['Đề cho số lúc đầu và số còn lại. Hỏi phần đã bớt đi.', bar([{ name: `Có ${t}`, len: a, txt: '?', ext: { len: b, txt: `còn ${b}` } }]), `Đã dùng = ${t} − ${b} = ?`] });
      }],
      verify: (q) => { const p = q.p; if (p.A) return q.answer === p.a + p.b; for (let x = 0; x <= 100; x++) if (x + p.b === p.t) return q.answer === x; return false; } },

    { id: 'x2u', name: 'Biểu thức hai phép tính', req: ['m13'],
      gens: [(lv) => {
        let k, a, b, c, m, ans, ok;
        do {
          k = pick(['-+', '+-', '--']); a = rnd(20, 99); b = rnd(5, 60); c = rnd(5, 60);
          m = k[0] === '-' ? a - b : a + b; ans = k[1] === '-' ? m - c : m + c;
          const r1 = k[0] === '-' ? a % 10 < b % 10 : a % 10 + b % 10 >= 10, r2 = k[1] === '-' ? m % 10 < c % 10 : m % 10 + c % 10 >= 10;
          ok = m >= 0 && m <= 100 && ans >= 0 && ans <= 100 && (lv === 1 ? !(r1 && r2) : lv === 3 ? r1 && r2 : r1 || r2);
        } while (!ok);
        const s = (x) => (x === '-' ? '−' : '+'), ex = `${a} ${s(k[0])} ${b} ${s(k[1])} ${c}`;
        const wrong = k === '-+' ? a - (b + c) : k === '--' ? a - (b - c) : -1;
        return numw(`Tính: ${ex}`, ans, [[wrong, 'Có hai dấu cộng, trừ thì tính lần lượt từ trái sang phải. Phép nào đứng trước?'], [m, `${m} mới là kết quả phép tính thứ nhất. Còn một phép tính nữa.`]],
          { p: { a, b, c, k }, explain: `Tính từ trái sang phải: ${a} ${s(k[0])} ${b} = ${m}, rồi ${m} ${s(k[1])} ${c} = ${ans}.`,
            hints: ['Biểu thức có hai phép tính. Phép nào đứng bên trái thì tính trước.', `Bước 1: ${a} ${s(k[0])} ${b} = ?  Bước 2: lấy kết quả ${s(k[1])} ${c}.`, `${a} ${s(k[0])} ${b} = ${m}. ${m} ${s(k[1])} ${c} = ?`] });
      }],
      verify: (q) => { const { a, b, c, k } = q.p; let v = a; v = k[0] === '-' ? v - b : v + b; v = k[1] === '-' ? v - c : v + c; return q.answer === v; } },

    { id: 'x2v', name: 'Đổi đề-xi-mét, xăng-ti-mét (học trước)', req: ['m13'],
      gens: [(lv) => {
        const x = rnd(1, 9), y = rnd(1, 9), note = 'Biết 1 dm = 10 cm. ';
        const mode = lv === 1 ? pick(['dmcm', 'cmdm']) : lv === 2 ? pick(['dmcm', 'cong', 'cmdm']) : pick(['cao', 'hon']);
        if (mode === 'dmcm') return numw(`${note}${x} dm ${y} cm = ☐ cm`, 10 * x + y, [[x + y, `1 dm là 10 cm. ${x} dm là mấy chục xăng-ti-mét?`], [10 * y + x, `${x} dm là ${x} chục xăng-ti-mét, nên chữ số ${x} đứng ở hàng chục.`]],
          { p: { mode, x, y }, explain: `${x} dm = ${10 * x} cm. ${10 * x} cm + ${y} cm = ${10 * x + y} cm.`, hints: ['Đổi phần đề-xi-mét ra xăng-ti-mét trước.', `${x} dm = ${x} chục xăng-ti-mét = ${10 * x} cm.`, `${10 * x} + ${y} = ?`] });
        if (mode === 'cmdm') return numw(`${note}${10 * x} cm = ☐ dm`, x, [[10 * x * 10 > 999 ? -1 : 100 * x, 'Đề-xi-mét là đơn vị lớn hơn, nên số đo bằng dm phải nhỏ hơn số đo bằng cm.'], [10 * x, 'Đó vẫn là số xăng-ti-mét. Mỗi 10 cm là 1 dm.']],
          { p: { mode, x }, digits: 2, explain: `${10 * x} cm là ${x} chục xăng-ti-mét, tức là ${x} dm.`, hints: ['Cứ 10 cm thì được 1 dm.', `${10 * x} cm gồm mấy chục xăng-ti-mét?`, `${10 * x} cm = ${x} chục cm = ? dm`] });
        if (mode === 'cong') { const w = rnd(5, 99 - 10 * x); return numw(`${note}${x} dm + ${w} cm = ☐ cm`, 10 * x + w, [[x + w, 'Hai số đo chưa cùng đơn vị. Đổi dm ra cm trước rồi mới cộng.']],
          { p: { mode, x, w }, explain: `${x} dm = ${10 * x} cm. ${10 * x} + ${w} = ${10 * x + w} cm.`, hints: ['Hai số đo có cùng đơn vị chưa?', `${x} dm = ${10 * x} cm.`, `${10 * x} + ${w} = ?`] }); }
        const [A, B] = two(), L = 10 * x + y;
        if (mode === 'cao') { const k = rnd(2, 9), x = rnd(8, 9), L = 10 * x + y; return numw(`${A} cao ${x} dm ${y} cm. ${B} thấp hơn ${A} ${k} cm. Hỏi ${B} cao bao nhiêu xăng-ti-mét?`, L - k, [[x * 10 + y + k, `${B} thấp hơn nên phải trừ.`], [y - k >= 0 ? y - k : -1, `${A} cao ${x} dm ${y} cm, tức là ${L} cm, không phải ${y} cm.`]],
          { p: { mode, x, y, k }, explain: `${A} cao ${x} dm ${y} cm = ${L} cm. ${B} cao ${L} − ${k} = ${L - k} cm.`, hints: [ask(`${A} cao ${x} dm ${y} cm, ${B} thấp hơn ${k} cm`, `${B} cao bao nhiêu cm`), `Đổi chiều cao của ${A} ra xăng-ti-mét: ${x} dm ${y} cm = ${L} cm.`, `${L} − ${k} = ?`] }); }
        let w; do { w = rnd(11, 99); } while (w === L);
        return numw(`Bút chì của ${A} dài ${x} dm ${y} cm, bút chì của ${B} dài ${w} cm. Bút dài hơn dài hơn bút kia bao nhiêu xăng-ti-mét?`, Math.abs(L - w), [[Math.abs(x + y - w), `Đổi ${x} dm ${y} cm ra xăng-ti-mét trước: ${x} dm = ${10 * x} cm.`]],
          { p: { mode, x, y, w }, explain: `${x} dm ${y} cm = ${L} cm. Bút của ${L > w ? A : B} dài hơn: ${Math.max(L, w)} − ${Math.min(L, w)} = ${Math.abs(L - w)} cm.`, hints: ['Đưa hai số đo về cùng đơn vị xăng-ti-mét.', `${x} dm ${y} cm = ${L} cm. So sánh ${L} cm và ${w} cm.`, `Lấy số lớn trừ số bé: ${Math.max(L, w)} − ${Math.min(L, w)} = ?`] });
      }],
      verify: (q) => { const p = q.p, cm = (d, c) => d * 10 + c; return q.answer === { dmcm: () => cm(p.x, p.y), cmdm: () => p.x, cong: () => cm(p.x, 0) + p.w, cao: () => cm(p.x, p.y) - p.k, hon: () => Math.abs(cm(p.x, p.y) - p.w) }[p.mode](); } },

    { id: 'x2w', name: 'Số có hai chữ số theo điều kiện', req: ['m1'],
      gens: [(lv) => {
        const N = range(10, 99), T = (n) => Math.floor(n / 10), U = (n) => n % 10;
        const mode = lv === 1 ? 'mota' : lv === 2 ? pick(['mota', 'dem']) : pick(['dem', 'max', 'min']);
        if (mode === 'mota') {
          const AN = [[9, 'số lớn nhất có một chữ số'], [1, 'số bé nhất khác 0'], [0, 'số bé nhất có một chữ số']];
          let pos, an, d, up, other; do { pos = pick(['t', 'u']); an = pick(AN); d = rnd(1, 8); up = Math.random() < 0.5; other = an[0] + (up ? d : -d); } while (other < 0 || other > 9 || (pos === 't' && an[0] === 0) || (pos === 'u' && other === 0));
          const n = pos === 't' ? 10 * an[0] + other : 10 * other + an[0], [h1, h2] = pos === 't' ? ['hàng chục', 'hàng đơn vị'] : ['hàng đơn vị', 'hàng chục'];
          return numw(`Tìm số có hai chữ số, biết chữ số ${h1} là ${an[1]}, chữ số ${h2} ${up ? 'hơn' : 'kém'} chữ số ${h1} ${d} đơn vị.`, n, [[U(n) ? 10 * U(n) + T(n) : -1, 'Hàng chục đứng bên trái, hàng đơn vị đứng bên phải.'], [pos === 't' ? 10 * an[0] + d : 10 * d + an[0], `${d} là khoảng hơn kém giữa hai chữ số, không phải một chữ số của số cần tìm.`]],
            { p: { mode, pos, a: an[0], d: up ? d : -d }, explain: `Chữ số ${h1} là ${an[0]}. Chữ số ${h2} là ${an[0]} ${up ? '+' : '−'} ${d} = ${other}. Số cần tìm là ${n}.`, hints: [`Đề cho biết điều gì về ${h1}, điều gì về ${h2}?`, `${an[1][0].toUpperCase() + an[1].slice(1)} là ${an[0]}. Vẽ hai ô [chục][đơn vị] rồi điền ô ${h1} trước.`, `Chữ số ${h2} = ${an[0]} ${up ? '+' : '−'} ${d} = ${other}. Ghép hai chữ số lại được số nào?`] });
        }
        if (mode === 'dem') { const k = rnd(2, 10), ns = N.filter((n) => T(n) + U(n) === k);
          return numw(`Có bao nhiêu số có hai chữ số mà hai chữ số cộng lại bằng ${k}?`, ns.length, [[ns.length - 1, k <= 9 ? `Em nhớ đếm cả số tròn chục ${10 * k} (hàng đơn vị là 0).` : 'Em đếm lại theo từng hàng chục, có thể sót một số.'], [ns.length + 1, 'Hàng chục phải từ 1 trở lên, không có số như 0' + k + '.']],
            { p: { mode, k }, explain: `Các số đó là ${ns.join(', ')}. Có ${ns.length} số.`, hints: ['Lần lượt cho chữ số hàng chục là 1, 2, 3, … rồi tìm chữ số hàng đơn vị.', `Hàng chục 1 thì hàng đơn vị là ${k - 1 <= 9 ? k - 1 : 'không có'}; hàng chục 2 thì hàng đơn vị là ${k - 2}; …`, `Viết hết ra: ${ns.slice(0, 2).join(', ')}, … rồi đếm.`] }); }
        const sum = Math.random() < 0.5, k = sum ? rnd(3, 15) : rnd(1, 7), f = (n) => (sum ? T(n) + U(n) === k : Math.abs(T(n) - U(n)) === k), ns = N.filter(f), ans = mode === 'max' ? Math.max(...ns) : Math.min(...ns);
        const wrongs = ns.filter((n) => n !== ans).sort((p, q) => (mode === 'max' ? q - p : p - q));
        return numw(`Tìm số ${mode === 'max' ? 'lớn nhất' : 'bé nhất'} có hai chữ số mà ${sum ? 'tổng' : 'hiệu'} hai chữ số bằng ${k}.`, ans, [[wrongs[0], `Số này đúng điều kiện nhưng chưa phải ${mode === 'max' ? 'lớn nhất' : 'bé nhất'}. Thử chữ số hàng chục ${mode === 'max' ? 'lớn' : 'bé'} hơn nữa.`]],
          { p: { mode, sum, k }, explain: `Các số đúng điều kiện: ${ns.join(', ')}. Số ${mode === 'max' ? 'lớn nhất' : 'bé nhất'} là ${ans}.`, hints: [`Muốn số ${mode === 'max' ? 'lớn nhất' : 'bé nhất'} thì chữ số hàng chục phải ${mode === 'max' ? 'lớn nhất' : 'bé nhất'} có thể.`, `Thử hàng chục ${mode === 'max' ? '9, rồi 8, …' : '1, rồi 2, …'} Với mỗi hàng chục, tìm chữ số hàng đơn vị để ${sum ? 'tổng' : 'hiệu'} bằng ${k}.`, `Hàng chục là ${T(ans)} thì hàng đơn vị là ${U(ans)}. Số cần tìm = ?`] });
      }],
      verify: (q) => { const p = q.p, N = range(10, 99), T = (n) => Math.floor(n / 10), U = (n) => n % 10;
        if (p.mode === 'mota') { const s = N.filter((n) => (p.pos === 't' ? T(n) === p.a && U(n) === p.a + p.d : U(n) === p.a && T(n) === p.a + p.d)); return s.length === 1 && s[0] === q.answer; }
        if (p.mode === 'dem') return q.answer === N.filter((n) => T(n) + U(n) === p.k).length;
        const ns = N.filter((n) => (p.sum ? T(n) + U(n) === p.k : Math.abs(T(n) - U(n)) === p.k)); return ns.length > 0 && q.answer === (p.mode === 'max' ? Math.max(...ns) : Math.min(...ns)); } },

    { id: 'x2x', name: 'Khoảng thời gian', req: ['m16'],
      gens: [(lv) => {
        const g24 = (t) => `${Math.floor(t / 60)} giờ${t % 60 ? ' 30 phút' : ''}`;
        const gB = (t) => { const h = Math.floor(t / 60), b = h <= 10 ? 'sáng' : h <= 12 ? 'trưa' : h <= 17 ? 'chiều' : 'tối'; return `${h > 12 ? h - 12 : h} giờ${t % 60 ? ' 30 phút' : ''} ${b}`; };
        const dur = (m) => (m < 60 ? '30 phút' : `${Math.floor(m / 60)} giờ${m % 60 ? ' 30 phút' : ''}`);
        const half = lv > 1, mixed = lv === 3, kind = lv === 1 ? 'a' : lv === 2 ? pick(['a', 'b']) : pick(['a', 'b', 'c']);
        let s, d; do { s = 60 * rnd(7, 19) + (half ? pick([0, 30]) : 0); d = half ? 30 * rnd(1, 6) : 60 * rnd(1, 3); } while (s + d > 21 * 60 + 30);
        const e = s + d, act = pick(['học bài', 'đá bóng', 'đọc truyện', 'tập đàn', 'vẽ tranh']), [A] = two();
        const fs = mixed ? gB : g24, fe = g24;
        if (kind === 'a') {
          const traps = [[dur(d + 30), 'Em đếm dư nửa giờ rồi. Đếm lại từng nửa giờ trên trục thời gian.'], [d > 30 ? dur(d - 30) : '1 giờ 30 phút', 'Em đếm thiếu rồi. Đếm lại từ mốc bắt đầu.']];
          if (mixed && Math.floor(s / 60) > 12) { const bad = Math.floor(e / 60) - (Math.floor(s / 60) - 12); traps.push([`${bad} giờ${(e - s) % 60 ? ' 30 phút' : ''}`, `${gB(s)} là ${g24(s)}. Đổi hai mốc về cùng một cách gọi rồi mới đếm.`]); }
          else traps.push([d % 60 ? '30 phút' : dur(d + 60), d % 60 ? 'Không chỉ nhìn phần phút. Kim ngắn cũng đã chạy qua các số.' : 'Em đếm dư một giờ.']);
          return mcw(`${A} bắt đầu ${act} lúc ${fs(s)} và xong lúc ${fe(e)}. ${A} ${act} trong bao lâu?`, dur(d), traps.filter((t) => t[0] !== dur(d)),
            { p: { kind, s, e }, explain: `${mixed ? `${gB(s)} là ${g24(s)}. ` : ''}Từ ${g24(s)} đến ${g24(e)} là ${dur(d)}.`, hints: [mixed ? 'Hai mốc giờ viết theo hai cách khác nhau. Đổi về cùng một cách trước.' : 'Đề cho giờ bắt đầu và giờ kết thúc.', `Đếm từng nửa giờ: ${g24(s)} → ${g24(s + 30)} → …`, `Từ ${g24(s)} đến ${g24(e)}: đếm xem được mấy giờ, mấy nửa giờ.`] });
        }
        const ansT = kind === 'b' ? e : s, known = kind === 'b' ? s : e;
        const traps = [[g24(ansT + 30), 'Em tính dư 30 phút rồi.'], [g24(ansT - 30), 'Em tính thiếu 30 phút rồi.'], [g24(kind === 'b' ? s - d : e + d), kind === 'b' ? 'Hỏi lúc xong thì phải đếm tiếp về sau, không đếm lùi.' : 'Hỏi lúc bắt đầu thì phải đếm lùi lại.']];
        return mcw(kind === 'b' ? `${A} bắt đầu ${act} lúc ${fs(s)}, ${act} trong ${dur(d)}. Hỏi ${A} xong lúc mấy giờ?` : `${A} ${act} xong lúc ${fe(e)}, đã ${act} trong ${dur(d)}. Hỏi ${A} bắt đầu lúc mấy giờ?`, g24(ansT), traps.filter((t) => t[0] !== g24(ansT) && !/^-|^0 giờ/.test(t[0])),
          { p: { kind, known, d }, explain: `${mixed && kind === 'b' ? `${gB(s)} là ${g24(s)}. ` : ''}${kind === 'b' ? `${g24(s)} thêm ${dur(d)} là ${g24(e)}.` : `${g24(e)} lùi lại ${dur(d)} là ${g24(s)}.`}`,
            hints: [kind === 'b' ? 'Biết giờ bắt đầu và thời gian làm. Đếm tiếp về sau.' : 'Biết giờ xong và thời gian làm. Đếm lùi lại.', `Mỗi bước là nửa giờ (30 phút). ${dur(d)} là ${d / 30} bước.`, `Từ ${g24(known)} ${kind === 'b' ? 'đếm tiếp' : 'đếm lùi'} ${d / 30} bước nửa giờ.`] });
      }],
      verify: (q) => { const p = q.p, g24 = (t) => `${Math.floor(t / 60)} giờ${t % 60 ? ' 30 phút' : ''}`, dur = (m) => (m < 60 ? '30 phút' : `${Math.floor(m / 60)} giờ${m % 60 ? ' 30 phút' : ''}`);
        if (p.kind === 'a') return optVal(q) === dur(p.e - p.s); let t = p.known; for (let i = 0; i < p.d; i++) t += p.kind === 'b' ? 1 : -1; return optVal(q) === g24(t); } }
  ];

  /* ============================== LỚP 3 (trong phạm vi 1 000, bảng nhân chia) ============================== */
  const L3 = [
    { id: 'x3a', name: 'Tìm x qua hai bước', req: ['c7', 'c3'],
      gens: [(lv) => {
        if (Math.random() < 0.5) {
          const a = rnd(2, 9), x = rnd(20, lv === 1 ? 60 : 200), b = rnd(2, x - 2), c = (x - b) * a;
          return numw(`Tìm x: (x − ${b}) × ${a} = ${c}`, x, [[c / a, `${c / a} mới là giá trị của (x − ${b}). Còn một bước nữa.`], [c / a - b, 'Đi ngược thì trừ đổi thành cộng.']],
            { p: { t: 1, a, b, c }, explain: `x − ${b} = ${c} : ${a} = ${c / a}, nên x = ${c / a} + ${b} = ${x}.`,
              hints: [ask(`(x − ${b}) nhân ${a} được ${c}`, 'x'), `Coi (x − ${b}) là một thừa số. Thừa số chưa biết = tích : thừa số kia.`, `x − ${b} = ${c} : ${a} = ${c / a}. Vậy x = ${c / a} + ${b} = ?`] });
        }
        const a = rnd(2, 9), q0 = rnd(10, lv === 1 ? 40 : 100), b = rnd(5, 200), x = q0 * a, c = q0 + b;
        return numw(`Tìm x: x : ${a} + ${b} = ${c}`, x, [[q0, `${q0} mới là giá trị của x : ${a}. Còn một bước nữa.`], [(c + b) * a, 'Đi ngược thì cộng đổi thành trừ.']],
          { p: { t: 2, a, b, c }, explain: `x : ${a} = ${c} − ${b} = ${q0}, nên x = ${q0} × ${a} = ${x}.`,
            hints: [ask(`x chia ${a} rồi cộng ${b} được ${c}`, 'x'), `Coi x : ${a} là một số hạng. Số hạng = tổng − số hạng kia.`, `x : ${a} = ${c} − ${b} = ${q0}. Vậy x = ${q0} × ${a} = ?`] });
      }],
      verify: (q) => { const p = q.p; for (let x = 0; x <= 2000; x++) { if (p.t === 1 && (x - p.b) * p.a === p.c) return x === q.answer; if (p.t === 2 && x % p.a === 0 && x / p.a + p.b === p.c) return x === q.answer; } return false; } },

    { id: 'x3b', name: 'Chia có dư: số dư lớn nhất', req: ['c12'],
      gens: [(lv) => {
        const d = rnd(3, 9), qt = rnd(lv === 1 ? 5 : 10, lv === 3 ? 99 : 30), ans = qt * d + d - 1;
        return numw(`Một phép chia cho ${d} có thương là ${qt} và số dư là số lớn nhất có thể. Tìm số bị chia.`, ans,
          [[qt * d, 'Đó là khi số dư bằng 0. Đề nói số dư lớn nhất.'], [qt * d + d, `Số dư phải bé hơn số chia ${d}.`]],
          { p: { d, qt }, explain: `Số dư lớn nhất bé hơn ${d} là ${d - 1}. Số bị chia = ${qt} × ${d} + ${d - 1} = ${ans}.`,
            hints: [ask(`chia cho ${d}, thương ${qt}, số dư lớn nhất`, 'số bị chia'), `Số dư luôn bé hơn số chia. Chia cho ${d} thì số dư lớn nhất là mấy?`, `Số bị chia = thương × số chia + số dư = ${qt} × ${d} + ${d - 1} = ?`] });
      }],
      verify: (q) => { let best = -1; for (let n = 0; n <= 1000; n++) if (Math.floor(n / q.p.d) === q.p.qt) best = n; return best === q.answer; } },

    { id: 'x3c', name: 'Cần ít nhất mấy xe', req: ['c12'],
      gens: [(lv) => {
        let n, k; do { k = rnd(4, 9); n = rnd(20, lv === 1 ? 50 : 90); } while (n % k === 0);
        const ans = Math.ceil(n / k), it = pick([['học sinh', 'xe', `chở được ${k} học sinh`], ['quyển sách', 'hộp', `đựng được ${k} quyển`], ['người', 'thuyền', `chở được ${k} người`]]);
        return numw(`Có ${n} ${it[0]}. Mỗi ${it[1]} ${it[2]}. Cần ít nhất bao nhiêu ${it[1]} để ${it[0] === 'quyển sách' ? 'đựng' : 'chở'} hết?`, ans,
          [[Math.floor(n / k), `Còn ${n % k} ${it[0]} chưa có chỗ. Cần thêm một ${it[1]} nữa.`]],
          { p: { n, k }, explain: `${n} : ${k} = ${Math.floor(n / k)} (dư ${n % k}). ${n % k} ${it[0]} còn lại cần thêm 1 ${it[1]}, nên cần ${ans} ${it[1]}.`,
            hints: [ask(`${n} ${it[0]}, mỗi ${it[1]} ${k}`, `số ${it[1]} ít nhất`), `${n} : ${k} = ${Math.floor(n / k)} dư ${n % k}. Phần dư có cần chỗ không?`, `${Math.floor(n / k)} ${it[1]} đầy, cộng thêm 1 ${it[1]} cho ${n % k} ${it[0]} còn lại = ?`] });
      }],
      verify: (q) => { for (let c = 1; c < 200; c++) if (c * q.p.k >= q.p.n) return c === q.answer; return false; } },

    { id: 'x3d', name: 'Trồng cây hai bên đầu đường', req: ['c13', 'c12'],
      gens: [(lv) => {
        const k = rnd(2, 9), gaps = rnd(lv === 1 ? 4 : 8, lv === 3 ? 40 : 20), L = k * gaps, both = lv !== 3 || Math.random() < 0.6;
        const ans = both ? gaps + 1 : gaps - 1;
        return numw(`Một con đường dài ${L} m. Người ta trồng cây ${both ? 'ở cả hai đầu đường' : 'nhưng không trồng ở hai đầu đường'}, hai cây liền nhau cách nhau ${k} m. Hỏi trồng được bao nhiêu cây?`, ans,
          [[gaps, `${L} : ${k} = ${gaps} là số khoảng cách, chưa phải số cây.`]],
          { p: { L, k, both }, explain: `Số khoảng cách: ${L} : ${k} = ${gaps}. ${both ? `Trồng cả hai đầu thì số cây nhiều hơn số khoảng 1: ${gaps} + 1 = ${ans}.` : `Không trồng hai đầu thì số cây ít hơn số khoảng 1: ${gaps} − 1 = ${ans}.`}`,
            hints: [ask(`đường dài ${L} m, cây cách nhau ${k} m${both ? ', trồng cả hai đầu' : ', không trồng hai đầu'}`, 'số cây'), dots(5, both ? [0, 1, 2, 3, 4] : [1, 2, 3], true) + `<br>Hình: 4 khoảng cách thì có ${both ? 5 : 3} cây.`, `Số khoảng = ${L} : ${k} = ${gaps}. Số cây = ${gaps} ${both ? '+' : '−'} 1 = ?`] });
      }],
      verify: (q) => { let c = 0; for (let x = 0; x <= q.p.L; x += q.p.k) if (q.p.both || (x !== 0 && x !== q.p.L)) c++; return c === q.answer; } },

    { id: 'x3e', name: 'Dãy cách đều có bao nhiêu số', req: ['c1'],
      gens: [(lv) => {
        const d = lv === 1 ? pick([2, 5, 10]) : rnd(2, 9), a = rnd(1, 20), n = rnd(8, lv === 3 ? 60 : 25), last = a + (n - 1) * d;
        return numw(`Dãy số ${a}, ${a + d}, ${a + 2 * d}, …, ${last} có bao nhiêu số?`, n, [[n - 1, `${(last - a)} : ${d} = ${n - 1} là số khoảng cách. Số các số nhiều hơn 1.`], [Math.floor(last / d), 'Em tính số khoảng cách từ số đầu đến số cuối rồi thêm 1 nhé.']],
          { p: { a, d, last }, digits: 3, explain: `Mỗi số hơn số trước ${d}. Từ ${a} đến ${last} có (${last} − ${a}) : ${d} = ${n - 1} khoảng, nên có ${n - 1} + 1 = ${n} số.`,
            hints: [ask(`dãy bắt đầu ${a}, mỗi lần thêm ${d}, kết thúc ${last}`, 'có bao nhiêu số'), 'Giống bài trồng cây cả hai đầu: số các số = số khoảng cách + 1.', `Số khoảng = (${last} − ${a}) : ${d} = ${n - 1}. Số các số = ${n - 1} + 1 = ?`] });
      }],
      verify: (q) => { let c = 0; for (let x = q.p.a; x <= q.p.last; x += q.p.d) c++; return c === q.answer; } },

    { id: 'x3f', name: 'Em nghĩ một số', req: ['c11', 'c13'],
      gens: [(lv) => {
        const k = rnd(2, 9), x = rnd(3, lv === 1 ? 12 : 40), b = rnd(2, 30), plus = Math.random() < 0.5, r = plus ? x * k + b : x * k - b;
        if (r <= 0) return L3[5].gens[0](lv);
        return numw(`Mai nghĩ một số. Gấp số đó lên ${k} lần rồi ${plus ? 'thêm' : 'bớt đi'} ${b} thì được ${r}. Mai đã nghĩ số nào?`, x,
          [[plus ? (r - b) : (r + b), 'Em mới đi ngược được một bước. Còn bước "gấp lên" nữa.'], [plus ? (r + b) / k : (r - b) / k, plus ? 'Đi ngược thì "thêm" đổi thành "bớt".' : 'Đi ngược thì "bớt" đổi thành "thêm".']].filter((t) => Number.isInteger(t[0])),
          { p: { k, b, plus, r }, explain: `Đi ngược: ${r} ${plus ? '−' : '+'} ${b} = ${x * k}, rồi ${x * k} : ${k} = ${x}.`,
            hints: [ask(`gấp lên ${k} lần, ${plus ? 'thêm' : 'bớt'} ${b}, được ${r}`, 'số Mai nghĩ'), `Làm ngược từ cuối: trước khi ${plus ? 'thêm' : 'bớt'} ${b} thì số đó là bao nhiêu?`, `${r} ${plus ? '−' : '+'} ${b} = ${x * k}. Rồi "gấp lên ${k} lần" đi ngược là chia ${k}: ${x * k} : ${k} = ?`] });
      }],
      verify: (q) => { const p = q.p; for (let x = 0; x <= 1000; x++) if ((p.plus ? x * p.k + p.b : x * p.k - p.b) === p.r) return x === q.answer; return false; } },

    { id: 'x3g', name: 'Lập số từ các chữ số', req: ['c1'],
      gens: [(lv) => {
        let ds; do { ds = shuffle(range(0, 9)).slice(0, 4); } while (!ds.some((d) => d % 2 === 0 && d !== 0) && lv === 3);
        const kind = pick(lv === 1 ? ['max', 'min'] : ['maxEven', 'minOdd', 'maxEven', 'min']);
        const all = []; for (const a of ds) for (const b of ds) for (const c of ds) if (a && a !== b && a !== c && b !== c) all.push(a * 100 + b * 10 + c);
        const pool = all.filter((n) => kind === 'maxEven' ? n % 2 === 0 : kind === 'minOdd' ? n % 2 === 1 : true);
        if (!pool.length) return L3[6].gens[0](lv);
        const ans = kind.startsWith('max') ? Math.max(...pool) : Math.min(...pool);
        const lbl = { max: 'lớn nhất', min: 'bé nhất', maxEven: 'chẵn lớn nhất', minOdd: 'lẻ bé nhất' }[kind];
        const plain = kind.startsWith('max') ? Math.max(...all) : Math.min(...all);
        return numw(`Từ bốn chữ số ${ds.join(', ')}, hãy lập số ${lbl} có ba chữ số khác nhau.`, ans,
          [[plain, kind === 'maxEven' ? 'Số đó lớn nhất nhưng chưa chắc là số chẵn. Số chẵn có chữ số cuối là 0, 2, 4, 6, 8.' : kind === 'minOdd' ? 'Số lẻ có chữ số cuối là 1, 3, 5, 7, 9.' : '']].concat(ds.includes(0) && kind.startsWith('min') ? [[Number(ds.slice().sort().filter((x, i) => i < 3).join('')), 'Chữ số 0 không đứng đầu được.']] : []).filter((t) => t[1]),
          { p: { ds, kind }, explain: `Số cần tìm là ${ans}.${ds.includes(0) ? ' Chữ số 0 không được đứng ở hàng trăm.' : ''}`,
            hints: [ask(`các chữ số ${ds.join(', ')}`, `số ${lbl} có ba chữ số khác nhau`), kind.startsWith('max') ? 'Muốn số lớn nhất thì chữ số lớn đặt ở hàng trăm trước.' : 'Muốn số bé nhất thì chữ số bé (khác 0) đặt ở hàng trăm trước.', kind === 'maxEven' ? 'Chọn chữ số hàng đơn vị là chữ số chẵn bé nhất có thể, rồi xếp hai chữ số lớn nhất còn lại vào hàng trăm, hàng chục.' : kind === 'minOdd' ? 'Chọn chữ số hàng đơn vị là số lẻ, rồi xếp hai chữ số bé nhất còn lại (hàng trăm khác 0).' : 'Xếp lần lượt hàng trăm, hàng chục, hàng đơn vị.'] });
      }],
      verify: (q) => { const { ds, kind } = q.p; let best = null; for (let n = 100; n <= 999; n++) { const s = String(n).split('').map(Number); if (new Set(s).size < 3 || !s.every((d) => ds.includes(d))) continue; if (kind === 'maxEven' && n % 2) continue; if (kind === 'minOdd' && n % 2 === 0) continue; if (best === null || (kind.startsWith('max') ? n > best : n < best)) best = n; } return best === q.answer; } },

    { id: 'x3h', name: 'Biểu thức nào có giá trị bằng', req: ['c16'],
      gens: [(lv) => {
        const a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 9);
        const E = [[`(${a} + ${b}) × ${c}`, (a + b) * c], [`${a} + ${b} × ${c}`, a + b * c], [`${a} × ${b} + ${c}`, a * b + c], [`${a} × (${b} + ${c})`, a * (b + c)]];
        const vals = E.map((e) => e[1]); const uniq = E.filter((e) => vals.filter((v) => v === e[1]).length === 1);
        if (uniq.length < 3) return L3[7].gens[0](lv);
        const right = lv === 1 ? uniq[0] : pick(uniq);
        return mcw(`Biểu thức nào có giá trị bằng ${right[1]}?`, right[0], E.filter((e) => e !== right).map((e) => [e[0], `Biểu thức này bằng ${e[1]}. Nhớ: nhân trước, cộng sau; có ngoặc thì tính trong ngoặc trước.`]),
          { p: { right: right[1] }, explain: `${right[0]} = ${right[1]}. Có ngoặc thì tính trong ngoặc trước; không có ngoặc thì nhân, chia trước, cộng, trừ sau.`,
            hints: [ask('bốn biểu thức', `biểu thức nào bằng ${right[1]}`), 'Quy tắc: trong ngoặc trước; không có ngoặc thì nhân, chia trước rồi mới cộng, trừ.', `Ví dụ ${E[1][0]}: tính ${b} × ${c} = ${b * c} trước, rồi cộng ${a}. Làm tương tự với từng biểu thức.`] });
      }],
      verify: (q) => { const ex = optVal(q).replace(/×/g, '*'); return Function('"use strict";return (' + ex + ')')() === q.p.right; } },
    { id: 'x3i', name: 'Đếm hình vuông', req: ['c10'],
      gens: [(lv) => {
        const [r, c] = lv === 1 ? [2, 2] : lv === 2 ? pick([[2, 3], [3, 2]]) : pick([[3, 3], [3, 4]]), ans = countRect(r, c, true);
        return numw('Hình bên có tất cả bao nhiêu hình vuông?', ans, [[r * c, 'Em mới đếm hình vuông nhỏ. Bốn ô nhỏ ghép lại cũng thành hình vuông lớn hơn.'], [r * c + 1, 'Em đếm lại theo cỡ: hình 1 ô, hình 2 × 2 ô, hình 3 × 3 ô.']],
          { visual: gridSvg(r, c, `Lưới ${r} hàng ${c} cột ô vuông`), p: { r, c }, explain: `Hình vuông 1 ô: ${r * c}. Hình vuông 2 × 2 ô: ${(r - 1) * (c - 1)}.${r > 2 ? ` Hình vuông 3 × 3 ô: ${(r - 2) * (c - 2)}.` : ''} Cộng lại được ${ans} hình vuông.`,
            hints: ['Đếm theo từng cỡ hình vuông, từ nhỏ đến lớn.', `Hình vuông nhỏ (1 ô): ${r} × ${c} = ${r * c}. Hình vuông 2 × 2 ô thì có mấy cách đặt?`, `${r * c} + ${(r - 1) * (c - 1)}${r > 2 ? ` + ${(r - 2) * (c - 2)}` : ''} = ?`] });
      }],
      verify: (q) => { let n = 0; for (let k = 1; k <= Math.min(q.p.r, q.p.c); k++) n += (q.p.r - k + 1) * (q.p.c - k + 1); return n === q.answer; } },

    /* ---- Bổ sung 2026-12-11 theo đề cuối học kì 1 thật (bộ Kết nối tri thức) và báo cáo "Nâng cao Toán 3 theo đề thật". Câu tự soạn. ---- */
    { id: 'x3j', name: 'Gấp lên, giảm đi rồi tính cả hai', req: ['c11', 'c12'],
      gens: [(lv) => {
        const [A, B] = pick([['An', 'Bình'], ['Lan', 'Minh'], ['Hoa', 'Mai']]), it = pick(['viên bi', 'bông hoa', 'con tem']);
        const up = Math.random() < 0.5, ak = lv === 1 ? 'one' : lv === 2 ? 'sum' : 'diff';
        let a, k, o;
        do { k = rnd(2, lv === 1 ? 5 : 9); a = up ? rnd(lv === 3 ? 100 : 12, lv === 1 ? 50 : lv === 2 ? 99 : 300) : k * rnd(lv === 1 ? 3 : 6, lv === 3 ? 120 : 30); o = up ? a * k : a / k; }
        while ((up ? a + o : a) > 999 || a < 10 || (ak !== 'one' && lv === 3 && a < 100));
        const ans = ak === 'one' ? o : ak === 'sum' ? a + o : Math.abs(a - o);
        const rel = up ? pick([`gấp ${k} lần số ${it} của ${A}`, `bằng số ${it} của ${A} gấp lên ${k} lần`]) : pick([`ít hơn số ${it} của ${A} ${k} lần`, `bằng số ${it} của ${A} giảm đi ${k} lần`]);
        const qs = `${A} có ${a} ${it}. Số ${it} của ${B} ${rel}. Hỏi ${ak === 'one' ? `${B} có bao nhiêu ${it}?` : ak === 'sum' ? `cả hai bạn có bao nhiêu ${it}?` : `${up ? B : A} có nhiều hơn ${up ? A : B} bao nhiêu ${it}?`}`;
        const traps = [[up ? a + k : a - k, up ? `Gấp ${k} lần là nhân với ${k}, không phải thêm ${k}.` : `Ít hơn ${k} lần (giảm đi ${k} lần) là chia cho ${k}, không phải bớt ${k}.`]];
        if (ak !== 'one') traps.push([o, `Đó mới là số ${it} của ${B}. Đề hỏi ${ak === 'sum' ? 'cả hai bạn' : 'nhiều hơn bao nhiêu'}, còn một bước nữa.`]);
        if (ak === 'sum') traps.push([up ? a + k + a : a + a - k, `Gấp hay giảm ${k} lần là nhân hay chia, không phải cộng trừ ${k}.`]);
        if (ak === 'diff') traps.push([a + o, 'Đề hỏi nhiều hơn bao nhiêu, nên dùng phép trừ.']);
        const s1 = up ? `${a} × ${k} = ${o}` : `${a} : ${k} = ${o}`;
        return numw(qs, ans, traps, { p: { a, k, up, ak }, explain: `Số ${it} của ${B}: ${s1}.${ak === 'sum' ? ` Cả hai bạn: ${a} + ${o} = ${ans}.` : ak === 'diff' ? ` Hơn kém: ${Math.max(a, o)} − ${Math.min(a, o)} = ${ans}.` : ''}`,
          hints: [ask(`${A} có ${a} ${it}, số của ${B} ${up ? 'gấp' : 'ít hơn'} ${k} lần`, ak === 'one' ? `số ${it} của ${B}` : ak === 'sum' ? 'cả hai bạn' : 'hơn kém bao nhiêu'),
            `Bước 1: tìm số ${it} của ${B} bằng phép ${up ? 'nhân' : 'chia'} với ${k}.${ak === 'one' ? '' : ` Bước 2: ${ak === 'sum' ? 'cộng' : 'trừ'} với số của ${A}.`}`,
            ak === 'one' ? `${up ? `${a} × ${k}` : `${a} : ${k}`} = ?` : `${s1}. ${ak === 'sum' ? `${a} + ${o}` : `${Math.max(a, o)} − ${Math.min(a, o)}`} = ?`] });
      }],
      verify: (q) => { const { a, k, up, ak } = q.p; const o = up ? a * k : a / k; return q.answer === (ak === 'one' ? o : ak === 'sum' ? a + o : Math.abs(a - o)); } },

    { id: 'x3k', name: 'Bao, hộp: nhân rồi cộng, trừ', req: ['c13', 'c15'],
      gens: [(lv) => {
        const t = lv === 1 ? 2 : lv === 2 ? pick([1, 2]) : pick([3, 4]);
        let a, b, c, n, ans, q, traps, ex, h3;
        if (t === 4) {
          let p, qq, N; do { p = rnd(2, 9); qq = rnd(2, 9); N = p * qq * rnd(3, 30); } while (N > 999 || N < 100);
          const it = pick([['cái kẹo', 'gói', 'hộp'], ['cái bánh', 'túi', 'thùng'], ['bút chì', 'hộp', 'thùng']]);
          ans = N / p / qq;
          return numw(`Có ${N} ${it[0]}. Cứ ${p} ${it[0]} xếp vào một ${it[1]}, cứ ${qq} ${it[1]} xếp vào một ${it[2]}. Hỏi xếp được bao nhiêu ${it[2]}?`, ans, [[N / p, `Đó mới là số ${it[1]}. Đề hỏi số ${it[2]}.`], [N / (p + qq), `Mỗi ${it[2]} có ${qq} ${it[1]} × ${p} ${it[0]}, không phải ${p} + ${qq}.`]].filter((x) => Number.isInteger(x[0])),
            { p: { t, N, p, qq }, explain: `Số ${it[1]}: ${N} : ${p} = ${N / p}. Số ${it[2]}: ${N / p} : ${qq} = ${ans}.`,
              hints: [ask(`${N} ${it[0]}, mỗi ${it[1]} ${p} cái, mỗi ${it[2]} ${qq} ${it[1]}`, `số ${it[2]}`), `Đổi ${it[0]} ra ${it[1]} trước, rồi đổi ${it[1]} ra ${it[2]}.`, `${N} : ${p} = ${N / p}. ${N / p} : ${qq} = ?`] });
        }
        do { n = rnd(2, lv === 1 ? 5 : 9); b = rnd(lv === 1 ? 6 : 12, lv === 1 ? 20 : 95); a = rnd(15, 60); c = rnd(lv === 3 ? 300 : 50, lv === 3 ? 950 : 400); }
        while (n === a || n === b || n * b > 999 || (t === 1 && n * a + b > 999) || (t === 2 && c + n * b > 999) || (t === 3 && c <= n * b));
        const u = pick(['kg', 'l']), g = u === 'kg' ? pick(['gạo', 'đường', 'muối']) : pick(['dầu', 'nước mắm', 'sữa']);
        if (t === 1) {
          const [X, Y] = u === 'kg' ? pick([['bao gạo', 'bao ngô'], ['thùng táo', 'thùng cam']]) : pick([['can dầu', 'can nước'], ['thùng sữa', 'thùng nước']]);
          ans = n * b + a; q = `Mỗi ${X} có ${b} ${u}, mỗi ${Y} có ${a} ${u}. Hỏi ${n} ${X} và 1 ${Y} có tất cả bao nhiêu ${u}?`;
          traps = [[(a + b) * n, `Chỉ có ${n} ${X}, còn ${Y} chỉ có 1.`], [a + b, `Có ${n} ${X}, không phải 1. Tìm số ${u} của ${n} ${X} trước.`]];
          ex = `${n} ${X}: ${n} × ${b} = ${n * b} ${u}. Cả thảy: ${n * b} + ${a} = ${ans} ${u}.`; h3 = `${n} × ${b} = ${n * b}. ${n * b} + ${a} = ?`;
        } else {
          const plus = t === 2;
          ans = plus ? c + n * b : c - n * b;
          q = `Cửa hàng có ${c} ${u} ${g}. Cửa hàng ${plus ? 'nhập thêm' : 'đã bán'} ${n} ${u === 'kg' ? 'bao' : 'can'}, mỗi ${u === 'kg' ? 'bao' : 'can'} ${b} ${u}. Hỏi cửa hàng ${plus ? 'có tất cả' : 'còn lại'} bao nhiêu ${u} ${g}?`;
          traps = [[plus ? c + b : c - b, `Có ${n} ${u === 'kg' ? 'bao' : 'can'}, không phải 1. Tìm số ${u} của ${n} ${u === 'kg' ? 'bao' : 'can'} trước.`], [plus ? c + n : c - n, `${n} là số ${u === 'kg' ? 'bao' : 'can'}, không phải số ${u}.`]];
          if (!plus) traps.push([c + n * b, 'Đã bán thì số còn lại ít đi, nên dùng phép trừ.']);
          ex = `${n} ${u === 'kg' ? 'bao' : 'can'}: ${n} × ${b} = ${n * b} ${u}. ${plus ? `${c} + ${n * b}` : `${c} − ${n * b}`} = ${ans} ${u}.`; h3 = `${n} × ${b} = ${n * b}. ${c} ${plus ? '+' : '−'} ${n * b} = ?`;
        }
        return numw(q, ans, traps, { p: { t, a, b, c, n }, explain: ex,
          hints: [ask('số bao (can) và số ' + u + ' mỗi bao (can)', t === 3 ? 'số còn lại' : 'tất cả bao nhiêu'), 'Tìm số ' + u + ' của nhiều bao (can) trước, bằng phép nhân. Sau đó mới cộng hoặc trừ.', h3] });
      }],
      verify: (q) => { const p = q.p; return q.answer === (p.t === 4 ? p.N / p.p / p.qq : p.t === 1 ? p.n * p.b + p.a : p.t === 2 ? p.c + p.n * p.b : p.c - p.n * p.b); } },

    { id: 'x3l', name: 'Một phần mấy trong bài toán', req: ['c8'],
      gens: [(lv) => {
        const t = lv === 1 ? 1 : lv === 2 ? 2 : pick([3, 4]), n = rnd(2, 9);
        if (t === 4) {
          let p; do { p = n * rnd(2, 20); } while (p * n > 999);
          const [X, Y] = pick([['con gà', 'con vịt'], ['cây cam', 'cây chanh'], ['bạn nam', 'bạn trong trường'], ['quả táo', 'quả lê']]);
          return numw(`Có ${p} ${X}. Số ${X} bằng 1/${n} số ${Y}. Hỏi có bao nhiêu ${Y}?`, p * n, [[p / n, `${X[0].toUpperCase() + X.slice(1)} chỉ là 1 phần. ${Y[0].toUpperCase() + Y.slice(1)} có ${n} phần như thế, nên phải nhân.`], [p + n, `1/${n} nghĩa là chia thành ${n} phần bằng nhau, không phải cộng ${n}.`]],
            { p: { t, p, n }, explain: `Số ${Y} gồm ${n} phần, mỗi phần bằng số ${X} (${p}). ${p} × ${n} = ${p * n}.`,
              hints: [ask(`${p} ${X}, bằng 1/${n} số ${Y}`, `số ${Y}`), `Chia số ${Y} thành ${n} phần bằng nhau thì 1 phần là ${p}. Vậy ${n} phần là bao nhiêu?`, `${p} × ${n} = ?`] });
        }
        let a; do { a = n * rnd(lv === 1 ? 2 : 6, lv === 1 ? 10 : 110); } while (a > 999 || (lv > 1 && a < 30));
        const it = pick([['l', 'mật ong', 'Thùng'], ['kg', 'gạo', 'Cửa hàng'], ['quả', 'trứng', 'Bác Tư'], ['m', 'vải', 'Cửa hàng']]);
        const part = a / n, rest = a - part;
        const q = t === 1 ? `${it[2]} có ${a} ${it[0]} ${it[1]}, đã ${it[0] === 'l' ? 'lấy ra' : 'bán'} 1/${n} số đó. Hỏi đã ${it[0] === 'l' ? 'lấy ra' : 'bán'} bao nhiêu ${it[0]} ${it[1]}?`
          : t === 2 ? `${it[2]} có ${a} ${it[0]} ${it[1]}, đã ${it[0] === 'l' ? 'lấy ra' : 'bán'} 1/${n} số đó. Hỏi còn lại bao nhiêu ${it[0]} ${it[1]}?`
            : `${it[2]} có ${a} ${it[0]} ${it[1]}. Sau khi ${it[0] === 'l' ? 'lấy ra một ít' : 'bán một ít'} thì còn lại 1/${n} số đó. Hỏi đã ${it[0] === 'l' ? 'lấy ra' : 'bán'} bao nhiêu ${it[0]} ${it[1]}?`;
        const ans = t === 1 ? part : rest;
        const traps = t === 1 ? [[a - part, 'Đề hỏi phần đã lấy đi (1 phần), không hỏi phần còn lại.'], [a - n, `1/${n} là chia cho ${n}, không phải bớt ${n}.`]] : [[part, `Đó mới là 1 phần. Đề hỏi ${t === 2 ? 'phần còn lại' : 'phần đã lấy đi'}, cần thêm phép trừ.`], [a - n, `1/${n} là chia cho ${n}, không phải bớt ${n}.`]];
        return numw(q, ans, traps, { p: { t, a, n }, explain: `1/${n} của ${a} là ${a} : ${n} = ${part}.${t === 1 ? '' : ` ${t === 2 ? 'Còn lại' : 'Đã lấy đi'}: ${a} − ${part} = ${rest}.`}`,
          hints: [ask(`${a} ${it[0]}, ${t === 3 ? 'còn lại' : 'lấy đi'} 1/${n}`, t === 2 ? 'phần còn lại' : 'phần đã lấy đi'), `Chia ${a} thành ${n} phần bằng nhau. ${t === 3 ? 'Phần còn lại là 1 phần, phần đã lấy đi là các phần kia.' : 'Phần đã lấy đi là 1 phần.'}`, t === 1 ? `${a} : ${n} = ?` : `${a} : ${n} = ${part}. ${a} − ${part} = ?`] });
      }],
      verify: (q) => { const p = q.p; if (p.t === 4) return q.answer === p.p * p.n; let one = 0; while (one * p.n < p.a) one++; return q.answer === (p.t === 1 ? one : p.a - one); } },

    { id: 'x3m', name: 'Thứ tự tính trong biểu thức', req: ['c16'],
      gens: [(lv) => {
        const t = lv === 1 ? 1 : lv === 2 ? pick([1, 2]) : pick([3, 4, 5]);
        if (t === 4) {
          let a, b, c, big, V, best;
          do { a = rnd(2, 9); b = rnd(2, 12); c = rnd(2, 9); big = Math.random() < 0.5;
            V = [['+', b + c], ['−', b - c], ['×', b * c], [':', b % c === 0 ? b / c : null]].filter((v) => v[1] !== null && v[1] >= 0);
            const ext = big ? Math.max(...V.map((v) => v[1])) : Math.min(...V.map((v) => v[1]));
            best = V.filter((v) => v[1] === ext);
          } while (best.length !== 1 || V.length < 3 || b === c);
          return mcw(`Điền dấu (+, −, ×, :) vào ô trống để biểu thức ${a} × (${b} ☐ ${c}) có giá trị ${big ? 'lớn nhất' : 'bé nhất'}.`, best[0][0], V.filter((v) => v !== best[0]).map((v) => [v[0], `Với dấu ${v[0]}, biểu thức bằng ${a * v[1]}. So với các dấu khác thì chưa ${big ? 'lớn nhất' : 'bé nhất'}.`]),
            { p: { a, b, c, big }, keepOrder: V.map((v) => v[0]), explain: V.map((v) => `${a} × (${b} ${v[0]} ${c}) = ${a * v[1]}`).join('; ') + `. Dấu ${best[0][0]} cho giá trị ${big ? 'lớn nhất' : 'bé nhất'}.`,
              hints: [ask(`biểu thức ${a} × (${b} ☐ ${c})`, `dấu làm biểu thức ${big ? 'lớn nhất' : 'bé nhất'}`), `Vì đều nhân với ${a}, em chỉ cần so sánh giá trị trong ngoặc với từng dấu.`, `${b} + ${c} = ${b + c}; ${b} − ${c} = ${b - c}; ${b} × ${c} = ${b * c}${b % c === 0 ? `; ${b} : ${c} = ${b / c}` : ''}. Số nào ${big ? 'lớn nhất' : 'bé nhất'}?`] });
        }
        if (t === 3) {
          let c, d, e, a, b; do { a = rnd(23, 480); b = rnd(17, 480); c = rnd(2, 9); d = rnd(2, 9); e = c * d; } while (a + b > 999);
          const form = pick([`(${a} + ${b}) × (${e} − ${c} × ${d})`, `(${e} − ${c} × ${d}) × (${a} + ${b})`, `(${a} + ${b}) × (${e} : ${c} − ${d})`]);
          return numw(`Tính nhanh: ${form}`, 0, [[a + b, 'Ngoặc thứ hai bằng 0. Số nào nhân với 0 cũng bằng 0.']],
            { p: { ex: form }, explain: `${e} − ${c} × ${d} = ${e} − ${e} = 0 (hoặc ${e} : ${c} − ${d} = 0). Số nào nhân với 0 cũng bằng 0.`,
              hints: ['Đừng vội tính ngoặc có số lớn. Nhìn ngoặc còn lại trước.', `Trong ngoặc nhỏ, tính nhân hoặc chia trước: ${c} × ${d} = ${e}.`, 'Ngoặc nhỏ bằng 0. Một số nhân với 0 thì bằng mấy?'] });
        }
        let ex, ans, wrong, wmsg;
        for (;;) {
          const x = rnd(lv === 1 ? 10 : 100, lv === 1 ? 90 : 900), y = rnd(lv === 1 ? 2 : 12, lv === 1 ? 9 : 99), k = rnd(2, 9), f = t === 1 ? pick(['+x', '-x', '+:', '-:']) : t === 2 ? pick(['(+):', '-(-)', '(-)x']) : pick(['h']);
          if (t === 5 || f === 'h') break;
          if (f === '+x') { ex = `${x} + ${y} × ${k}`; ans = x + y * k; wrong = (x + y) * k; wmsg = 'Nhân trước, cộng sau.'; }
          else if (f === '-x') { ex = `${x} − ${y} × ${k}`; ans = x - y * k; wrong = (x - y) * k; wmsg = 'Nhân trước, trừ sau.'; }
          else if (f === '+:') { if (y * k > 999) continue; ex = `${x} + ${y * k} : ${k}`; ans = x + y; wrong = (x + y * k) / k; wmsg = 'Chia trước, cộng sau.'; }
          else if (f === '-:') { if (y * k > 999) continue; ex = `${x} − ${y * k} : ${k}`; ans = x - y; wrong = (x - y * k) / k; wmsg = 'Chia trước, trừ sau.'; }
          else if (f === '(+):') { const s = k * rnd(10, 111); const a2 = rnd(5, s - 5); ex = `(${a2} + ${s - a2}) : ${k}`; ans = s / k; wrong = a2 + (s - a2) / k; wmsg = 'Có ngoặc thì tính trong ngoặc trước.'; if (s > 999) continue; }
          else if (f === '-(-)') { const z = rnd(5, y - 1 > 5 ? y - 1 : 6); ex = `${x} − (${y} − ${z})`; ans = x - (y - z); wrong = x - y - z; wmsg = 'Có ngoặc thì tính trong ngoặc trước.'; if (z >= y) continue; }
          else { const z = rnd(2, 40); ex = `(${y + z} − ${z}) × ${k}`; ans = y * k; wrong = y + z - z * k; wmsg = 'Có ngoặc thì tính trong ngoặc trước.'; }
          if (ans >= 0 && ans <= 999 && Number.isInteger(ans) && wrong !== ans) break;
        }
        if (t === 5 || ex === undefined) {
          let x, k, y, R; do { x = rnd(101, 330); k = rnd(2, 4); y = rnd(11, 199); R = x * k + y; } while (R > 999 || R < 100);
          const d = Math.floor(R / 100);
          return numw(`Chữ số hàng trăm của kết quả phép tính ${x} × ${k} + ${y} là bao nhiêu?`, d, [[Math.floor((x * (k + y)) / 100) % 10, 'Nhân trước, cộng sau.'], [Math.floor(x / 100), 'Phải tính xong cả biểu thức rồi mới xem chữ số hàng trăm.']],
            { p: { ex: `${x} × ${k} + ${y}`, dig: true }, explain: `${x} × ${k} = ${x * k}; ${x * k} + ${y} = ${R}. Chữ số hàng trăm là ${d}.`,
              hints: [ask(`biểu thức ${x} × ${k} + ${y}`, 'chữ số hàng trăm của kết quả (một chữ số)'), 'Tính phép nhân trước, rồi cộng.', `${x} × ${k} = ${x * k}. ${x * k} + ${y} = ${R}. Chữ số hàng trăm của ${R} là?`] });
        }
        const v = wrong >= 0 && Number.isInteger(wrong) && wrong <= 999 ? [[wrong, wmsg + ' Em vừa tính từ trái sang phải.']] : [];
        return numw(`Tính giá trị của biểu thức: ${ex}`, ans, v, { p: { ex }, explain: `${ex} = ${ans}. ${wmsg}`,
          hints: [ask(`biểu thức ${ex}`, 'giá trị biểu thức'), 'Thứ tự: trong ngoặc trước; rồi nhân, chia; cuối cùng cộng, trừ.', `${wmsg} Tính phần đó trước, rồi làm phép còn lại.`] });
      }],
      verify: (q) => { const p = q.p; if ('big' in p) { const s = optVal(q); const v = { '+': p.b + p.c, '−': p.b - p.c, '×': p.b * p.c, ':': p.b / p.c }; const all = Object.entries(v).filter(([, x]) => Number.isInteger(x) && x >= 0).map((e) => e[1]); return v[s] === (p.big ? Math.max(...all) : Math.min(...all)); }
        const val = Function('"use strict";return (' + p.ex.replace(/×/g, '*').replace(/:/g, '/').replace(/−/g, '-') + ')')(); return p.dig ? q.answer === Math.floor(val / 100) % 10 : q.answer === val; } },

    { id: 'x3n', name: 'Tìm x, vế phải là phép tính', req: ['c3', 'c7'],
      gens: [(lv) => {
        const t = lv === 1 ? pick(['x+a', 'xk']) : lv === 2 ? pick(['x-a', 'xk', 'x:k']) : pick(['a-x', 'a:x']);
        let x, a, E;
        for (;;) {
          if (t === 'x+a') { x = rnd(10, 90); a = rnd(5, 99 - x); E = x + a; }
          else if (t === 'x-a') { a = rnd(20, 400); x = rnd(a + 10, 999); E = x - a; }
          else if (t === 'a-x') { a = rnd(150, 999); x = rnd(10, a - 10); E = a - x; }
          else if (t === 'xk') { a = rnd(2, 9); x = rnd(lv === 1 ? 2 : 12, lv === 1 ? 10 : Math.floor(999 / a)); E = x * a; }
          else if (t === 'x:k') { a = rnd(2, 9); E = rnd(12, Math.floor(999 / a)); x = E * a; }
          else { x = rnd(2, 9); E = rnd(12, Math.floor(999 / x)); a = E * x; }
          if (E >= 2 && E <= 999 && x <= 999 && (t !== 'x+a' || a >= 5)) break;
        }
        let rhs = String(E);
        if (lv > 1) { const opts = []; if (E > 12) { const p1 = rnd(5, E - 5); opts.push(`${p1} + ${E - p1}`); } if (E < 900) { const k = rnd(5, 999 - E > 99 ? 99 : 999 - E); opts.push(`${E + k} − ${k}`); } for (let k = 2; k <= 9; k++) if (E % k === 0 && E / k >= 2) opts.push(`${k} × ${E / k}`); for (let k = 2; k <= 9; k++) if (E * k <= 999) { opts.push(`${E * k} : ${k}`); break; } rhs = pick(opts); }
        const L = { 'x+a': `x + ${a}`, 'x-a': `x − ${a}`, 'a-x': `${a} − x`, xk: Math.random() < 0.5 ? `x × ${a}` : `${a} × x`, 'x:k': `x : ${a}`, 'a:x': `${a} : x` }[t];
        const R = { 'x+a': 'Số hạng = tổng − số hạng kia', 'x-a': 'Số bị trừ = hiệu + số trừ', 'a-x': 'Số trừ = số bị trừ − hiệu', xk: 'Thừa số = tích : thừa số kia', 'x:k': 'Số bị chia = thương × số chia', 'a:x': 'Số chia = số bị chia : thương' }[t];
        const op = { 'x+a': `${E} − ${a}`, 'x-a': `${E} + ${a}`, 'a-x': `${a} − ${E}`, xk: `${E} : ${a}`, 'x:k': `${E} × ${a}`, 'a:x': `${a} : ${E}` }[t];
        const traps = [];
        if (rhs !== String(E)) traps.push([E, 'Đó mới là giá trị vế phải. Bây giờ mới tìm x.']);
        if (t === 'a-x') traps.push([a + E, `x đứng sau dấu trừ là số trừ. ${R}.`]);
        if (t === 'x-a') traps.push([E > a ? E - a : a - E, `x là số bị trừ. ${R}.`]);
        if (t === 'x:k' && E % a === 0) traps.push([E / a, `x là số bị chia. ${R}.`]);
        if (t === 'x+a') traps.push([E + a, `x là số hạng. ${R}.`]);
        if (t === 'a:x') traps.push([a - E, `x là số chia. ${R}.`]);
        return numw(`Tìm x, biết: ${L} = ${rhs}`, x, traps, { p: { t, a, rhs, L }, explain: `${rhs !== String(E) ? `${rhs} = ${E}. ` : ''}${L} = ${E}. ${R}: x = ${op} = ${x}.`,
          hints: [rhs !== String(E) ? `Vế phải có phép tính. Tính ${rhs} ra một số trước.` : ask(`${L} = ${E}`, 'x'), `${L} = ${E}. x là ${R.split(' =')[0].toLowerCase()}. ${R}.`, `x = ${op} = ?. Thử lại bằng cách thay x vào.`] });
      }],
      verify: (q) => { const p = q.p, ev = (s) => Function('"use strict";return (' + s.replace(/×/g, '*').replace(/:/g, '/').replace(/−/g, '-') + ')')(); const E = ev(p.rhs); let sol = []; for (let x = 0; x <= 999; x++) if (ev(p.L.replace('x', String(x))) === E) sol.push(x); return sol.length === 1 && sol[0] === q.answer; } },

    { id: 'x3o', name: 'Chia có dư trong bài toán', req: ['c12'],
      gens: [(lv) => {
        const t = lv === 1 ? pick(['nhieu', 'thua']) : lv === 2 ? pick(['nhieu', 'thua', 'lo']) : pick(['sbc', 'sc', 'lo']);
        if (t === 'sc') { const r = rnd(1, 8); return numw(`Trong một phép chia, số dư lớn nhất có thể là ${r}. Hỏi số chia là bao nhiêu?`, r + 1, [[r, 'Số dư luôn bé hơn số chia, nên số chia không thể bằng số dư.'], [r - 1 > 0 ? r - 1 : 99, `Số dư lớn nhất kém số chia 1 đơn vị.`]].filter((x) => x[0] !== 99),
          { p: { t, r }, explain: `Số dư lớn nhất kém số chia 1 đơn vị, nên số chia là ${r} + 1 = ${r + 1}.`, hints: [ask(`số dư lớn nhất là ${r}`, 'số chia'), 'Chia cho 5 thì số dư có thể là 0, 1, 2, 3, 4. Số dư lớn nhất kém số chia mấy?', `${r} + 1 = ?`] }); }
        let b, qt, r, a;
        do { b = rnd(2, lv === 1 ? 5 : 9); qt = rnd(lv === 1 ? 4 : 8, lv === 1 ? 19 : 110); r = rnd(1, b - 1); a = qt * b + r; } while (a > (lv === 1 ? 99 : 999) || (lv > 1 && t !== 'lo' && a < 100));
        if (t === 'lo' || t === 'sbc') {
          const qs = t === 'lo' ? `Mẹ cắm hoa vào ${qt} lọ, mỗi lọ ${b} bông thì còn thừa ${r} bông. Hỏi mẹ có bao nhiêu bông hoa?` : `Một phép chia có số chia là ${b}, thương là ${qt}, số dư là ${r}. Tìm số bị chia.`;
          return numw(qs, a, [[qt * b, 'Em quên cộng số dư (số bông thừa).'], [qt * b - r, 'Số dư (phần thừa) phải cộng thêm, không trừ đi.'], [qt + b + r, 'Số bị chia = thương × số chia + số dư.']],
            { p: { t, b, qt, r }, explain: `${qt} × ${b} = ${qt * b}; ${qt * b} + ${r} = ${a}.`, hints: [ask(t === 'lo' ? `${qt} lọ, mỗi lọ ${b} bông, thừa ${r} bông` : `số chia ${b}, thương ${qt}, số dư ${r}`, t === 'lo' ? 'số bông hoa' : 'số bị chia'), 'Số bị chia = thương × số chia + số dư.', `${qt} × ${b} = ${qt * b}. ${qt * b} + ${r} = ?`] });
        }
        const it = pick([['m vải', 'bộ quần áo', 'may', 'mét vải'], ['quả cam', 'túi', 'xếp', 'quả cam'], ['cái bánh', 'hộp', 'xếp', 'cái bánh']]);
        const per = it[0] === 'm vải' ? `mỗi bộ may hết ${b} m` : `mỗi ${it[1]} ${b} ${it[0].split(' ')[0]}`;
        const ans = t === 'nhieu' ? qt : r;
        const qs = `Có ${a} ${it[0]}, ${per}. Hỏi ${t === 'nhieu' ? `${it[2]} được nhiều nhất bao nhiêu ${it[1]}?` : `${it[2]} được nhiều ${it[1]} nhất thì còn thừa bao nhiêu ${it[3]}?`}`;
        const traps = t === 'nhieu' ? [[qt + 1, `${it[1][0].toUpperCase() + it[1].slice(1)} cuối không đủ ${it[3]} nên không ${it[2]} được. Phần thừa chính là số dư.`], [r, 'Đó là số dư (phần thừa). Đề hỏi thương.']] : [[qt, 'Đó là thương (số ' + it[1] + '). Đề hỏi phần còn thừa (số dư).'], [b - r, 'Đó là số còn thiếu để đủ thêm một ' + it[1] + '. Đề hỏi phần thừa.']];
        return numw(qs, ans, traps, { p: { t, a, b }, explain: `${a} : ${b} = ${qt} (dư ${r}). ${t === 'nhieu' ? `${it[2][0].toUpperCase() + it[2].slice(1)} được nhiều nhất ${qt} ${it[1]}.` : `Còn thừa ${r} ${it[3]}.`}`,
          hints: [ask(`${a} ${it[0]}, mỗi ${it[1]} ${b}`, t === 'nhieu' ? `số ${it[1]} nhiều nhất` : 'phần còn thừa'), `Làm phép chia ${a} : ${b}. Thương là số ${it[1]} đủ, số dư là phần thừa.`, `${a} : ${b} = ? (dư ?). ${t === 'nhieu' ? 'Lấy thương.' : 'Lấy số dư.'}`] });
      }],
      verify: (q) => { const p = q.p; if (p.t === 'sc') { for (let d = 2; d < 20; d++) if (d - 1 === p.r) return q.answer === d; return false; } if (p.t === 'lo' || p.t === 'sbc') return q.answer === p.qt * p.b + p.r; let n = 0; while ((n + 1) * p.b <= p.a) n++; return q.answer === (p.t === 'nhieu' ? n : p.a - n * p.b); } },

    { id: 'x3p', name: 'Đổi đơn vị đo rồi tính, so sánh', req: ['c14'],
      gens: [(lv) => {
        const t = lv === 1 ? pick(['cmmm', 'mcm']) : lv === 2 ? pick(['mmcm', 'dua']) : pick(['ss', 'chai']);
        if (t === 'cmmm') { const c = rnd(1, 60), m = rnd(1, 9); return numw(`${c} cm ${m} mm = … mm`, c * 10 + m, [[c * 100 + m, '1 cm = 10 mm, không phải 100 mm.'], [c + m, 'Phải đổi cm ra mm trước rồi mới cộng.']], { p: { t, ex: `${c}*10+${m}` }, explain: `${c} cm = ${c * 10} mm. ${c * 10} + ${m} = ${c * 10 + m} mm.`, hints: [ask(`${c} cm ${m} mm`, 'bao nhiêu mi-li-mét'), '1 cm = 10 mm.', `${c} × 10 + ${m} = ?`] }); }
        if (t === 'mcm') { const x = rnd(1, 9), y = rnd(1, 99); return numw(`${x} m ${y} cm = … cm`, x * 100 + y, [[x * 10 + y, '1 m = 100 cm, không phải 10 cm.'], [x + y, 'Phải đổi m ra cm trước rồi mới cộng.']], { p: { t, ex: `${x}*100+${y}` }, digits: 3, explain: `${x} m = ${x * 100} cm. ${x * 100} + ${y} = ${x * 100 + y} cm.`, hints: [ask(`${x} m ${y} cm`, 'bao nhiêu xăng-ti-mét'), '1 m = 100 cm.', `${x} × 100 + ${y} = ?`] }); }
        if (t === 'mmcm') { let a, b; do { a = rnd(12, 480); b = rnd(12, 480); } while ((a + b) % 10 || a % 10 === 0); return numw(`${a} mm + ${b} mm = … cm`, (a + b) / 10, [[a + b, `Đó là số mi-li-mét. Đổi ra xăng-ti-mét: 10 mm = 1 cm.`]], { p: { t, ex: `(${a}+${b})/10` }, explain: `${a} + ${b} = ${a + b} mm = ${(a + b) / 10} cm.`, hints: [ask(`${a} mm + ${b} mm`, 'kết quả theo xăng-ti-mét'), 'Cộng mi-li-mét trước, rồi đổi: 10 mm = 1 cm.', `${a} + ${b} = ${a + b}. ${a + b} : 10 = ?`] }); }
        if (t === 'dua') { let a, d; do { a = rnd(250, 700); d = rnd(30, 240); } while (2 * a - d > 999 || a % 10 === 0 && d % 10 === 0 && Math.random() < 0.3); const nhe = Math.random() < 0.6, b = nhe ? a - d : a + d; if (a + b > 999) return L3[15].gens[0](lv);
          return numw(`Quả dưa nặng ${a} g, quả bưởi ${nhe ? 'nhẹ' : 'nặng'} hơn quả dưa ${d} g. Hỏi cả hai quả nặng bao nhiêu gam?`, a + b, [[b, 'Đó mới là cân nặng quả bưởi. Đề hỏi cả hai quả.'], [nhe ? 2 * a + d : 2 * a - d, `Quả bưởi ${nhe ? 'nhẹ hơn nên phải trừ' : 'nặng hơn nên phải cộng'} ${d} g.`]].filter((x) => x[0] <= 999), { p: { t, ex: `${a}+${b}` }, explain: `Quả bưởi: ${a} ${nhe ? '−' : '+'} ${d} = ${b} g. Cả hai: ${a} + ${b} = ${a + b} g.`, hints: [ask(`dưa ${a} g, bưởi ${nhe ? 'nhẹ' : 'nặng'} hơn ${d} g`, 'cả hai quả'), 'Bước 1: tìm cân nặng quả bưởi. Bước 2: cộng hai quả.', `${a} ${nhe ? '−' : '+'} ${d} = ${b}. ${a} + ${b} = ?`] }); }
        if (t === 'chai') { let a, k; do { k = rnd(2, 5); a = k * rnd(30, 200); } while (a + a / k > 1000 || a + a / k < 400); const s = a + a / k;
          return numw(`Chai lớn đựng ${a} ml nước. Chai nhỏ đựng số nước bằng chai lớn giảm đi ${k} lần. Hỏi cả hai chai đựng bao nhiêu mi-li-lít nước?`, s, [[a / k, 'Đó mới là chai nhỏ. Đề hỏi cả hai chai.'], [a + a - k, `Giảm đi ${k} lần là chia cho ${k}, không phải bớt ${k}.`]], { p: { t, ex: `${a}+${a}/${k}` }, digits: 4, explain: `Chai nhỏ: ${a} : ${k} = ${a / k} ml. Cả hai: ${a} + ${a / k} = ${s} ml${s === 1000 ? ' = 1 l' : ''}.`, hints: [ask(`chai lớn ${a} ml, chai nhỏ giảm ${k} lần`, 'cả hai chai'), `Bước 1: ${a} : ${k}. Bước 2: cộng với chai lớn.`, `${a} : ${k} = ${a / k}. ${a} + ${a / k} = ?`] }); }
        // so sánh
        const kind = pick(['ml', 'g', 'kgg']), want = pick(['<', '>', '=']);
        let L, R, lv1, rv;
        for (let g = 0; g < 500; g++) {
          if (kind === 'ml') { const a = rnd(100, 800), b = want === '=' ? 1000 - a : rnd(100, 900); if (b < 50 || b > 950) continue; L = `${a} ml + ${b} ml`; R = '1 l'; lv1 = a + b; rv = 1000; }
          else if (kind === 'g') { const p = rnd(50, 240), k = rnd(2, 4), q1 = rnd(100, 600); lv1 = p * k; if (lv1 > 999) continue; const r = want === '=' ? lv1 - q1 : rnd(50, 500); if (r < 20) continue; L = `${p} g × ${k}`; R = `${q1} g + ${r} g`; rv = q1 + r; }
          else { const x = 1, y = pick([rnd(1, 9) * 100, rnd(1, 9) * 10]); L = `${x} kg`; lv1 = x * 1000; if (want === '=') { R = `${x * 1000} g`; rv = x * 1000; } else { R = `${x * 1000 + (want === '<' ? y : -y)} g`; rv = x * 1000 + (want === '<' ? y : -y); } }
          const s = lv1 < rv ? '<' : lv1 > rv ? '>' : '='; if (s === want) break;
        }
        const s = lv1 < rv ? '<' : lv1 > rv ? '>' : '=';
        return mcw(`Điền dấu thích hợp: ${L} ☐ ${R}`, s, ['<', '>', '='].filter((x) => x !== s).map((x) => [x, kind === 'kgg' ? '1 kg = 1000 g. Đổi về cùng đơn vị rồi mới so sánh.' : `Tính mỗi vế ra một số${kind === 'ml' ? ' (1 l = 1000 ml)' : ''} rồi so sánh.`]),
          { p: { t: 'ss', lv1, rv }, keepOrder: ['<', '>', '='], explain: `Vế trái: ${lv1} ${kind === 'ml' ? 'ml' : 'g'}. Vế phải: ${rv} ${kind === 'ml' ? 'ml' : 'g'}. Vậy ${L} ${s} ${R}.`,
            hints: [ask(`${L} và ${R}`, 'dấu <, > hay ='), kind === 'g' ? 'Tính giá trị từng vế trước.' : `Đổi về cùng đơn vị: ${kind === 'ml' ? '1 l = 1000 ml' : '1 kg = 1000 g'}.`, `Vế trái = ${lv1}, vế phải = ${rv}. So sánh hai số.`] });
      }],
      verify: (q) => { const p = q.p; if (p.t === 'ss') return optVal(q) === (p.lv1 < p.rv ? '<' : p.lv1 > p.rv ? '>' : '='); return q.answer === Function('"use strict";return (' + p.ex + ')')(); } },

    { id: 'x3q', name: 'Gấp mấy lần, bài toán tuổi', req: ['c17'],
      gens: [(lv) => {
        const t = lv === 1 ? 1 : lv === 2 ? pick([1, 2, 3]) : pick([4, 5]);
        if (t === 1) { let b, k; do { b = rnd(2, 9); k = rnd(2, lv === 1 ? 9 : 99); } while (b * k > 999 || (lv > 1 && b * k < 60)); const a = b * k, it = pick([['bi xanh', 'bi đỏ'], ['quả cam', 'quả quýt'], ['con gà', 'con vịt']]);
          return numw(`Có ${b} ${it[0]} và ${a} ${it[1]}. Hỏi số ${it[1]} gấp mấy lần số ${it[0]}?`, k, [[a - b, 'Hỏi gấp mấy lần thì làm phép chia, không làm phép trừ.']], { p: { t, a, b }, explain: `${a} : ${b} = ${k}. Số ${it[1]} gấp ${k} lần số ${it[0]}.`, hints: [ask(`${b} ${it[0]}, ${a} ${it[1]}`, 'gấp mấy lần'), 'Muốn biết số lớn gấp mấy lần số bé, lấy số lớn chia cho số bé.', `${a} : ${b} = ?`] }); }
        if (t === 2) { let c, k; do { c = rnd(4, 12); k = rnd(3, 9); } while (c * k < 24 || c * k > 50); const m = c * k;
          return numw(`Năm nay con ${c} tuổi, mẹ ${m} tuổi. Hỏi tuổi mẹ gấp mấy lần tuổi con?`, k, [[m - c, 'Đó là mẹ hơn con bao nhiêu tuổi. Hỏi gấp mấy lần thì làm phép chia.']], { p: { t, a: m, b: c }, explain: `${m} : ${c} = ${k}.`, hints: [ask(`con ${c} tuổi, mẹ ${m} tuổi`, 'tuổi mẹ gấp mấy lần tuổi con'), 'Lấy số lớn chia cho số bé.', `${m} : ${c} = ?`] }); }
        if (t === 3) { let c, n; do { c = rnd(4, 10); n = rnd(3, 9); } while (c * n < 25 || c * n > 50); const B = c * n, y = rnd(2, 6);
          return numw(`Bố năm nay ${B} tuổi. Tuổi con bằng 1/${n} tuổi bố. Hỏi ${y} năm nữa con bao nhiêu tuổi?`, c + y, [[c, `Đó là tuổi con năm nay. Đề hỏi ${y} năm nữa.`], [B + y, 'Đó là tuổi bố. Đề hỏi tuổi con.']], { p: { t, B, n, y }, explain: `Tuổi con năm nay: ${B} : ${n} = ${c}. ${y} năm nữa: ${c} + ${y} = ${c + y} tuổi.`, hints: [ask(`bố ${B} tuổi, con bằng 1/${n} tuổi bố`, `tuổi con ${y} năm nữa`), `Bước 1: tìm tuổi con năm nay. Bước 2: thêm ${y} tuổi.`, `${B} : ${n} = ${c}. ${c} + ${y} = ?`] }); }
        if (t === 5) { const h = rnd(20, 35), y = rnd(2, 9), c = rnd(3, 10);
          return numw(`Năm nay mẹ ${c + h} tuổi, con ${c} tuổi. Hỏi ${y} năm nữa mẹ hơn con bao nhiêu tuổi?`, h, [[h + y, 'Mỗi năm cả mẹ và con cùng thêm 1 tuổi, nên mẹ vẫn hơn con bấy nhiêu tuổi.'], [c + h + y, 'Đó là tuổi mẹ sau ' + y + ' năm. Đề hỏi mẹ hơn con bao nhiêu.']], { p: { t, m: c + h, c, y }, explain: `Năm nay mẹ hơn con ${c + h} − ${c} = ${h} tuổi. Mỗi năm hai người cùng thêm 1 tuổi, nên ${y} năm nữa mẹ vẫn hơn con ${h} tuổi.`, hints: [ask(`mẹ ${c + h} tuổi, con ${c} tuổi`, `${y} năm nữa mẹ hơn con mấy tuổi`), 'Sau mỗi năm, mẹ thêm 1 tuổi, con cũng thêm 1 tuổi. Khoảng cách có đổi không?', `${c + h} − ${c} = ?`] }); }
        let c, n, A, F;
        for (;;) { c = rnd(3, 10); n = rnd(3, 9); F = c * n; if (F < 26 || F > 48) continue; const As = range(F + 20, 80).filter((x) => x % c === 0); if (!As.length) continue; A = pick(As); break; }
        const d = A - F;
        return numw(`Ông ${A} tuổi, bố kém ông ${d} tuổi. Tuổi con bằng 1/${n} tuổi bố. Hỏi tuổi ông gấp mấy lần tuổi con?`, A / c, [[n, 'Đó là tuổi bố gấp mấy lần tuổi con. Đề hỏi tuổi ông.'], [A - c, 'Hỏi gấp mấy lần thì làm phép chia, không làm phép trừ.'], [c, 'Đó là tuổi con. Còn một bước nữa.']],
          { p: { t, A, d, n }, explain: `Bố: ${A} − ${d} = ${F} tuổi. Con: ${F} : ${n} = ${c} tuổi. Ông gấp con: ${A} : ${c} = ${A / c} lần.`, hints: [ask(`ông ${A} tuổi, bố kém ông ${d} tuổi, con bằng 1/${n} tuổi bố`, 'tuổi ông gấp mấy lần tuổi con'), 'Tìm tuổi bố trước, rồi tuổi con, rồi lấy tuổi ông chia tuổi con.', `${A} − ${d} = ${F}. ${F} : ${n} = ${c}. ${A} : ${c} = ?`] });
      }],
      verify: (q) => { const p = q.p; if (p.t <= 2) return q.answer * p.b === p.a; if (p.t === 3) return q.answer === p.B / p.n + p.y; if (p.t === 5) return q.answer === (p.m + p.y) - (p.c + p.y); const F = p.A - p.d, c = F / p.n; return Number.isInteger(c) && q.answer === p.A / c; } }

  ];

  /* ============================== LỚP 4 (số lớn, tổng – hiệu, tính thuận tiện) ============================== */
  const L4 = [
    { id: 'x4a', name: 'Tổng – hiệu ẩn trong chu vi', req: ['f14'],
      gens: [(lv) => {
        const w = rnd(lv === 1 ? 5 : 12, lv === 3 ? 120 : 60), h = rnd(2, 40), l = w + h, P = 2 * (l + w), S = l + w;
        return numw(`Một mảnh vườn hình chữ nhật có chu vi ${P} m, chiều dài hơn chiều rộng ${h} m. Tính chiều dài mảnh vườn.`, l,
          [[(P + h) / 2, `Chu vi là tổng của 4 cạnh. Tổng chiều dài và chiều rộng là nửa chu vi.`], [w, 'Đó là chiều rộng. Đề hỏi chiều dài.']].filter((t) => Number.isInteger(t[0])),
          { p: { P, h }, explain: `Nửa chu vi (dài + rộng) = ${P} : 2 = ${S} m. Chiều dài = (${S} + ${h}) : 2 = ${l} m.`,
            hints: [ask(`chu vi ${P} m, dài hơn rộng ${h} m`, 'chiều dài'), bar([{ name: 'Dài', len: w, txt: '', ext: { len: Math.max(h, w / 4), txt: String(h) } }, { name: 'Rộng', len: w, txt: '' }], `${S}`) + '<br>Tổng hai đoạn là NỬA chu vi.', `Nửa chu vi = ${P} : 2 = ${S}. Số lớn = (tổng + hiệu) : 2 = (${S} + ${h}) : 2 = ?`] });
      }],
      verify: (q) => { for (let l = 1; l < q.p.P; l++) { const w = l - q.p.h; if (w > 0 && 2 * (l + w) === q.p.P) return l === q.answer; } return false; } },

    { id: 'x4b', name: 'Tổng – hiệu: chuyển sang để bằng nhau', req: ['f14'],
      gens: [(lv) => {
        const half = rnd(40, lv === 3 ? 900 : 300), k = rnd(3, Math.min(60, half - 10)), S = 2 * half, A = half + k;
        return numw(`Hai thùng có tất cả ${S} l dầu. Nếu chuyển ${k} l từ thùng thứ nhất sang thùng thứ hai thì hai thùng bằng nhau. Lúc đầu thùng thứ nhất có bao nhiêu lít?`, A,
          [[half, 'Đó là số lít mỗi thùng SAU khi chuyển. Lúc đầu thùng thứ nhất còn có thêm phần đã chuyển đi.'], [half + 2 * k, 'Thùng thứ nhất chỉ hơn số lít lúc bằng nhau đúng phần đã chuyển đi.'], [half - k, 'Thùng thứ nhất là thùng chuyển đi, nên lúc đầu nó nhiều hơn.']],
          { p: { S, k }, explain: `Sau khi chuyển, mỗi thùng có ${S} : 2 = ${half} l. Lúc đầu thùng thứ nhất có ${half} + ${k} = ${A} l.`,
            hints: [ask(`tổng ${S} l, chuyển ${k} l thì bằng nhau`, 'thùng thứ nhất lúc đầu'), 'Tổng số dầu không đổi khi chuyển. Lúc bằng nhau mỗi thùng có bao nhiêu?', `Lúc bằng nhau: ${S} : 2 = ${half}. Thùng thứ nhất đã cho đi ${k} l, nên lúc đầu có ${half} + ${k} = ?`] });
      }],
      verify: (q) => { for (let a = 0; a <= q.p.S; a++) if (a - q.p.k === q.p.S - a + q.p.k) return a === q.answer; return false; } },

    { id: 'x4c', name: 'Tổng – hiệu về tuổi', req: ['f14'],
      gens: [(lv) => {
        const con = rnd(6, 14), h = rnd(22, 34), bo = con + h, k = lv === 1 ? 0 : rnd(2, 6), S = bo + con + 2 * k;
        const q = k ? `Sau ${k} năm nữa, tổng số tuổi của bố và con là ${S} tuổi. Bố hơn con ${h} tuổi. Tính tuổi con hiện nay.` : `Tổng số tuổi của bố và con là ${S} tuổi. Bố hơn con ${h} tuổi. Tính tuổi con.`;
        return numw(q, con, [[(S - h) / 2, `Đó là tuổi con sau ${k} năm nữa. Đề hỏi tuổi hiện nay.`], [(S + h) / 2, 'Đó là tuổi bố (số lớn). Tuổi con là số bé.'], [(S - h) / 2 - 2 * k, `Mỗi người chỉ thêm ${k} tuổi, không phải ${2 * k}.`]].filter((t) => Number.isInteger(t[0]) && k),
          { p: { S, h, k }, explain: `${k ? `Sau ${k} năm, tuổi con = (${S} − ${h}) : 2 = ${con + k}. Hiện nay con ${con + k} − ${k} = ${con} tuổi.` : `Tuổi con = (${S} − ${h}) : 2 = ${con}.`}`,
            hints: [ask(`tổng tuổi ${S}${k ? ` (sau ${k} năm)` : ''}, bố hơn con ${h}`, 'tuổi con' + (k ? ' hiện nay' : '')), `Số bé = (tổng − hiệu) : 2. Bố hơn con ${h} tuổi năm nào cũng vậy.`, `(${S} − ${h}) : 2 = ${(S - h) / 2}${k ? `. Đó là tuổi con sau ${k} năm. Hiện nay con ${(S - h) / 2} − ${k} = ?` : ' = ?'}`] });
      }],
      verify: (q) => { for (let c = 1; c < 100; c++) if (c + q.p.k + c + q.p.h + q.p.k === q.p.S) return c === q.answer; return false; } },

    { id: 'x4d', name: 'Tính thuận tiện', req: ['f13'],
      gens: [(lv) => {
        const t = pick(lv === 1 ? ['add'] : ['add', 'mul', 'mul']);
        if (t === 'add') {
          const a = rnd(101, 899), b = 1000 - a, c = rnd(1001, 9999), d = rnd(101, 899), e = 1000 - d, items = [a, c, b, d, e], s = items.reduce((x, y) => x + y, 0);
          return numw(`Tính bằng cách thuận tiện: ${items.map(fmt).join(' + ')}`, s, [], { p: { items, op: '+' }, digits: 6,
            explain: `(${a} + ${b}) + (${d} + ${e}) + ${fmt(c)} = 1 000 + 1 000 + ${fmt(c)} = ${fmt(s)}.`,
            hints: ['Tìm các cặp số cộng lại tròn nghìn.', `${a} + ${b} = 1 000 và ${d} + ${e} = 1 000.`, `1 000 + 1 000 + ${fmt(c)} = ?`] });
        }
        const [x, y] = pick([[25, 4], [5, 2], [125, 8], [50, 2], [20, 5]]), m = rnd(11, 99), items = shuffle([x, m, y]), s = x * y * m;
        return numw(`Tính bằng cách thuận tiện: ${items.join(' × ')}`, s, [[x * y + m, 'Đây là phép nhân cả ba số, không có phép cộng.']], { p: { items, op: '×' }, digits: 6,
          explain: `${x} × ${y} = ${x * y}, rồi ${x * y} × ${m} = ${fmt(s)}.`,
          hints: [`Đổi chỗ các thừa số để nhân hai số cho ra số tròn chục, tròn trăm trước.`, `${x} × ${y} = ${x * y}.`, `${x * y} × ${m} = ?`] });
      }],
      verify: (q) => q.answer === q.p.items.reduce((a, b) => q.p.op === '+' ? a + b : a * b, q.p.op === '+' ? 0 : 1) },

    { id: 'x4e', name: 'Tổng dãy số liên tiếp', req: ['f8'],
      gens: [(lv) => {
        const n = rnd(lv === 1 ? 6 : 10, 18), ans = n * (n + 1) / 2;
        return numw(`Tính nhanh: 1 + 2 + 3 + … + ${n}`, ans, [[n * n, 'Em thử ghép số đầu với số cuối: 1 + ' + n + ', 2 + ' + (n - 1) + ', …']], { p: { n },
          explain: `Ghép cặp đầu với cuối, mỗi cặp bằng ${n + 1}.${n % 2 ? ` Có ${(n - 1) / 2} cặp và số ở giữa ${(n + 1) / 2}.` : ` Có ${n / 2} cặp.`} Tổng = ${ans}.`,
          hints: ['Ghép số đầu với số cuối, số thứ hai với số kế cuối…', `1 + ${n} = ${n + 1}, 2 + ${n - 1} = ${n + 1}. Mỗi cặp đều bằng ${n + 1}.`, n % 2 ? `Có ${(n - 1) / 2} cặp, mỗi cặp ${n + 1}, còn số ${(n + 1) / 2} ở giữa. Tổng = ${(n - 1) / 2} × ${n + 1} + ${(n + 1) / 2} = ?` : `Có ${n / 2} cặp, mỗi cặp ${n + 1}. Tổng = ${n / 2} × ${n + 1} = ?`] });
      }],
      verify: (q) => { let s = 0; for (let i = 1; i <= q.p.n; i++) s += i; return s === q.answer; } },

    { id: 'x4f', name: 'Làm tròn ngược', req: ['f8'],
      gens: [(lv) => {
        const P = pick(lv === 1 ? [1000] : [1000, 10000, 100000]), base = rnd(2, 9) * P * (P === 100000 ? 1 : rnd(1, 9)), big = Math.random() < 0.5;
        const ans = big ? base + P / 2 - 1 : base - P / 2, lbl = { 1000: 'nghìn', 10000: 'chục nghìn', 100000: 'trăm nghìn' }[P];
        return numw(`Tìm số tự nhiên ${big ? 'lớn nhất' : 'bé nhất'} mà khi làm tròn đến hàng ${lbl} thì được ${fmt(base)}.`, ans,
          [[big ? base + P / 2 : base - P / 2 - 1, big ? `Số ${fmt(base + P / 2)} làm tròn lên thành ${fmt(base + P)} rồi.` : `Số ${fmt(base - P / 2 - 1)} làm tròn xuống thành ${fmt(base - P)} rồi.`], [big ? base + P - 1 : base - P + 1, 'Nhớ quy tắc: chữ số bên phải từ 5 trở lên thì làm tròn lên.']],
          { p: { base, P, big }, digits: 7, explain: `Các số làm tròn thành ${fmt(base)} đi từ ${fmt(base - P / 2)} đến ${fmt(base + P / 2 - 1)}. Số ${big ? 'lớn' : 'bé'} nhất là ${fmt(ans)}.`,
            hints: [ask(`làm tròn đến hàng ${lbl} được ${fmt(base)}`, `số ${big ? 'lớn' : 'bé'} nhất`), `Làm tròn đến hàng ${lbl}: nhìn chữ số ngay bên phải. Từ 5 trở lên thì làm tròn lên, dưới 5 thì làm tròn xuống.`, big ? `Số lớn nhất phải còn làm tròn xuống, nên chữ số bên phải là 4, các chữ số sau là 9: ${fmt(base)} + ${fmt(P / 2 - 1)} = ?` : `Số bé nhất được làm tròn lên, nên chữ số bên phải là 5, các chữ số sau là 0: ${fmt(base)} − ${fmt(P / 2)} = ?`] });
      }],
      verify: (q) => { const { base, P, big } = q.p; const rd = (n) => Math.round(n / P) * P; const lo = base - P, hi = base + P; let best = null; for (let n = Math.max(0, lo); n <= hi; n++) if (rd(n) === base && (best === null || (big ? n > best : n < best))) best = n; return best === q.answer; } },

    { id: 'x4g', name: 'Năm này thuộc thế kỉ nào', req: ['f11'],
      gens: [(lv) => {
        const c = rnd(11, 21), y = lv === 1 ? (c - 1) * 100 + rnd(1, 99) : pick([c * 100, (c - 1) * 100 + 1, (c - 1) * 100 + rnd(2, 99)]), cen = Math.ceil(y / 100);
        return mcw(`Năm ${y} thuộc thế kỉ nào?`, 'Thế kỉ ' + ROMAN(cen),
          [['Thế kỉ ' + ROMAN(cen + 1), y % 100 === 0 ? `Năm ${y} là năm CUỐI của thế kỉ ${ROMAN(cen)}. Thế kỉ ${ROMAN(cen + 1)} bắt đầu từ năm ${y + 1}.` : 'Em thử đếm: thế kỉ I từ năm 1 đến năm 100.'], ['Thế kỉ ' + ROMAN(cen - 1), `Thế kỉ ${ROMAN(cen - 1)} kết thúc ở năm ${(cen - 1) * 100}.`], ['Thế kỉ ' + ROMAN(Math.floor(y / 100) === cen ? cen + 2 : Math.floor(y / 100) || cen + 2), 'Chưa đúng, em thử lại.']],
          { p: { y }, explain: `Thế kỉ ${ROMAN(cen)} kéo dài từ năm ${(cen - 1) * 100 + 1} đến năm ${cen * 100}, nên năm ${y} thuộc thế kỉ ${ROMAN(cen)}.`,
            hints: [ask(`năm ${y}`, 'thế kỉ'), 'Thế kỉ I: năm 1 đến năm 100. Thế kỉ II: năm 101 đến năm 200. Năm tròn trăm là năm cuối của thế kỉ.', `Thế kỉ ${ROMAN(cen)} gồm các năm từ ${(cen - 1) * 100 + 1} đến ${cen * 100}. Năm ${y} nằm ở đâu?`] });
      }],
      verify: (q) => { let c = 1; while (c * 100 < q.p.y) c++; return optVal(q) === 'Thế kỉ ' + ROMAN(c); } },

    { id: 'x4h', name: 'Đếm số chẵn, số lẻ', req: ['f3'],
      gens: [(lv) => {
        const a = rnd(1, lv === 1 ? 20 : 200), b = a + rnd(10, lv === 3 ? 400 : 60), even = Math.random() < 0.5;
        let c = 0; for (let x = a; x <= b; x++) if ((x % 2 === 0) === even) c++;
        const fe = a % 2 === (even ? 0 : 1) ? a : a + 1, le = b % 2 === (even ? 0 : 1) ? b : b - 1;
        return numw(`Từ ${a} đến ${b} có bao nhiêu số ${even ? 'chẵn' : 'lẻ'}?`, c, [[(b - a) / 2, 'Em tìm số ' + (even ? 'chẵn' : 'lẻ') + ' đầu tiên và cuối cùng, rồi đếm như dãy cách đều 2.'], [c - 1, 'Em nhớ cộng thêm 1 (như bài trồng cây ở cả hai đầu).'], [c + 1, 'Em thử đếm lại số đầu, số cuối nhé.']].filter((t) => Number.isInteger(t[0])),
          { p: { a, b, even }, explain: `Số ${even ? 'chẵn' : 'lẻ'} đầu tiên là ${fe}, cuối cùng là ${le}. Có (${le} − ${fe}) : 2 + 1 = ${c} số.`,
            hints: [ask(`các số từ ${a} đến ${b}`, `có mấy số ${even ? 'chẵn' : 'lẻ'}`), `Số ${even ? 'chẵn' : 'lẻ'} đầu tiên là ${fe}, cuối cùng là ${le}. Hai số ${even ? 'chẵn' : 'lẻ'} liền nhau cách nhau 2.`, `Số các số = (số cuối − số đầu) : 2 + 1 = (${le} − ${fe}) : 2 + 1 = ?`] });
      }],
      verify: (q) => { let c = 0; for (let x = q.p.a; x <= q.p.b; x++) if ((x % 2 === 0) === q.p.even) c++; return c === q.answer; } },
    { id: 'x4i', name: 'Đếm hình chữ nhật', req: ['f15', 'f16'],
      gens: [(lv) => {
        const [r, c] = lv === 1 ? [1, 4] : lv === 2 ? [1, pick([5, 6])] : [2, pick([3, 4])], ans = countRect(r, c, false), one = c * (c + 1) / 2;
        return numw('Hình bên có tất cả bao nhiêu hình chữ nhật (kể cả hình vuông)?', ans, [[r * c, 'Em mới đếm các ô nhỏ. Ghép các ô liền nhau cũng thành hình chữ nhật.'], [one, r > 1 ? 'Đó mới là số hình trong một hàng. Còn hình nằm trong hàng dưới và hình cao hai hàng.' : -1]].filter((t) => typeof t[1] === 'string'),
          { visual: gridSvg(r, c, `Lưới ${r} hàng ${c} cột`), p: { r, c }, explain: r === 1 ? `Một hàng ${c} ô: ${Array.from({ length: c }, (_, i) => c - i).join(' + ')} = ${ans} hình.` : `Mỗi hàng có ${one} hình, hai hàng là ${2 * one}; hình cao hai hàng cũng có ${one}. Tổng ${3 * one} = ${ans} hình.`,
            hints: ['Hình chữ nhật có thể gồm 1 ô, 2 ô liền nhau, 3 ô, … Đếm theo số ô.', r === 1 ? `Hình 1 ô: ${c}, hình 2 ô liền: ${c - 1}, hình 3 ô: ${c - 2}, …` : `Trong một hàng ${c} ô có ${Array.from({ length: c }, (_, i) => c - i).join(' + ')} = ${one} hình. Có mấy "hàng" như vậy (hàng trên, hàng dưới, cả hai hàng)?`, r === 1 ? `${Array.from({ length: c }, (_, i) => c - i).join(' + ')} = ?` : `${one} × 3 = ?`] });
      }],
      verify: (q) => { let n = 0; const { r, c } = q.p; for (let a = 0; a < r; a++) for (let b = a + 1; b <= r; b++) n += c * (c + 1) / 2; return n === q.answer; } },

    /* ---- Bổ sung 2026-12-11 theo đề cuối học kì 1 thật (bộ Kết nối tri thức) và báo cáo "Nâng cao Toán 4 theo đề thật". Câu tự soạn. ---- */
    { id: 'x4j', name: 'Đổi đơn vị có hai tên đơn vị', req: ['f9', 'f10', 'f11'],
      gens: [(lv) => {
        const U = [['tấn', 'kg', 1000], ['tạ', 'kg', 100], ['yến', 'kg', 10], ['tấn', 'tạ', 10], ['m²', 'dm²', 100], ['dm²', 'cm²', 100], ['giờ', 'phút', 60], ['phút', 'giây', 60], ['thế kỉ', 'năm', 100]];
        const u = lv === 1 ? pick([U[1], U[2], U[4], U[6], U[7]]) : pick(U), [big, sm, k] = u;
        const x = rnd(1, lv === 3 ? 30 : 9), y = lv === 1 ? rnd(1, k - 1) : (Math.random() < 0.5 && k >= 100 ? rnd(1, 9) : rnd(1, k - 1)), v = x * k + y;
        if (lv === 3) {
          const want = pick(['<', '>', '=']), w = want === '=' ? v : want === '<' ? v + pick([1, 9, k / 10 >= 1 ? k / 10 : 1, k - y > 1 ? k - y : 1]) * (k >= 100 ? 1 : 1) : v - pick([1, y, Math.min(9, y)]);
          if (w <= 0 || (want !== '=' && w === v)) return L4[9].gens[0](lv);
          const s = v < w ? '<' : v > w ? '>' : '=';
          return mcw(`Điền dấu thích hợp: ${fmt(x)} ${big} ${fmt(y)} ${sm} ☐ ${fmt(w)} ${sm}`, s, ['<', '>', '='].filter((z) => z !== s).map((z) => [z, `Đổi ${x} ${big} ${y} ${sm} ra ${sm} trước (1 ${big} = ${k} ${sm}), rồi mới so sánh.`]),
            { keepOrder: ['<', '>', '='], p: { v, w }, explain: `${x} ${big} ${y} ${sm} = ${fmt(x * k)} + ${y} = ${fmt(v)} ${sm}. ${fmt(v)} ${s} ${fmt(w)}.`,
              hints: [ask(`${x} ${big} ${y} ${sm} và ${fmt(w)} ${sm}`, 'dấu <, > hay ='), `Nhớ: 1 ${big} = ${k} ${sm}. Đổi vế trái ra ${sm}.`, `${x} × ${k} + ${y} = ${fmt(v)}. So sánh ${fmt(v)} với ${fmt(w)}.`] });
        }
        const traps = [[Number(`${x}${y}`), `1 ${big} = ${k} ${sm}. Không ghép hai số lại với nhau.`], [x * k, `Em quên cộng thêm ${y} ${sm}.`], [x + y, `Phải đổi ${x} ${big} ra ${sm} trước.`]];
        if (k === 60) traps.push([x * 100 + y, `1 ${big} = 60 ${sm}, không phải 100.`]); if (k === 100 && y < 10) traps.push([x * 10 + y, `${x} ${big} = ${x * 100} ${sm}, nên chữ số hàng chục là 0.`]); if (k === 1000) traps.push([x * 100 + y, `1 ${big} = 1000 ${sm}.`]);
        return numw(`${fmt(x)} ${big} ${y} ${sm} = … ${sm}`, v, traps, { digits: 6, p: { x, y, k }, explain: `${x} ${big} = ${fmt(x * k)} ${sm}. ${fmt(x * k)} + ${y} = ${fmt(v)} ${sm}.`,
          hints: [ask(`${x} ${big} ${y} ${sm}`, `bao nhiêu ${sm}`), `1 ${big} = ${k} ${sm}. Đổi ${x} ${big} ra ${sm} rồi cộng thêm ${y} ${sm}.`, `${x} × ${k} + ${y} = ?`] });
      }],
      verify: (q) => { const p = q.p; if ('w' in p) return optVal(q) === (p.v < p.w ? '<' : p.v > p.w ? '>' : '='); return q.answer === p.x * p.k + p.y; } },

    { id: 'x4k', name: 'Bài toán hai, ba bước (rút về đơn vị)', req: ['f5'],
      gens: [(lv) => {
        const t = lv === 1 ? 'rut' : lv === 2 ? pick(['rut', 'tien']) : pick(['ba', 'rut2']);
        if (t === 'ba') { let A, n, b, k; do { n = rnd(2, 9); b = rnd(12, 60); k = rnd(2, 4); A = rnd(n * b * (k + 1) + 20, 3000); } while (n * b * (k + 1) >= A);
          const d1 = n * b, d2 = d1 * k, ans = A - d1 - d2;
          return numw(`Cửa hàng có ${fmt(A)} kg gạo. Ngày đầu bán ${n} bao, mỗi bao ${b} kg. Ngày sau bán gấp ${k} lần ngày đầu. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam gạo?`, ans, [[A - d1, 'Em mới trừ số gạo ngày đầu. Còn ngày sau nữa.'], [A - d2, 'Em mới trừ số gạo ngày sau. Còn ngày đầu nữa.'], [A - n - d2, `${n} là số bao, không phải số ki-lô-gam.`]],
            { digits: 5, p: { t, A, n, b, k }, explain: `Ngày đầu: ${n} × ${b} = ${d1} kg. Ngày sau: ${d1} × ${k} = ${d2} kg. Còn lại: ${fmt(A)} − ${d1} − ${d2} = ${fmt(ans)} kg.`,
              hints: [ask(`có ${fmt(A)} kg, ngày đầu ${n} bao × ${b} kg, ngày sau gấp ${k} lần`, 'số gạo còn lại'), 'Bước 1: ngày đầu bán bao nhiêu kg. Bước 2: ngày sau. Bước 3: lấy số gạo ban đầu trừ đi cả hai ngày.', `${n} × ${b} = ${d1}; ${d1} × ${k} = ${d2}; ${fmt(A)} − ${d1} − ${d2} = ?`] }); }
        let n, u, m; do { n = rnd(2, 9); m = rnd(2, 9); u = t === 'tien' ? rnd(2, 40) * 500 : rnd(lv === 1 ? 12 : 25, lv === 1 ? 99 : 900); } while (m === n);
        const T = n * u, it = t === 'tien' ? ['quyển vở', 'đồng', 'Mua', 'hết'] : pick([['bao xi măng', 'kg', 'Có', 'nặng'], ['thùng dầu', 'l', 'Có', 'chứa'], ['cuộn vải', 'm', 'Có', 'dài']]);
        if (t === 'rut2') { const Y = u * m; return numw(`${n} ${it[0]} như nhau ${it[3]} ${fmt(T)} ${it[1]}. Hỏi bao nhiêu ${it[0]} như thế ${it[3]} ${fmt(Y)} ${it[1]}?`, m, [[Y / n === Math.floor(Y / n) ? Y / n : -1, `Trước hết tìm 1 ${it[0]} ${it[3]} bao nhiêu ${it[1]}.`], [u, `Đó là 1 ${it[0]}. Đề hỏi số ${it[0]}.`]], { digits: 5, p: { t, n, T, Y }, explain: `1 ${it[0]}: ${fmt(T)} : ${n} = ${u} ${it[1]}. Số ${it[0]}: ${fmt(Y)} : ${u} = ${m}.`, hints: [ask(`${n} ${it[0]} ${it[3]} ${fmt(T)} ${it[1]}`, `số ${it[0]} ${it[3]} ${fmt(Y)} ${it[1]}`), `Bước 1: tìm 1 ${it[0]} (chia cho ${n}). Bước 2: xem ${fmt(Y)} gấp mấy lần số đó.`, `${fmt(T)} : ${n} = ${u}. ${fmt(Y)} : ${u} = ?`] }); }
        const ans = u * m;
        return numw(`${it[2]} ${n} ${it[0]} như nhau ${it[3]} ${fmt(T)} ${it[1]}. Hỏi ${m} ${it[0]} như thế ${it[3]} bao nhiêu ${it[1]}?`, ans, [[u, `Đó là 1 ${it[0]}. Đề hỏi ${m} ${it[0]}.`], [T * m, `Phải tìm 1 ${it[0]} trước (chia cho ${n}), rồi mới nhân ${m}.`]],
          { digits: 6, p: { t, n, T, m }, explain: `1 ${it[0]}: ${fmt(T)} : ${n} = ${fmt(u)} ${it[1]}. ${m} ${it[0]}: ${fmt(u)} × ${m} = ${fmt(ans)} ${it[1]}.`,
            hints: [ask(`${n} ${it[0]} ${it[3]} ${fmt(T)} ${it[1]}`, `${m} ${it[0]}`), `Bước 1: tìm 1 ${it[0]} bằng phép chia cho ${n}. Bước 2: nhân với ${m}.`, `${fmt(T)} : ${n} = ${fmt(u)}. ${fmt(u)} × ${m} = ?`] });
      }],
      verify: (q) => { const p = q.p; if (p.t === 'ba') return q.answer === p.A - p.n * p.b * (p.k + 1); if (p.t === 'rut2') return q.answer * (p.T / p.n) === p.Y; return q.answer === p.T / p.n * p.m; } },

    { id: 'x4l', name: 'Giá trị biểu thức chứa chữ', req: ['f4'],
      gens: [(lv) => {
        const F = lv === 1 ? [['a + b × 2', (a, b) => a + b * 2, (a, b) => (a + b) * 2]] : lv === 2 ? [['(a + b) × 2', (a, b) => (a + b) * 2, (a, b) => a + b * 2], ['a × 4 − b', (a, b) => a * 4 - b, (a, b) => a * (4 - b)], ['a − b : 3', (a, b) => a - b / 3, (a, b) => (a - b) / 3]] : [['(a − b) × c', (a, b, c) => (a - b) * c, (a, b, c) => a - b * c], ['a + b × c', (a, b, c) => a + b * c, (a, b, c) => (a + b) * c], ['a × c − b × c', (a, b, c) => a * c - b * c, (a, b, c) => (a * c - b) * c]];
        let f, a, b, c, v, w;
        do { f = pick(F); a = rnd(lv === 1 ? 20 : 500, lv === 1 ? 300 : 9000); b = lv === 2 && f[0].includes(': 3') ? 3 * rnd(10, 900) : lv === 2 && f[0].includes('× 4') ? rnd(10, 9000) : rnd(10, lv === 1 ? 300 : 4000); c = rnd(2, 9); v = f[1](a, b, c); w = f[2](a, b, c); } while (v < 0 || v > 99999 || !Number.isInteger(v));
        const vars = `a = ${fmt(a)}, b = ${fmt(b)}${f[0].includes('c') ? `, c = ${c}` : ''}`;
        return numw(`Tính giá trị của biểu thức ${f[0]} với ${vars}.`, v, Number.isInteger(w) && w >= 0 && w !== v ? [[w, 'Thứ tự: trong ngoặc trước; nhân, chia trước; cộng, trừ sau.']] : [],
          { digits: 6, p: { e: f[0], a, b, c }, explain: `Thay chữ bằng số: ${f[0].replace('a', fmt(a)).replace(/b/g, fmt(b)).replace(/c/g, c)} = ${fmt(v)}.`,
            hints: [ask(vars, `giá trị của ${f[0]}`), 'Thay mỗi chữ bằng số của nó, rồi tính theo thứ tự: ngoặc → nhân, chia → cộng, trừ.', `${f[0].replace('a', fmt(a)).replace(/b/g, fmt(b)).replace(/c/g, c)} = ?`] });
      }],
      verify: (q) => { const p = q.p; const ex = p.e.replace('a', p.a).replace(/b/g, p.b).replace(/c/g, p.c).replace(/×/g, '*').replace(/:/g, '/').replace(/−/g, '-'); return q.answer === Function('"use strict";return (' + ex + ')')(); } },

    { id: 'x4m', name: 'Chu vi, diện tích có suy luận', req: ['f10'],
      gens: [(lv) => {
        const t = lv === 1 ? 'canh' : lv === 2 ? pick(['canh', 'dtvuong']) : pick(['gach', 'dtvuong']);
        if (t === 'gach') { const s = pick([2, 3]); let a, b; do { a = rnd(3, 9); b = rnd(3, 9); } while ((a * 10) % s || (b * 10) % s || a === b); const ans = (a * 10 / s) * (b * 10 / s);
          return numw(`Nền một căn phòng hình chữ nhật dài ${a} m, rộng ${b} m. Người ta lát kín nền bằng gạch hình vuông cạnh ${s} dm. Hỏi cần bao nhiêu viên gạch?`, ans, [[a * b, 'Đó là diện tích nền theo m². Phải đổi ra dm² rồi chia cho diện tích 1 viên gạch.'], [a * b * 100 / s, `Diện tích 1 viên gạch là ${s} × ${s} = ${s * s} dm², không phải ${s} dm².`], [a * b * 100, `Đó là diện tích nền theo dm². Còn phải chia cho diện tích 1 viên (${s * s} dm²).`]].filter((z) => Number.isInteger(z[0])),
            { digits: 5, p: { t, a, b, s }, explain: `Diện tích nền: ${a} × ${b} = ${a * b} m² = ${a * b * 100} dm². Một viên: ${s} × ${s} = ${s * s} dm². Số viên: ${a * b * 100} : ${s * s} = ${ans}.`,
              hints: [ask(`nền ${a} m × ${b} m, gạch vuông cạnh ${s} dm`, 'số viên gạch'), `Đổi diện tích nền ra dm² (1 m² = 100 dm²), rồi chia cho diện tích 1 viên gạch.`, `${a} × ${b} = ${a * b} m² = ${a * b * 100} dm². ${a * b * 100} : ${s * s} = ?`] }); }
        let a, b; do { a = rnd(12, lv === 1 ? 60 : 150); b = rnd(5, a - 2); } while ((a + b) % 2);
        const P = (a + b) * 2, c = P / 4, ans = t === 'canh' ? c : c * c;
        return numw(`Một hình chữ nhật có chiều dài ${a} cm, chiều rộng ${b} cm. Một hình vuông có chu vi bằng chu vi hình chữ nhật đó. Tính ${t === 'canh' ? 'độ dài cạnh hình vuông (cm)' : 'diện tích hình vuông (cm²)'}.`, ans,
          [[P, 'Đó là chu vi. Cạnh hình vuông = chu vi : 4.'], [a * b, 'Đó là diện tích hình chữ nhật.'], [t === 'canh' ? (a + b) : c, t === 'canh' ? 'Đó là nửa chu vi. Hình vuông có 4 cạnh bằng nhau.' : 'Đó là cạnh hình vuông. Diện tích = cạnh × cạnh.']],
          { digits: 5, p: { t, a, b }, explain: `Chu vi HCN: (${a} + ${b}) × 2 = ${P} cm. Cạnh hình vuông: ${P} : 4 = ${c} cm.${t === 'canh' ? '' : ` Diện tích: ${c} × ${c} = ${ans} cm².`}`,
            hints: [ask(`HCN dài ${a} cm, rộng ${b} cm; hình vuông cùng chu vi`, t === 'canh' ? 'cạnh hình vuông' : 'diện tích hình vuông'), 'Tính chu vi hình chữ nhật trước. Hình vuông có 4 cạnh bằng nhau nên cạnh = chu vi : 4.', `(${a} + ${b}) × 2 = ${P}. ${P} : 4 = ${c}.${t === 'canh' ? '' : ` ${c} × ${c} = ?`}`] });
      }],
      verify: (q) => { const p = q.p; if (p.t === 'gach') return q.answer * p.s * p.s === p.a * p.b * 100; const c = (p.a + p.b) * 2 / 4; return q.answer === (p.t === 'canh' ? c : c * c); } }
  ];

  /* ============================== LỚP 5 (phân số, số thập phân, diện tích) ============================== */
  const D = (q, a, traps, x = {}) => numw(q, r3(a), traps.map(([v, m]) => [r3(v), m]), Object.assign({ dec: true, digits: 7 }, x));
  const L5 = [
    { id: 'x5a', name: 'Phân số của phần còn lại', req: ['i3'],
      gens: [(lv) => {
        let a, b, N; do { a = rnd(2, 5); b = rnd(2, 5); N = a * b * rnd(2, lv === 3 ? 12 : 6) * (lv === 1 ? 1 : 2); } while (N > 600);
        const d1 = N / a, rest = N - d1, d2 = rest / b, left = rest - d2;
        return numw(`Cửa hàng có ${N} kg gạo. Ngày thứ nhất bán 1/${a} số gạo. Ngày thứ hai bán 1/${b} số gạo CÒN LẠI. Hỏi cửa hàng còn bao nhiêu ki-lô-gam gạo?`, left,
          [[N - N / a - N / b, `Ngày thứ hai bán 1/${b} của số gạo còn lại (${rest} kg), không phải của ${N} kg.`], [rest, 'Em mới tính xong ngày thứ nhất.']].filter((t) => Number.isInteger(t[0])),
          { p: { N, a, b }, explain: `Ngày 1 bán ${N} : ${a} = ${d1} kg, còn ${rest} kg. Ngày 2 bán ${rest} : ${b} = ${d2} kg. Còn lại ${rest} − ${d2} = ${left} kg.`,
            hints: [ask(`${N} kg, ngày 1 bán 1/${a} tất cả, ngày 2 bán 1/${b} phần còn lại`, 'số gạo còn lại'), bar([{ name: 'Gạo', len: a, txt: `${N} kg` }]) + `<br>Chia băng giấy thành ${a} phần, ngày 1 bán 1 phần. Phần còn lại lại chia ${b} phần.`, `Còn sau ngày 1: ${N} − ${d1} = ${rest}. Ngày 2 bán ${rest} : ${b} = ${d2}. Còn lại ${rest} − ${d2} = ?`] });
      }],
      verify: (q) => { const { N, a, b } = q.p; const r = N - N / a; return Math.abs(r - r / b - q.answer) < 1e-9 && Number.isInteger(q.answer); } },

    { id: 'x5b', name: 'Quên dấu phẩy khi cộng', req: ['i10'],
      gens: [(lv) => {
        const xi = rnd(lv === 1 ? 10 : 20, 300) / (lv === 1 ? 1 : 10), bi = rnd(11, 99), b = bi / 10, wrong = r3(xi + bi), right = r3(xi + b);
        return D(`Khi cộng một số với ${vd(b)}, bạn Nam quên dấu phẩy của ${vd(b)} nên coi là ${bi} và được kết quả ${vd(wrong)}. Tìm kết quả đúng.`, right,
          [[wrong - b, 'Đó mới là số ban đầu. Em còn phải cộng với ' + vd(b) + '.'], [wrong - bi + bi / 100, `Bỏ dấu phẩy thì ${vd(b)} thành ${bi} (gấp 10 lần), không phải gấp 100 lần.`]],
          { p: { b, bi, wrong }, explain: `Số ban đầu = ${vd(wrong)} − ${bi} = ${vd(xi)}. Kết quả đúng = ${vd(xi)} + ${vd(b)} = ${vd(right)}.`,
            hints: [ask(`cộng nhầm với ${bi} thay vì ${vd(b)}, được ${vd(wrong)}`, 'kết quả đúng'), 'Tìm số ban đầu trước: lấy kết quả sai trừ đi số bạn đã cộng nhầm.', `Số ban đầu = ${vd(wrong)} − ${bi} = ${vd(xi)}. Kết quả đúng = ${vd(xi)} + ${vd(b)} = ?`] });
      }],
      verify: (q) => Math.abs((q.p.wrong - q.p.bi + q.p.b) - q.answer) < 1e-9 },

    { id: 'x5c', name: 'Tìm x: đưa về một phép nhân', req: ['i11'],
      gens: [(lv) => {
        const [a, b] = pick([[2.5, 7.5], [3.6, 6.4], [0.25, 0.75], [1.2, 8.8], [4.7, 5.3], [0.4, 0.6]]), x = lv === 1 ? rnd(2, 30) : rnd(11, 99) / 10, c = r3(x * (a + b));
        return D(`Tìm x: x × ${vd(a)} + x × ${vd(b)} = ${vd(c)}`, x, [[c, `Em thử thay vào: ${vd(c)} × ${vd(a + b)} có bằng ${vd(c)} không?`], [c / a, 'Hai tích có chung thừa số x. Em gộp lại trước nhé.']],
          { p: { a, b, c }, explain: `x × (${vd(a)} + ${vd(b)}) = ${vd(c)}, tức x × ${vd(a + b)} = ${vd(c)}, nên x = ${vd(c)} : ${vd(a + b)} = ${vd(x)}.`,
            hints: [ask(`x nhân ${vd(a)} cộng x nhân ${vd(b)} bằng ${vd(c)}`, 'x'), 'Nhân một số với một tổng: x × a + x × b = x × (a + b).', `${vd(a)} + ${vd(b)} = ${vd(a + b)}. Vậy x = ${vd(c)} : ${vd(a + b)} = ?`] });
      }],
      verify: (q) => Math.abs(q.answer * q.p.a + q.answer * q.p.b - q.p.c) < 1e-6 },

    { id: 'x5d', name: 'Tính nhanh với số thập phân', req: ['i11'],
      gens: [(lv) => {
        const t = pick(['m025', 'd05', 'm4', 'd01']);
        const n = lv === 1 ? rnd(2, 40) : rnd(101, 999) / 10;
        if (t === 'm025') return D(`Tính nhanh: ${vd(n)} × 0,25 × 4`, n, [[n * 0.25, 'Em ghép 0,25 × 4 = 1 trước nhé.']], { p: { e: [n, '*', 0.25, '*', 4] }, explain: `0,25 × 4 = 1, nên ${vd(n)} × 1 = ${vd(n)}.`, hints: ['Tìm hai thừa số nhân với nhau ra số tròn.', '0,25 × 4 = ?', `${vd(n)} × (0,25 × 4) = ${vd(n)} × 1 = ?`] });
        if (t === 'd05') return D(`Tính nhẩm: ${vd(n)} : 0,5`, n * 2, [[n / 2, 'Chia cho 0,5 là gấp đôi, không phải chia đôi.']], { p: { e: [n, '/', 0.5] }, explain: `Chia cho 0,5 cũng như nhân với 2: ${vd(n)} × 2 = ${vd(n * 2)}.`, hints: ['0,5 là một nửa. Một số có bao nhiêu "nửa"?', 'Chia cho 0,5 cũng như nhân với 2.', `${vd(n)} × 2 = ?`] });
        if (t === 'm4') { const m = rnd(11, 99) / 10; return D(`Tính nhanh: ${vd(m)} × 2,5 × 4`, m * 10, [[m * 2.5, 'Em ghép 2,5 × 4 = 10 trước nhé.']], { p: { e: [m, '*', 2.5, '*', 4] }, explain: `2,5 × 4 = 10, nên ${vd(m)} × 10 = ${vd(m * 10)}.`, hints: ['Ghép hai thừa số cho ra số tròn chục.', '2,5 × 4 = 10.', `${vd(m)} × 10 = ? (dời dấu phẩy sang phải 1 chữ số)`] }); }
        return D(`Tính nhẩm: ${vd(n)} : 0,1`, n * 10, [[n / 10, 'Chia cho 0,1 là gấp 10 lần.']], { p: { e: [n, '/', 0.1] }, explain: `Chia cho 0,1 cũng như nhân với 10: ${vd(n * 10)}.`, hints: ['0,1 là một phần mười.', 'Chia cho 0,1 cũng như nhân với 10.', `${vd(n)} × 10 = ?`] });
      }],
      verify: (q) => { const e = q.p.e; let v = e[0]; for (let i = 1; i < e.length; i += 2) v = e[i] === '*' ? v * e[i + 1] : v / e[i + 1]; return Math.abs(v - q.answer) < 1e-6; } },

    { id: 'x5e', name: 'Có bao nhiêu số thập phân ở giữa', req: ['i7'],
      gens: [(lv) => {
        const a = rnd(1, 9), b = rnd(0, 8), k = lv === 1 ? 1 : rnd(1, 3), lo = a + b / 10, hi = r3(lo + k / 10), ans = 10 * k - 1;
        return numw(`Có bao nhiêu số thập phân có hai chữ số ở phần thập phân, lớn hơn ${vd(lo)} và bé hơn ${vd(hi)}?`, ans,
          [[10 * k, `${vd(lo)} viết là ${vd(lo)}0 nhưng không được tính, vì phải LỚN HƠN ${vd(lo)}.`], [10 * k + 1, 'Không tính hai số ở hai đầu.'], [k === 1 ? 0 : 10 * k - 2, 'Em thử viết các số ra để đếm.']],
          { p: { lo, hi }, explain: `Viết ${vd(lo)} = ${lo.toFixed(2).replace('.', ',')} và ${vd(hi)} = ${hi.toFixed(2).replace('.', ',')}. Các số ở giữa: ${(lo + 0.01).toFixed(2).replace('.', ',')}, …, ${(hi - 0.01).toFixed(2).replace('.', ',')}, có ${ans} số.`,
            hints: [ask(`lớn hơn ${vd(lo)}, bé hơn ${vd(hi)}, có hai chữ số thập phân`, 'có bao nhiêu số'), `Viết thêm chữ số 0: ${vd(lo)} = ${lo.toFixed(2).replace('.', ',')}, ${vd(hi)} = ${hi.toFixed(2).replace('.', ',')}.`, `Các số là ${(lo + 0.01).toFixed(2).replace('.', ',')}, ${(lo + 0.02).toFixed(2).replace('.', ',')}, … đến ${(hi - 0.01).toFixed(2).replace('.', ',')}. Đếm như đếm từ ${Math.round(lo * 100) + 1} đến ${Math.round(hi * 100) - 1}.`] });
      }],
      verify: (q) => { let c = 0; for (let x = Math.round(q.p.lo * 100) + 1; x < Math.round(q.p.hi * 100); x++) c++; return c === q.answer; } },

    { id: 'x5f', name: 'Kéo dài đáy tam giác', req: ['i12'],
      gens: [(lv) => {
        const k = rnd(2, 9), h = rnd(lv === 1 ? 4 : 6, 30), Dt = k * h / 2;
        if (!Number.isInteger(Dt) && lv === 1) return L5[5].gens[0](lv);
        return D(`Kéo dài đáy của một hình tam giác thêm ${k} cm thì diện tích tăng thêm ${vd(Dt)} cm². Tính chiều cao của hình tam giác (chiều cao không đổi).`, h,
          [[Dt / k, 'Diện tích tam giác = đáy × chiều cao : 2. Em nhớ nhân 2 nhé.'], [Dt * 2, 'Phần tăng thêm là một tam giác có đáy ' + k + ' cm.']],
          { p: { k, Dt }, explain: `Phần tăng thêm là tam giác có đáy ${k} cm, cùng chiều cao. Chiều cao = ${vd(Dt)} × 2 : ${k} = ${h} cm.`,
            hints: [ask(`đáy thêm ${k} cm, diện tích thêm ${vd(Dt)} cm²`, 'chiều cao'), `<svg viewBox="0 0 300 110" width="100%" style="max-width:320px" role="img" aria-label="Tam giác kéo dài đáy"><path d="M20 100 L200 100 L120 15 Z" fill="#cfe7d5" stroke="#2e7a4b" stroke-width="2"/><path d="M200 100 L270 100 L120 15 Z" fill="#fff2c8" stroke="#e8a521" stroke-width="2" stroke-dasharray="5 3"/><line x1="120" y1="15" x2="120" y2="100" stroke="currentColor" stroke-dasharray="3 3"/><text x="124" y="62" font-size="13" fill="currentColor">h</text><text x="225" y="96" font-size="13" fill="#1d2a1b">${k} cm</text></svg><br>Phần màu vàng là tam giác có đáy ${k} cm và cùng chiều cao.`, `${k} × h : 2 = ${vd(Dt)}. Vậy h = ${vd(Dt)} × 2 : ${k} = ?`] });
      }],
      verify: (q) => Math.abs(q.p.k * q.answer / 2 - q.p.Dt) < 1e-9 },

    { id: 'x5g', name: 'Biết chu vi, tính diện tích hình tròn', req: ['i13'],
      gens: [(lv) => {
        const r = lv === 1 ? rnd(1, 5) : rnd(2, 10), C = r3(2 * r * 3.14), A = r3(r * r * 3.14);
        return D(`Một hình tròn có chu vi ${vd(C)} cm. Tính diện tích hình tròn đó (lấy π = 3,14).`, A,
          [[2 * r * r * 3.14, 'Em đã dùng đường kính. Diện tích = bán kính × bán kính × 3,14.'], [C * r, 'Em tìm bán kính trước rồi dùng công thức diện tích nhé.'], [4 * r * r * 3.14, 'Em đã dùng đường kính × đường kính. Phải dùng bán kính.']],
          { p: { C }, explain: `Đường kính = ${vd(C)} : 3,14 = ${2 * r} cm, bán kính = ${r} cm. Diện tích = ${r} × ${r} × 3,14 = ${vd(A)} cm².`,
            hints: [ask(`chu vi ${vd(C)} cm`, 'diện tích'), 'Chu vi = đường kính × 3,14. Tìm đường kính trước, rồi đến bán kính.', `Đường kính = ${vd(C)} : 3,14 = ${2 * r}, bán kính = ${r}. Diện tích = ${r} × ${r} × 3,14 = ?`] });
      }],
      verify: (q) => { const r = q.p.C / 3.14 / 2; return Math.abs(r * r * 3.14 - q.answer) < 1e-6; } },

    { id: 'x5h', name: 'So sánh phân số không cần quy đồng', req: ['i2'],
      gens: [(lv) => {
        let a, b, c, d, t = pick(lv === 1 ? ['num'] : ['num', 'comp', 'mid']);
        if (t === 'num') { a = rnd(2, 9); c = a; do { b = rnd(a + 1, 20); d = rnd(a + 1, 20); } while (b === d); }
        else if (t === 'comp') { do { b = rnd(5, 20); d = rnd(5, 20); } while (b === d); a = b - 1; c = d - 1; }
        else { do { a = rnd(1, 8); b = rnd(2 * a + 1, 2 * a + 8); c = rnd(5, 9); d = rnd(c + 1, 2 * c - 1); } while (a * d === b * c); }
        const s = a * d > b * c ? '>' : '<';
        const how = t === 'num' ? `Hai phân số cùng tử số ${a}: phân số nào có mẫu số bé hơn thì lớn hơn.` : t === 'comp' ? `Mỗi phân số kém 1 đúng một phần: 1/${b} và 1/${d}. Phần thiếu nào bé hơn thì phân số đó lớn hơn.` : `So với 1/2: ${a}/${b} ${2 * a < b ? 'bé hơn' : 'lớn hơn'} 1/2, còn ${c}/${d} ${2 * c > d ? 'lớn hơn' : 'bé hơn'} 1/2.`;
        return mcw(`Điền dấu >, < : ${a}/${b} ☐ ${c}/${d}`, s, [[s === '>' ? '<' : '>', t === 'num' ? 'Cùng tử số thì mẫu số lớn hơn, phân số lại bé hơn (chia cho nhiều phần hơn).' : 'Em thử so sánh mỗi phân số với 1 hoặc với 1/2.']],
          { keepOrder: ['>', '<'], p: { a, b, c, d }, explain: how,
            hints: [ask(`${a}/${b} và ${c}/${d}`, 'phân số nào lớn hơn'), t === 'num' ? 'Hai phân số có cùng tử số. Chia cùng một số phần cho nhiều người hơn thì mỗi phần nhỏ hay lớn?' : t === 'comp' ? `${a}/${b} còn thiếu bao nhiêu nữa thì bằng 1? ${c}/${d} còn thiếu bao nhiêu?` : 'Dùng phân số 1/2 làm "cầu nối": phân số nào lớn hơn 1/2, phân số nào bé hơn 1/2?', how] });
      }],
      verify: (q) => { const { a, b, c, d } = q.p; return optVal(q) === (a * d > b * c ? '>' : '<'); } },
    { id: 'x5i', name: 'Diện tích phần tô màu', req: ['i12'],
      gens: [(lv) => {
        const b = rnd(3, 8), a = lv === 3 ? rnd(b * 10 + 1, 99) / 10 : rnd(b + 1, 12), m = rnd(15, 85) / 100, shade = lv === 1 ? 'tri' : 'out';
        const S = r3(a * b), half = r3(S / 2), W = 240, H = Math.round(W * b / Math.max(a, b * 1.2) * 0.9), mx = 20 + m * W;
        const svg = SV(W + 40, H + 46, `<rect x="20" y="10" width="${W}" height="${H}" fill="${shade === 'out' ? '#fff2c8' : '#fff'}" stroke="currentColor" stroke-width="2.5"/><path d="M${mx} 10 L20 ${10 + H} H${20 + W} Z" fill="${shade === 'tri' ? '#fff2c8' : '#fff'}" stroke="currentColor" stroke-width="2.5"/><text x="${mx}" y="8" font-size="13" text-anchor="middle" fill="currentColor">M</text><text x="${20 + W / 2}" y="${H + 30}" font-size="13" text-anchor="middle" fill="currentColor">${vd(a)} cm</text><text x="${W + 26}" y="${10 + H / 2}" font-size="13" fill="currentColor">${b} cm</text>`, `Hình chữ nhật ${vd(a)} cm × ${b} cm, M nằm trên cạnh trên`);
        const what = shade === 'tri' ? 'tam giác tô màu (đỉnh M nằm trên cạnh trên)' : 'phần tô màu (hình chữ nhật bỏ đi tam giác có đỉnh M)';
        return D(`Hình chữ nhật dài ${vd(a)} cm, rộng ${b} cm. Tính diện tích ${what}, đơn vị cm².`, half,
          [[S, 'Đó là diện tích cả hình chữ nhật.'], [r3(a + b), 'Diện tích không phải là tổng hai cạnh.'], [r3((a + b) * 2), 'Đó là chu vi hình chữ nhật.']],
          { visual: svg, p: { a, b }, explain: `Tam giác có đáy bằng chiều dài ${vd(a)} cm, chiều cao bằng chiều rộng ${b} cm, nên diện tích ${vd(a)} × ${b} : 2 = ${vd(half)} cm², đúng bằng nửa hình chữ nhật dù M ở đâu.${shade === 'out' ? ` Phần tô màu = ${vd(S)} − ${vd(half)} = ${vd(half)} cm².` : ''}`,
            hints: ['Không biết M cách góc bao xa cũng tính được. Em xem đáy và chiều cao của tam giác là gì.', `Đáy tam giác là cạnh dưới (${vd(a)} cm). Chiều cao hạ từ M xuống đáy bằng chiều rộng (${b} cm).`, shade === 'tri' ? `${vd(a)} × ${b} : 2 = ?` : `Tam giác = ${vd(a)} × ${b} : 2. Phần tô màu = diện tích hình chữ nhật − diện tích tam giác = ?`] });
      }],
      verify: (q) => Math.abs(q.answer - q.p.a * q.p.b / 2) < 1e-9 },

    /* ---- Bổ sung 2026-12-16 theo đề cuối học kì 1 thật (bộ Kết nối tri thức) và báo cáo "Nâng cao Toán 5 theo đề thật". Câu tự soạn. ---- */
    { id: 'x5j', name: 'Viết số đo dưới dạng số thập phân', req: ['i8'],
      gens: [(lv) => {
        const r5 = (x) => Math.round(x * 1e5) / 1e5, v5 = (x) => String(r5(x)).replace('.', ',');
        const U = [['m', 'cm', 100], ['kg', 'g', 1000], ['km', 'm', 1000], ['tấn', 'kg', 1000], ['tạ', 'kg', 100], ['m²', 'dm²', 100], ['ha', 'm²', 10000]];
        if (lv === 3 && Math.random() < 0.5) {
          const a = rnd(1, 9), b = rnd(0, 9), c = rnd(1, 99), ans = r5(a * 10 + b + c / 100);
          const o = num(`${a} tấn ${b} tạ ${c} kg = … tạ`, ans, { dec: true, digits: 8, p: { t: 3, a, b, c } });
          o.why = {}; [[a * 10 + b + c / 1000, '1 tạ = 100 kg, nên kg là phần trăm của tạ: chỉ có 2 chữ số sau dấu phẩy.'], [a + b / 10 + c / 1000, 'Đề hỏi theo tạ, không phải theo tấn. 1 tấn = 10 tạ.'], [Number(`${a}${b}.${c}`), c < 10 ? `${c} kg = 0,0${c} tạ, phải viết chữ số 0 ở hàng phần mười.` : '']].forEach(([v, m]) => { if (m && r5(v) !== ans) o.why[v5(v)] = m; });
          return Object.assign(o, { explain: `${a} tấn = ${a * 10} tạ; ${c} kg = ${v5(c / 100)} tạ. Vậy ${a * 10} + ${b} + ${v5(c / 100)} = ${v5(ans)} tạ.`,
            hints: [`Đổi hết về tạ: 1 tấn = 10 tạ, 1 tạ = 100 kg.`, `${a} tấn ${b} tạ = ${a * 10 + b} tạ. ${c} kg = ${c} : 100 tạ.`, `${a * 10 + b} + ${v5(c / 100)} = ?`] });
        }
        const u = lv === 1 ? pick(U.slice(0, 4)) : lv === 2 ? pick(U.slice(0, 6)) : pick([U[6], U[6], U[3], U[2]]), [big, sm, k] = u;
        const x = rnd(1, 30), y = lv === 1 ? rnd(k / 10 + 1 > 11 ? 11 : 11, k - 1) : rnd(1, lv === 2 ? 99 : 99), ans = r5(x + y / k);
        const dg = String(k).length - 1, ys = String(y);
        const o = num(`${x} ${big} ${y} ${sm} = … ${big}`, ans, { dec: true, digits: 8, p: { t: 1, x, y, k } });
        o.why = {}; [[x + y / Math.pow(10, ys.length), ys.length < dg ? `1 ${big} = ${k} ${sm}, nên ${y} ${sm} = ${v5(y / k)} ${big}. Phần thập phân phải có đủ ${dg} chữ số.` : ''], [x * k + y, `Đề hỏi theo ${big}, không phải theo ${sm}.`], [x + y / (k * 10), `1 ${big} = ${k} ${sm}, không phải ${k * 10} ${sm}.`]].forEach(([v, m]) => { if (m && r5(v) !== ans && v >= 0) o.why[v5(v)] = m; });
        return Object.assign(o, { explain: `1 ${big} = ${k} ${sm}, nên ${y} ${sm} = ${y}/${k} ${big} = ${v5(y / k)} ${big}. Vậy ${x} ${big} ${y} ${sm} = ${v5(ans)} ${big}.`,
          hints: [ask(`${x} ${big} ${y} ${sm}`, `viết theo ${big}`), `1 ${big} = ${k} ${sm}, nên phần thập phân có ${dg} chữ số. Thiếu thì thêm chữ số 0 vào trước.`, `${y} ${sm} = ${y}/${k} ${big} = ${v5(y / k)} ${big}. ${x} + ${v5(y / k)} = ?`] });
      }],
      verify: (q) => { const p = q.p, ex = p.t === 3 ? (p.a * 1000 + p.b * 100 + p.c) / 100 : (p.x * p.k + p.y) / p.k; return Math.abs(ex - q.answer) < 1e-9; } },

    { id: 'x5k', name: 'Rút về đơn vị với số thập phân', req: ['i11'],
      gens: [(lv) => {
        let n, m, u10; do { n = lv === 1 ? rnd(2, 9) : rnd(6, 40); m = rnd(2, lv === 1 ? 9 : 30); u10 = rnd(12, 95); } while (m === n || u10 % 10 === 0);
        const T = u10 * n / 10, u = u10 / 10;
        if (lv === 3) { const Y = u10 * m / 10;
          return D(`Một xưởng dệt được ${vd(T)} m vải trong ${n} giờ. Hỏi muốn dệt ${vd(Y)} m vải như thế thì cần bao nhiêu giờ?`, m, [[u, 'Đó là số mét vải dệt trong 1 giờ. Đề hỏi số giờ.'], [Y / n, `Trước hết tìm 1 giờ dệt được bao nhiêu mét: ${vd(T)} : ${n}.`]],
            { p: { T, n, Y }, explain: `1 giờ dệt: ${vd(T)} : ${n} = ${vd(u)} m. Số giờ: ${vd(Y)} : ${vd(u)} = ${m} giờ.`, hints: [ask(`${n} giờ dệt ${vd(T)} m`, `số giờ để dệt ${vd(Y)} m`), 'Bước 1: tìm số mét dệt trong 1 giờ. Bước 2: lấy số mét cần dệt chia cho số mét 1 giờ.', `${vd(T)} : ${n} = ${vd(u)}. ${vd(Y)} : ${vd(u)} = ?`] }); }
        const it = pick([['lít dầu', 'can', 'l'], ['ki-lô-gam đường', 'túi', 'kg'], ['mét dây', 'cuộn', 'm']]);
        return D(`Có ${vd(T)} ${it[0]} chia đều vào ${n} ${it[1]}. Hỏi ${m} ${it[1]} như thế có bao nhiêu ${it[0]}?`, u * m, [[u, `Đó là 1 ${it[1]}. Đề hỏi ${m} ${it[1]}.`], [T * m, `Phải tìm 1 ${it[1]} trước (chia cho ${n}), rồi mới nhân ${m}.`], [T / m, 'Hãy rút về 1 ' + it[1] + ' trước.']],
          { p: { T, n, m }, explain: `1 ${it[1]}: ${vd(T)} : ${n} = ${vd(u)} ${it[2]}. ${m} ${it[1]}: ${vd(u)} × ${m} = ${vd(u * m)} ${it[2]}.`, hints: [ask(`${n} ${it[1]} có ${vd(T)} ${it[2]}`, `${m} ${it[1]}`), `Bước 1: chia cho ${n} để tìm 1 ${it[1]}. Bước 2: nhân với ${m}.`, `${vd(T)} : ${n} = ${vd(u)}. ${vd(u)} × ${m} = ?`] });
      }],
      verify: (q) => { const p = q.p; return 'Y' in p ? Math.abs(p.Y / (p.T / p.n) - q.answer) < 1e-6 : Math.abs(p.T / p.n * p.m - q.answer) < 1e-6; } },

    { id: 'x5l', name: 'Thửa ruộng hình thang, thu hoạch', req: ['i12'],
      gens: [(lv) => {
        let a, b, h; do { a = rnd(10, 60); b = rnd(a + 4, 90); h = lv === 1 ? rnd(8, 40) : (a + b) / 2; } while (!Number.isInteger(h) || ((a + b) * h) % 2);
        const S = (a + b) * h / 2, hs = lv === 1 ? `chiều cao ${h} m` : `chiều cao bằng trung bình cộng của hai đáy`;
        if (lv < 3) return D(`Một thửa ruộng hình thang có đáy lớn ${b} m, đáy bé ${a} m, ${hs}. Tính diện tích thửa ruộng (m²).`, S, [[(a + b) * h, 'Diện tích hình thang = (đáy lớn + đáy bé) × chiều cao : 2. Em quên chia 2.'], [a * b, 'Đó không phải công thức hình thang.'], [lv === 2 ? (a + b) * (a + b) / 2 : -1, 'Chiều cao là trung bình cộng hai đáy: (a + b) : 2, chưa phải a + b.']].filter((z) => z[0] >= 0),
          { p: { a, b, h, k: 0 }, explain: `${lv === 2 ? `Chiều cao: (${b} + ${a}) : 2 = ${h} m. ` : ''}Diện tích: (${b} + ${a}) × ${h} : 2 = ${S} m².`, hints: [ask(`đáy ${b} m và ${a} m, ${hs}`, 'diện tích'), lv === 2 ? 'Bước 1: tìm chiều cao = (đáy lớn + đáy bé) : 2. Bước 2: tính diện tích.' : 'Diện tích hình thang = (đáy lớn + đáy bé) × chiều cao : 2.', `(${b} + ${a}) × ${h} : 2 = ?`] });
        const k10 = pick([5, 6, 8, 12, 15]), kg = S * k10 / 10, ta = kg / 100;
        return D(`Một thửa ruộng hình thang có đáy lớn ${b} m, đáy bé ${a} m, chiều cao bằng trung bình cộng của hai đáy. Trung bình cứ 1 m² thu hoạch được ${vd(k10 / 10)} kg thóc. Hỏi thửa ruộng thu hoạch được bao nhiêu tạ thóc?`, ta, [[kg, 'Đó là số ki-lô-gam. Đề hỏi tạ: 1 tạ = 100 kg.'], [kg / 1000, '1 tạ = 100 kg, không phải 1000 kg.'], [(a + b) * h * k10 / 1000, 'Diện tích hình thang phải chia 2.']],
          { p: { a, b, h, k: k10 / 10 }, explain: `Chiều cao: ${h} m. Diện tích: (${b} + ${a}) × ${h} : 2 = ${S} m². Thóc: ${S} × ${vd(k10 / 10)} = ${vd(kg)} kg = ${vd(ta)} tạ.`, hints: [ask(`đáy ${b} m, ${a} m, chiều cao = trung bình cộng hai đáy, 1 m² thu ${vd(k10 / 10)} kg`, 'số tạ thóc'), 'Ba bước: chiều cao → diện tích → số kg thóc, rồi đổi ra tạ.', `(${b} + ${a}) × ${h} : 2 = ${S}. ${S} × ${vd(k10 / 10)} = ${vd(kg)} kg. ${vd(kg)} : 100 = ?`] });
      }],
      verify: (q) => { const p = q.p, S = (p.a + p.b) * p.h / 2; return Math.abs((p.k ? S * p.k / 100 : S) - q.answer) < 1e-6; } },

    { id: 'x5m', name: 'Bánh xe lăn bao nhiêu vòng', req: ['i13'],
      gens: [(lv) => {
        let d, n; do { d = rnd(40, 80); n = lv === 1 ? 1 : rnd(10, 500); } while ((d * 314 * n) % 10);
        const C = d * 314 / 100, L = d * 314 * n / 10000;
        if (lv === 1) return D(`Một bánh xe đạp có đường kính ${d} cm. Tính chu vi bánh xe (cm), lấy π = 3,14.`, C, [[d * 3.14 / 2, 'Chu vi = đường kính × 3,14. Không chia 2.'], [d * d * 3.14, 'Đó gần với công thức diện tích. Chu vi = đường kính × 3,14.']], { p: { d, n: 0 }, explain: `${d} × 3,14 = ${vd(C)} cm.`, hints: [ask(`đường kính ${d} cm`, 'chu vi'), 'Chu vi hình tròn = đường kính × 3,14.', `${d} × 3,14 = ?`] });
        if (lv === 2) return D(`Bánh xe đạp có đường kính ${d} cm. Khi bánh xe lăn ${n} vòng thì xe đi được bao nhiêu mét?`, L, [[C * n, 'Kết quả đó tính bằng xăng-ti-mét. Đổi ra mét: chia cho 100.'], [C, 'Đó là quãng đường của 1 vòng. Đề hỏi ' + n + ' vòng.'], [L / 2, 'Chu vi = đường kính × 3,14, không chia 2.']], { p: { d, n }, explain: `1 vòng: ${d} × 3,14 = ${vd(C)} cm. ${n} vòng: ${vd(C)} × ${n} = ${vd(C * n)} cm = ${vd(L)} m.`, hints: [ask(`đường kính ${d} cm, lăn ${n} vòng`, 'quãng đường (m)'), 'Mỗi vòng bánh xe đi được đúng một chu vi. Nhân với số vòng rồi đổi cm ra m.', `${d} × 3,14 = ${vd(C)}. ${vd(C)} × ${n} = ${vd(C * n)} cm = ? m`] });
        return D(`Bánh xe đạp có đường kính ${d} cm. Xe đi được ${vd(L)} m. Hỏi bánh xe đã lăn bao nhiêu vòng?`, n, [[L / C, 'Đổi quãng đường ra xăng-ti-mét trước (×100) cho cùng đơn vị với chu vi.'], [C, 'Đó là chu vi bánh xe.']], { p: { d, n, L }, explain: `Chu vi: ${d} × 3,14 = ${vd(C)} cm. ${vd(L)} m = ${vd(L * 100)} cm. Số vòng: ${vd(L * 100)} : ${vd(C)} = ${n}.`, hints: [ask(`đường kính ${d} cm, đi ${vd(L)} m`, 'số vòng'), 'Số vòng = quãng đường : chu vi. Nhớ đổi cùng đơn vị.', `Chu vi ${vd(C)} cm. ${vd(L * 100)} : ${vd(C)} = ?`] });
      }],
      verify: (q) => { const p = q.p, C = p.d * 3.14; if (!p.n) return Math.abs(C - q.answer) < 1e-6; if ('L' in p) return Math.abs(p.L * 100 / C - q.answer) < 1e-6; return Math.abs(C * p.n / 100 - q.answer) < 1e-6; } },

    { id: 'x5n', name: 'Chia rồi làm tròn lên, làm tròn xuống', req: ['i11'],
      gens: [(lv) => {
        const up = lv === 1 ? Math.random() < 0.5 : pick([true, false]);
        const c100 = up ? pick(lv === 1 ? [50, 150] : [75, 125, 150, 50]) : pick(lv === 1 ? [150, 250] : [125, 175, 225, 250, 275]);
        let T100; do { T100 = rnd(lv === 1 ? 200 : 800, lv === 3 ? 9999 : 3000); } while (T100 % c100 === 0 || T100 % 5);
        const fl = Math.floor(T100 / c100), ans = up ? fl + 1 : fl, T = T100 / 100, c = c100 / 100;
        const q = up ? `Có ${vd(T)} l nước mắm, rót vào các chai, mỗi chai ${vd(c)} l. Cần ít nhất bao nhiêu chai để chứa hết số nước mắm?` : `Có ${vd(T)} m vải, mỗi bộ quần áo may hết ${vd(c)} m. Hỏi may được nhiều nhất bao nhiêu bộ quần áo?`;
        return numw(q, ans, [[up ? fl : fl + 1, up ? 'Phần nước mắm còn thừa vẫn cần thêm 1 chai.' : 'Phần vải thừa không đủ may thêm một bộ.']], { digits: 4, p: { T100, c100, up },
          explain: `${vd(T)} : ${vd(c)} = ${fl} (dư ${vd((T100 - fl * c100) / 100)}). ${up ? `Còn thừa nên cần thêm 1 chai: ${fl} + 1 = ${ans}.` : `Phần dư không đủ một bộ, nên may được ${ans} bộ.`}`,
          hints: [ask(`${vd(T)} và mỗi ${up ? 'chai' : 'bộ'} ${vd(c)}`, up ? 'số chai ít nhất' : 'số bộ nhiều nhất'), `Chia ${vd(T)} : ${vd(c)}, lấy phần nguyên của thương. Xem phần dư cần thêm 1 hay bỏ đi.`, `${vd(T)} : ${vd(c)} = ${fl},… ${up ? 'Thêm 1 chai cho phần dư.' : 'Bỏ phần dư.'}`] });
      }],
      verify: (q) => { const p = q.p; let k = 0; while ((k + 1) * p.c100 <= p.T100) k++; return q.answer === (p.up ? k + 1 : k); } }
  ];

  /* ============================== DẠNG BỔ SUNG (2026-12-28) ============================== */
  const HINH = { '▲': 'hình tam giác', '●': 'hình tròn', '■': 'hình vuông', '▬': 'hình chữ nhật' };
  const shapeSvg = (seq, gap) => SV(20 + seq.length * 34, 50, seq.map((s, i) => { const x = 27 + i * 34, c = 'fill="#cfe7d5" stroke="#2e7a4b" stroke-width="2"';
    if (i === gap) return `<rect x="${x - 14}" y="10" width="28" height="30" rx="5" fill="none" stroke="#e8a521" stroke-width="2" stroke-dasharray="4 3"/><text x="${x}" y="31" font-size="17" font-weight="700" text-anchor="middle" fill="currentColor">?</text>`;
    return s === '▲' ? `<path d="M${x} 13 L${x + 13} 37 H${x - 13} Z" ${c}/>` : s === '●' ? `<circle cx="${x}" cy="25" r="12" ${c}/>` : s === '■' ? `<rect x="${x - 11}" y="14" width="22" height="22" ${c}/>` : `<rect x="${x - 14}" y="18" width="28" height="14" ${c}/>`; }).join(''), 'Dãy hình xếp theo quy luật');
  L1.push({ id: 'x1m', name: 'Tìm quy luật dãy hình', req: ['a5'],
    gens: [(lv) => {
      const [a, b, c] = shuffle(Object.keys(HINH)), unit = lv === 1 ? [a, b] : lv === 2 ? pick([[a, a, b], [a, b, b]]) : pick([[a, b, c], [a, a, b, b]]);
      const n = unit.length * 2 + (unit.length === 2 ? 3 : 2), seq = Array.from({ length: n }, (_, i) => unit[i % unit.length]), gap = lv === 1 ? n - 1 : rnd(unit.length, n - 1), ans = seq[gap];
      const u = unit.map((s) => HINH[s]).join(', ');
      return mcw('Các hình xếp theo quy luật. Dấu ? là hình nào?', HINH[ans], Object.keys(HINH).filter((s) => s !== ans).map((s) => [HINH[s], 'Em đọc tên từng hình từ trái sang phải, xem nhóm nào lặp lại nhé.']), { visual: shapeSvg(seq, gap), p: { seq, gap, k: unit.length },
        explain: `Nhóm lặp lại là: ${u}. Vậy dấu ? là ${HINH[ans]}.`, hints: ['Đọc tên các hình từ trái sang phải.', `Tìm nhóm hình lặp đi lặp lại. Nhóm này có ${unit.length} hình.`, `Nhóm lặp lại bắt đầu bằng ${HINH[unit[0]]}. Đọc tiếp nhóm đó tới dấu ?.`] });
    }],
    verify: (q) => { const { seq, gap } = q.p, ok = []; for (const s of Object.keys(HINH)) for (let k = 2; k <= 4; k++) { const t = seq.slice(); t[gap] = s; if (t.every((x, i) => i < k || x === t[i - k]) && !ok.includes(s)) ok.push(s); } return ok.length === 1 && HINH[ok[0]] === optVal(q); } });
  const cubes = (hs) => SV(40 + hs.length * 40, 40 + Math.max(...hs) * 30, hs.map((h, i) => Array.from({ length: h }, (_, j) => { const x = 14 + i * 40, y = 26 + (Math.max(...hs) - 1 - j) * 30, c = 'stroke="#2e7a4b" stroke-width="1.5" stroke-linejoin="round"';
    return `<rect x="${x}" y="${y}" width="28" height="28" fill="#cfe7d5" ${c}/><path d="M${x} ${y} l8 -8 h28 l-8 8 Z" fill="#e6f4e9" ${c}/><path d="M${x + 28} ${y} l8 -8 v28 l-8 8 Z" fill="#9fcbb0" ${c}/>`; }).join('')).join(''), 'Các cột khối lập phương');
  L1.push({ id: 'x1n', name: 'Đếm khối lập phương', req: ['a9'],
    gens: [(lv) => {
      let hs; do { hs = Array.from({ length: lv === 1 ? 2 : 3 }, () => rnd(1, 4)); } while (hs.reduce((a, b) => a + b, 0) > 10 || new Set(hs).size === 1);
      const sum = hs.reduce((a, b) => a + b, 0), mx = Math.max(...hs), ch = hs.length * mx - sum, more = lv === 3 || (lv === 2 && Math.random() < 0.4);
      if (!more) return numw('Có tất cả bao nhiêu khối lập phương?', sum, [[sum - 1, 'Em đếm thiếu một khối, đếm lại từng cột nhé.'], [sum + 1, 'Em đếm dư một khối rồi.'], [hs.length, 'Đó là số cột. Đề hỏi số khối.']], { digits: 2, visual: cubes(hs), p: { hs, more }, explain: `Các cột có ${hs.join(', ')} khối. Tất cả: ${hs.join(' + ')} = ${sum} (khối).`, hints: ['Đếm số khối ở từng cột.', `Cột thứ nhất có ${hs[0]} khối.`, `${hs.join(' + ')} = ?`] });
      return numw('Cần thêm ít nhất bao nhiêu khối lập phương để các cột cao bằng nhau?', ch, [[sum, 'Đó là số khối đang có. Đề hỏi cần THÊM bao nhiêu.'], [mx, 'Đó là số khối của cột cao nhất.']], { digits: 2, visual: cubes(hs), p: { hs, more }, explain: `Cột cao nhất có ${mx} khối. Các cột cần thêm: ${hs.map((h) => mx - h).join(' + ')} = ${ch} (khối).`, hints: ['Tìm cột cao nhất.', `Cột cao nhất có ${mx} khối. Mỗi cột thấp hơn cần thêm mấy khối?`, `${hs.map((h) => mx - h).join(' + ')} = ?`] });
    }],
    verify: (q) => { let n = 0; const m = Math.max(...q.p.hs); q.p.hs.forEach((h) => { for (let j = 0; j < m; j++) if (q.p.more ? j >= h : j < h) n++; }); return n === q.answer && n <= 10 && n > 0; } });

  const tableSvg = (T) => SV(210, 160, T.map((r, i) => r.map((v, j) => { const x = 15 + j * 62, y = 12 + i * 46, tot = i === 2 || j === 2; if (i === 2 && j === 2) return ''; return `<rect x="${x}" y="${y}" width="56" height="40" rx="5" fill="${v === '?' ? '#fff2c8' : tot ? 'none' : '#cfe7d5'}" stroke="${tot ? '#8a8f98' : '#2e7a4b'}" stroke-width="1.5" ${tot ? 'stroke-dasharray="4 3"' : ''}/><text x="${x + 28}" y="${y + 27}" font-size="18" font-weight="700" text-anchor="middle" fill="${tot ? 'currentColor' : '#1d2a1b'}">${v}</text>`; }).join('')).join(''), 'Bảng số có tổng mỗi hàng, mỗi cột');
  L2.push({ id: 'x2y', name: 'Bảng số bí ẩn', req: ['m12', 'm13'],
    gens: [(lv) => {
      const R = lv === 1 ? [5, 20] : [11, 45]; let a, b, c, d; do { [a, b, c, d] = [0, 0, 0, 0].map(() => rnd(...R)); } while (Math.max(a + b, c + d, a + c) > 99 || a === d || b === c);
      const T = lv === 3 ? [['', b, a + b], ['', '?', c + d], [a + c, '', '']] : [['', b, a + b], ['?', d, ''], [a + c, '', '']], ans = lv === 3 ? d : c;
      const s1 = `Hàng trên: ${a + b} − ${b} = ${a}`, s2 = `cột trái: ${a + c} − ${a} = ${c}`, s3 = `hàng dưới: ${c + d} − ${c} = ${d}`;
      return numw('Ô nét đứt cuối mỗi hàng, mỗi cột là tổng của hai ô màu xanh trong hàng, cột đó. Tìm số ở ô có dấu ?.', ans, [[a, 'Đó là số ở ô trên bên trái. Còn phải tính tiếp.'], [lv === 3 ? c : a + c, lv === 3 ? 'Đó là số ở ô dưới bên trái. Còn một bước nữa.' : 'Đó là tổng của cả cột.']], { digits: 2, visual: tableSvg(T), p: { b, r1: a + b, c1: a + c, r2: c + d, three: lv === 3 },
        explain: `${s1}; ${s2}${lv === 3 ? `; ${s3}` : ''}. Số cần tìm là ${ans}.`, hints: ['Bắt đầu từ hàng đã biết tổng và biết một ô.', `Hàng trên: ? + ${b} = ${a + b}. Tìm ô trên bên trái trước.`, `${s1}. Dùng số này cho cột trái: ${a + c} − ${a} = ?${lv === 3 ? ' Rồi tính hàng dưới.' : ''}`] });
    }],
    verify: (q) => { const p = q.p, sol = []; for (let a = 0; a < 100; a++) for (let c = 0; c < 100; c++) if (a + p.b === p.r1 && a + c === p.c1) sol.push(p.three ? p.r2 - c : c); return sol.length === 1 && sol[0] === q.answer; } });

  L3.push({ id: 'x3r', name: 'Tìm chữ số bị xoá trong phép tính', req: ['c2'],
    gens: [(lv) => {
      const plus = Math.random() < 0.5; let x, y; do { x = rnd(120, 890); y = rnd(105, 780); } while (plus ? x + y > 999 : x - y < 100);
      const z = plus ? x + y : x - y, X = [...String(x)], Y = [...String(y)], i = lv === 1 ? 2 : lv === 2 ? 1 : rnd(0, 1), j = 2;
      const ans = lv === 3 ? Number(X[i]) + Number(Y[j]) : Number(X[i]);
      const XX = X.map((d, k) => (k === i ? '☐' : d)).join(''), YY = Y.map((d, k) => (lv === 3 && k === j ? '☐' : d)).join(''), op = plus ? '+' : '−';
      return numw(lv === 3 ? 'Hai chữ số trong phép tính bị xoá. Tổng của hai chữ số bị xoá là bao nhiêu?' : 'Một chữ số trong phép tính bị xoá. Chữ số đó là số nào?', ans, lv === 3 ? [[Number(X[i]), 'Đó mới là một chữ số. Đề hỏi tổng của hai chữ số.']] : [[ans - 1, 'Em kiểm tra lại phần nhớ.'], [ans + 1, 'Em kiểm tra lại phần nhớ.']].filter((t) => t[0] < 10), { digits: 2, visual: g.U.column(XX, op, YY).replace('</span></div>', `</span><span></span><span>${z}</span></div>`), p: { XX, YY, z, plus, two: lv === 3 },
        explain: `Phép tính đúng: ${x} ${op} ${y} = ${z}. ${lv === 3 ? `Hai chữ số bị xoá là ${X[i]} và ${Y[j]}, tổng là ${ans}.` : `Chữ số bị xoá là ${ans}.`}`, hints: ['Tính từ hàng đơn vị sang hàng chục, rồi hàng trăm.', 'Ở mỗi hàng, hỏi: số nào cộng (hoặc trừ) thì ra chữ số ở kết quả? Nhớ phần nhớ của hàng trước.', `Thử lại: thay chữ số tìm được vào, tính xem có ra ${z} không.`] });
    }],
    verify: (q) => { const p = q.p, sol = []; for (let a = 0; a < 10; a++) for (let b = 0; b < (p.two ? 10 : 1); b++) { if (p.XX[0] === '☐' && !a) continue; const x = +p.XX.replace('☐', a), y = +p.YY.replace('☐', b); if ((p.plus ? x + y : x - y) === p.z) sol.push(p.two ? a + b : a); } return sol.length === 1 && sol[0] === q.answer; } });

  L4.push({ id: 'x4n', name: 'Tính nhanh dãy cộng trừ xen kẽ', req: ['f13'],
    gens: [(lv) => {
      const d = lv === 1 ? 1 : lv === 2 ? pick([2, 5]) : pick([3, 4, 10]), k = lv === 1 ? rnd(4, 5) : rnd(6, 12), start = d * (2 * k - 1) + rnd(0, 9) * (lv === 1 ? 1 : d), n = 2 * k;
      const v = Array.from({ length: n }, (_, i) => start - i * d), S = k * d, long = n > 8, show = long ? [...v.slice(0, 4).map((x, i) => (i ? (i % 2 ? ' − ' : ' + ') : '') + fmt(x)), ' + … + ', `${fmt(v[n - 2])} − ${fmt(v[n - 1])}`].join('') : v.map((x, i) => (i ? (i % 2 ? ' − ' : ' + ') : '') + fmt(x)).join('');
      return numw(`Tính nhanh: ${show}`, S, [[d, 'Đó mới là kết quả của một cặp.'], [n * d, 'Đó là em nhân với số số hạng. Phải nhân với số CẶP (chia đôi).'], [S - d, 'Em đếm thiếu một cặp.'], [S + d, 'Em đếm dư một cặp.']], { digits: 4, p: { start, d, n }, explain: `Ghép từng cặp: ${v[0]} − ${v[1]} = ${d}. Dãy có ${n} số nên có ${n} : 2 = ${k} cặp. Kết quả: ${k} × ${d} = ${S}.`,
        hints: ['Đừng tính từ trái sang phải. Ghép hai số cạnh nhau thành một cặp.', `Mỗi cặp bằng ${d}. Dãy có bao nhiêu cặp?${long ? ` Số số hạng = (${v[0]} − ${v[n - 1]}) : ${d} + 1 = ${n}.` : ''}`, `Có ${k} cặp, mỗi cặp bằng ${d}: ${k} × ${d} = ?`] });
    }],
    verify: (q) => { let s = 0; for (let i = 0; i < q.p.n; i++) s += (i % 2 ? -1 : 1) * (q.p.start - i * q.p.d); return s === q.answer && q.p.start - (q.p.n - 1) * q.p.d >= 0; } });
  const EXT = {};
  const extreme = (n, big, par) => { const key = n + '|' + big + '|' + par; if (EXT[key]) return EXT[key]; const lo = 10 ** (n - 1), hi = 10 ** n - 1; for (let x = big ? hi : lo; ; x += big ? -1 : 1) if (new Set(String(x)).size === n && (par === null || x % 2 === par)) return (EXT[key] = x); };
  L4.push({ id: 'x4o', name: 'Số lớn nhất, bé nhất theo điều kiện', req: ['f3', 'f7'],
    gens: [(lv) => {
      const n = lv === 1 ? 5 : pick([5, 6]), big = Math.random() < 0.5, par = lv === 1 ? null : pick([0, 1]), W5 = { 5: 'năm', 6: 'sáu' }[n], ten = (b) => `${par === null ? '' : par ? ' lẻ' : ' chẵn'} ${b ? 'lớn nhất' : 'bé nhất'} có ${W5} chữ số khác nhau`;
      const A = extreme(n, true, par), B = extreme(n, false, par), diff = lv === 3, ans = diff ? A - B : big ? A : B, plain = par === null ? (big ? 10 ** n - 1 : 10 ** (n - 1)) : big ? 10 ** n - (par ? 1 : 2) : 10 ** (n - 1) + par;
      return numw(diff ? `Tính hiệu của số${ten(true)} và số${ten(false)}.` : `Viết số${ten(big)}.`, ans, diff ? [[A, 'Đó là số lớn nhất. Còn phải trừ đi số bé nhất.']] : [[plain, 'Các chữ số phải KHÁC NHAU.'], [big ? B : A, big ? 'Đó là số bé nhất.' : 'Đó là số lớn nhất.']], { digits: 6, p: { n, big, par, diff },
        explain: diff ? `Số lớn nhất: ${fmt(A)}. Số bé nhất: ${fmt(B)}. Hiệu: ${fmt(A)} − ${fmt(B)} = ${fmt(ans)}.` : `Chọn chữ số ${big ? 'lớn' : 'bé'} nhất có thể từ hàng cao nhất sang phải, không lặp lại${big ? '' : ', chữ số đầu khác 0'}${par === null ? '' : par ? ', chữ số cuối là số lẻ' : ', chữ số cuối là số chẵn'}: ${fmt(ans)}.`,
        hints: ['Chọn chữ số cho hàng cao nhất trước, rồi lần lượt sang phải.', `Muốn số lớn nhất thì chọn 9, 8, 7…; muốn bé nhất thì chọn 1, 0, 2, 3…${par === null ? '' : ' Chú ý chữ số hàng đơn vị phải ' + (par ? 'lẻ.' : 'chẵn.')}`, diff ? `Số lớn nhất là ${fmt(A)}, số bé nhất là ${fmt(B)}. Lấy số lớn trừ số bé.` : `Bốn chữ số đầu là ${fmt(String(ans).slice(0, 4)).replace(' ', '')}. Tìm tiếp các chữ số còn lại.`] });
    }],
    verify: (q) => { const p = q.p, fits = (x) => new Set(String(x)).size === p.n && (p.par === null || x % 2 === p.par); const f = (big) => { let ds = [], used = {}; const go = (k) => { if (k === p.n) return fits(+ds.join('')); for (let i = 0; i < 10; i++) { const d = big ? 9 - i : i; if (used[d] || (!k && !d)) continue; used[d] = 1; ds.push(d); if (go(k + 1)) return true; ds.pop(); used[d] = 0; } return false; }; go(0); return +ds.join(''); }; return q.answer === (p.diff ? f(true) - f(false) : f(p.big)); } });

  L5.push({ id: 'x5o', name: 'Số dư trong phép chia số thập phân', req: ['i11'],
    gens: [(lv) => {
      const dp = lv === 1 ? 1 : 2, m = 10 ** dp; let b, A; do { b = lv === 3 ? rnd(12, 45) : rnd(3, 9); A = rnd(b * m, b * m * (lv === 3 ? 4 : 9)); } while (A % b === 0 || A % 10 === 0);
      const q0 = Math.floor(A / b), r = A % b, ans = r / m, wn = dp === 1 ? 'một chữ số' : 'hai chữ số';
      return numw(`Thực hiện phép chia ${vd(A / m)} : ${b}, thương chỉ lấy đến ${wn} ở phần thập phân. Số dư của phép chia là bao nhiêu?`, ans, [[r, `Chữ số cuối của số bị chia ở hàng ${dp === 1 ? 'phần mười' : 'phần trăm'}, nên số dư là ${vd(ans)}, không phải ${r}.`], [r / (m * 10), 'Em dóng lại dấu phẩy của số bị chia xuống số dư nhé.']], { dec: true, digits: 5, p: { A, b, m },
        explain: `${vd(A / m)} : ${b} = ${vd(q0 / m)} (dư ${vd(ans)}). Thử lại: ${vd(q0 / m)} × ${b} + ${vd(ans)} = ${vd(A / m)}.`, hints: ['Đặt tính chia như bình thường. Số dư phải dóng theo dấu phẩy của số bị chia.', `Thương là ${vd(q0 / m)}.`, `Số dư = số bị chia − thương × số chia = ${vd(A / m)} − ${vd(q0 / m)} × ${b} = ?`] });
    }],
    verify: (q) => { const { A, b, m } = q.p; let r = A; while (r >= b) r -= b; return Math.abs(r / m - q.answer) < 1e-9 && r > 0; } });

  /* ---------- Dạng thêm 2027-01-01, theo đề cuối học kì 1. moi: true để đề thi thử 1-5 không lấy (nội dung các đề đó phải giữ nguyên) ---------- */
  L1.push({ id: 'x1o', name: 'Đếm hình vuông', req: ['a5'], moi: true,
    gens: [(lv) => {
      const [r, c] = pick(lv === 1 ? [[1, 2], [1, 3], [1, 4]] : lv === 2 ? [[1, 4], [1, 5], [2, 2]] : [[2, 2], [2, 3]]), them = rnd(lv === 1 ? 1 : 0, r === 2 && c === 3 ? 2 : 3), u = 36, W0 = 20 + c * u;
      let t = ''; for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) t += `<rect x="${10 + j * u}" y="${10 + i * u}" width="${u}" height="${u}" fill="#fff7dc" stroke="currentColor" stroke-width="2.5"/>`;
      for (let k = 0; k < them; k++) t += `<rect x="${W0 + 8 + k * 42}" y="${10 + (r - 1) * u / 2}" width="30" height="30" fill="#cfe7d5" stroke="currentColor" stroke-width="2.5"/>`;
      const g0 = countRect(r, c, true), ans = g0 + them, nho = r * c + them;
      return numw('Hình dưới đây có tất cả bao nhiêu hình vuông?', ans, [[nho, r > 1 ? 'Em mới đếm các hình vuông nhỏ. Bốn hình vuông nhỏ ghép lại thành một hình vuông to nữa.' : 'Em đếm lại từng hình nhé.'], [g0, them ? 'Em nhớ đếm cả những hình vuông đứng riêng bên phải nhé.' : '']].filter((x) => x[1]), { digits: 2, visual: SV(W0 + them * 42 + 12, 20 + r * u, t, 'Các hình vuông'), p: { r, c, them },
        explain: r > 1 ? `Có ${nho} hình vuông nhỏ và ${g0 - r * c} hình vuông to ghép từ 4 hình nhỏ. Tất cả: ${nho} + ${g0 - r * c} = ${ans}.` : `Đếm lần lượt được ${ans} hình vuông.`, hints: ['Đếm các hình vuông nhỏ trước, đánh dấu hình đã đếm.', r > 1 ? 'Nhìn xem 4 hình vuông nhỏ cạnh nhau có ghép thành hình vuông to không.' : 'Đếm phần dính liền, rồi đếm phần đứng riêng.', r > 1 ? `${nho} hình nhỏ + ${g0 - r * c} hình to = ?` : `${c} + ${them} = ?`] });
    }],
    verify: (q) => { const { r, c, them } = q.p; let n = them; for (let k = 1; k <= Math.min(r, c); k++) n += (r - k + 1) * (c - k + 1); return n === q.answer && n <= 10; } });
  L1.push({ id: 'x1p', name: 'Đoán hai số bí mật', req: ['a8'], moi: true,
    gens: [(lv) => {
      let a, b; do { a = rnd(2, 8); b = rnd(1, a - 1); } while (a + b > (lv === 1 ? 7 : 10)); const S = a + b, D = a - b, to = lv < 3 || Math.random() < 0.5;
      return numw(`Mít nghĩ ra hai số. Cộng hai số được ${S}. Lấy số lớn trừ số bé được ${D}. Số ${to ? 'lớn' : 'bé'} là số mấy?`, to ? a : b, [[to ? b : a, `Đó là số ${to ? 'bé' : 'lớn'}. Đề hỏi số ${to ? 'lớn' : 'bé'}.`]], { digits: 2, p: { S, D, to }, explain: `Hai số là ${a} và ${b}: ${a} + ${b} = ${S}, ${a} − ${b} = ${D}.`, hints: [`Tìm các cặp số cộng lại được ${S}.`, 'Với mỗi cặp, thử lấy số lớn trừ số bé.', `Cặp nào trừ nhau được ${D}?`] });
    }],
    verify: (q) => { const { S, D, to } = q.p, c = []; for (let x = 0; x <= S; x++) if (x >= S - x && x - (S - x) === D) c.push(to ? x : S - x); return c.length === 1 && c[0] === q.answer; } });
  L2.push({ id: 'x2z', name: 'Tổng, hiệu thay đổi thế nào', req: ['m3'], moi: true,
    gens: [(lv) => {
      const S = rnd(35, 70), k = rnd(3, 12); let h; do h = rnd(3, 12); while (h === k);
      if (lv === 1) { const up = rnd(0, 1); return numw(`Hai số có tổng là ${S}. Nếu ${up ? 'thêm' : 'bớt'} ${k} đơn vị ở số hạng thứ nhất và giữ nguyên số hạng thứ hai thì tổng mới là bao nhiêu?`, up ? S + k : S - k, [[up ? S - k : S + k, up ? 'Một số hạng tăng lên thì tổng cũng tăng lên.' : 'Một số hạng giảm đi thì tổng cũng giảm đi.'], [S, 'Một số hạng đã thay đổi nên tổng cũng thay đổi.']], { p: { S, x: up ? k : -k, y: 0 }, explain: `Một số hạng ${up ? 'thêm' : 'bớt'} ${k} thì tổng cũng ${up ? 'thêm' : 'bớt'} ${k}: ${S} ${up ? '+' : '−'} ${k} = ${up ? S + k : S - k}.`, hints: ['Số hạng thứ hai giữ nguyên.', `Tổng sẽ ${up ? 'tăng' : 'giảm'} đúng bằng phần ${up ? 'thêm vào' : 'bớt đi'}.`, `${S} ${up ? '+' : '−'} ${k} = ?`] }); }
      const d = lv === 3 ? 1 : -1, r = S + k + d * h;
      return numw(`Hai số có tổng là ${S}. Nếu thêm ${k} đơn vị vào số hạng thứ nhất và ${d > 0 ? 'thêm' : 'bớt'} ${h} đơn vị ở số hạng thứ hai thì tổng mới là bao nhiêu?`, r, [[S + k, 'Em mới tính thay đổi của số hạng thứ nhất.'], [S + k - d * h, `Số hạng thứ hai được ${d > 0 ? 'thêm vào, nên phải cộng' : 'bớt đi, nên phải trừ'}.`]], { p: { S, x: k, y: d * h }, explain: `${S} + ${k} ${d > 0 ? '+' : '−'} ${h} = ${r}.`, hints: ['Xem từng số hạng thay đổi thế nào.', `Số hạng thứ nhất thêm ${k} nên tổng thành ${S + k}.`, `${S + k} ${d > 0 ? '+' : '−'} ${h} = ?`] });
    }],
    verify: (q) => { const { S, x, y } = q.p; for (const a of [13, 20]) if (a + x + (S - a) + y !== q.answer) return false; return q.answer > 0 && q.answer <= 100; } });
  L3.push({ id: 'x3s', name: 'Tìm số theo tổng các chữ số', req: ['c1'], moi: true,
    gens: [(lv) => {
      const ba = lv > 1, N = ba ? range(100, 999) : range(10, 99), cs = (n) => [...String(n)].reduce((a, b) => a + +b, 0), S = rnd(ba ? 4 : 3, ba ? 20 : 12), lon = rnd(0, 1), khac = lv === 3;
      const ok = N.filter((n) => cs(n) === S && (!khac || new Set(String(n)).size === 3)); const ans = lon ? Math.max(...ok) : Math.min(...ok), plain = N.filter((n) => cs(n) === S);
      return numw(`Tìm số ${lon ? 'lớn' : 'bé'} nhất có ${ba ? 'ba' : 'hai'} chữ số${khac ? ' khác nhau' : ''}, biết tổng các chữ số của số đó bằng ${S}.`, ans, [[lon ? Math.min(...ok) : Math.max(...ok), `Đó là số ${lon ? 'bé' : 'lớn'} nhất. Đề hỏi số ${lon ? 'lớn' : 'bé'} nhất.`]].concat(khac ? [[lon ? Math.max(...plain) : Math.min(...plain), 'Số này có chữ số bị lặp lại. Đề cần các chữ số khác nhau.']] : []), { p: { S, ba, khac, lon }, explain: `Muốn số ${lon ? 'lớn' : 'bé'} nhất thì chữ số hàng ${ba ? 'trăm' : 'chục'} phải ${lon ? 'lớn' : 'bé'} nhất có thể. Số cần tìm là ${ans}, vì ${[...String(ans)].join(' + ')} = ${S}.`, hints: [`Muốn số ${lon ? 'lớn' : 'bé'} nhất, chọn chữ số hàng ${ba ? 'trăm' : 'chục'} trước.`, `Chữ số hàng ${ba ? 'trăm' : 'chục'} là ${String(ans)[0]}.`, `Các chữ số còn lại có tổng là ${S} − ${String(ans)[0]} = ${S - +String(ans)[0]}. Chọn sao cho số ${lon ? 'lớn' : 'bé'} nhất.`] });
    }],
    verify: (q) => { const { S, ba, khac, lon } = q.p; let best = null; for (let a = 1; a < 10; a++) for (let b = 0; b < 10; b++) for (let c = 0; c < (ba ? 10 : 1); c++) { if (a + b + c !== S || (khac && (a === b || b === c || a === c))) continue; const n = ba ? a * 100 + b * 10 + c : a * 10 + b; if (best === null || (lon ? n > best : n < best)) best = n; } return best === q.answer; } });
  L3.push({ id: 'x3t', name: 'Hình tròn xếp khít trong hình chữ nhật', req: ['c9'], moi: true,
    gens: [(lv) => {
      const n = rnd(2, lv === 1 ? 3 : 5), r = rnd(2, 9), L = n * 2 * r, R = 26, kieu = lv === 1 ? 'dai' : lv === 2 ? pick(['dai', 'bk']) : pick(['bk', 'tam']);
      const vis = SV(20 + n * 2 * R, 20 + 2 * R, `<rect x="10" y="10" width="${n * 2 * R}" height="${2 * R}" fill="#fff7dc" stroke="currentColor" stroke-width="2.5"/>` + range(0, n - 1).map((i) => `<circle cx="${10 + R + i * 2 * R}" cy="${10 + R}" r="${R}" fill="#cfe7d5" stroke="#2e7a4b" stroke-width="2"/><circle cx="${10 + R + i * 2 * R}" cy="${10 + R}" r="2.5" fill="currentColor"/>`).join(''), 'Các hình tròn bằng nhau xếp khít trong hình chữ nhật');
      const ex = { visual: vis, unit: 'cm', p: { n, r, kieu } }, dau = `${n} hình tròn bằng nhau xếp khít trong hình chữ nhật như hình vẽ.`;
      if (kieu === 'dai') return numw(`${dau} Mỗi hình tròn có bán kính ${r} cm. Chiều dài hình chữ nhật là bao nhiêu xăng-ti-mét?`, L, [[n * r, `${r} cm là bán kính. Mỗi hình tròn chiếm một đường kính, tức là 2 lần bán kính.`]], Object.assign(ex, { explain: `Đường kính: ${r} × 2 = ${2 * r} (cm). Chiều dài: ${2 * r} × ${n} = ${L} (cm).`, hints: ['Chiều dài hình chữ nhật bằng mấy đường kính?', `Đường kính mỗi hình tròn: ${r} × 2 = ${2 * r} (cm).`, `${2 * r} × ${n} = ?`] }));
      if (kieu === 'bk') return numw(`${dau} Chiều dài hình chữ nhật là ${L} cm. Bán kính mỗi hình tròn là bao nhiêu xăng-ti-mét?`, r, [[2 * r, 'Đó là đường kính. Bán kính bằng một nửa đường kính.']], Object.assign(ex, { explain: `Đường kính: ${L} : ${n} = ${2 * r} (cm). Bán kính: ${2 * r} : 2 = ${r} (cm).`, hints: ['Chiều dài hình chữ nhật bằng mấy đường kính?', `Đường kính: ${L} : ${n} = ${2 * r} (cm).`, `Bán kính: ${2 * r} : 2 = ?`] }));
      return numw(`${dau} Mỗi hình tròn có bán kính ${r} cm. Khoảng cách từ tâm hình tròn đầu tiên đến tâm hình tròn cuối cùng là bao nhiêu xăng-ti-mét?`, L - 2 * r, [[L, 'Đó là chiều dài cả hình chữ nhật. Từ tâm đầu đến tâm cuối ngắn hơn.']], Object.assign(ex, { explain: `Hai tâm cạnh nhau cách nhau một đường kính: ${2 * r} cm. Có ${n - 1} khoảng: ${2 * r} × ${n - 1} = ${L - 2 * r} (cm).`, hints: ['Hai tâm cạnh nhau cách nhau mấy bán kính?', `Hai tâm cạnh nhau cách nhau ${2 * r} cm.`, `Có ${n - 1} khoảng như thế: ${2 * r} × ${n - 1} = ?`] }));
    }],
    verify: (q) => { const { n, r, kieu } = q.p, tam = range(0, n - 1).map((i) => r + i * 2 * r), end = tam[n - 1] + r; return q.answer === (kieu === 'dai' ? end : kieu === 'bk' ? end / n / 2 : tam[n - 1] - tam[0]); } });
  L4.push({ id: 'x4p', name: 'Tổng – hiệu với hai đơn vị đo', req: ['f14'], moi: true,
    gens: [(lv) => {
      const [big, small, k, a1, v] = pick([['tấn', 'tạ', 10, 'Hai xe chở', 'hàng'], ['tạ', 'kg', 100, 'Hai thửa ruộng thu hoạch được', 'thóc'], ['tấn', 'kg', 1000, 'Hai kho chứa', 'gạo']]), w = a1.includes('xe') ? 'xe' : a1.includes('kho') ? 'kho' : 'thửa ruộng';
      const u = k === 10 ? 1 : 10; let hi, lo; do { lo = rnd(k, 4 * k); lo -= lo % u; hi = lo + rnd(1, Math.floor(k * 0.9 / u)) * u; } while ((hi + lo) % k === 0 || hi === lo); const S = hi + lo, D = hi - lo, to = lv === 1 || rnd(0, 1);
      return numw(`${a1} tất cả ${Math.floor(S / k)} ${big} ${S % k} ${small} ${v}. ${w[0].toUpperCase() + w.slice(1)} thứ nhất nhiều hơn ${w} thứ hai ${D} ${small}. Hỏi ${w} thứ ${to ? 'nhất' : 'hai'} có bao nhiêu ${small === 'kg' ? 'ki-lô-gam' : small} ${v}?`, to ? hi : lo, [[to ? lo : hi, `Đó là số ${v} của ${w} thứ ${to ? 'hai' : 'nhất'}.`], [S, `Em mới đổi ra ${small}, chưa tìm hai số.`]], { unit: small, digits: 5, p: { S, D, to },
        explain: `Đổi: ${Math.floor(S / k)} ${big} ${S % k} ${small} = ${fmt(S)} ${small}. ${to ? `Số lớn: (${fmt(S)} + ${D}) : 2 = ${fmt(hi)}` : `Số bé: (${fmt(S)} − ${D}) : 2 = ${fmt(lo)}`} (${small}).`, hints: [`Hai số đo chưa cùng đơn vị. Đổi tất cả ra ${small} trước.`, `Tổng là ${fmt(S)} ${small}, hiệu là ${D} ${small}.`, to ? `Số lớn = (${fmt(S)} + ${D}) : 2 = ?` : `Số bé = (${fmt(S)} − ${D}) : 2 = ?`] });
    }],
    verify: (q) => { const { S, D, to } = q.p; for (let x = 0; x <= S; x++) if (x - (S - x) === D) return q.answer === (to ? x : S - x); return false; } });
  L4.push({ id: 'x4q', name: 'Tổng – hiệu về tuổi ba người', req: ['f14'], moi: true,
    gens: [(lv) => {
      const con = rnd(6, 12), me = con + rnd(24, 30), d = rnd(2, 6), bo = me + d, T = bo + me + con, hoi = lv === 1 ? 'bố' : pick(['bố', 'mẹ']), an = lv === 3, hm = me - con;
      return numw(an ? `Tổng số tuổi của bố, mẹ và con là ${T} tuổi. Con ${con} tuổi, bố hơn mẹ ${d} tuổi. Hỏi 3 năm nữa ${hoi} bao nhiêu tuổi?` : `Tổng số tuổi của bố, mẹ và con là ${T} tuổi. Con ${con} tuổi, bố hơn mẹ ${d} tuổi. Hỏi ${hoi} bao nhiêu tuổi?`, (hoi === 'bố' ? bo : me) + (an ? 3 : 0), [[(hoi === 'bố' ? me : bo) + (an ? 3 : 0), `Đó là tuổi ${hoi === 'bố' ? 'mẹ' : 'bố'}.`], [T - con, 'Đó là tổng số tuổi của bố và mẹ.']].concat(an ? [[hoi === 'bố' ? bo : me, 'Đó là tuổi hiện nay. Đề hỏi 3 năm nữa.']] : []), { unit: 'tuổi', p: { T, con, d, hoi, an },
        explain: `Tổng tuổi bố và mẹ: ${T} − ${con} = ${bo + me}. ${hoi === 'bố' ? `Tuổi bố: (${bo + me} + ${d}) : 2 = ${bo}` : `Tuổi mẹ: (${bo + me} − ${d}) : 2 = ${me}`}.${an ? ` Ba năm nữa: ${hoi === 'bố' ? bo : me} + 3 = ${(hoi === 'bố' ? bo : me) + 3}.` : ''}`, hints: ['Bớt tuổi con ra khỏi tổng thì còn tổng tuổi của ai?', `Bố và mẹ có tổng ${bo + me} tuổi, hiệu ${d} tuổi.`, hoi === 'bố' ? `Tuổi bố = (${bo + me} + ${d}) : 2${an ? ', rồi cộng thêm 3' : ''} = ?` : `Tuổi mẹ = (${bo + me} − ${d}) : 2${an ? ', rồi cộng thêm 3' : ''} = ?`] });
    }],
    verify: (q) => { const { T, con, d, hoi, an } = q.p; for (let m = 1; m < T; m++) if (m + d + m + con === T) return q.answer === (hoi === 'bố' ? m + d : m) + (an ? 3 : 0); return false; } });
  L4.push({ id: 'x4r', name: 'Đếm góc nhọn, góc vuông, góc tù', req: ['f6'], moi: true,
    gens: [(lv) => {
      const kinds = ['nhọn', 'vuông', 'tù']; let A, dem, k, t = 0;
      do { const n = lv === 1 ? 1 : 2; A = [0, ...shuffle([30, 45, 60, 90, 120, 135, 150]).slice(0, n), lv === 3 ? pick([120, 150, 180]) : pick([90, 120, 150])]; A = [...new Set(A)].sort((a, b) => a - b); dem = { nhọn: 0, vuông: 0, tù: 0 }; A.forEach((x, i) => A.slice(i + 1).forEach((y) => { const g0 = y - x; if (g0 < 90) dem.nhọn++; else if (g0 === 90) dem.vuông++; else if (g0 < 180) dem.tù++; })); k = pick(kinds); } while ((A.length < (lv === 1 ? 3 : 4) || !dem[k]) && t++ < 200);
      const N = 'ABCD', pt = (a, r) => [130 + r * Math.cos(a * Math.PI / 180), 120 - r * Math.sin(a * Math.PI / 180)].map((x) => x.toFixed(1));
      let s = `<circle cx="130" cy="120" r="3.5" fill="currentColor"/><text x="124" y="140" font-size="15" font-weight="700" fill="currentColor">O</text>`; A.forEach((a, i) => { const [x, y] = pt(a, 100), [tx, ty] = pt(a, 114); s += `<line x1="130" y1="120" x2="${x}" y2="${y}" ${LN}/><text x="${tx}" y="${+ty + 5}" font-size="15" font-weight="700" text-anchor="middle" fill="currentColor">${N[i]}</text>`; });
      const ten = (kk) => A.flatMap((x, i) => A.slice(i + 1).map((y, j) => [y - x, `${N[i]}O${N[i + 1 + j]}`])).filter(([g0]) => (kk === 'nhọn' ? g0 < 90 : kk === 'vuông' ? g0 === 90 : g0 > 90 && g0 < 180)).map((x) => x[1]), do0 = A.slice(1).map((y, i) => `góc ${N[i]}O${N[i + 1]} bằng ${y - A[i]}°`).join(', ');
      return numw(`Trong hình vẽ, ${do0}. Hỏi có bao nhiêu góc ${k} đỉnh O?`, dem[k], [[A.length - 1, 'Em mới xét các góc nằm cạnh nhau. Nhớ xét cả góc ghép từ hai, ba góc nhỏ.']], { digits: 2, visual: SV(260, 146, s, 'Các tia chung gốc O'), p: { A, k }, explain: `Các góc ${k}: ${ten(k).join(', ')}. Có ${dem[k]} góc ${k}.`, hints: ['Góc nhọn bé hơn 90°, góc vuông bằng 90°, góc tù lớn hơn 90° và bé hơn 180°.', 'Xét từng góc nhỏ, rồi xét góc ghép từ hai góc nhỏ cạnh nhau, rồi ba góc.', `Cộng số đo để biết góc ghép lớn bao nhiêu, rồi đếm góc ${k}.`] });
    }],
    verify: (q) => { const { A, k } = q.p; let n = 0; for (let i = 0; i < A.length; i++) for (let j = 0; j < i; j++) { const d = A[i] - A[j]; if (k === 'nhọn' ? d < 90 : k === 'vuông' ? d === 90 : d > 90 && d < 180) n++; } return n === q.answer && n > 0; } });
  L5.push({ id: 'x5p', name: 'Hình ghép từ hình chữ nhật và nửa hình tròn', req: ['i13'], moi: true,
    gens: [(lv) => {
      const d = lv === 1 ? pick([10, 20]) : rnd(2, 20) * 2, r = d / 2, a = d + rnd(5, 40), tron = Math.round(d * 314) / 100, P = r3(2 * a + tron), Sd = r3(r * r * 3.14), St = r3(a * d + Sd), dt = lv === 3 || (lv === 2 && rnd(0, 1)), sc = 150 / a, H = Math.max(36, Math.min(80, d * sc)), R = H / 2;
      const vis = SV(150 + 2 * R + 24, H + 44, `<path d="M${12 + R} 12 h150 a${R} ${R} 0 0 1 0 ${H} h-150 a${R} ${R} 0 0 1 0 ${-H} z" fill="#cfe7d5" stroke="#2e7a4b" stroke-width="2.5"/><path d="M${12 + R} 12 v${H} M${162 + R} 12 v${H}" stroke="#2e7a4b" stroke-width="1.5" stroke-dasharray="4 3"/><text x="${87 + R}" y="${H + 32}" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor">${a} m</text><text x="${20 + R}" y="${16 + R}" font-size="14" font-weight="700" fill="#1d2a1b">${d} m</text>`, 'Sân gồm hình chữ nhật và hai nửa hình tròn');
      const de = `Một cái sân gồm hình chữ nhật dài ${a} m, rộng ${d} m và hai nửa hình tròn ở hai đầu, đường kính bằng chiều rộng hình chữ nhật.`;
      return dt ? numw(`${de} Diện tích cái sân là bao nhiêu mét vuông?`, St, [[a * d, 'Em mới tính phần hình chữ nhật.'], [r3(a * d + d * d * 3.14), `${d} m là đường kính, bán kính là ${vd(r)} m.`]], { dec: true, digits: 7, unit: 'm²', visual: vis, p: { a, d, dt }, explain: `Hình chữ nhật: ${a} × ${d} = ${fmt(a * d)} (m²). Hai nửa hình tròn ghép thành một hình tròn bán kính ${vd(r)} m: ${vd(r)} × ${vd(r)} × 3,14 = ${vd(Sd)} (m²). Cả sân: ${vd(St)} m².`, hints: ['Hai nửa hình tròn ghép lại được hình gì?', `Hình chữ nhật có diện tích ${fmt(a * d)} m². Bán kính hình tròn là ${vd(r)} m.`, `${fmt(a * d)} + ${vd(r)} × ${vd(r)} × 3,14 = ?`] })
        : numw(`${de} Chu vi cái sân là bao nhiêu mét?`, P, [[r3(2 * (a + d) + tron), 'Hai chiều rộng nằm bên trong sân, không thuộc đường viền.'], [r3(a + tron), 'Sân có hai cạnh dài, em mới tính một.']], { dec: true, digits: 6, unit: 'm', visual: vis, p: { a, d, dt }, explain: `Đường viền gồm hai cạnh dài và hai nửa đường tròn. Hai nửa đường tròn ghép lại dài: ${d} × 3,14 = ${vd(tron)} (m). Chu vi sân: ${a} × 2 + ${vd(tron)} = ${vd(P)} (m).`, hints: ['Lấy bút chì đi theo đường viền sân: em đi qua những đoạn nào?', `Hai nửa đường tròn ghép lại thành đường tròn đường kính ${d} m, dài ${vd(tron)} m.`, `${a} × 2 + ${vd(tron)} = ?`] });
    }],
    verify: (q) => { const { a, d, dt } = q.p, x = dt ? (a * d * 400 + d * d * 314) / 400 : (200 * a + 314 * d) / 100; return Math.abs(x - q.answer) < 1e-6; } });
  L5.push({ id: 'x5q', name: 'Dời dấu phẩy thì số thay đổi thế nào', req: ['i11'], moi: true,
    gens: [(lv) => {
      let A; do A = lv === 1 ? rnd(2, 30) + pick([0.2, 0.4, 0.5]) : r3(rnd(101, 9999) / 100); while (Number.isInteger(A)); const phai = lv < 3 || rnd(0, 1); if (!phai) { const B = r3(rnd(11, 999) / 10), nho = r3(B / 10), D = r3(B - nho);
        return numw(`Khi dời dấu phẩy của một số thập phân sang trái một chữ số thì số đó giảm đi ${vd(D)} đơn vị. Tìm số thập phân ban đầu.`, B, [[nho, 'Đó là số sau khi dời dấu phẩy.'], [r3(D * 10), 'Phần giảm đi bằng 9 lần số mới, không phải 1 lần.']], { dec: true, digits: 6, p: { D, phai }, explain: `Dời dấu phẩy sang trái một chữ số thì số đó giảm 10 lần. Phần giảm đi gấp 9 lần số mới. Số mới: ${vd(D)} : 9 = ${vd(nho)}. Số ban đầu: ${vd(nho)} × 10 = ${vd(B)}.`, hints: ['Dời dấu phẩy sang trái một chữ số thì số đó thay đổi mấy lần?', 'Coi số mới là 1 phần thì số ban đầu là 10 phần, giảm đi 9 phần.', `Số mới = ${vd(D)} : 9 = ${vd(nho)}. Số ban đầu gấp 10 lần số mới, là bao nhiêu?`] }); }
      const D = r3(A * 9);
      return numw(`Khi dời dấu phẩy của một số thập phân sang phải một chữ số thì số đó tăng thêm ${vd(D)} đơn vị. Tìm số thập phân ban đầu.`, A, [[r3(A * 10), 'Đó là số sau khi dời dấu phẩy.'], [r3(D / 10), 'Phần tăng thêm bằng 9 lần số ban đầu, không phải 10 lần.']].filter(([v]) => v !== A), { dec: true, digits: 6, p: { D, phai }, explain: `Dời dấu phẩy sang phải một chữ số thì số đó gấp lên 10 lần, tức là tăng thêm 9 lần số ban đầu. Số ban đầu: ${vd(D)} : 9 = ${vd(A)}.`, hints: ['Dời dấu phẩy sang phải một chữ số thì số đó gấp lên mấy lần?', 'Coi số ban đầu là 1 phần thì số mới là 10 phần, tăng thêm 9 phần.', `${vd(D)} : 9 = ?`] });
    }],
    verify: (q) => { const { D, phai } = q.p, x = q.answer; return Math.abs((phai ? x * 10 - x : x - x / 10) - D) < 1e-6; } });

  const LIST = { 1: L1, 2: L2, 3: L3, 4: L4, 5: L5 };
  Object.values(LIST).forEach((arr) => arr.forEach((t) => { t.chu = 'Thử thách của Mít'; t.sgk = 'Bài nâng cao'; t.challenge = true; }));
  g.THUTHACH = LIST;
})(window);
