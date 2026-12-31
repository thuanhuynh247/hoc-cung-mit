'use strict';
/* Thử thách của Mít · Tiếng Anh: bài nâng cao lớp 1-5, chỉ dùng từ và mẫu câu của các Unit học kì 1 (js/tienganh1-5.js).
   Dạng bài theo đề cuối học kì thường gặp: tìm từ khác nhóm, a/an, giới từ, từ để hỏi, chọn câu viết đúng, đọc đoạn văn.
   Câu và đoạn đọc tự soạn. Cấu trúc giống js/thu-thach-tv.js: { id, name, req, gens, verify }, có hints (3 bậc) và why.
   Nạp sau tienganh1-5.js vì lấy nghĩa và hình của từ ở đó. */
(function (g) {
  const { pick, shuffle, mc, img } = g.U;
  const optVal = (q) => q.options[q.answer];
  const checkRight = (q) => optVal(q) === q.p.right && new Set(q.options).size === q.options.length && q.options.length >= 3;
  /* Nghĩa và hình của từ, lấy từ các Unit của lớp đó và các lớp dưới */
  const DICT = {};
  [5, 4, 3, 2, 1].forEach((k) => g['TA' + k].topics.forEach((t) => t.unit.W.forEach((w) => { DICT[w.en] = w; })));
  const vi = (w) => (DICT[w] || {}).vi;
  const mean = (w) => (vi(w) ? `${w} (${vi(w)})` : w);
  const an = (w) => (/^[aeiou]/i.test(w) ? 'an' : 'a');

  /* Câu từ kho: [đề, đúng, [sai…], giải thích, câu tiếng Anh đọc sau khi trả lời] */
  const bank = (id, name, req, BANK, hints) => ({ id, name, req, bank: BANK,
    gens: [() => {
      const it = pick(BANK);
      const o = mc(it[0], it[1], it[2], { explain: it[3], p: { right: it[1] }, enAfter: it[4] || (/[a-z]/i.test(it[1]) ? it[1] : '') });
      const tp = hints === TALKH && talkPic(it[0]); if (tp) o.visual = `<div class="pic-hero"><img class="pic big talk-pic" src="img/ai/ht/${tp}.webp" alt="Tranh tình huống"></div>`;
      o.hints = hints; o.why = {}; return o;
    }], verify: checkRight });

  /* Từ khác nhóm. CATS: { tên nhóm: [từ…] }. Mức 3 hỏi ngược: từ nào cùng nhóm */
  const odd = (id, req, CATS) => ({ id, name: 'Tìm từ khác nhóm', req, cats: CATS,
    gens: [(lv) => {
      const [A, B, C] = shuffle(Object.keys(CATS));
      if (lv === 3 && C) {
        const as = shuffle(CATS[A]).slice(0, 4), right = as.pop(), wrongs = [pick(CATS[B]), pick(CATS[C])];
        const o = mc(`Từ nào cùng nhóm với: ${as.join(', ')}?`, right, wrongs, { explain: `${as.map(mean).join(', ')} đều là ${A}. ${mean(right)} cũng vậy.`, p: { right, as }, enAfter: right });
        o.hints = [`Nhớ nghĩa của ba từ đã cho: ${as.map(mean).join(', ')}.`, `Ba từ đó đều chỉ ${A}.`, `Tìm từ cũng chỉ ${A}.`];
        o.why = {}; wrongs.forEach((w, i) => { o.why[w] = `“${w}” thuộc nhóm ${i ? C : B}.`; }); return o;
      }
      const as = shuffle(CATS[A]).slice(0, lv === 1 ? 2 : 3), right = pick(CATS[B]);
      const o = mc('Từ nào khác nhóm với các từ còn lại?', right, as, { explain: `${as.map(mean).join(', ')} là ${A}; ${mean(right)} là ${B}.`, p: { right }, enAfter: right });
      o.hints = ['Nhớ nghĩa từng từ, xem các từ chỉ gì: con vật, đồ dùng, đồ ăn…', `Nghĩa một từ: ${mean(as[0])}.`, `Trừ một từ, các từ còn lại đều là ${A}.`];
      o.why = {}; as.forEach((w) => { o.why[w] = `“${w}” là ${A}, giống ${as.length - 1} từ khác.`; }); return o;
    }],
    verify: (q) => {
      const of = (w) => Object.keys(CATS).filter((c) => CATS[c].includes(w)), r = of(optVal(q));
      if (optVal(q) !== q.p.right || r.length !== 1) return false;
      const rest = q.options.filter((w) => w !== optVal(q)).map(of);
      if (q.p.as) return q.p.as.every((w) => of(w)[0] === r[0]) && !q.p.as.includes(q.p.right) && rest.every((c) => c.length === 1 && c[0] !== r[0]);
      return rest.every((c) => c.length === 1 && c[0] === rest[0][0] && c[0] !== r[0]);
    } });

  /* a hay an: một câu đúng, hai câu sai mạo từ */
  const article = (id, req, VOW, CON) => ({ id, name: 'Dùng a hay an', req,
    gens: [(lv) => {
      const F = pick(lv === 1 ? ['This is'] : ['This is', 'I have', 'It\'s']), r = pick(Math.random() < 0.5 ? VOW : CON);
      const wr = [pick(VOW.filter((w) => w !== r)), pick(CON.filter((w) => w !== r))], bad = (w) => `${F} ${an(w) === 'an' ? 'a' : 'an'} ${w}.`, right = `${F} ${an(r)} ${r}.`;
      const o = mc('Câu nào dùng “a” hoặc “an” đúng?', right, wr.map(bad), { explain: `Dùng “an” trước từ bắt đầu bằng a, e, i, o, u; các từ khác dùng “a”. Đúng: ${right}`, p: { right }, enAfter: right });
      o.hints = ['Nhìn chữ cái đầu của từ đứng ngay sau “a” hoặc “an”.', 'Từ bắt đầu bằng a, e, i, o, u thì dùng “an”.', 'Các từ khác dùng “a”. Kiểm tra lần lượt từng câu.'];
      o.why = {}; wr.forEach((w) => { o.why[bad(w)] = `“${w}” bắt đầu bằng chữ “${w[0]}”, phải viết “${an(w)} ${w}”.`; }); return o;
    }],
    verify: (q) => { const ok = q.options.filter((s) => { const m = s.match(/ (an?) (\w)/); return (m[1] === 'an') === 'aeiou'.includes(m[2]); }); return checkRight(q) && ok.length === 1 && ok[0] === optVal(q); } });

  /* Nhìn tranh: từ nào không có trong tranh */
  const absent = (id, req, WORDS) => ({ id, name: 'Từ nào không có trong tranh', req,
    gens: [(lv) => {
      const ws = shuffle(WORDS), n = lv === 1 ? 2 : 3, shown = ws.slice(0, n), right = ws[n];
      const o = mc('Nhìn tranh. Từ nào KHÔNG có trong tranh?', right, shown, { visual: `<div class="pic-sum">${shuffle(shown).map((w) => img(DICT[w].pic, 'Tranh', 'pic big')).join('')}</div>`, explain: `Trong tranh có ${shown.map(mean).join(', ')}. Không có ${mean(right)}.`, p: { right, shown }, enAfter: right });
      o.hints = ['Gọi tên từng hình trong tranh bằng tiếng Anh.', 'Đọc từng từ, tìm hình của nó. Từ nào không tìm được hình?', `Có một hình là: ${mean(shown[0])}.`];
      o.why = {}; shown.forEach((w) => { o.why[w] = `“${w}” nghĩa là ${vi(w)}, có trong tranh rồi.`; }); return o;
    }],
    verify: (q) => checkRight(q) && !q.p.shown.includes(q.p.right) && q.p.shown.every((w) => q.visual.includes(`/${DICT[w].pic}.`)) && !q.visual.includes(`/${DICT[q.p.right].pic}.`) });

  /* Đọc đoạn văn: PASS: [{ title, text, qs: [[câu hỏi, đúng, [sai…], giải thích]] }] */
  const reading = (id, req, PASS) => ({ id, name: 'Đọc đoạn văn, chọn câu trả lời', req, pass: PASS,
    gens: [() => {
      const P = pick(PASS), it = pick(P.qs);
      const o = mc(it[0], it[1], it[2], { passage: { title: P.title, text: P.text, en: true }, explain: it[3], p: { right: it[1] } });
      o.hints = ['Đọc câu hỏi trước, tìm từ quan trọng trong câu hỏi.', 'Tìm câu trong đoạn văn có từ đó hoặc nói về người đó.', `Đọc lại câu tìm được, so với từng đáp án. ${it[4] || 'Chú ý ai làm việc gì, ở đâu, khi nào.'}`]; o.why = {}; return o;
    }], verify: checkRight });

  const TALK_PIC = [[/Nice to meet/i, 'nice-to-meet'], [/Good night/i, 'good-night'], [/Excuse me/i, 'excuse-me'], [/May I/i, 'may-i'], [/your name/i, 'whats-your-name'], [/where.*from/i, 'where-from'], [/What time/i, 'what-time'], [/weather/i, 'weather-chat'], [/How much|buy/i, 'shopping'], [/birthday/i, 'birthday'], [/Thank/i, 'thank-you'], [/Sorry/i, 'sorry'], [/Congratulations/i, 'congratulations'], [/help/i, 'help'], [/phone|call/i, 'phone-call'], [/How are you/i, 'how-are-you'], [/\b(Bye|Goodbye)\b/i, 'goodbye'], [/“(Hi|Hello)\b/i, 'hello']];
  const talkPic = (t) => { const r = TALK_PIC.find(([re]) => re.test(t)); return r ? r[1] : ''; };
  const say = (t) => `Bạn nói: “${t}” Em đáp lại câu nào?`;
  const talk = (rows) => rows.map(([a, r, w]) => [say(a), r, w, `${a} → ${r}`]);
  const RIDH = ['Đọc kĩ lời đố bằng tiếng Việt, đoán xem đó là gì.', 'Nhớ nghĩa tiếng Việt của từng từ trong đáp án.', 'Loại các từ không khớp với lời đố.'];
  const riddle = (rows) => rows.map(([c, r, w]) => [`Đố em: ${c}`, r, w, `Đó là ${mean(r)}.`]);
  const TALKH = ['Hiểu câu bạn nói: bạn chào, hỏi hay nhờ em?', 'Xem câu hỏi bắt đầu bằng từ gì; câu đáp thường dùng lại từ đó.', 'Loại các câu nói sang chuyện khác.'];
  const RIGHTH = ['Đọc từng câu, để ý động từ và chữ s.', 'So các câu với nhau xem khác nhau ở từ nào.', 'Nhớ lại mẫu câu trong bài học, chọn câu giống mẫu.'];
  const good = (rows) => rows.map(([r, w, e]) => ['Câu nào viết đúng?', r, w, `${e} Đúng: ${r}`]);
  const gap = (rows) => rows.map(([s, r, w, e]) => [`Chọn từ điền vào chỗ trống: “${s}”`, r, w, e, s.replace(/^___/, r[0].toUpperCase() + r.slice(1)).replace('___', r).replace(/ – .*/, '')]);

  /* ============================== LỚP 1 ============================== */
  const L1 = [
    odd('z1a', ['n2', 'n4', 'n8'], { 'con vật': ['bird', 'bee', 'cat', 'cow', 'dog', 'duck', 'goat', 'horse'], 'đồ ăn, đồ uống': ['cake', 'bread', 'apple', 'banana', 'mango', 'carrot', 'chips', 'milk'], 'đồ dùng học tập': ['book', 'pen', 'pencil', 'ruler'], 'bộ phận cơ thể': ['hair', 'hand', 'head', 'nose', 'ear'] }),
    bank('z1b', 'Đố vui bằng tiếng Anh', ['n4', 'n5'], riddle([
      ['con vật kêu “meo meo”.', 'cat', ['dog', 'cow']], ['con vật sủa “gâu gâu”, trông nhà cho em.', 'dog', ['duck', 'goat']], ['con vật kêu “cạp cạp”, biết bơi.', 'duck', ['horse', 'cat']],
      ['em đội nó lên đầu khi trời nắng.', 'hat', ['cup', 'desk']], ['em dùng nó để đựng nước uống.', 'cup', ['book', 'ball']], ['em đá nó trên sân.', 'ball', ['bell', 'bag']],
      ['em dùng nó để nghe.', 'ear', ['nose', 'hand']], ['em dùng nó để ngửi.', 'nose', ['ear', 'hair']], ['nó kêu “reng reng” báo giờ ra chơi.', 'bell', ['ball', 'pen']],
      ['nó có hai bánh, em đạp để đi.', 'bike', ['book', 'cake']], ['đồ uống màu trắng, lấy từ con bò.', 'milk', ['cake', 'chips']], ['nơi trồng nhiều hoa và cây.', 'garden', ['girl', 'door']],
      ['em mở nó ra để đi vào phòng.', 'door', ['desk', 'cup']], ['em mở nó ra để đọc truyện.', 'book', ['bike', 'hat']], ['con vật chạy rất nhanh, người ta cưỡi được.', 'horse', ['duck', 'cat']]
    ]), RIDH),
    article('z1c', ['n3', 'n6'], ['apple', 'egg', 'ear'], ['bag', 'can', 'hat', 'pen', 'desk', 'dog', 'cup', 'ball']),
    absent('z1d', ['n1', 'n2', 'n7'], ['ball', 'bike', 'book', 'cake', 'car', 'cup', 'apple', 'hat', 'door', 'duck', 'bell', 'pen', 'goat']),
    bank('z1e', 'Đáp lại cho đúng', ['n1', 'n5', 'n6'], talk([
      ['Hi, I\'m Bill.', 'Hi, Bill. I\'m Mai.', ['Bye, Bill.', 'I like milk.']], ['Bye, Mai.', 'Bye, Bill.', ['I have a car.', 'It\'s red.']], ['What do you have?', 'I have a cup.', ['It\'s red.', 'Bye, Mai.']],
      ['What is this?', 'This is an apple.', ['Yes. I like milk.', 'Hello, Mai.']], ['Do you like milk?', 'Yes. I like milk.', ['This is a dog.', 'Bye, Bill.']], ['What colour is it?', 'It\'s red.', ['It\'s a pen.', 'I like fish.']],
      ['What do you like?', 'I like chips.', ['I have a car.', 'It\'s red.']], ['What can you see?', 'There\'s a goat.', ['Touch your head.', 'I like chicken.']], ['Is this your bag?', 'Yes. This is my bag.', ['It\'s red.', 'I like fish.']]
    ]), TALKH)
  ];
  /* ============================== LỚP 2 ============================== */
  const L2 = [
    odd('z2a', ['u1', 'u4', 'u6'], { 'con vật': ['goat', 'duck', 'pig', 'sheep', 'fox', 'ox', 'rabbit', 'crab'], 'đồ ăn, đồ uống': ['pasta', 'popcorn', 'pizza', 'cake', 'juice', 'jam', 'jelly', 'bread', 'milk'], 'cảnh thiên nhiên': ['sea', 'river', 'rainbow', 'mountain', 'sun'], 'xe cộ': ['bike', 'van', 'bus', 'tractor'], 'đồ dùng học tập': ['book', 'pencil', 'ruler'] }),
    article('z2b', ['u6', 'u7'], ['ox', 'egg', 'ice cream', 'apple'], ['box', 'fox', 'pizza', 'kite', 'cake', 'van', 'river', 'square', 'quiz']),
    absent('z2c', ['u2', 'u4', 'u8'], ['popcorn', 'pizza', 'kite', 'bike', 'kitten', 'rainbow', 'river', 'box', 'fox', 'ox', 'jam', 'van', 'volleyball', 'crab', 'tractor']),
    { id: 'z2d', name: 'Có hay không có trong tranh', req: ['u6'],
      gens: [() => {
        const ws = shuffle(['goat', 'duck', 'pig', 'sheep', 'fox', 'ox', 'rabbit', 'box', 'kite', 'van']), yes = Math.random() < 0.5, shown = ws.slice(0, 3), x = yes ? pick(shown) : ws[3];
        const ask = `Is there ${an(x)} ${x}?`, right = yes ? 'Yes, there is.' : 'No, there isn\'t.', all = ['Yes, there is.', 'No, there isn\'t.', yes ? 'Yes, she is.' : 'No, she isn\'t.'];
        const o = mc(`Nhìn tranh, chọn câu trả lời đúng: “${ask}”`, right, all.filter((s) => s !== right), { en: ask, visual: `<div class="pic-sum">${shown.map((w) => img(DICT[w].pic, 'Tranh', 'pic big')).join('')}</div>`, explain: `${mean(x)} ${yes ? 'có' : 'không có'} trong tranh, nên trả lời: ${right}`, p: { right, shown, x } });
        o.hints = [`Câu hỏi: có ${vi(x)} không?`, 'Tìm con vật hoặc đồ vật đó trong tranh.', 'Hỏi “Is there…?” thì trả lời bằng “there”.'];
        o.why = { [all[2]]: 'Hỏi “Is there…?” phải trả lời bằng “there”, không dùng “she”.' }; return o;
      }], verify: (q) => checkRight(q) && optVal(q) === (q.visual.includes(`/${DICT[q.p.x].pic}.`) ? 'Yes, there is.' : 'No, there isn\'t.') },
    bank('z2e', 'Đố vui bằng tiếng Anh', ['u1', 'u2', 'u4'], riddle([
      ['bánh hình tròn, nướng nóng, cắt thành từng miếng tam giác.', 'pizza', ['popcorn', 'jam']], ['hạt bắp nổ, hay ăn khi xem phim.', 'popcorn', ['pasta', 'jelly']], ['nó bay lên nhờ gió, em cầm dây.', 'kite', ['bike', 'box']],
      ['con của mèo.', 'kitten', ['rabbit', 'duck']], ['nó hiện ra sau cơn mưa, có bảy màu.', 'rainbow', ['river', 'road']], ['nước chảy dài qua nhiều làng rồi ra biển.', 'river', ['road', 'sand']],
      ['xe cộ chạy trên đó.', 'road', ['river', 'sea']], ['hình có bốn cạnh bằng nhau.', 'square', ['question', 'sun']], ['em cất đồ chơi vào trong rồi đậy nắp lại.', 'box', ['kite', 'sun']],
      ['làm từ trái cây nấu với đường, phết lên bánh mì.', 'jam', ['juice', 'milk']], ['nơi có nước mặn và nhiều sóng.', 'sea', ['river', 'village']], ['môn chơi đánh bóng bằng tay qua lưới.', 'volleyball', ['kite', 'bike']],
      ['nơi có nhiều nhà ở miền quê.', 'village', ['van', 'sea']]
    ]), RIDH),
    bank('z2f', 'Đáp lại cho đúng', ['u2', 'u6', 'u8'], talk([
      ['Is she flying a kite?', 'Yes, she is.', ['Yes, there is.', 'Yes, I can.']], ['Is there a fox?', 'No, there isn\'t.', ['No, she isn\'t.', 'No, I can\'t.']], ['Can you draw a van?', 'Yes, I can.', ['Yes, she is.', 'Yes, there is.']],
      ['What\'s he doing?', 'He\'s doing a quiz.', ['It\'s a square.', 'I can see a river.']], ['Pass me the jam, please.', 'Here you are.', ['It\'s a fox.', 'I can see a road.']], ['What can you see?', 'I can see a rainbow.', ['Here you are.', 'Yes, there is.']],
      ['Do you like pizza?', 'Yes. The pizza is yummy.', ['No, there isn\'t.', 'He\'s doing a quiz.']], ['What is it?', 'It\'s a square.', ['She\'s flying a kite.', 'Here you are.']], ['Is she riding a bike?', 'No, she isn\'t.', ['No, I can\'t.', 'No, there isn\'t.']],
      ['Can you play volleyball?', 'No, I can\'t.', ['No, she isn\'t.', 'No, there isn\'t.']]
    ]), TALKH)
  ];
  /* ============================== LỚP 3 ============================== */
  const L3 = [
    odd('z3a', ['p4', 'p8', 'p9'], { 'màu sắc': ['black', 'blue', 'brown', 'green', 'red', 'white', 'yellow'], 'bộ phận cơ thể': ['ear', 'eye', 'face', 'hair', 'hand', 'mouth', 'nose'], 'phòng, nơi ở trường': ['classroom', 'gym', 'library', 'playground', 'art room', 'music room'], 'đồ dùng học tập': ['book', 'eraser', 'notebook', 'pen', 'pencil', 'ruler'], 'trò chơi, thể thao': ['badminton', 'basketball', 'chess', 'football', 'volleyball', 'table tennis'], 'sở thích đuôi -ing': ['cooking', 'dancing', 'drawing', 'singing', 'running', 'swimming'] }),
    bank('z3b', 'Câu nào viết đúng', ['p5', 'p8', 'p9'], good([
      ['It\'s an eraser.', ['It\'s a eraser.', 'It\'s eraser.'], 'eraser bắt đầu bằng e nên dùng “an”.'], ['They\'re yellow.', ['They yellow.', 'They\'s yellow.'], 'They đi với are (They\'re).'], ['I have a ruler.', ['I has a ruler.', 'I have ruler.'], 'I đi với have; một cái thước là “a ruler”.'],
      ['My hobby is singing.', ['My hobby are singing.', 'My hobby singing.'], 'My hobby đi với is.'], ['What colour are they?', ['What colour is they?', 'What colour they?'], 'they đi với are.'], ['This is my friend.', ['This my friend.', 'This are my friend.'], 'This đi với is.'],
      ['Do you have a pen?', ['Does you have a pen?', 'Do you has a pen?'], 'you đi với Do… have.'], ['I\'m eight years old.', ['I\'m eight year old.', 'I eight years old.'], 'Từ 2 tuổi trở lên dùng years; cần I\'m.'], ['May I go out?', ['May I going out?', 'May go I out?'], 'Mẫu câu xin phép: May I + động từ.'],
      ['Touch your nose.', ['Touch you nose.', 'Touching your nose.'], 'your nose là mũi của bạn.'], ['I play chess at break time.', ['I plays chess at break time.', 'I playing chess at break time.'], 'I đi với play, không thêm s hay ing.']
    ]), RIGHTH),
    bank('z3c', 'Tìm câu đứng trước câu đáp', ['p2', 'p7', 'p9', 'p10'], [
      ['I\'m nine years old.', 'How old are you?', ['How are you?', 'What\'s your name?']], ['Fine, thank you.', 'How are you?', ['How old are you?', 'What\'s this?']], ['My name\'s Linh.', 'What\'s your name?', ['What\'s your hobby?', 'How are you?']],
      ['It\'s my hand.', 'What\'s this?', ['Who\'s this?', 'How are you?']], ['They\'re red.', 'What colour are they?', ['What colour is it?', 'What\'s this?']], ['It\'s blue.', 'What colour is it?', ['What colour are they?', 'Who\'s this?']],
      ['It\'s dancing.', 'What\'s your hobby?', ['What\'s your name?', 'How old are you?']], ['I play football.', 'What do you do at break time?', ['What colour is it?', 'How are you?']], ['Yes, you can.', 'May I come in?', ['Do you have a pen?', 'Is this our gym?']],
      ['Yes, I do.', 'Do you have a ruler?', ['May I go out?', 'Is this Mary?']], ['No, it isn\'t.', 'Is this our library?', ['Do you have a pen?', 'May I sit down?']], ['OK, let\'s go.', 'Let\'s go to the gym.', ['Sit down, please!', 'Is this our gym?']]
    ].map(([a, r, w]) => [`Bạn đáp: “${a}” Câu nào đứng trước câu đáp này?`, r, w, `${r} → ${a}`]), ['Hiểu câu đáp nói về điều gì: tên, tuổi, màu sắc, sở thích…', 'Câu hỏi phải hỏi đúng điều mà câu đáp trả lời.', 'Để ý từ lặp lại: it với it, they với they, can với May I.']),
    bank('z3d', 'Đố vui bằng tiếng Anh', ['p6', 'p8', 'p10'], riddle([
      ['phòng có nhiều sách cho em mượn đọc.', 'library', ['gym', 'playground']], ['phòng để tập thể dục.', 'gym', ['library', 'art room']], ['phòng có nhiều máy tính.', 'computer room', ['music room', 'art room']], ['đồ dùng để xoá nét bút chì.', 'eraser', ['ruler', 'pen']],
      ['đồ dùng để kẻ đường thẳng và đo độ dài.', 'ruler', ['eraser', 'notebook']], ['đồ dùng để đựng bút, thước nhỏ.', 'pencil case', ['notebook', 'eraser']], ['hoạt động em làm dưới nước ở hồ bơi.', 'swimming', ['running', 'singing']], ['hoạt động làm ra món ăn.', 'cooking', ['dancing', 'drawing']],
      ['trộn màu xanh dương với màu vàng được màu này.', 'green', ['brown', 'red']], ['trò chơi có quân vua, quân mã trên bàn cờ.', 'chess', ['football', 'volleyball']], ['môn dùng vợt đánh quả cầu.', 'badminton', ['basketball', 'chess']], ['môn ném bóng vào rổ trên cao.', 'basketball', ['football', 'badminton']],
      ['bộ phận dùng để ăn và nói.', 'mouth', ['ear', 'eye']], ['bộ phận dùng để nhìn.', 'eye', ['nose', 'hand']]
    ]), RIDH),
    reading('z3e', ['p5', 'p8', 'p10'], [
      { title: 'My friend Nam', text: 'Hello! I\'m Linh. I\'m eight years old. This is my friend Nam. He\'s nine years old. Nam likes swimming. My hobby is drawing.',
        qs: [['How old is Nam?', 'Nine years old.', ['Eight years old.', 'Ten years old.'], 'Trong bài: He\'s nine years old. Linh mới là người tám tuổi.'], ['What\'s Linh\'s hobby?', 'It\'s drawing.', ['It\'s swimming.', 'It\'s singing.'], 'Linh nói: My hobby is drawing. Bơi là sở thích của Nam.'], ['Who likes swimming?', 'Nam.', ['Linh.', 'Mai.'], 'Trong bài: Nam likes swimming.']] },
      { title: 'My school bag', text: 'I have a new school bag. It\'s blue. I have two pens, a ruler and a notebook in my school bag. My pens are black. My ruler is yellow. I don\'t have an eraser.',
        qs: [['What colour is the school bag?', 'It\'s blue.', ['It\'s black.', 'It\'s yellow.'], 'Trong bài: I have a new school bag. It\'s blue.'], ['What colour are the pens?', 'They\'re black.', ['They\'re blue.', 'They\'re yellow.'], 'Trong bài: My pens are black.'], ['Bạn nhỏ KHÔNG có đồ dùng nào?', 'an eraser', ['a ruler', 'a notebook'], 'Trong bài: I don\'t have an eraser (không có cục tẩy).']] },
      { title: 'Break time', text: 'It\'s break time. We go to the playground. Ben and Minh play football. Mary and Lucy play chess. I don\'t play chess. I do word puzzles.',
        qs: [['Các bạn đang ở đâu?', 'In the playground.', ['In the library.', 'In the classroom.'], 'Trong bài: We go to the playground.'], ['Who plays chess with Lucy?', 'Mary.', ['Ben.', 'Minh.'], 'Trong bài: Mary and Lucy play chess.'], ['Người kể chuyện chơi gì?', 'word puzzles', ['chess', 'football'], 'Trong bài: I don\'t play chess. I do word puzzles.']] },
      { title: 'Our school', text: 'This is our school. The library is big. I like reading books in the library. That is our music room. My hobby is singing, so I like the music room, too. Our gym is small.',
        qs: [['Phòng nào nhỏ?', 'the gym', ['the library', 'the music room'], 'Trong bài: Our gym is small.'], ['Vì sao bạn nhỏ thích phòng âm nhạc?', 'Vì bạn thích hát', ['Vì phòng có nhiều sách', 'Vì phòng rất to'], 'Trong bài: My hobby is singing, so I like the music room.'], ['Bạn nhỏ đọc sách ở đâu?', 'In the library.', ['In the gym.', 'In the music room.'], 'Trong bài: I like reading books in the library.']] }
    ])
  ];
  /* ============================== LỚP 4 ============================== */
  const L4 = [
    odd('z4a', ['q1', 'q4', 'q7'], { 'tên nước': ['America', 'Australia', 'Britain', 'Japan', 'Malaysia', 'Singapore', 'Thailand'], 'ngày trong tuần': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], 'tháng trong năm': ['January', 'February', 'March', 'April', 'June', 'October', 'December'], 'môn học': ['maths', 'science', 'music', 'art', 'Vietnamese', 'PE'], 'đồ ăn, đồ uống': ['chips', 'grapes', 'jam', 'juice', 'lemonade', 'water'], 'việc em làm': ['cook', 'draw', 'swim', 'ride a bike', 'roller skate'] }),
    bank('z4b', 'Điền in, on, at, from', ['q2', 'q3', 'q9'], gap([
      ['My birthday is ___ March.', 'in', ['on', 'at'], 'Trước tên tháng dùng “in”: in March.'], ['I have maths ___ Monday.', 'on', ['in', 'at'], 'Trước ngày trong tuần dùng “on”: on Monday.'], ['I get up ___ six o\'clock.', 'at', ['in', 'on'], 'Trước giờ dùng “at”: at six o\'clock.'],
      ['Our sports day is ___ October.', 'in', ['on', 'at'], 'Trước tên tháng dùng “in”: in October.'], ['I listen to music ___ Sundays.', 'on', ['in', 'at'], 'Trước ngày trong tuần dùng “on”: on Sundays.'], ['I go to bed ___ nine thirty.', 'at', ['in', 'on'], 'Trước giờ dùng “at”: at nine thirty.'],
      ['I\'m ___ Viet Nam. I\'m Vietnamese.', 'from', ['on', 'at'], 'Nói đến từ nước nào dùng “from”.'], ['My school is ___ the mountains.', 'in', ['at', 'from'], 'Mẫu câu: in the mountains (ở vùng núi).'], ['He was ___ London last summer.', 'in', ['on', 'from'], 'Trước tên thành phố dùng “in”: in London.'],
      ['I have breakfast ___ seven fifteen.', 'at', ['on', 'in'], 'Trước giờ dùng “at”.'], ['We have English ___ Wednesday.', 'on', ['at', 'in'], 'Trước ngày trong tuần dùng “on”.']
    ]), ['Nhìn từ đứng sau chỗ trống: là giờ, ngày, tháng hay nơi chốn?', 'at + giờ; on + ngày trong tuần; in + tháng, thành phố, vùng.', 'from + tên nước để nói mình đến từ đâu.']),
    bank('z4c', 'Chọn từ để hỏi', ['q2', 'q8', 'q10'], gap([
      ['___ are you from? – I\'m from Japan.', 'Where', ['What', 'When'], 'Câu đáp nói nơi chốn nên hỏi Where.'], ['___ time is it? – It\'s seven thirty.', 'What', ['Where', 'Why'], 'Hỏi giờ: What time is it?'], ['___ is your birthday? – It\'s in May.', 'When', ['Where', 'Why'], 'Câu đáp nói thời gian nên hỏi When.'],
      ['___ do you like art? – Because I want to be a painter.', 'Why', ['When', 'Where'], 'Câu đáp có Because (vì) nên hỏi Why.'], ['___ computer rooms are there? – There are two.', 'How many', ['Why', 'When'], 'Câu đáp nói số lượng nên hỏi How many.'], ['___ is your favourite subject? – It\'s music.', 'What', ['Where', 'When'], 'Hỏi môn học nào: What.'],
      ['___ is your school? – It\'s in the town.', 'Where', ['When', 'Why'], 'Câu đáp nói nơi chốn nên hỏi Where.'], ['___ do you have English? – I have it on Friday.', 'When', ['Where', 'How many'], 'Câu đáp nói ngày nên hỏi When.'], ['___ day is it today? – It\'s Tuesday.', 'What', ['When', 'Why'], 'Hỏi thứ mấy: What day is it today?'],
      ['___ were you last summer? – I was in Bangkok.', 'Where', ['What', 'Why'], 'Câu đáp nói nơi chốn nên hỏi Where.'], ['___ buildings are there? – There are three.', 'How many', ['Where', 'When'], 'Câu đáp nói số lượng nên hỏi How many.']
    ]), ['Đọc câu đáp trước: nói về nơi chốn, thời gian, lí do hay số lượng?', 'Where: ở đâu; When: khi nào; Why: vì sao; How many: bao nhiêu; What: cái gì.', 'Ghép từ để hỏi với câu đáp xem có hợp không.']),
    bank('z4d', 'Câu nào viết đúng', ['q5', 'q6', 'q10'], good([
      ['She can swim.', ['She can swims.', 'She cans swim.'], 'Sau can, động từ giữ nguyên.'], ['I was at the campsite yesterday.', ['I am at the campsite yesterday.', 'I were at the campsite yesterday.'], 'yesterday là hôm qua: I was.'], ['There are two gardens.', ['There is two gardens.', 'There are two garden.'], 'Từ hai trở lên: There are, danh từ thêm s.'],
      ['What subjects do you have today?', ['What subjects does you have today?', 'What subjects you have today?'], 'you đi với do.'], ['He\'s from Malaysia.', ['He from Malaysia.', 'He\'re from Malaysia.'], 'He đi với is (He\'s).'], ['I want some grapes.', ['I wants some grapes.', 'I want some grape.'], 'I đi với want; nhiều quả nho là grapes.'],
      ['Were you at the beach last weekend?', ['Was you at the beach last weekend?', 'Are you at the beach last weekend?'], 'last weekend là cuối tuần trước; you đi với were.'], ['I want to be a singer.', ['I want be a singer.', 'I want to be singer.'], 'Mẫu câu: want to be a + nghề.'], ['My school is in the city.', ['My school are in the city.', 'My school in the city.'], 'My school đi với is.'],
      ['When do you have music?', ['When does you have music?', 'When you have music?'], 'Câu hỏi cần do trước you.'], ['There is one computer room.', ['There are one computer room.', 'There is one computer rooms.'], 'Chỉ một phòng: There is, không thêm s.']
    ]), RIGHTH),
    reading('z4e', ['q3', 'q6', 'q8'], [
      { title: 'Akiko', text: 'Hi! My name is Akiko. I\'m from Japan. I\'m ten years old. My birthday is in April. I can swim, but I can\'t ride a bike. My favourite subject is art because I want to be a painter.',
        qs: [['What can\'t Akiko do?', 'She can\'t ride a bike.', ['She can\'t swim.', 'She can\'t draw.'], 'Trong bài: I can swim, but I can\'t ride a bike.'], ['Why does Akiko like art?', 'Because she wants to be a painter.', ['Because she can swim.', 'Because she is from Japan.'], 'Trong bài: art because I want to be a painter.'], ['When is Akiko\'s birthday?', 'It\'s in April.', ['It\'s in March.', 'It\'s on Friday.'], 'Trong bài: My birthday is in April.']] },
      { title: 'My week', text: 'I go to school from Monday to Friday. I get up at six o\'clock. I have breakfast at six thirty. On Saturdays, I listen to music. On Sundays, I do housework with my mother. I go to bed at nine o\'clock.',
        qs: [['Một tuần bạn nhỏ đi học mấy ngày?', 'Năm ngày', ['Hai ngày', 'Sáu ngày'], 'Từ thứ Hai đến thứ Sáu (from Monday to Friday) là năm ngày.', 'Đếm từ Monday đến Friday.'], ['When does the child do housework?', 'On Sundays.', ['On Saturdays.', 'On Fridays.'], 'Trong bài: On Sundays, I do housework with my mother.'], ['Từ lúc thức dậy đến lúc ăn sáng là bao lâu?', '30 phút', ['1 giờ', '15 phút'], 'Thức dậy lúc 6 giờ, ăn sáng lúc 6 giờ 30: cách nhau 30 phút.', 'Tìm giờ thức dậy và giờ ăn sáng.']] },
      { title: 'Last summer', text: 'Last summer, Minh was in Sydney. Mai was at the beach with her family. I wasn\'t at the beach. I was in the countryside. There is a small garden there. I was very happy.',
        qs: [['Who was at the beach last summer?', 'Mai.', ['Minh.', 'Minh and Mai.'], 'Trong bài: Mai was at the beach. Minh thì ở Sydney.'], ['Where was Minh last summer?', 'He was in Sydney.', ['He was in the countryside.', 'He was at the beach.'], 'Trong bài: Minh was in Sydney.'], ['Người kể chuyện ở đâu mùa hè trước?', 'Ở vùng quê', ['Ở bãi biển', 'Ở Sydney'], 'Trong bài: I was in the countryside.']] },
      { title: 'My school', text: 'My school is in the mountains. It is small. There are two buildings and one computer room. There is a big playground, too. We have PE on Tuesday and Thursday. Our sports day is in November.',
        qs: [['How many buildings are there?', 'There are two buildings.', ['There is one building.', 'There are three buildings.'], 'Trong bài: There are two buildings.'], ['When do they have PE?', 'On Tuesday and Thursday.', ['On Monday and Friday.', 'In November.'], 'Trong bài: We have PE on Tuesday and Thursday.'], ['Câu nào đúng với đoạn văn?', 'The playground is big.', ['The school is big.', 'The school is in the city.'], 'Trường nhỏ và ở vùng núi, còn sân chơi thì to.']] }
    ])
  ];
  /* ============================== LỚP 5 ============================== */
  const L5 = [
    odd('z5a', ['r3', 'r5', 'r8'], { 'quốc tịch': ['American', 'Australian', 'Japanese', 'Malaysian'], 'tính cách': ['active', 'clever', 'friendly', 'helpful'], 'nghề nghiệp': ['firefighter', 'gardener', 'reporter', 'writer', 'teacher', 'dentist'], 'đồ dùng học tập': ['crayon', 'glue stick', 'set square', 'ruler', 'eraser', 'pencil sharpener'], 'nơi đi chơi': ['aquarium', 'campsite', 'funfair', 'theatre'] }),
    bank('z5b', 'Chia động từ cho đúng', ['r4', 'r5', 'r9', 'r10'], gap([
      ['I like ___ the violin in my free time.', 'playing', ['play', 'plays'], 'Sau like dùng động từ đuôi -ing: like playing.'], ['I\'d like ___ a writer.', 'to be', ['be', 'being'], 'Mẫu câu: I\'d like to be a…'], ['They ___ trees yesterday.', 'planted', ['plant', 'planting'], 'yesterday là hôm qua: planted.'],
      ['Did they ___ to Ba Na Hills?', 'go', ['went', 'going'], 'Sau Did, động từ giữ nguyên: go.'], ['We ___ at the funfair yesterday.', 'were', ['was', 'are'], 'We đi với were khi nói chuyện hôm qua.'], ['She ___ solving maths problems.', 'likes', ['like', 'liking'], 'She đi với likes.'],
      ['Why would you like to ___ a gardener?', 'be', ['being', 'are'], 'Sau to, động từ giữ nguyên: to be.'], ['He ___ games at the campsite last Sunday.', 'played', ['plays', 'playing'], 'last Sunday là Chủ nhật trước: played.'], ['What did you ___ yesterday?', 'do', ['did', 'doing'], 'Sau did, động từ giữ nguyên: do.'],
      ['I always ___ the flowers in the morning.', 'water', ['waters', 'watering'], 'I đi với water, không thêm s.'], ['Do you ___ in that tower?', 'live', ['lives', 'living'], 'Sau Do you, động từ giữ nguyên: live.'], ['I\'d like to ___ children.', 'teach', ['teaches', 'teaching'], 'Sau I\'d like to, động từ giữ nguyên: teach.']
    ]), ['Tìm dấu hiệu: yesterday, last… là chuyện đã qua.', 'Sau did, do, to: động từ giữ nguyên. Sau like: thêm -ing.', 'He, She: động từ thêm s khi nói việc thường làm.']),
    bank('z5c', 'Chọn từ để hỏi', ['r5', 'r8', 'r9'], gap([
      ['___ ruler is this? – It\'s Mai\'s.', 'Whose', ['Where', 'Why'], 'Câu đáp nói của ai nên hỏi Whose.'], ['___ nationality is she? – She\'s Japanese.', 'What', ['Where', 'Whose'], 'Hỏi quốc tịch: What nationality.'], ['___ would you like to be a teacher? – Because I\'d like to teach children.', 'Why', ['What', 'Where'], 'Câu đáp có Because nên hỏi Why.'],
      ['___ is the library? – It\'s on the ground floor.', 'Where', ['Whose', 'Why'], 'Câu đáp nói nơi chốn nên hỏi Where.'], ['___ did you do yesterday? – We watched the fish.', 'What', ['Where', 'Whose'], 'Hỏi đã làm gì: What did you do?'], ['___ are the crayons? – They\'re beside the books.', 'Where', ['Whose', 'Why'], 'Câu đáp nói vị trí nên hỏi Where.'],
      ['___ is your address? – It\'s 93 Le Loi Street.', 'What', ['Where', 'Whose'], 'Hỏi địa chỉ: What\'s your address?'], ['___ does she like playing games? – Because she thinks it\'s fun.', 'Why', ['What', 'Whose'], 'Câu đáp có Because nên hỏi Why.'], ['___ eraser is that? – It\'s Nam\'s.', 'Whose', ['Why', 'Where'], 'Câu đáp nói của ai nên hỏi Whose.'],
      ['___ school activity does he like? – He likes reading books.', 'What', ['Why', 'Where'], 'Hỏi hoạt động nào: What school activity.']
    ]), ['Đọc câu đáp trước: nói về nơi chốn, lí do hay đồ của ai?', 'Whose: của ai; Where: ở đâu; Why: vì sao; What: cái gì, gì.', 'Ghép từ để hỏi với câu đáp xem có hợp không.']),
    bank('z5d', 'Điền giới từ', ['r2', 'r4', 'r6'], gap([
      ['The library is ___ the second floor.', 'on', ['in', 'at'], 'Nói tầng nhà dùng “on”: on the second floor.'], ['I live ___ the countryside.', 'in', ['on', 'at'], 'Mẫu câu: in the countryside.'], ['I live ___ 38 Tran Phu Street.', 'at', ['on', 'in'], 'Có số nhà thì dùng “at”.'], ['What do you like doing ___ your free time?', 'in', ['on', 'at'], 'Mẫu câu: in your free time.'],
      ['They danced ___ the campfire.', 'around', ['of', 'to'], 'around: vòng quanh đống lửa trại.'], ['I usually water the flowers ___ the weekend.', 'at', ['in', 'of'], 'Mẫu câu: at the weekend.'], ['Could you tell me the way ___ the music room, please?', 'to', ['at', 'of'], 'the way to…: đường đến…'], ['What would you like to be ___ the future?', 'in', ['on', 'at'], 'Mẫu câu: in the future.'], ['We were ___ the theatre yesterday.', 'at', ['on', 'of'], 'Mẫu câu: at the theatre.']
    ]), ['Nhìn cụm từ đứng sau chỗ trống.', 'on + tầng nhà; at + số nhà; in + vùng, in the future, in my free time.', 'Nhớ cả cụm: at the weekend, the way to…']),
    bank('z5e', 'Câu nào viết đúng', ['r3', 'r7', 'r10'], good([
      ['She\'s Japanese.', ['She\'s Japan.', 'She Japanese.'], 'Japanese là quốc tịch, Japan là tên nước.'], ['I\'d like to be a dentist.', ['I\'d like be a dentist.', 'I\'d like to be dentist.'], 'Mẫu câu: I\'d like to be a + nghề.'], ['Did they go to Hoan Kiem Lake?', ['Did they went to Hoan Kiem Lake?', 'Do they went to Hoan Kiem Lake?'], 'Sau Did, động từ giữ nguyên.'],
      ['He thinks it\'s useful.', ['He think it\'s useful.', 'He thinks it are useful.'], 'He đi với thinks, it đi với is.'], ['Where are the glue sticks?', ['Where is the glue sticks?', 'Where the glue sticks are?'], 'glue sticks là nhiều nên dùng are, đứng ngay sau Where.'], ['Were you at the theatre yesterday?', ['Was you at the theatre yesterday?', 'Did you at the theatre yesterday?'], 'you đi với were.'],
      ['We watched the fish yesterday.', ['We watch the fish yesterday.', 'We watching the fish yesterday.'], 'yesterday là hôm qua: watched.'], ['I like reading books.', ['I like read books.', 'I likes reading books.'], 'Sau like dùng đuôi -ing; I không thêm s.'], ['I live in a flat.', ['I live in flat.', 'I lives in a flat.'], 'Một căn hộ: a flat; I đi với live.'], ['What does she like doing?', ['What do she like doing?', 'What does she likes doing?'], 'she đi với does, sau does động từ giữ nguyên.']
    ]), RIGHTH),
    reading('z5f', ['r5', 'r6', 'r10'], [
      { title: 'Our future jobs', text: 'My name is Huy. I\'m in class 5B. I live in a flat in the city. In my free time, I like watering the flowers. I\'d like to be a gardener in the future because I\'d like to grow flowers. My sister Lan likes writing stories. She\'d like to be a writer.',
        qs: [['What would Huy like to be in the future?', 'A gardener.', ['A writer.', 'A teacher.'], 'Trong bài: I\'d like to be a gardener. Lan mới muốn làm nhà văn.'], ['Where does Huy live?', 'He lives in the city.', ['He lives in the countryside.', 'He lives in the mountains.'], 'Trong bài: I live in a flat in the city.'], ['Why would Lan like to be a writer?', 'Because she likes writing stories.', ['Because she likes flowers.', 'Because she lives in a flat.'], 'Trong bài: My sister Lan likes writing stories.']] },
      { title: 'A school trip', text: 'Last Friday, class 5A went to Hoan Kiem Lake. The children walked around the lake. After that, they played games and had lunch. They didn\'t go to Bai Dinh Pagoda because it was far. Everyone was happy.',
        qs: [['What did the children do first?', 'They walked around the lake.', ['They played games.', 'They had lunch.'], 'Các bạn đi bộ quanh hồ trước, sau đó (After that) mới chơi và ăn trưa.', 'After that nghĩa là sau đó.'], ['Why didn\'t they go to Bai Dinh Pagoda?', 'Because it was far.', ['Because it was small.', 'Because they were happy.'], 'Trong bài: because it was far (vì xa).'], ['When did they go to Hoan Kiem Lake?', 'Last Friday.', ['Last Sunday.', 'Yesterday.'], 'Trong bài: Last Friday, class 5A went to Hoan Kiem Lake.']] },
      { title: 'My friend Mia', text: 'Mia is my new friend. She\'s from Australia. She\'s clever and friendly. She lives at 25 Le Loi Street, near my house. In her free time, she likes playing the violin. At the weekend, she usually goes for a walk.',
        qs: [['What nationality is Mia?', 'She\'s Australian.', ['She\'s American.', 'She\'s Malaysian.'], 'Mia đến từ Australia nên quốc tịch là Australian.', 'Đổi tên nước ra quốc tịch.'], ['What\'s Mia like?', 'She\'s clever and friendly.', ['She likes the violin.', 'She\'s from Australia.'], 'Câu “What\'s she like?” hỏi tính cách: clever and friendly.', '“What\'s she like?” hỏi về tính cách.'], ['What does Mia usually do at the weekend?', 'She goes for a walk.', ['She surfs the Internet.', 'She waters the flowers.'], 'Trong bài: At the weekend, she usually goes for a walk.']] },
      { title: 'Our school building', text: 'Our school building has three floors. The library is on the ground floor. My classroom is on the first floor. The computer room and the music room are on the second floor. I like reading books, so I often go to the library.',
        qs: [['From the classroom, how can the child go to the computer room?', 'Go upstairs.', ['Go downstairs.', 'Go to the ground floor.'], 'Lớp ở first floor, phòng máy ở second floor cao hơn nên phải đi lên: upstairs.', 'So xem tầng nào cao hơn.'], ['Where\'s the music room?', 'It\'s on the second floor.', ['It\'s on the first floor.', 'It\'s on the ground floor.'], 'Trong bài: The computer room and the music room are on the second floor.'], ['Why does the child often go to the library?', 'Because the child likes reading books.', ['Because it\'s on the second floor.', 'Because the child likes music.'], 'Trong bài: I like reading books, so I often go to the library.']] }
    ])
  ];

  const LIST = { 1: L1, 2: L2, 3: L3, 4: L4, 5: L5 };
  Object.values(LIST).forEach((arr) => arr.forEach((t) => { t.chu = 'Thử thách của Mít'; t.sgk = 'Bài nâng cao'; t.challenge = true; }));
  g.THUTHACH_TA = LIST; g.THUTHACH_TA_DICT = DICT;
})(window);
