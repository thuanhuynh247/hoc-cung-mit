/* Tiếng Anh lớp 1, học kì 1 – theo chủ đề Unit 1–8 của SGK Tiếng Anh 1 (Global Success, NXB Giáo dục Việt Nam).
   Chỉ lấy tên chủ đề, chữ cái, từ vựng chính và mẫu câu ở trang mục lục; câu hỏi, từ mở rộng và hình do nhóm tự soạn, không chép nội dung hay tranh của sách.
   Tệp này có bộ máy sinh đề dùng chung cho Tiếng Anh (window.TA_ENGINE); tienganh2.js dùng lại. Nghe từ bằng giọng tiếng Anh của trình duyệt (q.en). */
(function (g) {
  const { pick, shuffle, sample, mc, img } = g.U;
  const hero = (pic) => `<div class="pic-hero">${img(pic, 'Tranh', 'pic big')}</div>`;
  const opt = (o) => Object.defineProperty(o, 'toString', { value() { return this.key; } });
  const picOpt = (pic, label) => opt({ html: img(pic, label || 'Tranh', 'pic big'), key: pic });
  const wordOpt = (w) => opt({ html: `${img(w.pic, '', 'pic')}<span class="en-w">${w.en}</span>`, key: w.en });
  /* Từ tiếng Anh phổ biến: không dùng làm chữ nhiễu nếu điền vào lại ra một từ có nghĩa */
  const COMMON = new Set('bat hat cat fan man pan ran van can dog log fog bed red ten hen pen box fox ox sun run bus fun big pig dig wig sit hit bit fit top hop mop pot hot dot not got cot bag rag tag wag jam ham ram sea tea pea see bee hair pair fair chair head bead read hand band land sand gate late date mate rate hate cake bake lake make take rake wake duck luck tuck book cook look hook took ball call fall hall tall wall mall door poor floor desk fish dish wish milk silk bell sell tell well fell goat boat coat girl kite bite site white bike like hike sail tail mail nail pail rail road load toad kitten mitten pasta pizza quiz juice jelly belly village van cup pup car far jar bar star dad mad sad bad pad had cap map tap nap lap hip lip dip zip tip ship chip chips milk desk dusk duck dock deck pick sick kick lick neck rock sock lock box six mix fix wax tax sail tall hall goat coat gate on or of oh ok go no so do to it in is at an as am up us we he me be my by boy toy joy bog bob'.split(' '));

  /* Tạo bộ chủ đề cho một khối lớp từ danh sách Unit. U: { id, n, name, vi, letter, words: [[en, nghĩa, hình]], extra, fill, order, qa } */
  const build = (UNITS) => {
    UNITS.forEach((u) => { u.W = u.words.map(([en, vi, pic]) => ({ en, vi, pic, core: true })).concat((u.extra || []).map(([en, vi, pic]) => ({ en, vi, pic }))); });
    const ALLW = UNITS.flatMap((u) => u.W);
    const poolFor = (u, lv) => (lv >= 3 ? UNITS.filter((x) => x.n <= u.n).flatMap((x) => x.W) : u.W);
    const nOpt = (lv) => (lv === 1 ? 3 : 4);
    const distinct = (pool, x, n, key = 'pic') => { const seen = new Set([x[key], x.en]); const out = []; shuffle(pool).forEach((y) => { if (out.length < n && !seen.has(y[key]) && !seen.has(y.en)) { seen.add(y[key]); seen.add(y.en); out.push(y); } }); return out; };
    const target = (u, lv) => (lv === 1 ? pick(u.W.filter((w) => w.core)) : pick(u.W));

    const G = {
      /* Nghe từ, chọn tranh */
      listenPic: (u) => (lv) => {
        const x = target(u, lv), wr = distinct(poolFor(u, lv), x, nOpt(lv) - 1);
        const q = mc('Nghe và chọn tranh đúng.', picOpt(x.pic, x.en), wr.map((y) => picOpt(y.pic, y.en)), { en: x.en, listen: true, pq: `Khoanh vào tranh của từ “${x.en}”.`, explain: `“${x.en}” nghĩa là ${x.vi}.` });
        return fixPicAnswer(q, x.pic);
      },
      /* Nhìn tranh, chọn từ */
      lookWord: (u) => (lv) => {
        const x = target(u, lv), wr = distinct(poolFor(u, lv), x, nOpt(lv) - 1);
        return mc('Tranh này là từ tiếng Anh nào?', x.en, wr.map((y) => y.en), { visual: hero(x.pic), explain: `Tranh vẽ ${x.vi}: “${x.en}”.`, enAfter: x.en });
      },
      /* Từ tiếng Anh nghĩa là gì */
      meaning: (u) => (lv) => {
        const x = target(u, lv), wr = distinct(poolFor(u, lv), x, nOpt(lv) - 1, 'vi');
        return mc(`Từ “${x.en}” nghĩa là gì?`, x.vi, wr.map((y) => y.vi), { en: x.en, explain: `“${x.en}” nghĩa là ${x.vi}.` });
      },
      /* Điền chữ cái còn thiếu (chữ của Unit) */
      missing: (u) => (lv) => {
        const L = u.letter, cand = u.W.filter((w) => w.en.includes(L) && !w.en.includes(' ')), x = pick(cand);
        const i = x.en.indexOf(L), masked = x.en.slice(0, i) + '_'.repeat(L.length) + x.en.slice(i + L.length);
        const LET = 'abcdefghijklmnoprstuvwyz'.split('').filter((c) => c !== L && c.length === L.length);
        const ok = (c) => !COMMON.has(x.en.slice(0, i) + c + x.en.slice(i + L.length)) && !ALLW.some((w) => w.en === x.en.slice(0, i) + c + x.en.slice(i + L.length));
        const wr = (L.length > 1 ? ['sh', 'ch', 'th', 'ar', 'ee', 'oo', 'ow', 'ir'].filter((c) => c !== L) : shuffle(LET)).filter(ok).slice(0, lv === 1 ? 2 : 3);
        return mc(`Nhìn tranh, điền chữ còn thiếu: ${masked}`, L, wr, { visual: hero(x.pic), explain: `Từ đúng là “${x.en}” (${x.vi}).`, enAfter: x.en, pq: `Điền chữ còn thiếu: ${masked}` });
      },
      /* Từ nào có chữ của Unit */
      phonics: (u) => (lv) => {
        const L = u.letter, has = u.W.filter((w) => w.en.includes(L)), x = pick(has);
        const others = ALLW.filter((w) => !w.en.includes(L));
        const wr = distinct(others, x, nOpt(lv) - 1);
        const q = mc(`Từ nào có chữ “${L}”?`, wordOpt(x), wr.map(wordOpt), { explain: `“${x.en}” có chữ “${L}”.`, enAfter: x.en });
        return fixKeyAnswer(q, x.en);
      },
      /* Xếp chữ cái thành từ */
      spell: (u) => (lv) => {
        const x = pick(u.W.filter((w) => !w.en.includes(' ') && w.en.length <= (lv === 1 ? 4 : 7) && w.en.length >= 3));
        const L = [...x.en]; let tiles = shuffle(L), k = 0; while (k++ < 12 && tiles.join('') === x.en) tiles = shuffle(L);
        return { kind: 'spell', q: 'Nhìn tranh, xếp chữ cái thành từ tiếng Anh.', tiles, answer: x.en, visual: hero(x.pic), explain: `Từ đúng là “${x.en}” (${x.vi}): ${L.join(' – ')}.`, en: x.en, listen: true };
      },
      /* Mẫu câu: chọn từ điền chỗ trống */
      fill: (u) => (lv) => {
        const f = pick(u.fill), x = pick(u.W.filter((w) => (f.only ? f.only.includes(w.en) : w.core)));
        const wr = distinct(u.W, x, nOpt(lv) - 1).map((y) => y.en);
        const full = f.t.replace('___', x.en);
        return mc(`Nhìn tranh, chọn từ điền vào chỗ trống: “${f.t}”`, x.en, wr, { visual: hero(x.pic), explain: `Câu đúng: “${full}”${f.vi ? ' – ' + f.vi.replace('___', x.vi) : ''}.`, enAfter: full });
      },
      /* Nghe câu, chọn tranh */
      listenSent: (u) => (lv) => {
        const f = pick(u.fill), pool = u.W.filter((w) => (f.only ? f.only.includes(w.en) : w.core)), x = pick(pool);
        const wr = distinct(u.W, x, nOpt(lv) - 1);
        const full = f.t.replace('___', x.en);
        const q = mc('Nghe câu và chọn tranh đúng.', picOpt(x.pic, x.en), wr.map((y) => picOpt(y.pic, y.en)), { en: full, listen: true, pq: `Khoanh vào tranh đúng với câu: “${full}”`, explain: `“${full}”${f.vi ? ' – ' + f.vi.replace('___', x.vi) : ''}.` });
        return fixPicAnswer(q, x.pic);
      },
      /* Xếp từ thành câu */
      order: (u) => (lv) => {
        const short = u.order.filter((o) => o.split(' ').length <= 4), s = pick(lv > 1 || !short.length ? u.order : short);
        const end = /[.?!]$/.test(s) ? s.slice(-1) : '.', body = s.replace(/[.?!]$/, ''), parts = body.split(' ');
        let sh = shuffle(parts.map((t, i) => ({ t, i }))), k = 0; while (k++ < 12 && sh.map((p) => p.t).join(' ') === body) sh = shuffle(sh);
        return { kind: 'order', q: 'Bấm lần lượt các từ để xếp thành câu tiếng Anh đúng:', parts: sh, answer: body + end, end, explain: `Câu đúng: ${body + end}`, en: body + end, listen: true };
      },
      /* Hỏi – đáp */
      qa: (u) => (lv) => {
        const x = pick(u.qa);
        return mc(`Nghe và chọn câu trả lời đúng: “${x.q}”`, x.a, x.w, { visual: x.pic ? hero(x.pic) : '', en: x.q, explain: `${x.q} → ${x.a}${x.vi ? ' (' + x.vi + ')' : ''}`, keepOrder: x.keep ? [x.a].concat(x.w).sort() : undefined });
      }
    };
    /* mc so sánh đáp án theo chuỗi; đáp án là đối tượng hình nên tự tìm lại vị trí đúng */
    function fixPicAnswer(q, pic) { q.answer = q.options.findIndex((o) => o.key === pic); return q; }
    function fixKeyAnswer(q, key) { q.answer = q.options.findIndex((o) => o.key === key); return q; }

    return UNITS.map((u) => ({
      id: u.id, chu: u.chu, name: `Unit ${u.n}: ${u.name}`, sgk: `${u.vi} · chữ ${u.letter.length > 1 ? u.letter : u.letter.toUpperCase() + u.letter} · ${u.words.map((w) => w[0]).join(', ')}`,
      gens: [G.listenPic(u), G.lookWord(u), G.meaning(u), G.missing(u), G.phonics(u), G.spell(u), G.fill(u), G.listenSent(u), G.order(u)].concat(u.qa ? [G.qa(u)] : []),
      unit: u
    }));
  };
  g.TA_ENGINE = { build };

  const UNITS = [
    { id: 'n1', n: 1, chu: 'Unit 1–4', name: 'In the school playground', vi: 'Ở sân trường', letter: 'b',
      words: [['ball', 'quả bóng', 'ball'], ['bike', 'xe đạp', 'bicycle'], ['book', 'quyển sách', 'book']],
      extra: [['bird', 'con chim', 'bird'], ['bee', 'con ong', 'bee'], ['banana', 'quả chuối', 'banana'], ['bus', 'xe buýt', 'bus']],
      fill: [{ t: 'A ___.', vi: 'Một ___' }, { t: 'I have a ___.', vi: 'Tớ có một ___' }],
      order: ['Hi, I\'m Bill.', 'Bye, Bill.', 'Hello, I\'m Mai.', 'Bye, Mai.', 'I have a ball.'],
      qa: [{ q: 'Hi, I\'m Bill.', a: 'Hi, Bill.', w: ['Bye, Bill.', 'A ball.'], vi: 'chào lại bạn' }, { q: 'Bye, Bill.', a: 'Bye.', w: ['Hi, I\'m Bill.', 'A book.'], vi: 'chào tạm biệt' }, { q: 'Hello. I\'m Mai.', a: 'Hello, Mai.', w: ['Bye, Mai.', 'A bike.'], vi: 'chào lại bạn' }] },
    { id: 'n2', n: 2, chu: 'Unit 1–4', name: 'In the dining room', vi: 'Trong phòng ăn', letter: 'c',
      words: [['cake', 'cái bánh ngọt', 'cake'], ['car', 'xe ô tô', 'car'], ['cat', 'con mèo', 'cat'], ['cup', 'cái cốc', 'cup']],
      extra: [['carrot', 'củ cà rốt', 'carrot'], ['cow', 'con bò', 'cow'], ['cupcake', 'bánh cupcake', 'cupcake']],
      fill: [{ t: 'I have a ___.', vi: 'Tớ có một ___' }],
      order: ['I have a car.', 'I have a cat.', 'I have a cup.', 'I have a cake.'],
      qa: [{ q: 'What do you have?', a: 'I have a car.', w: ['Bye, Bill.', 'Hi, I\'m Bill.'], pic: 'car', vi: 'Tớ có một xe ô tô' }, { q: 'What do you have?', a: 'I have a cat.', w: ['I have a cup.', 'I have a car.'], pic: 'cat', vi: 'Tớ có một con mèo' }, { q: 'What do you have?', a: 'I have a cup.', w: ['I have a cake.', 'I have a cat.'], pic: 'cup', vi: 'Tớ có một cái cốc' }] },
    { id: 'n3', n: 3, chu: 'Unit 1–4', name: 'At the street market', vi: 'Ở chợ phiên', letter: 'a',
      words: [['apple', 'quả táo', 'apple'], ['bag', 'cái túi', 'handbag'], ['can', 'cái lon', 'can'], ['hat', 'cái mũ', 'hat']],
      extra: [['banana', 'quả chuối', 'banana'], ['mango', 'quả xoài', 'mango'], ['basket', 'cái giỏ', 'basket'], ['carrot', 'củ cà rốt', 'carrot']],
      fill: [{ t: 'This is my ___.', vi: 'Đây là ___ của tớ', only: ['bag', 'hat', 'can', 'basket'] }],
      order: ['This is my bag.', 'This is my hat.', 'This is an apple.', 'This is my can.'],
      qa: [{ q: 'Is this your bag?', a: 'Yes. This is my bag.', w: ['I have a car.', 'Bye, Bill.'], pic: 'handbag', vi: 'Ừ. Đây là túi của tớ' }, { q: 'What is this?', a: 'This is an apple.', w: ['This is my hat.', 'I have a cup.'], pic: 'apple', vi: 'Đây là một quả táo' }] },
    { id: 'n4', n: 4, chu: 'Unit 1–4', name: 'In the bedroom', vi: 'Trong phòng ngủ', letter: 'd',
      words: [['desk', 'cái bàn học', 'desk'], ['dog', 'con chó', 'dog'], ['door', 'cái cửa', 'door'], ['duck', 'con vịt', 'duck']],
      extra: [['bed', 'cái giường', 'bed'], ['teddy bear', 'gấu bông', 'teddy'], ['chair', 'cái ghế', 'chair']],
      fill: [{ t: 'This is a ___.', vi: 'Đây là ___' }],
      order: ['This is a dog.', 'This is a duck.', 'This is a desk.', 'This is a door.'],
      qa: [{ q: 'What is this?', a: 'This is a dog.', w: ['This is a duck.', 'This is a door.'], pic: 'dog', vi: 'Đây là con chó' }, { q: 'What is this?', a: 'This is a duck.', w: ['This is a desk.', 'This is a dog.'], pic: 'duck', vi: 'Đây là con vịt' }, { q: 'What is this?', a: 'This is a desk.', w: ['This is a door.', 'This is a dog.'], pic: 'desk', vi: 'Đây là cái bàn học' }] },
    { id: 'n5', n: 5, chu: 'Unit 5–8', name: 'At the fish and chip shop', vi: 'Ở cửa hàng cá và khoai tây chiên', letter: 'i',
      words: [['chicken', 'thịt gà', 'chickenleg'], ['chips', 'khoai tây chiên', 'chips'], ['fish', 'con cá', 'fish'], ['milk', 'sữa', 'milk']],
      extra: [['bread', 'bánh mì', 'bread'], ['juice', 'nước ép', 'juice'], ['hamburger', 'bánh hamburger', 'hamburger']],
      fill: [{ t: 'I like ___.', vi: 'Tớ thích ___' }],
      order: ['I like milk.', 'I like fish.', 'I like chips.', 'I like chicken.'],
      qa: [{ q: 'Do you like milk?', a: 'Yes. I like milk.', w: ['This is a dog.', 'Bye, Bill.'], pic: 'milk', vi: 'Có. Tớ thích sữa' }, { q: 'What do you like?', a: 'I like fish.', w: ['I have a car.', 'This is my hat.'], pic: 'fish', vi: 'Tớ thích cá' }, { q: 'What do you like?', a: 'I like chips.', w: ['I like milk.', 'I like fish.'], pic: 'chips', vi: 'Tớ thích khoai tây chiên' }] },
    { id: 'n6', n: 6, chu: 'Unit 5–8', name: 'In the classroom', vi: 'Trong lớp học', letter: 'e',
      words: [['bell', 'cái chuông', 'bell'], ['pen', 'cái bút mực', 'pen'], ['pencil', 'bút chì', 'pencil'], ['red', 'màu đỏ', 'redcircle']],
      extra: [['egg', 'quả trứng', 'egg'], ['desk', 'cái bàn học', 'desk'], ['ruler', 'cái thước kẻ', 'ruler'], ['teacher', 'cô giáo', 'teacher']],
      fill: [{ t: 'It\'s a ___.', vi: 'Đó là ___', only: ['pen', 'pencil', 'bell', 'desk', 'ruler'] }, { t: 'It\'s a red ___.', vi: 'Đó là ___ màu đỏ', only: ['pen', 'pencil'] }],
      order: ['It\'s a red pen.', 'It\'s a red pencil.', 'It\'s a bell.', 'It\'s a pen.'],
      qa: [{ q: 'What colour is it?', a: 'It\'s red.', w: ['It\'s a bell.', 'I like milk.'], pic: 'redcircle', vi: 'Nó màu đỏ' }, { q: 'What is it?', a: 'It\'s a pen.', w: ['It\'s red.', 'This is a dog.'], pic: 'pen', vi: 'Đó là cái bút mực' }, { q: 'What is it?', a: 'It\'s a bell.', w: ['It\'s a pen.', 'It\'s a pencil.'], pic: 'bell', vi: 'Đó là cái chuông' }] },
    { id: 'n7', n: 7, chu: 'Unit 5–8', name: 'In the garden', vi: 'Trong vườn', letter: 'g',
      words: [['garden', 'khu vườn', 'garden'], ['gate', 'cái cổng', 'gate'], ['girl', 'bạn gái', 'girl'], ['goat', 'con dê', 'goat']],
      extra: [['grapes', 'chùm nho', 'grapes'], ['flower', 'bông hoa', 'flower'], ['tree', 'cái cây', 'tree']],
      fill: [{ t: 'There\'s a ___.', vi: 'Có một ___' }],
      order: ['There\'s a garden.', 'There\'s a gate.', 'There\'s a goat.', 'There\'s a girl.'],
      qa: [{ q: 'What can you see?', a: 'There\'s a goat.', w: ['There\'s a gate.', 'I like milk.'], pic: 'goat', vi: 'Có một con dê' }, { q: 'What can you see?', a: 'There\'s a gate.', w: ['There\'s a girl.', 'There\'s a goat.'], pic: 'gate', vi: 'Có một cái cổng' }, { q: 'What can you see?', a: 'There\'s a girl.', w: ['There\'s a garden.', 'It\'s a pen.'], pic: 'girl', vi: 'Có một bạn gái' }] },
    { id: 'n8', n: 8, chu: 'Unit 5–8', name: 'In the park', vi: 'Trong công viên', letter: 'h',
      words: [['hair', 'tóc', 'haircut'], ['hand', 'bàn tay', 'hand'], ['head', 'cái đầu', 'head'], ['horse', 'con ngựa', 'horse']],
      extra: [['hat', 'cái mũ', 'hat'], ['house', 'ngôi nhà', 'house'], ['nose', 'cái mũi', 'nose'], ['ear', 'cái tai', 'ear']],
      fill: [{ t: 'Touch your ___.', vi: 'Chạm vào ___ của em', only: ['hair', 'hand', 'head', 'nose', 'ear'] }],
      order: ['Touch your hair.', 'Touch your head.', 'Touch your hand.', 'Touch your nose.'],
      qa: [{ q: 'Touch your head.', a: 'OK!', w: ['Bye, Bill.', 'There\'s a goat.'], pic: 'head', vi: 'Được ạ!' }, { q: 'What is it?', a: 'It\'s a horse.', w: ['It\'s a hand.', 'It\'s a head.'], pic: 'horse', vi: 'Đó là con ngựa' }] }
  ];
  g.TA1 = { topics: build(UNITS) };
})(window);
