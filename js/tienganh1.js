/* Tiếng Anh lớp 1, học kì 1 – theo chủ đề Unit 1–8 của SGK Tiếng Anh 1 (Global Success, NXB Giáo dục Việt Nam).
   Chỉ lấy tên chủ đề, chữ cái, từ vựng chính và mẫu câu ở trang mục lục; câu hỏi, từ mở rộng và hình do nhóm tự soạn, không chép nội dung hay tranh của sách.
   Tệp này có bộ máy sinh đề dùng chung cho Tiếng Anh (window.TA_ENGINE); tienganh2.js dùng lại. Nghe từ bằng giọng tiếng Anh của trình duyệt (q.en). */
(function (g) {
  const { pick, shuffle, sample, mc, img } = g.U;
  /* Hình: tên tệp trong img/e, hoặc 'n:11' là ô số */
  const P = (pic, alt, cls) => (pic.startsWith('n:') ? `<span class="num-badge ${cls}" role="img" aria-label="${pic.slice(2)}">${pic.slice(2)}</span>` : img(pic, alt, cls));
  const hero = (pic, n) => (n ? `<div class="pic-hero">${g.U.pics(pic, n, n + ' hình')}</div>` : `<div class="pic-hero">${P(pic, 'Tranh', 'pic big')}</div>`);
  const opt = (o) => Object.defineProperty(o, 'toString', { value() { return this.key; } });
  const picOpt = (pic, label) => opt({ html: P(pic, label || 'Tranh', 'pic big'), key: pic });
  const wordOpt = (w) => opt({ html: `${P(w.pic, '', 'pic')}<span class="en-w">${w.en}</span>`, key: w.en });
  /* Từ tiếng Anh phổ biến: không dùng làm chữ nhiễu nếu điền vào lại ra một từ có nghĩa */
  const COMMON = new Set('bat hat cat fan man pan ran van can dog log fog bed red ten hen pen box fox ox sun run bus fun big pig dig wig sit hit bit fit top hop mop pot hot dot not got cot bag rag tag wag jam ham ram sea tea pea see bee hair pair fair chair head bead read hand band land sand gate late date mate rate hate cake bake lake make take rake wake duck luck tuck book cook look hook took ball call fall hall tall wall mall door poor floor desk fish dish wish milk silk bell sell tell well fell goat boat coat girl kite bite site white bike like hike sail tail mail nail pail rail road load toad kitten mitten pasta pizza quiz juice jelly belly village van cup pup car far jar bar star dad mad sad bad pad had cap map tap nap lap hip lip dip zip tip ship chip chips milk desk dusk duck dock deck pick sick kick lick neck rock sock lock box six mix fix wax tax sail tall hall goat coat gate on or of oh ok go no so do to it in is at an as am up us we he me be my by boy toy joy bog bob bower cower craw crew flag flap flay lower mower power raver rover rower sower mead lead shirt skirt short lung step sung hung rung song tong shot shut stop spot slop sound found pound mound hound bound wound ground beach peach reach teach each bean dean lean beat heat neat seat feat east tie lie pie die bye buy guy may say day way pay ray hay lay bay toy sky fly cry dry try why shy spy clone clove that what wheat shat breed braid meet moot mart barns bear pat pet pit put race lace pace mace boot hoot root soot rather hive dive live give jive clicks clacks clucks licks lacks lucks maps pats pits puts pets tops pops sin son track trick cop deaf bail bawl doodles poodles cuts guts huts pop hurtle brain drain grain bash cash dash gash hash mash rash sash later hater cater kike fag fuck shit cunt dick cock piss slut twat damn crap butt ass porn nazi hell poop pee tit tits sex fart'.split(' '));

  /* Chuỗi không được xuất hiện trong ô điền chữ (tránh vô tình ghép ra từ xấu) */
  const BAD = /kike|fag|fuck|shit|cunt|dick|cock|piss|slut|twat|damn|crap|butt|porn|nazi|poop|tit|sex|fart|nig|homo|rape|anal|anus|cum|bitch|boob|pube|turd|wank|jizz|spic|chink|gook|dyke|wop|ass|hell|kill|die|dead/;
  /* Nhóm từ gần nghĩa: không đưa cùng lúc làm đáp án và nhiễu (bé dễ thấy cả hai đều đúng) */
  const NEAR = [['hello', 'goodbye'], ['drawing', 'painting', 'draw'], ['fun', 'interesting', 'exciting', 'fantastic', 'beautiful'], ['big', 'tall'], ['juice', 'apple juice', 'drink fresh juice'], ['walking', 'going for a walk', 'walk around the lake', 'on foot', 'go out'], ['play games', 'playing games', 'games'], ['beach', 'sand', 'sea', 'walk on the beach'], ['bike', 'bicycle', 'riding', 'cycling', 'ride a bike'], ['run', 'running'], ['swim', 'swimming', 'practise swimming', 'swimming pool'], ['school', 'class', 'classroom', 'building', 'study at school', 'go to school'], ['mountain', 'mountains', 'Ba Na Hills', 'Phong Nha Cave'], ['lake', 'river', 'Hoan Kiem Lake', 'Huong River'], ['city', 'town', 'busy', 'flat'], ['films', 'watch films', 'cinema'], ['books', 'library', 'reading books', 'reading', 'book', 'bookshop'], ['teacher', 'Teachers\' Day'], ['cook', 'cooking', 'cook meals', 'help with the cooking'], ['singer', 'singing', 'singer'], ['IT', 'computer room', 'surfing the Internet']];
  /* Tạo bộ chủ đề cho một khối lớp từ danh sách Unit. U: { id, n, name, vi, letter, words: [[en, nghĩa, hình]], extra, fill, order, qa } */
  const build = (UNITS) => {
    UNITS.forEach((u) => { u.W = u.words.map(([en, vi, pic]) => ({ en, vi, pic, core: true })).concat((u.extra || []).map(([en, vi, pic]) => ({ en, vi, pic }))); });
    const ALLW = UNITS.flatMap((u) => u.W);
    const poolFor = (u, lv) => (lv >= 3 ? UNITS.filter((x) => x.n <= u.n).flatMap((x) => x.W) : u.W);
    const nOpt = (lv) => (lv === 1 ? 3 : 4);
    /* Lựa chọn nhiễu không được trùng hình, trùng chữ, trùng nghĩa tiếng Việt hay gần nghĩa (NEAR) với đáp án và với nhau */
    const near = (a, b) => NEAR.some((grp) => grp.includes(a) && grp.includes(b));
    const distinct = (pool, x, n, key = 'pic') => { const seen = new Set([x[key], x.en, x.pic, x.vi]); const out = []; shuffle(pool).forEach((y) => { if (out.length < n && !seen.has(y[key]) && !seen.has(y.en) && !seen.has(y.pic) && !seen.has(y.vi) && !near(x.en, y.en) && !out.some((o) => near(o.en, y.en))) { [y[key], y.en, y.pic, y.vi].forEach((v) => seen.add(v)); out.push(y); } }); return out; };
    /* Viết hoa chữ đầu khi chỗ trống đứng đầu câu */
    const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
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
        const L = u.letter, mk = (w) => { const i = w.indexOf(L); return w.slice(0, i) + '_'.repeat(L.length) + w.slice(i + L.length); };
        const cand = u.W.filter((w) => w.en.includes(L) && !w.en.includes(' ') && !BAD.test(mk(w.en).replace(/_+/, ''))), x = pick(cand);
        const i = x.en.indexOf(L), masked = x.en.slice(0, i) + '_'.repeat(L.length) + x.en.slice(i + L.length);
        const LET = 'abcdefghijklmnoprstuvwyz'.split('').filter((c) => c !== L && c.length === L.length);
        const ok = (c) => !BAD.test(x.en.slice(0, i) + c + x.en.slice(i + L.length)) && !COMMON.has(x.en.slice(0, i) + c + x.en.slice(i + L.length)) && !ALLW.some((w) => w.en === x.en.slice(0, i) + c + x.en.slice(i + L.length));
        const wr = shuffle(L.length === 3 ? ['ang', 'ong', 'ung', 'ink', 'ine', 'ead'] : L.length === 2 ? ['sh', 'ch', 'th', 'ar', 'ee', 'oo', 'ow', 'ir', 'er', 'ea', 'ai'] : LET).filter((c) => c !== L).filter(ok).slice(0, lv === 1 ? 2 : 3);
        return mc(`Nhìn tranh, điền chữ còn thiếu: ${masked}`, L, wr, { visual: hero(x.pic), explain: `Từ đúng là “${x.en}” (${x.vi}).`, enAfter: x.en, pq: `Điền chữ còn thiếu: ${masked}` });
      },
      /* Từ nào có chữ của Unit */
      phonics: (u) => (lv) => {
        const L = u.letter, has = u.W.filter((w) => w.en.toLowerCase().includes(L)), x = pick(has);
        /* Nhiễu ưu tiên từ các Unit đã học; chỉ khi thiếu mới lấy thêm từ Unit sau */
        const noL = (w) => !w.en.toLowerCase().includes(L);
        let wr = distinct(UNITS.filter((y) => y.n <= u.n).flatMap((y) => y.W).filter(noL), x, nOpt(lv) - 1);
        if (wr.length < nOpt(lv) - 1) wr = wr.concat(distinct(ALLW.filter((w) => noL(w) && !wr.some((o) => o.en === w.en || o.pic === w.pic || o.vi === w.vi || near(o.en, w.en))), x, nOpt(lv) - 1 - wr.length));
        const q = mc(`Từ nào có chữ “${L}”?`, wordOpt(x), wr.map(wordOpt), { explain: `“${x.en}” có chữ “${L}”.`, enAfter: x.en });
        return fixKeyAnswer(q, x.en);
      },
      /* Xếp chữ cái thành từ */
      spell: (u) => (lv) => {
        const sp = u.W.filter((w) => !/[ -]/.test(w.en) && w.en.length >= 3 && w.en.length <= 8), s4 = sp.filter((w) => w.en.length <= (lv === 1 ? 4 : 7)), x = pick(s4.length ? s4 : sp.sort((a, b) => a.en.length - b.en.length).slice(0, 2));
        const L = [...x.en]; let tiles = shuffle(L), k = 0; while (k++ < 12 && tiles.join('') === x.en) tiles = shuffle(L);
        return { kind: 'spell', q: 'Nhìn tranh, xếp chữ cái thành từ tiếng Anh.', tiles, answer: x.en, visual: hero(x.pic), explain: `Từ đúng là “${x.en}” (${x.vi}): ${L.join(' – ')}.`, en: x.en, listen: true };
      },
      /* Mẫu câu: chọn từ điền chỗ trống */
      fill: (u) => (lv) => {
        const f = pick(u.fill), x = pick(u.W.filter((w) => (f.only ? f.only.includes(w.en) : w.core)));
        const wr = distinct(u.W, x, nOpt(lv) - 1).map((y) => y.en);
        const full = cap(f.t.replace('___', x.en));
        return mc(`Nhìn tranh, chọn từ điền vào chỗ trống: “${f.t}”`, x.en, wr, { visual: hero(x.pic), explain: `Câu đúng: “${full}”${f.vi ? ' – ' + cap(f.vi.replace('___', x.vi)) : ''}.`, enAfter: full });
      },
      /* Nghe câu, chọn tranh */
      listenSent: (u) => (lv) => {
        const f = pick(u.fill), pool = u.W.filter((w) => (f.only ? f.only.includes(w.en) : w.core)), x = pick(pool);
        const wr = distinct(u.W, x, nOpt(lv) - 1);
        const full = cap(f.t.replace('___', x.en));
        const q = mc('Nghe câu và chọn tranh đúng.', picOpt(x.pic, x.en), wr.map((y) => picOpt(y.pic, y.en)), { en: full, listen: true, pq: `Khoanh vào tranh đúng với câu: “${full}”`, explain: `“${full}”${f.vi ? ' – ' + cap(f.vi.replace('___', x.vi)) : ''}.` });
        return fixPicAnswer(q, x.pic);
      },
      /* Xếp từ thành câu */
      order: (u) => (lv) => {
        const ok2 = u.order.filter((o) => o.split(' ').length >= 2), short = ok2.filter((o) => o.split(' ').length <= 4), s = pick(lv > 1 || !short.length ? ok2 : short);
        const end = /[.?!]$/.test(s) ? s.slice(-1) : '.', body = s.replace(/[.?!]$/, ''), parts = body.split(' ');
        let sh = shuffle(parts.map((t, i) => ({ t, i }))), k = 0; while (k++ < 12 && sh.map((p) => p.t).join(' ') === body) sh = shuffle(sh);
        return { kind: 'order', q: 'Bấm lần lượt các từ để xếp thành câu tiếng Anh đúng:', parts: sh, answer: body + end, end, explain: `Câu đúng: ${body + end}`, en: body + end, listen: true };
      },
      /* Hỏi – đáp */
      qa: (u) => (lv) => {
        const x = pick(u.qa);
        return mc(`Nghe và chọn câu trả lời đúng: “${x.q}”`, x.a, x.w, { visual: x.pic ? hero(x.pic, x.n) : '', en: x.q, explain: `${x.q} → ${x.a}${x.vi ? ' (' + x.vi + ')' : ''}`, keepOrder: x.keep ? [x.a].concat(x.w).sort() : undefined });
      }
    };
    /* Ba dạng thêm cho ôn thi (2027-01-01), gắn ở js/on-thi-bai-2.js qua t.them */
    const cauOf = (f, x) => cap(f.t.replace('___', x.en)), viOf = (f, x) => cap(f.vi.replace('___', x.vi));
    const poolF = (u, f) => u.W.filter((w) => (f.only ? f.only.includes(w.en) : w.core));
    const THEM = {
      /* Câu tiếng Anh nào có nghĩa như câu tiếng Việt */
      viSent: (u) => { const fs = u.fill.filter((f) => f.vi && poolF(u, f).length >= 3); return fs.length && ((lv) => {
        const f = pick(fs), pool = poolF(u, f), x = pick(pool), wr = distinct(pool, x, nOpt(lv) - 1), full = cauOf(f, x);
        return mc(`Câu nào có nghĩa là: “${viOf(f, x)}${/[.!?]$/.test(f.vi) ? '' : (f.t.match(/[.!?]$/) || ['.'])[0]}”`, full, (wr.length ? wr : pool.filter((w) => w !== x).slice(0, 2)).map((w) => cauOf(f, w)), { explain: `“${x.en}” nghĩa là ${x.vi}.`, enAfter: full });
      }); },
      /* Đọc câu, xem tranh: đúng hay sai */
      dungSai: (u) => { const fs = /^(r\d|p1$|p7$)/.test(u.id) ? [] : u.fill.filter((f) => poolF(u, f).length >= 2 && !/\?$|can't/.test(f.t)); return fs.length && (() => {
        const f = pick(fs), pool = poolF(u, f), x = pick(pool), y = distinct(u.W, x, 1)[0], dung = !y || Math.random() < 0.5, full = cauOf(f, x);
        return mc(`Câu này đúng hay sai với tranh? “${full}”`, dung ? 'Đúng' : 'Sai', ['Đúng', 'Sai'], { visual: hero(dung ? x.pic : y.pic), keepOrder: ['Đúng', 'Sai'], enAfter: full, explain: dung ? `Tranh vẽ ${x.vi}: “${x.en}”.` : `Tranh vẽ ${y.vi} (${y.en}), còn câu nói về ${x.vi} (${x.en}).` });
      }); },
      /* Chọn từ viết đúng chính tả (lớp 3-5) */
      vietDung: (u) => { const ws = u.W.filter((w) => /^[a-zA-Z]{5,}$/.test(w.en)); return ws.length > 1 && ((lv) => {
        const x = pick(ws), w = x.en, ok = (s) => s !== w && !BAD.test(s.toLowerCase()) && !COMMON.has(s.toLowerCase()) && !ALLW.some((y) => y.en.toLowerCase() === s.toLowerCase()), out = new Set();
        for (let k = 0; k < 60 && out.size < nOpt(lv) - 1; k++) { const i = 1 + Math.floor(Math.random() * (w.length - 2)); const s = pick([w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2), w.slice(0, i) + w.slice(i + 1), w.slice(0, i) + w[i] + w.slice(i)]); if (ok(s)) out.add(s); }
        return mc('Nhìn tranh, từ nào viết đúng?', w, [...out], { visual: hero(x.pic), explain: `Từ đúng là “${w}” (${x.vi}).`, enAfter: w });
      }); }
    };
    /* mc so sánh đáp án theo chuỗi; đáp án là đối tượng hình nên tự tìm lại vị trí đúng */
    function fixPicAnswer(q, pic) { q.answer = q.options.findIndex((o) => o.key === pic); return q; }
    function fixKeyAnswer(q, key) { q.answer = q.options.findIndex((o) => o.key === key); return q; }

    return UNITS.map((u) => ({
      id: u.id, chu: u.chu, name: `Unit ${u.n}: ${u.name}`, sgk: `${u.vi} · chữ ${u.letter.length > 1 ? u.letter : u.letter.toUpperCase() + u.letter} · ${u.words.map((w) => w[0]).join(', ')}`,
      gens: [G.listenPic(u), G.lookWord(u), G.meaning(u), G.missing(u), G.phonics(u), G.spell(u), G.fill(u), G.listenSent(u), G.order(u)].concat(u.qa ? [G.qa(u)] : []),
      them: [THEM.viSent(u), THEM.dungSai(u), /^[pqr]/.test(u.id) ? THEM.vietDung(u) : null].filter(Boolean),
      unit: u
    }));
  };
  g.TA_ENGINE = { build };

  const UNITS = [
    { id: 'n1', n: 1, chu: 'Học kì 1 · Unit 1–4', name: 'In the school playground', vi: 'Ở sân trường', letter: 'b',
      words: [['ball', 'quả bóng', 'ball'], ['bike', 'xe đạp', 'bicycle'], ['book', 'quyển sách', 'book']],
      extra: [['bird', 'con chim', 'bird'], ['bee', 'con ong', 'bee'], ['banana', 'quả chuối', 'banana'], ['bus', 'xe buýt', 'bus']],
      fill: [{ t: 'A ___.', vi: 'Một ___' }, { t: 'I have a ___.', vi: 'Tớ có một ___' }],
      order: ['Hi, I\'m Bill.', 'Bye, Bill.', 'Hello, I\'m Mai.', 'Bye, Mai.', 'I have a ball.'],
      qa: [{ q: 'Hi, I\'m Bill.', a: 'Hi, Bill.', w: ['Bye, Bill.', 'A ball.'], vi: 'chào lại bạn' }, { q: 'Bye, Bill.', a: 'Bye.', w: ['Hi, I\'m Bill.', 'A book.'], vi: 'chào tạm biệt' }, { q: 'Hello. I\'m Mai.', a: 'Hello, Mai.', w: ['Bye, Mai.', 'A bike.'], vi: 'chào lại bạn' }] },
    { id: 'n2', n: 2, chu: 'Học kì 1 · Unit 1–4', name: 'In the dining room', vi: 'Trong phòng ăn', letter: 'c',
      words: [['cake', 'cái bánh ngọt', 'cake'], ['car', 'xe ô tô', 'car'], ['cat', 'con mèo', 'cat'], ['cup', 'cái cốc', 'cup']],
      extra: [['carrot', 'củ cà rốt', 'carrot'], ['cow', 'con bò', 'cow'], ['cupcake', 'bánh cupcake', 'cupcake']],
      fill: [{ t: 'I have a ___.', vi: 'Tớ có một ___' }],
      order: ['I have a car.', 'I have a cat.', 'I have a cup.', 'I have a cake.'],
      qa: [{ q: 'What do you have?', a: 'I have a car.', w: ['Bye, Bill.', 'Hi, I\'m Bill.'], pic: 'car', vi: 'Tớ có một xe ô tô' }, { q: 'What do you have?', a: 'I have a cat.', w: ['I have a cup.', 'I have a car.'], pic: 'cat', vi: 'Tớ có một con mèo' }, { q: 'What do you have?', a: 'I have a cup.', w: ['I have a cake.', 'I have a cat.'], pic: 'cup', vi: 'Tớ có một cái cốc' }] },
    { id: 'n3', n: 3, chu: 'Học kì 1 · Unit 1–4', name: 'At the street market', vi: 'Ở chợ phiên', letter: 'a',
      words: [['apple', 'quả táo', 'apple'], ['bag', 'cái túi', 'handbag'], ['can', 'cái lon', 'can'], ['hat', 'cái mũ', 'hat']],
      extra: [['banana', 'quả chuối', 'banana'], ['mango', 'quả xoài', 'mango'], ['basket', 'cái giỏ', 'basket'], ['carrot', 'củ cà rốt', 'carrot']],
      fill: [{ t: 'This is my ___.', vi: 'Đây là ___ của tớ', only: ['bag', 'hat', 'can', 'basket'] }],
      order: ['This is my bag.', 'This is my hat.', 'This is an apple.', 'This is my can.'],
      qa: [{ q: 'Is this your bag?', a: 'Yes. This is my bag.', w: ['I have a car.', 'Bye, Bill.'], pic: 'handbag', vi: 'Ừ. Đây là túi của tớ' }, { q: 'What is this?', a: 'This is an apple.', w: ['This is my hat.', 'I have a cup.'], pic: 'apple', vi: 'Đây là một quả táo' }] },
    { id: 'n4', n: 4, chu: 'Học kì 1 · Unit 1–4', name: 'In the bedroom', vi: 'Trong phòng ngủ', letter: 'd',
      words: [['desk', 'cái bàn học', 'desk'], ['dog', 'con chó', 'dog'], ['door', 'cái cửa', 'door'], ['duck', 'con vịt', 'duck']],
      extra: [['bed', 'cái giường', 'bed'], ['teddy bear', 'gấu bông', 'teddy'], ['chair', 'cái ghế', 'chair']],
      fill: [{ t: 'This is a ___.', vi: 'Đây là ___' }],
      order: ['This is a dog.', 'This is a duck.', 'This is a desk.', 'This is a door.'],
      qa: [{ q: 'What is this?', a: 'This is a dog.', w: ['This is a duck.', 'This is a door.'], pic: 'dog', vi: 'Đây là con chó' }, { q: 'What is this?', a: 'This is a duck.', w: ['This is a desk.', 'This is a dog.'], pic: 'duck', vi: 'Đây là con vịt' }, { q: 'What is this?', a: 'This is a desk.', w: ['This is a door.', 'This is a dog.'], pic: 'desk', vi: 'Đây là cái bàn học' }] },
    { id: 'n5', n: 5, chu: 'Học kì 1 · Unit 5–8', name: 'At the fish and chip shop', vi: 'Ở cửa hàng cá và khoai tây chiên', letter: 'i',
      words: [['chicken', 'thịt gà', 'chickenleg'], ['chips', 'khoai tây chiên', 'chips'], ['fish', 'con cá', 'fish'], ['milk', 'sữa', 'milk']],
      extra: [['bread', 'bánh mì', 'bread'], ['juice', 'nước ép', 'juice'], ['hamburger', 'bánh hamburger', 'hamburger']],
      fill: [{ t: 'I like ___.', vi: 'Tớ thích ___' }],
      order: ['I like milk.', 'I like fish.', 'I like chips.', 'I like chicken.'],
      qa: [{ q: 'Do you like milk?', a: 'Yes. I like milk.', w: ['This is a dog.', 'Bye, Bill.'], pic: 'milk', vi: 'Có. Tớ thích sữa' }, { q: 'What do you like?', a: 'I like fish.', w: ['I have a car.', 'This is my hat.'], pic: 'fish', vi: 'Tớ thích cá' }, { q: 'What do you like?', a: 'I like chips.', w: ['I like milk.', 'I like fish.'], pic: 'chips', vi: 'Tớ thích khoai tây chiên' }] },
    { id: 'n6', n: 6, chu: 'Học kì 1 · Unit 5–8', name: 'In the classroom', vi: 'Trong lớp học', letter: 'e',
      words: [['bell', 'cái chuông', 'bell'], ['pen', 'cái bút mực', 'pen'], ['pencil', 'bút chì', 'pencil'], ['red', 'màu đỏ', 'redcircle']],
      extra: [['egg', 'quả trứng', 'egg'], ['desk', 'cái bàn học', 'desk'], ['ruler', 'cái thước kẻ', 'ruler'], ['teacher', 'cô giáo', 'teacher']],
      fill: [{ t: 'It\'s a ___.', vi: 'Đó là ___', only: ['pen', 'pencil', 'bell', 'desk', 'ruler'] }, { t: 'It\'s a red ___.', vi: 'Đó là ___ màu đỏ', only: ['pen', 'pencil'] }],
      order: ['It\'s a red pen.', 'It\'s a red pencil.', 'It\'s a bell.', 'It\'s a pen.'],
      qa: [{ q: 'What colour is it?', a: 'It\'s red.', w: ['It\'s a bell.', 'I like milk.'], pic: 'redcircle', vi: 'Nó màu đỏ' }, { q: 'What is it?', a: 'It\'s a pen.', w: ['It\'s red.', 'This is a dog.'], pic: 'pen', vi: 'Đó là cái bút mực' }, { q: 'What is it?', a: 'It\'s a bell.', w: ['It\'s a pen.', 'It\'s a pencil.'], pic: 'bell', vi: 'Đó là cái chuông' }] },
    { id: 'n7', n: 7, chu: 'Học kì 1 · Unit 5–8', name: 'In the garden', vi: 'Trong vườn', letter: 'g',
      words: [['garden', 'khu vườn', 'garden'], ['gate', 'cái cổng', 'gate'], ['girl', 'bạn gái', 'girl'], ['goat', 'con dê', 'goat']],
      extra: [['grapes', 'chùm nho', 'grapes'], ['flower', 'bông hoa', 'flower'], ['tree', 'cái cây', 'tree']],
      fill: [{ t: 'There\'s a ___.', vi: 'Có một ___' }],
      order: ['There\'s a garden.', 'There\'s a gate.', 'There\'s a goat.', 'There\'s a girl.'],
      qa: [{ q: 'What can you see?', a: 'There\'s a goat.', w: ['There\'s a gate.', 'I like milk.'], pic: 'goat', vi: 'Có một con dê' }, { q: 'What can you see?', a: 'There\'s a gate.', w: ['There\'s a girl.', 'There\'s a goat.'], pic: 'gate', vi: 'Có một cái cổng' }, { q: 'What can you see?', a: 'There\'s a girl.', w: ['There\'s a garden.', 'It\'s a pen.'], pic: 'girl', vi: 'Có một bạn gái' }] },
    { id: 'n8', n: 8, chu: 'Học kì 1 · Unit 5–8', name: 'In the park', vi: 'Trong công viên', letter: 'h',
      words: [['hair', 'tóc', 'hair'], ['hand', 'bàn tay', 'hand'], ['head', 'cái đầu', 'head'], ['horse', 'con ngựa', 'horse']],
      extra: [['hat', 'cái mũ', 'hat'], ['house', 'ngôi nhà', 'house'], ['nose', 'cái mũi', 'nose'], ['ear', 'cái tai', 'ear']],
      fill: [{ t: 'Touch your ___.', vi: 'Chạm vào ___ của em', only: ['hair', 'hand', 'head', 'nose', 'ear'] }],
      order: ['Touch your hair.', 'Touch your head.', 'Touch your hand.', 'Touch your nose.'],
      qa: [{ q: 'Touch your head.', a: 'OK!', w: ['Bye, Bill.', 'There\'s a goat.'], pic: 'head', vi: 'Được ạ!' }, { q: 'What is it?', a: 'It\'s a horse.', w: ['It\'s a hand.', 'It\'s a head.'], pic: 'horse', vi: 'Đó là con ngựa' }] }
    ,
    { id: 'n9', n: 9, chu: 'Học kì 2 · Unit 9–12', name: 'In the shop', vi: 'Trong cửa hàng', letter: 'o',
      words: [['clocks', 'cái đồng hồ', 'clock'], ['locks', 'cái ổ khoá', 'lock'], ['mops', 'cây lau nhà', 'mop'], ['pots', 'cái nồi', 'pot']],
      extra: [['socks', 'chiếc tất', 'socks'], ['boxes', 'cái hộp', 'box'], ['robots', 'con rô-bốt', 'robot']],
      fill: [{ t: 'I can see two ___.', vi: 'Tớ nhìn thấy hai ___' }],
      order: ['How many clocks?', 'Two.', 'How many pots?', 'I can see two locks.'],
      qa: [{ q: 'How many clocks?', a: 'Two.', w: ['Three.', 'One.'], pic: 'clock', n: 2, vi: 'Hai cái' }, { q: 'How many pots?', a: 'Three.', w: ['Two.', 'Four.'], pic: 'pot', n: 3, vi: 'Ba cái' }, { q: 'How many locks?', a: 'Four.', w: ['Five.', 'Two.'], pic: 'lock', n: 4, vi: 'Bốn cái' }, { q: 'How many mops?', a: 'One.', w: ['Two.', 'Three.'], pic: 'mop', n: 1, vi: 'Một cái' }] },
    { id: 'n10', n: 10, chu: 'Học kì 2 · Unit 9–12', name: 'At the zoo', vi: 'Ở sở thú', letter: 'm',
      words: [['mango', 'quả xoài', 'mango'], ['monkey', 'con khỉ', 'monkey'], ['mother', 'mẹ', 'woman'], ['mouse', 'con chuột', 'mouse']],
      extra: [['lion', 'con sư tử', 'lion'], ['elephant', 'con voi', 'elephant'], ['giraffe', 'con hươu cao cổ', 'giraffe'], ['tiger', 'con hổ', 'tiger']],
      fill: [{ t: 'That\'s a ___.', vi: 'Đó là ___', only: ['monkey', 'mouse', 'mango', 'lion', 'giraffe', 'tiger'] }],
      order: ['That\'s a monkey.', 'That\'s a mouse.', 'That\'s a lion.', 'Look at the monkey.'],
      qa: [{ q: 'What\'s that?', a: 'That\'s a monkey.', w: ['That\'s a mouse.', 'That\'s a mango.'], pic: 'monkey', vi: 'Đó là con khỉ' }, { q: 'What\'s that?', a: 'That\'s a mouse.', w: ['That\'s a monkey.', 'That\'s a lion.'], pic: 'mouse', vi: 'Đó là con chuột' }, { q: 'Who\'s that?', a: 'That\'s my mother.', w: ['That\'s a monkey.', 'Two.'], pic: 'woman', vi: 'Đó là mẹ tớ' }] },
    { id: 'n11', n: 11, chu: 'Học kì 2 · Unit 9–12', name: 'At the bus stop', vi: 'Ở bến xe buýt', letter: 'u',
      words: [['bus', 'xe buýt', 'bus'], ['run', 'chạy', 'run'], ['sun', 'mặt trời', 'sun'], ['truck', 'xe tải', 'truck']],
      extra: [['umbrella', 'cái ô', 'umbrella'], ['duck', 'con vịt', 'duck'], ['cup', 'cái cốc', 'cup']],
      fill: [{ t: 'I can see a ___.', vi: 'Tớ nhìn thấy ___', only: ['bus', 'truck', 'duck', 'cup'] }],
      order: ['She\'s running.', 'He\'s running.', 'I can see a bus.', 'Look at the sun.'],
      qa: [{ q: 'What\'s she doing?', a: 'She\'s running.', w: ['That\'s a bus.', 'Two.'], pic: 'run', vi: 'Bạn ấy đang chạy' }, { q: 'What can you see?', a: 'I can see a bus.', w: ['I can see a truck.', 'I can see the sun.'], pic: 'bus', vi: 'Tớ nhìn thấy xe buýt' }, { q: 'What can you see?', a: 'I can see a truck.', w: ['I can see a bus.', 'She\'s running.'], pic: 'truck', vi: 'Tớ nhìn thấy xe tải' }] },
    { id: 'n12', n: 12, chu: 'Học kì 2 · Unit 9–12', name: 'At the lake', vi: 'Ở bên hồ', letter: 'l',
      words: [['lake', 'cái hồ', 'river'], ['leaf', 'chiếc lá', 'leaf'], ['lemons', 'những quả chanh vàng', 'lemon']],
      extra: [['lion', 'con sư tử', 'lion'], ['lollipop', 'kẹo mút', 'lollipop'], ['ball', 'quả bóng', 'ball'], ['bell', 'cái chuông', 'bell']],
      fill: [{ t: 'Look at the ___.', vi: 'Nhìn ___ kìa' }],
      order: ['Look at the lemons.', 'Look at the lake.', 'Look at the leaf.'],
      qa: [{ q: 'What can you see?', a: 'I can see lemons.', w: ['That\'s a monkey.', 'She\'s running.'], pic: 'lemon', vi: 'Tớ nhìn thấy những quả chanh' }, { q: 'Where are you?', a: 'At the lake.', w: ['At the zoo.', 'In the shop.'], pic: 'river', vi: 'Ở bên hồ' }] },
    { id: 'n13', n: 13, chu: 'Học kì 2 · Unit 13–16', name: 'In the school canteen', vi: 'Ở căng tin trường', letter: 'n',
      words: [['bananas', 'những quả chuối', 'banana'], ['noodles', 'mì sợi', 'noodle'], ['nuts', 'các loại hạt', 'nuts']],
      extra: [['rice', 'cơm', 'rice'], ['bread', 'bánh mì', 'bread'], ['sandwich', 'bánh kẹp', 'sandwich'], ['milk', 'sữa', 'milk']],
      fill: [{ t: 'She\'s having ___.', vi: 'Bạn ấy đang ăn ___', only: ['bananas', 'noodles', 'nuts', 'rice', 'bread'] }],
      order: ['She\'s having noodles.', 'He\'s having rice.', 'She\'s having bananas.', 'I like nuts.'],
      qa: [{ q: 'What\'s she having?', a: 'She\'s having noodles.', w: ['She\'s having nuts.', 'She\'s running.'], pic: 'noodle', vi: 'Bạn ấy đang ăn mì' }, { q: 'What\'s he having?', a: 'He\'s having bananas.', w: ['He\'s having rice.', 'He\'s running.'], pic: 'banana', vi: 'Bạn ấy đang ăn chuối' }, { q: 'What\'s she having?', a: 'She\'s having nuts.', w: ['She\'s having noodles.', 'Look at the lemons.'], pic: 'nuts', vi: 'Bạn ấy đang ăn hạt' }] },
    { id: 'n14', n: 14, chu: 'Học kì 2 · Unit 13–16', name: 'In the toy shop', vi: 'Ở cửa hàng đồ chơi', letter: 't',
      words: [['teddy bear', 'gấu bông', 'teddy'], ['tiger', 'con hổ', 'tiger'], ['top', 'con quay', 'top'], ['turtle', 'con rùa', 'turtle']],
      extra: [['robot', 'rô-bốt', 'robot'], ['train', 'tàu hoả', 'train'], ['kite', 'con diều', 'kite'], ['ball', 'quả bóng', 'ball']],
      fill: [{ t: 'I can see a ___.', vi: 'Tớ nhìn thấy ___' }],
      order: ['I can see a tiger.', 'I can see a top.', 'I can see a turtle.', 'I can see a teddy bear.'],
      qa: [{ q: 'What can you see?', a: 'I can see a tiger.', w: ['I can see a turtle.', 'I can see a top.'], pic: 'tiger', vi: 'Tớ nhìn thấy con hổ' }, { q: 'What can you see?', a: 'I can see a turtle.', w: ['I can see a tiger.', 'I can see a robot.'], pic: 'turtle', vi: 'Tớ nhìn thấy con rùa' }, { q: 'What can you see?', a: 'I can see a top.', w: ['I can see a teddy bear.', 'I can see a train.'], pic: 'top', vi: 'Tớ nhìn thấy con quay' }] },
    { id: 'n15', n: 15, chu: 'Học kì 2 · Unit 13–16', name: 'At the football match', vi: 'Ở trận bóng đá', letter: 'f',
      words: [['face', 'khuôn mặt', 'face'], ['father', 'bố', 'man'], ['foot', 'bàn chân', 'foot'], ['football', 'quả bóng đá', 'soccer']],
      extra: [['hand', 'bàn tay', 'hand'], ['nose', 'cái mũi', 'nose'], ['fish', 'con cá', 'fish'], ['five', 'số năm', 'n:5']],
      fill: [{ t: 'Point to your ___.', vi: 'Chỉ vào ___ của em', only: ['face', 'foot', 'hand', 'nose'] }],
      order: ['Point to your hand.', 'Point to your face.', 'Point to your foot.', 'I like football.'],
      qa: [{ q: 'Point to your face.', a: 'OK!', w: ['Two.', 'At the lake.'], pic: 'face', vi: 'Được ạ!' }, { q: 'Who\'s that?', a: 'That\'s my father.', w: ['That\'s my mother.', 'That\'s a tiger.'], pic: 'man', vi: 'Đó là bố tớ' }, { q: 'What is it?', a: 'It\'s a football.', w: ['It\'s a foot.', 'It\'s a face.'], pic: 'soccer', vi: 'Đó là quả bóng đá' }] },
    { id: 'n16', n: 16, chu: 'Học kì 2 · Unit 13–16', name: 'At home', vi: 'Ở nhà', letter: 'w',
      words: [['washing', 'rửa', 'soap'], ['water', 'nước', 'water'], ['window', 'cửa sổ', 'window']],
      extra: [['door', 'cái cửa', 'door'], ['bed', 'cái giường', 'bed'], ['chair', 'cái ghế', 'chair'], ['TV', 'ti vi', 'tv']],
      fill: [{ t: 'Look at the ___.', vi: 'Nhìn ___ kìa', only: ['window', 'door', 'bed', 'chair', 'water'] }],
      order: ['How many windows can you see?', 'I can see six.', 'I can see three.', 'Wash your hands.'],
      qa: [{ q: 'How many windows can you see?', a: 'I can see six.', w: ['I can see three.', 'I can see four.'], pic: 'window', n: 6, vi: 'Tớ thấy sáu cái' }, { q: 'How many windows can you see?', a: 'I can see three.', w: ['I can see six.', 'I can see two.'], pic: 'window', n: 3, vi: 'Tớ thấy ba cái' }, { q: 'How many windows can you see?', a: 'I can see four.', w: ['I can see five.', 'I can see six.'], pic: 'window', n: 4, vi: 'Tớ thấy bốn cái' }] }
  ];
  g.TA1 = { topics: build(UNITS) };
})(window);
