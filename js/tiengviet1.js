/* Ngân hàng sinh đề Tiếng Việt 1, học kì 1 – bám theo mục lục SGK Tiếng Việt 1 tập một (Kết nối tri thức với cuộc sống):
   Bài 1–30 âm và chữ ghi âm, Bài 31–80 vần, thanh điệu, đọc câu ngắn. Từ ngữ và bài đọc do nhóm tự soạn, không chép nguyên văn SGK.
   Học sinh lớp 1 mới tập đọc nên câu hỏi ngắn, nhiều tranh, có giọng đọc. */
(function (g) {
  const { pick, shuffle, sample, mc, rnd, img } = g.U;

  /* ---------- Tách tiếng thành âm đầu + vần + thanh ---------- */
  const TONES = { '̀': 'huyền', '́': 'sắc', '̉': 'hỏi', '̃': 'ngã', '̣': 'nặng' };
  const TONE_MARK = { huyền: '̀', sắc: '́', hỏi: '̉', ngã: '̃', nặng: '̣' };
  const ONSETS = ['ngh', 'ng', 'gh', 'gi', 'kh', 'nh', 'ph', 'th', 'tr', 'ch', 'qu', 'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'x'];
  const VOWELS = 'aăâeêioôơuưy';
  const parse = (w) => {
    let tone = 'ngang';
    const base = [...w.normalize('NFD')].filter((ch) => { if (TONES[ch]) { tone = TONES[ch]; return false; } return true; }).join('').normalize('NFC');
    let on = '';
    for (const o of ONSETS) if (base.startsWith(o) && base.length > o.length && (o !== 'gi' || VOWELS.includes(base[2]))) { on = o; break; }
    return { word: w, onset: on, rhyme: base.slice(on.length), tone, base };
  };
  /* Đặt dấu thanh vào đúng chữ (quy tắc thông dụng: ưu tiên ơ, ê, â, ă, ô, ư; vần có âm cuối thì đặt ở nguyên âm cuối cùng, không thì nguyên âm áp chót) */
  const addTone = (base, tone) => {
    if (tone === 'ngang') return base;
    const chars = [...base], vi = chars.map((c, i) => (VOWELS.includes(c) ? i : -1)).filter((i) => i >= 0);
    let start = 0; if (base.startsWith('qu') || (base.startsWith('gi') && vi.length > 1 && vi[0] === 1)) start = 1;
    const vs = vi.filter((i) => i > start || (start === 0));
    let pos; for (const v of 'ơêâăôư') { pos = vs.find((i) => chars[i] === v); if (pos !== undefined) break; }
    if (pos === undefined) { const last = vs[vs.length - 1]; const endsVowel = last === chars.length - 1; pos = vs.length >= 2 && endsVowel && !/(oa|oe|uy)$/.test(base) ? vs[vs.length - 2] : last; }
    chars[pos] = (chars[pos] + TONE_MARK[tone]).normalize('NFC');
    return chars.join('');
  };
  const TONE_NAMES = ['không dấu (thanh ngang)', 'dấu huyền', 'dấu sắc', 'dấu hỏi', 'dấu ngã', 'dấu nặng'];
  const toneLabel = (t) => (t === 'ngang' ? TONE_NAMES[0] : 'dấu ' + t);

  /* ---------- Kho tiếng theo bài học: [tiếng, từ có tiếng đó, tên hình (nếu có)] ---------- */
  const AM = [ /* Bài 1–30: âm và chữ ghi âm */
    ['bà', 'bà', 'grandma'], ['bé', 'em bé', 'baby'], ['bò', 'con bò', 'cow'], ['bi', 'hòn bi'], ['cá', 'con cá', 'fish'], ['cò', 'con cò'], ['cỏ', 'bãi cỏ'], ['ca', 'ca nước'],
    ['dê', 'con dê'], ['dế', 'con dế'], ['dì', 'dì Hà'], ['đá', 'hòn đá'], ['đò', 'con đò', 'boat'], ['đỗ', 'hạt đỗ'], ['hổ', 'con hổ', 'tiger'], ['hồ', 'hồ nước'], ['hè', 'mùa hè'],
    ['lá', 'lá cây'], ['lê', 'quả lê', 'pear'], ['lọ', 'lọ hoa'], ['kẻ', 'kẻ vở'], ['kể', 'kể chuyện'], ['kì', 'kì đà'], ['mẹ', 'mẹ', 'woman'], ['mũ', 'cái mũ', 'hat'], ['mơ', 'quả mơ'],
    ['nơ', 'cái nơ'], ['na', 'quả na'], ['nụ', 'nụ hoa'], ['gà', 'con gà', 'rooster'], ['gỗ', 'bàn gỗ'], ['gõ', 'gõ cửa'], ['giỏ', 'cái giỏ', 'basket'], ['giá', 'giá sách'], ['giò', 'giò lụa'],
    ['ghế', 'cái ghế'], ['ghẹ', 'con ghẹ'], ['ghi', 'ghi nhớ'], ['nhà', 'ngôi nhà', 'house'], ['nho', 'chùm nho', 'grapes'], ['nhỏ', 'nhỏ bé'], ['ngõ', 'ngõ nhỏ'], ['ngủ', 'đi ngủ'], ['ngà', 'ngà voi'],
    ['nghé', 'con nghé'], ['nghệ', 'củ nghệ'], ['nghỉ', 'nghỉ ngơi'], ['chó', 'con chó', 'dogfull'], ['chợ', 'đi chợ'], ['chè', 'chè xanh'], ['khế', 'quả khế'], ['khỉ', 'con khỉ', 'monkey'], ['kho', 'cá kho'],
    ['rổ', 'cái rổ'], ['rễ', 'rễ cây'], ['rá', 'rổ rá'], ['sẻ', 'chim sẻ', 'bird'], ['sổ', 'quyển sổ', 'notebook'], ['số', 'chữ số'], ['tô', 'tô màu', 'crayon'], ['tủ', 'tủ sách'], ['tre', 'cây tre'],
    ['trê', 'cá trê'], ['trà', 'ấm trà'], ['thỏ', 'con thỏ', 'rabbit'], ['thơ', 'bài thơ'], ['phố', 'phố xá'], ['phở', 'bát phở', 'noodle'], ['quả', 'quả cam', 'orange'], ['quê', 'quê nhà'], ['quạ', 'con quạ'],
    ['vở', 'quyển vở', 'notebook'], ['vẽ', 'vẽ tranh'], ['ví', 'cái ví'], ['xe', 'xe đạp', 'bicycle'], ['xô', 'cái xô'], ['y', 'y tá'], ['mía', 'cây mía'], ['cua', 'con cua'], ['rùa', 'con rùa', 'turtle'],
    ['dưa', 'quả dưa', 'watermelon'], ['mưa', 'trời mưa'], ['cửa', 'cửa sổ'], ['ô', 'cái ô', 'umbrella'], ['ổ', 'ổ gà'], ['ê', 'ê a']
  ];
  const VAN1 = [ /* Bài 31–45 */
    ['bàn', 'cái bàn'], ['khăn', 'khăn mặt'], ['cân', 'cái cân', 'scale'], ['con', 'con vịt'], ['bốn', 'số bốn'], ['sơn', 'thợ sơn'], ['sen', 'hoa sen', 'lotus'], ['nến', 'cây nến'], ['pin', 'cục pin'], ['giun', 'con giun'],
    ['cam', 'quả cam', 'orange'], ['tằm', 'con tằm'], ['nấm', 'cây nấm'], ['đóm', 'đom đóm'], ['tôm', 'con tôm'], ['cơm', 'bát cơm', 'rice'], ['kem', 'que kem'], ['đêm', 'ban đêm', 'moon'], ['kim', 'cái kim'], ['chum', 'chum nước'],
    ['tai', 'cái tai'], ['máy', 'máy bay'], ['dây', 'sợi dây'], ['voi', 'con voi'], ['chổi', 'cái chổi', 'broom'], ['bơi', 'bơi lội'], ['núi', 'ngọn núi'], ['gửi', 'gửi thư'], ['sao', 'ngôi sao', 'star'], ['mèo', 'con mèo', 'catfull'],
    ['cau', 'cây cau'], ['trâu', 'con trâu', 'buffalo'], ['sếu', 'con sếu'], ['rìu', 'cái rìu'], ['cừu', 'con cừu'], ['bão', 'cơn bão'], ['kéo', 'cái kéo'], ['gấu', 'con gấu', 'bear'], ['cáo', 'con cáo', 'fox'], ['áo', 'cái áo', 'shirt']
  ];
  const VAN2 = [ /* Bài 46–61 */
    ['bác', 'bác sĩ'], ['mắc', 'mắc áo'], ['gấc', 'quả gấc'], ['cóc', 'con cóc'], ['cốc', 'cái cốc', 'cup'], ['cúc', 'hoa cúc'], ['mực', 'con mực'], ['hát', 'ca hát'], ['mắt', 'đôi mắt', 'eyes'], ['đất', 'mặt đất'],
    ['ngọt', 'kẹo ngọt', 'candy'], ['cột', 'cột cờ'], ['ớt', 'quả ớt'], ['vẹt', 'con vẹt'], ['tết', 'ngày tết'], ['vịt', 'con vịt', 'duck'], ['bút', 'cái bút', 'pencil'], ['mứt', 'mứt tết'], ['tháp', 'ngọn tháp'], ['cặp', 'cặp sách', 'backpack'],
    ['tập', 'tập vở'], ['họp', 'họp lớp'], ['hộp', 'hộp quà', 'gift'], ['lớp', 'lớp học', 'school'], ['dép', 'đôi dép'], ['bếp', 'nhà bếp'], ['nhịp', 'nhịp nhàng'], ['búp', 'búp bê'], ['chanh', 'quả chanh'], ['kênh', 'con kênh'],
    ['kính', 'cái kính'], ['sách', 'quyển sách', 'book'], ['ếch', 'con ếch', 'frog'], ['lịch', 'tờ lịch', 'calendar'], ['bàng', 'cây bàng', 'tree'], ['măng', 'măng tre'], ['tầng', 'nhà tầng'], ['ong', 'con ong', 'bee'], ['công', 'con công'], ['thùng', 'thùng nước'],
    ['gừng', 'củ gừng'], ['bánh', 'cái bánh', 'cake'], ['xanh', 'màu xanh'], ['trứng', 'quả trứng', 'egg'], ['vòng', 'vòng tròn'], ['lợn', 'con lợn', 'pig']
  ];
  const VAN3 = [ /* Bài 62–80 */
    ['xiếc', 'rạp xiếc'], ['biển', 'bờ biển'], ['thiếp', 'tấm thiếp'], ['miệng', 'cái miệng'], ['diêm', 'que diêm'], ['yến', 'chim yến'], ['viết', 'tập viết'], ['diều', 'con diều', 'kite'], ['yêu', 'yêu thương'], ['chuối', 'quả chuối', 'banana'],
    ['buồm', 'cánh buồm', 'boat'], ['thuốc', 'lọ thuốc'], ['chuột', 'con chuột'], ['cuộn', 'cuộn len'], ['chuông', 'cái chuông'], ['lưới', 'tấm lưới'], ['hươu', 'con hươu'], ['thước', 'cái thước', 'ruler'], ['lướt', 'lướt ván'], ['bướm', 'con bướm', 'butterfly'],
    ['mướp', 'quả mướp'], ['vườn', 'khu vườn'], ['gương', 'tấm gương'], ['hoa', 'bông hoa', 'flower'], ['choè', 'chích choè'], ['ngoan', 'bé ngoan'], ['xoăn', 'tóc xoăn'], ['hoạt', 'hoạt hình'], ['ngoặt', 'chỗ ngoặt'], ['khoai', 'củ khoai'],
    ['huệ', 'hoa huệ'], ['thuỷ', 'tàu thuỷ'], ['xuân', 'mùa xuân'], ['thuật', 'ảo thuật'], ['thuyền', 'con thuyền', 'boat'], ['khuyết', 'trăng khuyết', 'moon'], ['chim', 'con chim', 'bird'], ['nước', 'nước uống', 'cup'], ['trường', 'trường học', 'school'], ['mướt', 'xanh mướt']
  ];
  const ALL_W = [...AM, ...VAN1, ...VAN2, ...VAN3];
  const P = (arr) => arr.map(([w, ph, pic]) => Object.assign(parse(w), { phrase: ph, pic }));
  const W_AM = P(AM), W_V1 = P(VAN1), W_V2 = P(VAN2), W_V3 = P(VAN3), W_ALL = P(ALL_W);
  const picOf = (x) => (x.pic ? `<div class="pic-hero">${img(x.pic, x.phrase, 'pic big')}</div>` : undefined);
  const bigWord = (w) => `<div class="big-word">${w}</div>`;
  const uniq = (a) => [...new Set(a)];

  /* ---------- Các dạng câu hỏi dùng chung ---------- */
  const askOnset = (bank) => (lv) => {
    const pool = bank.filter((x) => x.onset); const x = pick(pool);
    const others = sample(uniq(W_ALL.map((y) => y.onset).filter((o) => o && o !== x.onset && !x.onset.startsWith(o) && !o.startsWith(x.onset))), 3); /* bỏ nhiễu là phần đầu của chữ ghép (k – kh, ng – ngh, g – gi…) để không có hai đáp án đúng */
    return mc(`Tiếng “${x.word}” (trong “${x.phrase}”) bắt đầu bằng chữ nào?`, x.onset, others, { visual: picOf(x) || bigWord(x.word), explain: `“${x.word}” gồm “${x.onset}” và “${x.rhyme}”${x.tone !== 'ngang' ? `, ${toneLabel(x.tone)}` : ''}.` });
  };
  const askRhyme = (bank) => (lv) => {
    const x = pick(bank); const others = sample(uniq(bank.map((y) => y.rhyme).filter((r) => r !== x.rhyme)), 3);
    return mc(`Tiếng “${x.word}” (trong “${x.phrase}”) có vần gì?`, x.rhyme, others, { visual: picOf(x) || bigWord(x.word), explain: `“${x.word}” = ${x.onset ? `“${x.onset}” + ` : ''}vần “${x.rhyme}”${x.tone !== 'ngang' ? ` + ${toneLabel(x.tone)}` : ''}.` });
  };
  const findRhyme = (bank) => (lv) => {
    const x = pick(bank); const wrong = sample(bank.filter((y) => y.rhyme !== x.rhyme && y.word !== x.word), 3).map((y) => y.word);
    return mc(`Tiếng nào có vần “${x.rhyme}”?`, x.word, wrong, { explain: `“${x.word}” có vần “${x.rhyme}”.` });
  };
  const askTone = (bank) => (lv) => {
    const x = pick(bank.filter((y) => lv > 1 || y.tone !== 'ngã'));
    const right = x.tone === 'ngang' ? TONE_NAMES[0] : 'dấu ' + x.tone;
    return mc(`Tiếng “${x.word}” có dấu thanh gì?`, right, sample(TONE_NAMES.filter((t) => t !== right), 3), { visual: picOf(x) || bigWord(x.word), explain: x.tone === 'ngang' ? `“${x.word}” không có dấu thanh (thanh ngang).` : `“${x.word}” có ${toneLabel(x.tone)}.` });
  };
  const build = (bank) => (lv) => {
    const x = pick(bank.filter((y) => y.onset));
    const tones = ['ngang', 'huyền', 'sắc', 'hỏi', 'ngã', 'nặng'];
    const base = x.onset + x.rhyme;
    const wrong = sample(tones.filter((t) => t !== x.tone).map((t) => addTone(base, t)), 3);
    const q = x.tone === 'ngang' ? `Ghép “${x.onset}” với “${x.rhyme}” được tiếng nào?` : `Ghép “${x.onset}” với “${x.rhyme}”, thêm ${toneLabel(x.tone)}, được tiếng nào?`;
    return mc(q, x.word, wrong, { explain: `${x.onset} + ${x.rhyme}${x.tone !== 'ngang' ? ' + ' + toneLabel(x.tone) : ''} = ${x.word}.` });
  };
  const picWord = (bank) => (lv) => {
    const pool = bank.filter((y) => y.pic); const x = pick(pool);
    const wrong = lv === 1 ? sample(pool.filter((y) => y.pic !== x.pic && y.phrase !== x.phrase), 3).map((y) => y.phrase) : sample(['ngang', 'huyền', 'sắc', 'hỏi', 'ngã', 'nặng'].filter((t) => t !== x.tone).map((t) => x.phrase.replace(x.word, addTone(x.onset + x.rhyme, t))), 3);
    return mc('Tranh vẽ gì? Chọn từ đúng.', x.phrase, wrong, { visual: picOf(x), explain: `Tranh vẽ “${x.phrase}”.` });
  };

  /* Chính tả c/k, g/gh, ng/ngh: k, gh, ngh đứng trước e, ê, i */
  const SPELL_PAIRS = [['kẻ', 'cẻ'], ['kể chuyện', 'cể chuyện'], ['kì đà', 'cì đà'], ['cá', 'ká'], ['cỏ', 'kỏ'], ['cổ', 'kổ'], ['ghế', 'gế'], ['ghi nhớ', 'gi nhớ'], ['gà', 'ghà'], ['gỗ', 'ghỗ'], ['ghẹ', 'gẹ'], ['nghé', 'ngé'], ['nghỉ', 'ngỉ'], ['nghệ', 'ngệ'], ['ngõ', 'nghõ'], ['ngủ', 'nghủ'], ['ngà', 'nghà'], ['kem', 'cem'], ['kim', 'cim'], ['con kênh', 'con cênh'], ['cái kéo', 'cái céo'], ['ghi tên', 'gi tên'], ['nghe nhạc', 'nge nhạc'], ['củ gừng', 'củ ghừng'], ['gửi thư', 'ghửi thư']];
  const ruleOf = (w) => (/^k|^c/.test(w) ? 'Viết “k” trước e, ê, i; viết “c” trước các chữ còn lại.' : /^ngh|^ng/.test(w) ? 'Viết “ngh” trước e, ê, i; viết “ng” trước các chữ còn lại.' : 'Viết “gh” trước e, ê, i; viết “g” trước các chữ còn lại.');

  /* Câu ngắn để đọc hiểu một câu: [câu, câu hỏi, đáp án, nhiễu] */
  const SENT = [
    ['Bà bế bé.', 'Ai bế bé?', 'Bà', ['Mẹ', 'Bố']], ['Bé có quả na.', 'Bé có quả gì?', 'Quả na', ['Quả lê', 'Quả khế']], ['Bò ăn cỏ.', 'Bò ăn gì?', 'Cỏ', ['Lá', 'Cơm']], ['Mẹ đi chợ mua cá.', 'Mẹ mua gì?', 'Cá', ['Gà', 'Rau']],
    ['Hà ghé nhà bà.', 'Hà ghé nhà ai?', 'Nhà bà', ['Nhà cô', 'Nhà chú']], ['Nghé theo mẹ ra ngõ.', 'Nghé đi theo ai?', 'Theo mẹ', ['Theo bố', 'Theo bạn']], ['Bố cho bé đi sở thú xem hổ.', 'Bé xem con gì?', 'Con hổ', ['Con khỉ', 'Con voi']],
    ['Chú khỉ ăn chuối.', 'Chú khỉ ăn gì?', 'Chuối', ['Khế', 'Na']], ['Nam đá bóng ở sân trường.', 'Nam đá bóng ở đâu?', 'Ở sân trường', ['Ở nhà', 'Ở công viên']], ['Mèo con nằm ngủ trên ghế.', 'Mèo con nằm ở đâu?', 'Trên ghế', ['Dưới bàn', 'Trong tủ']],
    ['Hà tưới cây mỗi sáng.', 'Hà tưới cây khi nào?', 'Mỗi sáng', ['Mỗi tối', 'Mỗi trưa']], ['Đàn vịt bơi dưới ao.', 'Đàn vịt bơi ở đâu?', 'Dưới ao', ['Trên sông', 'Ngoài biển']], ['Mẹ mua cho bé đôi dép mới.', 'Mẹ mua cho bé cái gì?', 'Đôi dép', ['Cái áo', 'Quyển vở']],
    ['Bé vẽ ông mặt trời.', 'Bé vẽ gì?', 'Ông mặt trời', ['Mặt trăng', 'Ngôi sao']], ['Chị Kha cho bé quả khế.', 'Ai cho bé quả khế?', 'Chị Kha', ['Bà', 'Mẹ']], ['Ông trồng cây bưởi ở vườn.', 'Ông trồng cây gì?', 'Cây bưởi', ['Cây chuối', 'Cây cam']]
  ];
  const ORDER = [['Bé', 'bế', 'búp bê'], ['Mẹ', 'đi', 'chợ'], ['Bà', 'kể', 'chuyện'], ['Hà', 'tô', 'màu'], ['Bố', 'đọc', 'báo'], ['Chó', 'ăn', 'cơm'], ['Nam', 'chơi', 'bi'], ['Bé', 'tập', 'viết', 'chữ'], ['Mèo', 'bắt', 'chuột'], ['Gà', 'mổ', 'thóc']];
  const SPELL1 = [['bà', 'grandma'], ['cá', 'fish'], ['gà', 'rooster'], ['bò', 'cow'], ['hổ', 'tiger'], ['khỉ', 'monkey'], ['thỏ', 'rabbit'], ['nho', 'grapes'], ['ô', 'umbrella'], ['nhà', 'house'], ['mèo', 'catfull'], ['cam', 'orange'], ['sao', 'star'], ['áo', 'shirt'], ['vịt', 'duck'], ['ếch', 'frog'], ['ong', 'bee'], ['sách', 'book'], ['diều', 'kite'], ['bướm', 'butterfly'], ['hoa', 'flower'], ['gấu', 'bear'], ['cáo', 'fox'], ['trâu', 'buffalo']];
  const letters = (w) => [...w.normalize('NFC')];

  const T = [];
  T.push({ id: 'b1', chu: 'Âm và chữ ghi âm', name: 'Nhận biết chữ cái và dấu thanh', sgk: 'Bài 1–10 · trang 14',
    gens: [
      (lv) => { const L = ['a', 'b', 'c', 'e', 'ê', 'o', 'ô', 'd', 'đ', 'ơ', 'i', 'h', 'l', 'u', 'ư', 'm', 'n']; const x = pick(L); return mc(`Bấm vào chữ “${x}”.`, x, sample(L.filter((y) => y !== x && (lv > 1 || y[0] !== x[0])), 3), { explain: `Đây là chữ “${x}”.` }); },
      askTone(W_AM.slice(0, 26)),
      (lv) => { /* chỉ hỏi những tiếng có nghĩa (bà, bỏ, cọ, mõ…), không bắt trẻ ghép tiếng vô nghĩa */ const REAL = [['ba', 'huyền'], ['ba', 'ngã'], ['bo', 'huyền'], ['bo', 'sắc'], ['bo', 'hỏi'], ['bo', 'nặng'], ['ca', 'huyền'], ['ca', 'sắc'], ['ca', 'hỏi'], ['co', 'huyền'], ['co', 'sắc'], ['co', 'hỏi'], ['co', 'nặng'], ['de', 'hỏi'], ['da', 'nặng'], ['le', 'hỏi'], ['le', 'ngã'], ['lo', 'huyền'], ['lo', 'nặng'], ['me', 'huyền'], ['me', 'nặng'], ['mo', 'hỏi'], ['mo', 'ngã'], ['ho', 'huyền'], ['ho', 'nặng'], ['no', 'sắc'], ['bi', 'sắc']]; const [b, t] = pick(REAL); const right = addTone(b, t); return mc(`Thêm ${toneLabel(t)} vào “${b}” được tiếng nào?`, right, sample(['huyền', 'sắc', 'hỏi', 'ngã', 'nặng'].filter((u) => u !== t).map((u) => addTone(b, u)), 3), { explain: `${b} + ${toneLabel(t)} = ${right}.` }); },
      askOnset(W_AM.slice(0, 26))
    ] });
  T.push({ id: 'b2', chu: 'Âm và chữ ghi âm', name: 'Âm đầu: ch, kh, gi, gh, nh, ng, tr, th, ph, qu…', sgk: 'Bài 11–30 · trang 34',
    gens: [askOnset(W_AM.slice(20)), askOnset(W_AM.slice(20)), build(W_AM), picWord(W_AM), findRhyme(W_AM.filter((x) => ['ia', 'ua', 'ưa'].includes(x.rhyme)).concat(W_AM.filter((x) => ['a', 'o', 'ê'].includes(x.rhyme)).slice(0, 6)))] });
  T.push({ id: 'b3', chu: 'Âm và chữ ghi âm', name: 'Chính tả: c hay k, g hay gh, ng hay ngh', sgk: 'Bài 29 · trang 70',
    gens: [
      (lv) => { const [ok, bad] = pick(SPELL_PAIRS); return mc('Từ nào viết đúng chính tả?', ok, [bad], { explain: `Viết đúng là “${ok}”. ${ruleOf(ok)}` }); },
      (lv) => { const items = [['☐ẻ vở', 'k', 'c'], ['☐á vàng', 'c', 'k'], ['☐ế gỗ', 'gh', 'g'], ['☐à trống', 'g', 'gh'], ['☐é con', 'ngh', 'ng'], ['☐õ nhỏ', 'ng', 'ngh'], ['☐ì đà', 'k', 'c'], ['☐ỉ hè', 'ngh', 'ng'], ['☐ủ ngon', 'ng', 'ngh'], ['☐i nhớ', 'gh', 'g'], ['☐ô giáo', 'c', 'k'], ['☐ẹo dẻo', 'k', 'c']]; const [w, ok, bad] = pick(items); return mc(`Điền chữ vào ô trống: “${w}”`, ok, [bad], { keepOrder: [ok, bad].sort(), explain: `Viết “${w.replace('☐', ok)}”. ${ruleOf(ok)}` }); }
    ] });
  T.push({ id: 'b4', chu: 'Vần', name: 'Vần an, am, ai, ao, au… (Bài 31–45)', sgk: 'Bài 31–45 · trang 74', gens: [askRhyme(W_V1), findRhyme(W_V1), build(W_V1), askTone(W_V1)] });
  T.push({ id: 'b5', chu: 'Vần', name: 'Vần ac, at, ap, anh, ang, ong… (Bài 46–61)', sgk: 'Bài 46–61 · trang 102', gens: [askRhyme(W_V2), findRhyme(W_V2), build(W_V2), picWord(W_V2)] });
  T.push({ id: 'b6', chu: 'Vần', name: 'Vần iê, uô, ươ, oa, uy… (Bài 62–80)', sgk: 'Bài 62–80 · trang 136', gens: [askRhyme(W_V3), findRhyme(W_V3), build(W_V3), picWord(W_V3)] });
  T.push({ id: 'b7', chu: 'Đọc', name: 'Nhìn tranh, chọn từ', sgk: 'Ôn âm, vần cả học kì',
    gens: [picWord(W_ALL), picWord(W_ALL), (lv) => { const x = pick(W_ALL.filter((y) => y.pic)); return mc('Tiếng nào có trong tên của tranh?', x.word, sample(W_ALL.filter((y) => y.word !== x.word && y.pic !== x.pic && !x.phrase.includes(y.word)), 3).map((y) => y.word), { visual: picOf(x), explain: `Tranh vẽ “${x.phrase}”, có tiếng “${x.word}”.` }); }] });
  T.push({ id: 'b8', chu: 'Đọc', name: 'Đọc câu, trả lời câu hỏi', sgk: 'Đọc câu ở các bài ôn tập',
    gens: [(lv) => { const [s, q, a, w] = pick(SENT); return mc(`Đọc câu: “${s}” ${q}`, a, w, { explain: `Câu “${s}” cho biết: ${a[0].toLowerCase() + a.slice(1)}.` }); }] });
  T.push({ id: 'b9', chu: 'Trò chơi chữ', name: 'Ghép chữ, xếp từ thành câu', sgk: 'Ôn tập cả học kì',
    gens: [
      (lv) => { const [w, pic] = pick(SPELL1); const L = letters(w); let tiles = shuffle(L), k = 0; while (k++ < 12 && L.length > 1 && tiles.join('') === L.join('')) tiles = shuffle(L); return { kind: 'spell', q: 'Tranh vẽ gì? Xếp các chữ thành tiếng đúng.', tiles, answer: w, explain: `Tiếng đúng là “${w}”: ${L.join(' – ')}.`, visual: `<div class="pic-hero">${img(pic, 'Tranh', 'pic big')}</div>` }; },
      (lv) => { const parts = pick(ORDER.filter((o) => lv === 1 ? o.length <= 3 : true)); return { kind: 'order', q: 'Bấm lần lượt các từ để xếp thành câu đúng:', parts: shuffle(parts.map((p, i) => ({ t: p, i }))), answer: parts.join(' ') + '.', explain: `Câu đúng: ${parts.join(' ')}.` }; }
    ] });
  /* Đoạn đọc ngắn cho đề ôn (tự soạn theo âm, vần đã học) */
  const READINGS = [
    { chu: 'giua', topic: 'b8', title: 'Nhà bà', text: 'Nhà bà ở quê. Nhà bà có gà, có vịt. Bé về quê thăm bà. Bà cho bé quả na.', qs: [['Nhà bà ở đâu?', 'Ở quê', ['Ở phố', 'Ở biển']], ['Nhà bà có con gì?', 'Gà và vịt', ['Chó và mèo', 'Trâu và bò']], ['Bà cho bé quả gì?', 'Quả na', ['Quả khế', 'Quả lê']]] },
    { chu: 'giua', topic: 'b8', title: 'Bé và mẹ', text: 'Mẹ đi chợ. Bé ở nhà với bố. Bé tô vẽ. Bố đọc thơ cho bé nghe.', qs: [['Mẹ đi đâu?', 'Đi chợ', ['Đi làm', 'Đi học']], ['Bé ở nhà với ai?', 'Với bố', ['Với bà', 'Với chị']], ['Bố làm gì cho bé nghe?', 'Đọc thơ', ['Hát', 'Kể chuyện']]] },
    { chu: 'cuoi', topic: 'b8', title: 'Bé đi học', text: 'Sáng nay, bé đi học. Mẹ chở bé đi xe đạp. Ở lớp, bé tập vẽ. Bé vẽ ông mặt trời.', qs: [['Mẹ chở bé đi bằng gì?', 'Xe đạp', ['Xe máy', 'Ô tô']], ['Ở lớp, bé làm gì?', 'Tập vẽ', ['Tập hát', 'Tập múa']], ['Bé vẽ gì?', 'Ông mặt trời', ['Mặt trăng', 'Con mèo']]] },
    { chu: 'cuoi', topic: 'b8', title: 'Chú mèo mướp', text: 'Nhà Hà có chú mèo mướp. Mèo có bộ lông mềm. Mèo hay nằm sưởi nắng. Đêm đến, mèo đi bắt chuột.', qs: [['Nhà Hà có con gì?', 'Mèo mướp', ['Chó con', 'Gà con']], ['Bộ lông mèo thế nào?', 'Mềm', ['Cứng', 'Ướt']], ['Đêm đến, mèo làm gì?', 'Bắt chuột', ['Đi ngủ', 'Ăn cá']]] },
    { chu: 'cuoi', topic: 'b8', title: 'Đàn cá nhỏ', text: 'Dưới ao có đàn cá nhỏ. Cá bơi lội tung tăng. Bé rắc cơm cho cá ăn. Cá đớp mồi rất nhanh.', qs: [['Đàn cá ở đâu?', 'Dưới ao', ['Trong bể', 'Ngoài biển']], ['Bé cho cá ăn gì?', 'Cơm', ['Bánh mì', 'Rau']], ['Cá đớp mồi thế nào?', 'Rất nhanh', ['Rất chậm', 'Không ăn']]] },
    { chu: 'cuoi', topic: 'b8', title: 'Bạn thân', text: 'Nam có bạn thân là Hà. Hai bạn ngồi cùng bàn. Giờ ra chơi, hai bạn cùng chơi nhảy dây.', qs: [['Bạn thân của Nam là ai?', 'Hà', ['Mai', 'Bin']], ['Hai bạn ngồi ở đâu?', 'Cùng bàn', ['Khác bàn', 'Cuối lớp']], ['Giờ ra chơi, hai bạn chơi gì?', 'Nhảy dây', ['Đá bóng', 'Đá cầu']]] }
  ];


  /* Minh hoạ cho câu đọc, chính tả, xếp câu: hình các sự vật trong câu (câu hỏi đọc hiểu thì bỏ hình của đáp án để không lộ đáp án) */
  const picRow = (names) => `<div class="pic-sum">${names.slice(0, 3).map((n) => img(n, '', 'pic big')).join('')}</div>`;
  const addPic = (q, text, skip) => { if (q.visual) return q; const ns = g.U.picWords(text, skip); if (ns.length) q.visual = picRow(ns); return q; };
  T.forEach((t) => {
    if (t.id === 'b3') t.gens = t.gens.map((f) => (lv) => { const q = f(lv); const w = q.options[q.answer]; const m = q.q.match(/“(.+)”/); return addPic(q, m ? m[1].replace('☐', w) : w, ''); });
    if (t.id === 'b8') t.gens = t.gens.map((f) => (lv) => { const q = f(lv); const m = q.q.match(/“(.+)”/); return addPic(q, m ? m[1] : '', q.options[q.answer]); });
    if (t.id === 'b9') t.gens = t.gens.map((f) => (lv) => { const q = f(lv); return q.kind === 'order' ? addPic(q, q.answer, '') : q; });
  });
  g.TV1 = { topics: T, READINGS, parse, addTone, letters, readingTopics: [] };
})(window);
