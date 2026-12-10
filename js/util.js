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
  /* Hình từ vựng: tranh màu nước img/e/*.webp (vẽ bằng Gemini, 2026-12); 28 hình cần chính xác (màu, mũi tên, cờ) vẫn là SVG */
  U.FLAT = new Set('abc blackcircle bluecircle browncircle chat down flagamerica flagaustralia flagbritain flagjapan flagmalaysia flagsingapore flagthailand flagvietnam greencircle left numbers orangecircle pink redcircle right round sparkles square stop up whitecircle yellowcircle'.split(' '));
  U.eSrc = (name) => `img/e/${name}.${U.FLAT.has(name) ? 'svg' : 'webp'}`;
  U.img = (name, alt = '', cls = 'pic') => `<img class="${cls}" src="${U.eSrc(name)}" alt="${U.esc(alt)}" width="40" height="40" loading="lazy" draggable="false">`;
  /* Vẽ n đồ vật, xếp theo hàng 5 (như khung đếm) để bé dễ đếm */

  /* Tìm hình minh hoạ cho từ trong câu tiếng Việt (ưu tiên cụm dài). Trả về danh sách tên hình trong img/e, không trùng. */
  const PICW = { 'gấu bông': 'teddy', 'gà trống': 'rooster', 'gà con': 'chick', 'cá heo': 'dolphin', 'gấu trúc': 'panda', 'chim cánh cụt': 'penguin', 'dưa hấu': 'watermelon', 'mặt trời': 'sun', 'mặt trăng': 'moon', 'cầu vồng': 'rainbow', 'bút chì': 'pencil', 'cô giáo': 'teacher', 'xe đạp': 'bicycle', 'xe buýt': 'bus', 'ô tô': 'car', 'bóng bay': 'balloon', 'đồng hồ': 'clock', 'búp bê': 'teddy', 'sân trường': 'school', 'kể chuyện': 'book', 'đọc báo': 'books', 'tô màu': 'crayon', 'ngôi sao': 'star', 'bánh kem': 'cake', 'hướng dương': 'sunflower',
    'hổ': 'tiger', 'khỉ': 'monkey', 'chuối': 'banana', 'gà': 'chicken', 'vịt': 'duck', 'cá': 'fish', 'mèo': 'catfull', 'chó': 'dogfull', 'thỏ': 'rabbit', 'gấu': 'bear', 'bò': 'cow', 'trâu': 'buffalo', 'nghé': 'buffalo', 'lợn': 'pig', 'heo': 'pig', 'chim': 'bird', 'ong': 'bee', 'bướm': 'butterfly', 'rùa': 'turtle', 'ếch': 'frog', 'cáo': 'fox', 'cú': 'owl',
    'táo': 'apple', 'cam': 'orange', 'lê': 'pear', 'đào': 'peach', 'dứa': 'pineapple', 'dừa': 'coconut', 'xoài': 'mango', 'nho': 'grapes', 'dâu': 'strawberry', 'kẹo': 'candy', 'bánh': 'cupcake', 'cơm': 'rice', 'thóc': 'rice', 'mì': 'noodle', 'phở': 'noodle', 'trứng': 'egg', 'sữa': 'bottle', 'kem': 'cupcake',
    'hoa': 'flower', 'sen': 'lotus', 'cây': 'tree', 'mưa': 'umbrella', 'nắng': 'sun', 'trăng': 'moon', 'mây': 'cloud', 'sách': 'book', 'truyện': 'book', 'vở': 'notebook', 'bút': 'pencil', 'thước': 'ruler', 'cặp': 'backpack', 'trường': 'school', 'lớp': 'school',
    'bố': 'man', 'mẹ': 'woman', 'bà': 'grandma', 'ông': 'grandpa', 'bé': 'baby', 'thuyền': 'boat', 'bóng': 'ball', 'diều': 'kite', 'mũ': 'hat', 'áo': 'shirt', 'giày': 'shoe', 'dép': 'shoe', 'nhà': 'house', 'quà': 'gift', 'cốc': 'cup', 'chợ': 'basket' };
  const PICK = Object.keys(PICW).sort((a, b) => b.length - a.length);
  U.picWords = (text, skip = '') => {
    let t = ' ' + String(text).toLowerCase().replace(/[.,!?:;“”"()]/g, ' ') + ' ';
    const sk = ' ' + String(skip).toLowerCase().replace(/[.,!?:;“”"()]/g, ' ') + ' ';
    const out = [];
    PICK.forEach((w) => { const k = ' ' + w + ' '; let i; while ((i = t.indexOf(k)) >= 0) { t = t.slice(0, i) + ' ' + '|'.repeat(w.length) + ' ' + t.slice(i + k.length); if (!sk.includes(k) && !out.some((o) => o.n === PICW[w])) out.push({ n: PICW[w], i }); } });
    return out.sort((a, b) => a.i - b.i).map((o) => o.n);
  };
  U.pics = (name, n, alt = '') => {
    const rows = [];
    for (let i = 0; i < n; i += 5) rows.push(`<span class="pic-row">${Array.from({ length: Math.min(5, n - i) }, () => U.img(name, '', 'pic')).join('')}</span>`);
    return `<span class="pics" role="img" aria-label="${U.esc(alt || n + ' hình')}">${rows.join('')}</span>`;
  };

  g.U = U;
})(window);
