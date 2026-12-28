'use strict';
/* Thử thách của Mít · Tiếng Việt: bài nâng cao lớp 1-5, trong phạm vi học kì 1.
   Kho chữ dưới đây do nhóm tự biên soạn (thành ngữ, tục ngữ là văn học dân gian; lời giải nghĩa tự viết).
   Bài đọc tự viết, không chép sách giáo khoa. CẦN GIÁO VIÊN DUYỆT trước khi coi là bản chính thức.
   Cấu trúc giống js/thu-thach.js: { id, name, req, gens, verify }; câu hỏi có hints (3 bậc) và why (lời nhắc theo lỗi). */
(function (g) {
  const { pick, shuffle, mc } = g.U;
  const optVal = (q) => q.options[q.answer];
  const ask = (cho, hoi) => `Đề cho: ${cho}. Đề hỏi: ${hoi}.`;
  /* Một câu trắc nghiệm từ một mục trong kho: [đúng, [sai…], giải thích] */
  const fromBank = (bank, q, hintsFn, whyFn) => {
    const it = pick(bank);
    const o = mc(typeof q === 'function' ? q(it) : q, it[0], it[1], { explain: it[2], p: { right: it[0] } });
    o.hints = hintsFn(it); o.why = {};
    if (whyFn) it[1].forEach((w) => { const m = whyFn(it, w); if (m) o.why[w] = m; });
    return o;
  };
  const checkRight = (q) => optVal(q) === q.p.right && new Set(q.options).size === q.options.length;
  /* Đọc hiểu mức 3: bài đọc tự viết + câu hỏi suy luận, vận dụng */
  const readingType = (id, name, req, PASS) => ({ id, name, req,
    gens: [(lv) => {
      const P = pick(PASS), it = pick(P.qs);
      const o = mc(it[0], it[1], it[2], { passage: { title: P.title, text: P.text }, explain: it[3], p: { right: it[1] } });
      o.hints = ['Đọc lại cả bài một lượt, tìm câu trong bài liên quan tới câu hỏi rồi suy nghĩ thêm.', 'Hỏi mình: nhân vật đã làm gì, vì sao làm vậy, kết quả ra sao?', 'Loại bỏ đáp án nào trái với bài đọc hoặc không liên quan, rồi chọn đáp án hợp lí nhất.'];
      o.why = {}; return o;
    }], verify: checkRight });

  /* ============================== LỚP 1 ============================== */
  const CK = [ // c/k, g/gh, ng/ngh: [đúng, sai…, giải thích]
    ['kì cọ', ['cì cọ', 'kì kọ'], 'Viết k trước i, e, ê; viết c trước các chữ còn lại: kì cọ.'],
    ['cái kéo', ['kái kéo', 'cái céo'], 'k đứng trước e (kéo), c đứng trước a (cái).'],
    ['ghế gỗ', ['gế gỗ', 'ghế ghỗ'], 'gh đứng trước e, ê, i (ghế); g đứng trước ô (gỗ).'],
    ['gồ ghề', ['ghồ ghề', 'gồ gề'], 'g đứng trước ô (gồ), gh đứng trước ê (ghề).'],
    ['nghỉ ngơi', ['ngỉ ngơi', 'nghỉ nghơi'], 'ngh đứng trước i (nghỉ), ng đứng trước ơ (ngơi).'],
    ['nghe ngóng', ['nge ngóng', 'nghe nghóng'], 'ngh đứng trước e (nghe), ng đứng trước o (ngóng).'],
    ['con kiến', ['con ciến', 'kon kiến'], 'k đứng trước i (kiến), c đứng trước o (con).'],
    ['cái kẹo', ['cái cẹo', 'kái kẹo'], 'c đứng trước a (cái), k đứng trước e (kẹo).'],
    ['gà gô', ['ghà gô', 'gà ghô'], 'g đứng trước a, ô.'],
    ['ghi nhớ', ['gi nhớ', 'ghi nghớ'], 'gh đứng trước i (ghi); nhớ viết nh.'],
    ['nghé ọ', ['ngé ọ', 'nghé nghọ'], 'ngh đứng trước e (nghé).'],
    ['củ kiệu', ['kủ kiệu', 'củ ciệu'], 'c đứng trước u (củ), k đứng trước iê (kiệu).'],
    ['ngà voi', ['nghà voi', 'ngà vôi'], 'ng đứng trước a (ngà).'],
    ['gõ kẻng', ['ghõ kẻng', 'gõ cẻng'], 'g đứng trước o (gõ), k đứng trước e (kẻng).']
  ];
  const DAU = [ // tiếng gốc, dấu, đáp án, gợi nghĩa
    ['ca', 'sắc', 'cá', 'con vật sống dưới nước'], ['ca', 'huyền', 'cà', 'một loại quả, có cà tím'], ['la', 'sắc', 'lá', 'phần màu xanh của cây'],
    ['me', 'huyền', 'mè', 'hạt vừng'], ['bo', 'sắc', 'bó', 'một bó hoa'], ['ho', 'nặng', 'họ', 'họ và tên'],
    ['mu', 'ngã', 'mũ', 'cái mũ đội đầu'], ['nho', 'hỏi', 'nhỏ', 'trái nghĩa với to'], ['vo', 'hỏi', 'vỏ', 'lớp ngoài của quả'],
    ['ba', 'huyền', 'bà', 'mẹ của mẹ hoặc của bố'], ['co', 'hỏi', 'cỏ', 'trâu bò hay ăn'], ['ghe', 'sắc', 'ghé', 'ghé thăm'],
    ['me', 'ngã', 'mẽ', 'mạnh mẽ'], ['đi', 'ngã', 'đĩ', '(bỏ)']
  ].filter((x) => x[3] !== '(bỏ)');
  const TONES = { ngang: '', huyền: '̀', sắc: '́', hỏi: '̉', ngã: '̃', nặng: '̣' };
  const withTone = (base, t) => { const v = base.match(/[aăâeêioôơuưy](?!.*[aăâeêioôơuưy])/i) ? base.search(/[aăâeêioôơuưy][^aăâeêioôơuưy]*$/i) : -1; return v < 0 ? base : (base.slice(0, v + 1) + TONES[t] + base.slice(v + 1)).normalize('NFC'); };
  const VAN = [ // từ có chỗ trống, vần đúng, vần dễ nhầm
    ['cây b…', 'àng', ['àn', 'àm'], 'cây bàng'], ['quả ch…', 'anh', ['ang', 'an'], 'quả chanh'], ['Bé bị ong đốt, rất đ…', 'au', ['ao', 'âu'], 'rất đau'],
    ['bông s…', 'en', ['eng', 'em'], 'bông sen'], ['m… nhà', 'ái', ['ói', 'áo'], 'mái nhà'], ['b… học', 'ạn', ['ạng', 'ạm'], 'bạn học'],
    ['con h…', 'ươu', ['ưu', 'iêu'], 'con hươu'], ['cái th…', 'ang', ['an', 'am'], 'cái thang'], ['dòng s…', 'ông', ['ôn', 'ôm'], 'dòng sông'],
    ['l… gạo', 'úa', ['ụa', 'ừa'], 'lúa gạo'], ['cánh b…', 'uồm', ['uồn', 'uồng'], 'cánh buồm'], ['hạt m…', 'ưa', ['ươ', 'ua'], 'hạt mưa']
  ];
  const CAU1 = [
    'Mẹ đi chợ mua cá', 'Bé tưới nước cho cây', 'Bà kể chuyện cổ tích cho bé nghe', 'Mèo con nằm ngủ trên ghế', 'Chú gà trống gáy vang sân nhà',
    'Hôm nay lớp em đi tham quan', 'Bố chở em đến trường', 'Đàn vịt bơi trên mặt hồ', 'Chị Hà giúp mẹ nấu cơm', 'Lá cờ đỏ bay trên sân trường'
  ];
  const XEP1 = [['Bé', 'tưới', 'nước', 'cho', 'cây', 'hoa'], ['Ông', 'tưới', 'nước', 'cho', 'vườn', 'rau'], ['Đàn', 'cá', 'bơi', 'dưới', 'ao', 'sen'], ['Em', 'quét', 'sạch', 'sân', 'nhà'], ['Mèo', 'con', 'đuổi theo', 'quả', 'bóng']];
  const DOC1 = [
    { title: 'Chú mèo nhỏ', text: 'Trời mưa to. Chú mèo nhỏ ướt hết lông, đứng run run ngoài cửa. Bé Na mở cửa, lấy khăn lau khô cho mèo và cho mèo ăn cơm.',
      qs: [['Vì sao chú mèo đứng run run?', 'Vì mèo bị ướt và lạnh', ['Vì mèo đang chơi đùa', 'Vì mèo sợ bé Na'], 'Trời mưa to, mèo ướt hết lông nên lạnh, run run.'],
        ['Em thấy bé Na là bạn nhỏ thế nào?', 'Thương con vật', ['Hay sợ hãi', 'Lười biếng'], 'Na lau khô và cho mèo ăn: Na thương con vật.']] },
    { title: 'Cây bàng', text: 'Sân trường em có cây bàng to. Mùa hè, tán lá xanh mát. Giờ ra chơi, chúng em ngồi dưới gốc cây đọc truyện.',
      qs: [['Vì sao các bạn ngồi dưới gốc bàng?', 'Vì tán lá che mát', ['Vì cây có quả ngọt', 'Vì cô giáo bắt ngồi'], 'Bài nói tán lá xanh mát, nên ngồi dưới gốc cây thì mát.'],
        ['Nếu sân trường không có cây bàng, giờ ra chơi mùa hè sẽ thế nào?', 'Các bạn không có chỗ ngồi mát', ['Sân trường mát hơn', 'Các bạn ngồi dưới gốc bàng đọc truyện'], 'Bóng mát là nhờ tán lá cây bàng. Không có cây thì không có chỗ ngồi mát.']] },
    { title: 'Quả trứng', text: 'Gà mẹ nằm ấp trứng suốt nhiều ngày. Gà mẹ ít khi rời ổ. Một sáng, có tiếng “chiếp chiếp” nho nhỏ.',
      qs: [['Tiếng “chiếp chiếp” cho biết điều gì?', 'Gà con đã nở', ['Gà mẹ bị ốm', 'Có con mèo đến'], '“Chiếp chiếp” là tiếng gà con: trứng đã nở.'],
        ['Vì sao gà mẹ ít khi rời ổ?', 'Để giữ ấm cho trứng', ['Vì gà mẹ lười', 'Vì ngoài trời mưa'], 'Ấp trứng là giữ ấm cho trứng nở.']] }
  ];
  const L1 = [
    { id: 'y1a', name: 'Chính tả c/k, g/gh, ng/ngh', req: ['b3'],
      gens: [() => fromBank(CK, 'Từ nào viết đúng chính tả?', (it) => ['Nhớ quy tắc: k, gh, ngh đứng trước i, e, ê.', 'Nhìn chữ cái ngay sau c/k, g/gh, ng/ngh trong từng từ.', 'Từ đúng phải đúng quy tắc ở CẢ hai tiếng.'], () => 'Em xem lại: chữ cái đứng sau là i, e, ê thì dùng k, gh, ngh.')],
      verify: checkRight },
    { id: 'y1b', name: 'Đố dấu thanh', req: ['b1'],
      gens: [() => {
        const it = pick(DAU), right = it[2], wrong = ['ngang', 'huyền', 'sắc', 'hỏi', 'ngã', 'nặng'].map((t) => withTone(it[0], t)).filter((w) => w !== right);
        const o = mc(`Tiếng “${it[0]}” thêm dấu ${it[1]} thì thành tiếng nào?`, right, shuffle(wrong).slice(0, 3), { explain: `${it[0]} + dấu ${it[1]} = ${right} (${it[3]}).`, p: { right } });
        o.hints = [`Đề cho tiếng “${it[0]}” và dấu ${it[1]}.`, `Gợi ý nghĩa: ${it[3]}.`, `Đọc to từng đáp án, chọn tiếng có dấu ${it[1]}.`]; o.why = {}; return o;
      }], verify: (q) => checkRight(q) && q.options.every((o) => o.normalize('NFD').replace(/[̀-̣]/g, '').normalize('NFC') === q.options[0].normalize('NFD').replace(/[̀-̣]/g, '').normalize('NFC')) },
    { id: 'y1c', name: 'Đếm tiếng trong câu', req: ['b8'],
      gens: [() => {
        const s = pick(CAU1), n = s.split(' ').length;
        const o = g.U.num(`Câu “${s}.” có mấy tiếng?`, n, { p: { s }, explain: `Mỗi tiếng viết cách nhau một khoảng trắng: ${s.split(' ').join(' / ')}. Có ${n} tiếng.` });
        o.hints = ['Mỗi tiếng là một lần em mở miệng đọc.', 'Vừa đọc chậm vừa gập ngón tay cho mỗi tiếng.', `Đếm: ${s.split(' ').slice(0, 2).join(' / ')} / … đến hết câu.`]; o.why = { [n - 1]: 'Em đếm thiếu một tiếng. Đếm lại cả tiếng cuối nhé.', [n + 1]: 'Em đếm dư một tiếng rồi. Dấu chấm không phải là tiếng.' }; return o;
      }], verify: (q) => q.answer === q.p.s.trim().split(/\s+/).length },
    { id: 'y1d', name: 'Chọn vần dễ nhầm', req: ['b4', 'b5', 'b6'],
      gens: [() => {
        const it = pick(VAN), o = mc(`Chọn vần đúng điền vào chỗ trống: ${it[0]}`, it[1], it[2], { explain: `Viết đúng là “${it[3]}”.`, p: { right: it[1] } });
        o.hints = ['Đọc to cả từ, nghe kĩ phần vần.', 'Các vần này nghe gần giống nhau, em thử ghép từng vần vào xem từ nào có nghĩa.', `Từ đúng là một từ em hay gặp: ${it[3].split(' ')[0]} …`]; o.why = {}; it[2].forEach((w) => { o.why[w] = 'Ghép vần này vào thì từ không có nghĩa. Em đọc to lại nhé.'; }); return o;
      }], verify: checkRight },
    { id: 'y1e', name: 'Xếp câu dài', req: ['b9'],
      gens: [() => { const parts = pick(XEP1); return { kind: 'order', q: 'Bấm lần lượt các từ để xếp thành câu đúng:', parts: shuffle(parts.map((t, i) => ({ t, i }))), answer: parts.join(' ') + '.', explain: `Câu đúng: “${parts.join(' ')}.”`, p: { parts },
        hints: ['Tìm từ viết hoa: từ đó đứng đầu câu.', 'Câu thường có: Ai (con gì) – làm gì – ở đâu.', `Bắt đầu: “${parts.slice(0, 2).join(' ')} …”`], why: {} }; }],
      verify: (q) => q.answer === q.p.parts.join(' ') + '.' },
    readingType('y1f', 'Đọc hiểu: nghĩ thêm một chút', ['b8'], DOC1)
  ];

  /* ============================== LỚP 2 ============================== */
  const CT2 = [
    ['sạch sẽ', ['xạch xẽ', 'sạch xẽ', 'sạch sẻ'], 'sạch sẽ: cả hai tiếng viết s, tiếng sau dấu ngã.'],
    ['xinh xắn', ['sinh sắn', 'xinh sắn'], 'xinh xắn: cả hai tiếng viết x.'],
    ['trong trẻo', ['chong chẻo', 'trong chẻo'], 'trong trẻo: viết tr.'],
    ['chăm chỉ', ['trăm trỉ', 'chăm chĩ'], 'chăm chỉ: viết ch, tiếng sau dấu hỏi.'],
    ['nói năng', ['lói lăng', 'nói lăng'], 'nói năng: viết n.'],
    ['lo lắng', ['no nắng', 'lo nắng'], 'lo lắng: viết l.'],
    ['dịu dàng', ['rịu ràng', 'dịu giàng'], 'dịu dàng: viết d.'],
    ['rộn ràng', ['dộn dàng', 'rộn giàng'], 'rộn ràng: viết r.'],
    ['gia đình', ['da đình', 'ra đình'], 'gia đình: viết gi.'],
    ['nghỉ ngơi', ['nghĩ ngơi', 'ngỉ ngơi'], 'nghỉ (nghỉ ngơi) dấu hỏi; nghĩ (suy nghĩ) dấu ngã.'],
    ['suy nghĩ', ['suy nghỉ', 'xuy nghĩ'], 'suy nghĩ: suy viết s, nghĩ dấu ngã.'],
    ['vẽ tranh', ['vẻ tranh', 'vẽ chanh'], 'vẽ tranh: vẽ dấu ngã, tranh viết tr.'],
    ['sửa chữa', ['sữa chữa', 'sửa chửa'], 'sửa chữa: sửa dấu hỏi, chữa dấu ngã.'],
    ['xuất sắc', ['suất xắc', 'xuất xắc'], 'xuất sắc: xuất viết x, sắc viết s.']
  ];
  const LOAI2 = [ // [câu hỏi, đúng, sai…, giải thích]
    ['Từ nào chỉ HOẠT ĐỘNG?', 'cười', ['nụ cười', 'vui vẻ', 'cái miệng'], '“cười” là hoạt động; “nụ cười” là sự vật (tên gọi), “vui vẻ” là đặc điểm.'],
    ['Từ nào chỉ SỰ VẬT?', 'giấc mơ', ['nằm mơ', 'đẹp đẽ', 'ngủ say'], '“giấc mơ” gọi tên sự vật; “ngủ say” là hoạt động.'],
    ['Từ nào chỉ ĐẶC ĐIỂM?', 'chăm chỉ', ['học bài', 'quyển vở', 'bài học'], '“chăm chỉ” nói về đặc điểm của người.'],
    ['Từ nào chỉ HOẠT ĐỘNG?', 'nhảy dây', ['sợi dây', 'dài', 'quả bóng'], '“nhảy dây” là việc làm; “sợi dây” là sự vật.'],
    ['Từ nào chỉ SỰ VẬT?', 'bài hát', ['hát vang', 'hay', 'líu lo'], '“bài hát” là tên gọi sự vật; “hát vang” là hoạt động.'],
    ['Từ nào chỉ ĐẶC ĐIỂM?', 'xanh mướt', ['lá cây', 'mọc', 'trồng cây'], '“xanh mướt” tả màu sắc, là đặc điểm.'],
    ['Từ nào chỉ HOẠT ĐỘNG?', 'quét nhà', ['cái chổi', 'sạch sẽ', 'ngôi nhà'], '“quét nhà” là việc làm.'],
    ['Từ nào chỉ SỰ VẬT?', 'cơn gió', ['thổi', 'mát rượi', 'bay lượn'], '“cơn gió” là sự vật; “thổi” là hoạt động.']
  ];
  const BP2 = [ // [câu, câu hỏi, đúng, sai…]
    ['Bạn Minh lớp em vẽ rất đẹp.', 'Bộ phận nào trả lời câu hỏi “Ai?”', 'Bạn Minh lớp em', ['lớp em', 'vẽ rất đẹp']],
    ['Đàn chim sẻ trên mái nhà ríu rít gọi nhau.', 'Bộ phận nào trả lời câu hỏi “Làm gì?”', 'ríu rít gọi nhau', ['trên mái nhà', 'Đàn chim sẻ']],
    ['Chiếc cặp sách mới của em rất đẹp.', 'Bộ phận nào trả lời câu hỏi “Thế nào?”', 'rất đẹp', ['mới của em', 'Chiếc cặp sách']],
    ['Cô giáo lớp 2A đang giảng bài.', 'Bộ phận nào trả lời câu hỏi “Ai?”', 'Cô giáo lớp 2A', ['lớp 2A', 'đang giảng bài']],
    ['Mấy chú gà con lông vàng chạy theo mẹ.', 'Bộ phận nào trả lời câu hỏi “Con gì?”', 'Mấy chú gà con lông vàng', ['lông vàng', 'chạy theo mẹ']],
    ['Bông hoa hồng trong vườn nhà bà thơm ngát.', 'Bộ phận nào trả lời câu hỏi “Thế nào?”', 'thơm ngát', ['trong vườn nhà bà', 'Bông hoa hồng']]
  ];
  const DAUCAU2 = [ // câu có ☐, dấu đúng, giải thích
    ['Bạn có thích đọc truyện không ☐', 'dấu chấm hỏi', 'Câu hỏi bạn có thích hay không, nên dùng dấu chấm hỏi.'],
    ['Ôi, bông hoa đẹp quá ☐', 'dấu chấm than', 'Câu bộc lộ cảm xúc (Ôi… quá) dùng dấu chấm than.'],
    ['Sáng nay, em dậy sớm tập thể dục ☐', 'dấu chấm', 'Câu kể một việc, kết thúc bằng dấu chấm.'],
    ['Nhà em nuôi mèo ☐ chó và gà.', 'dấu phẩy', 'Dấu phẩy ngăn cách các sự vật cùng loại: mèo, chó và gà.'],
    ['Vì sao lá cây có màu xanh ☐', 'dấu chấm hỏi', 'Câu có “vì sao” để hỏi, dùng dấu chấm hỏi.'],
    ['Chà, bạn Nam giỏi thật ☐', 'dấu chấm than', 'Câu khen bộc lộ cảm xúc, dùng dấu chấm than.'],
    ['Em thích ăn cam ☐ chuối và xoài.', 'dấu phẩy', 'Dấu phẩy ngăn cách các từ cùng loại.']
  ];
  const DAUS = ['dấu chấm', 'dấu chấm hỏi', 'dấu chấm than', 'dấu phẩy'];
  const TUC2 = [ // [câu có …, từ đúng, sai…, nghĩa]
    ['Ăn quả nhớ kẻ … cây', 'trồng', ['chặt', 'bán'], 'Được hưởng thành quả thì phải biết ơn người làm ra nó.'],
    ['Uống nước nhớ …', 'nguồn', ['sông', 'bể'], 'Được hưởng điều tốt đẹp thì phải nhớ ơn những người đã làm ra nó, như ông bà, cha mẹ, thầy cô.'],
    ['Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi …', 'cao', ['xanh', 'to'], 'Đoàn kết thì làm được việc lớn.'],
    ['Lá lành đùm lá …', 'rách', ['vàng', 'non'], 'Người có điều kiện giúp đỡ người khó khăn.'],
    ['Có công mài sắt, có ngày nên …', 'kim', ['dao', 'búa'], 'Kiên trì thì sẽ thành công.'],
    ['Anh em như thể tay …', 'chân', ['áo', 'mắt'], 'Anh chị em ruột thịt phải thương yêu nhau.'],
    ['Tốt gỗ hơn tốt nước …', 'sơn', ['sông', 'mưa'], 'Phẩm chất bên trong quý hơn vẻ ngoài.'],
    ['Đi một ngày đàng, học một … khôn', 'sàng', ['ngày', 'mâm'], 'Đi nhiều nơi thì học được nhiều điều.'],
    ['Kiến tha lâu cũng đầy …', 'tổ', ['hang', 'nhà'], 'Chăm chỉ góp nhặt từng chút sẽ thành nhiều.'],
    ['Học thầy không tày học …', 'bạn', ['sách', 'em'], 'Bạn bè cũng giúp ta học được nhiều điều.']
  ];
  const DOC2 = [
    { title: 'Chiếc bút chì', text: 'Giờ vẽ, Lan quên mang bút chì. Lan ngồi im, mắt đỏ hoe. Tuấn có hai chiếc bút. Tuấn chẳng nói gì, chỉ đặt nhẹ một chiếc lên bàn Lan rồi quay về chỗ vẽ tiếp. Cuối giờ, bức tranh của Lan được cô khen.',
      qs: [['Vì sao Lan “mắt đỏ hoe”?', 'Lan buồn vì không có bút để vẽ', ['Lan bị đau mắt', 'Lan không thích vẽ'], 'Lan quên bút nên không vẽ được, Lan buồn sắp khóc.'],
        ['Việc làm của Tuấn cho thấy Tuấn là người thế nào?', 'Biết giúp đỡ bạn', ['Thích khoe đồ', 'Hay nói nhiều'], 'Tuấn lặng lẽ cho bạn mượn bút: Tuấn tốt bụng, biết giúp bạn.'],
        ['Nếu em là Lan, sau giờ vẽ em nên làm gì?', 'Trả bút và cảm ơn Tuấn', ['Giữ luôn chiếc bút', 'Khoe tranh với các bạn'], 'Bạn cho dùng nhờ đồ thì dùng xong trả lại và nói lời cảm ơn.']] },
    { title: 'Bà và cháu', text: 'Bà em năm nay đã già, tóc bạc trắng. Mỗi chiều em đi học về, bà đã ngồi chờ ở đầu ngõ. Tối nào em cũng đấm lưng cho bà và đọc truyện cho bà nghe. Bà bảo nghe cháu đọc là bà vui nhất.',
      qs: [['Vì sao bà ngồi chờ ở đầu ngõ?', 'Bà mong cháu đi học về', ['Bà đi chợ', 'Bà thích ngắm xe'], 'Bà thương cháu, mong gặp cháu nên ra đầu ngõ chờ.'],
        ['Câu tục ngữ nào hợp với bạn nhỏ trong bài?', 'Kính già, già để tuổi cho', ['Đi một ngày đàng, học một sàng khôn', 'Có công mài sắt, có ngày nên kim'], 'Bạn nhỏ biết chăm sóc, kính yêu bà. Kính trọng người già thì sẽ được người già thương yêu, chúc phúc.']] }
  ];
  const L2 = [
    { id: 'y2a', name: 'Chính tả khó: s/x, ch/tr, l/n, d/gi/r, hỏi/ngã', req: ['t6', 't7'],
      gens: [() => fromBank(CT2, 'Từ nào viết đúng chính tả?', () => ['Đọc chậm từng tiếng, chú ý âm đầu và dấu thanh.', 'Nhớ một câu có từ đó mà em hay gặp trong sách.', 'Từ đúng phải đúng ở cả hai tiếng.'], () => 'Em xem lại âm đầu hoặc dấu hỏi, dấu ngã nhé.')],
      verify: checkRight },
    { id: 'y2b', name: 'Sự vật, hoạt động hay đặc điểm (có bẫy)', req: ['t2'],
      gens: [() => { const it = pick(LOAI2); const o = mc(it[0], it[1], it[2], { explain: it[3], p: { right: it[1] } });
        o.hints = ['Sự vật: gọi tên người, con vật, đồ vật, cây cối. Hoạt động: việc làm. Đặc điểm: tả màu, hình dáng, tính nết.', 'Mẹo: thêm “đang” vào trước, nói được “đang …” thì thường là hoạt động.', 'Cẩn thận: “nụ cười”, “giấc mơ”, “bài hát” là tên gọi sự vật dù có chữ giống hoạt động.'];
        o.why = {}; it[2].forEach((w) => { o.why[w] = 'Từ này chưa đúng loại đề hỏi. Em thử mẹo thêm chữ “đang” hoặc “cái, con, bài” vào trước.'; }); return o; }],
      verify: checkRight },
    { id: 'y2c', name: 'Câu trả lời “Ai? Làm gì? Thế nào?”', req: ['t3'],
      gens: [() => { const it = pick(BP2); const o = mc(`Trong câu “${it[0]}”, ${it[1].charAt(0).toLowerCase() + it[1].slice(1)}`, it[2], it[3], { explain: `Trả lời đúng là “${it[2]}”.`, p: { right: it[2] } });
        o.hints = ['Đặt câu hỏi cho câu: Ai (con gì, cái gì)? Làm gì? Thế nào?', 'Bộ phận trả lời “Ai?” có thể dài, gồm cả những từ đi kèm như “lớp em”, “lông vàng”.', 'Thử ghép câu hỏi với từng đáp án xem có trả lời trọn vẹn không.'];
        o.why = {}; it[3].forEach((w) => { o.why[w] = 'Đáp án này chưa trả lời đủ, hoặc trả lời cho câu hỏi khác.'; }); return o; }],
      verify: checkRight },
    { id: 'y2d', name: 'Chọn dấu câu', req: ['t4'],
      gens: [() => { const it = pick(DAUCAU2); const o = mc(`Cần điền dấu gì vào ô trống? “${it[0]}”`, it[1], DAUS.filter((x) => x !== it[1]), { keepOrder: DAUS, explain: it[2], p: { right: it[1] } });
        o.hints = ['Đọc to câu, nghe giọng mình: kể, hỏi hay bộc lộ cảm xúc?', 'Có từ để hỏi (không, vì sao, ai, đâu) thì là câu hỏi. Có “ôi, chà, quá, thật” thì là cảm xúc.', 'Ô trống ở giữa câu, ngăn cách các từ cùng loại thì dùng dấu phẩy.']; o.why = {}; return o; }],
      verify: checkRight },
    { id: 'y2e', name: 'Điền từ vào tục ngữ, thành ngữ', req: ['t9'],
      gens: [() => { const it = pick(TUC2); const o = mc(`Chọn từ đúng: “${it[0]}”`, it[1], it[2], { explain: `“${it[0].replace('…', it[1])}”: ${it[3]}`, p: { right: it[1] } });
        o.hints = ['Câu tục ngữ thường có vần: tiếng cuối vế đầu vần với một tiếng ở vế sau.', `Nghĩa của câu: ${it[3]}`, 'Đọc to cả câu với từng đáp án, chọn câu nghe quen và đúng nghĩa.']; o.why = {}; return o; }],
      verify: checkRight },
    readingType('y2f', 'Đọc hiểu: vì sao, nếu em là…', ['t11', 't12'], DOC2)
  ];

  /* ============================== LỚP 3 ============================== */
  const SS3 = [ // [câu có so sánh, câu không so sánh…]
    ['Mặt trăng tròn vành vạnh tựa chiếc mâm vàng.', ['Mặt trăng hôm nay rất tròn.', 'Em ngắm trăng cùng bà.', 'Trăng chiếu sáng cả sân nhà.']],
    ['Chú mèo con trắng hệt như một cục bông.', ['Chú mèo con nằm ngủ trên ghế.', 'Bộ lông mèo con rất mềm.', 'Em vuốt ve chú mèo con.']],
    ['Những ngôi sao lấp lánh như những ngọn đèn nhỏ.', ['Bầu trời đêm có nhiều sao.', 'Em đếm sao trên trời.', 'Em thấy một ngôi sao rất sáng.']],
    ['Hai má bé đỏ hồng như quả táo chín.', ['Bé cười rất tươi.', 'Bé ăn hết quả táo.', 'Má bé hơi ửng hồng.']],
    ['Cánh đồng lúa chín vàng óng như một tấm thảm khổng lồ.', ['Bác nông dân gặt lúa.', 'Lúa đã chín vàng.', 'Cánh đồng rất rộng.']],
    ['Trẻ em là búp trên cành.', ['Trẻ em thích đi học.', 'Cành cây có nhiều búp non.', 'Búp non mọc trên cành.']]
  ];
  const TN3 = [ // [từ, trái nghĩa đúng, nhiễu…]
    ['siêng năng', 'lười biếng', ['chăm chỉ', 'cần cù', 'thông minh']], ['nhanh nhẹn', 'chậm chạp', ['hoạt bát', 'nhanh chóng', 'khéo léo']],
    ['dũng cảm', 'nhút nhát', ['gan dạ', 'can đảm', 'mạnh mẽ']], ['vui vẻ', 'buồn bã', ['vui tươi', 'hớn hở', 'hiền lành']],
    ['rộng rãi', 'chật hẹp', ['rộng lớn', 'bao la', 'thoáng mát']], ['sáng sủa', 'tối tăm', ['sáng chói', 'rực rỡ', 'sạch sẽ']],
    ['khiêm tốn', 'kiêu ngạo', ['nhã nhặn', 'giản dị', 'thật thà']], ['đoàn kết', 'chia rẽ', ['gắn bó', 'đùm bọc', 'thân thiết']]
  ];
  const KIEU3 = [ // [câu không dấu cuối, kiểu câu, giải thích]
    ['Bạn hãy đóng cửa sổ lại giúp mình', 'Câu khiến', 'Có “hãy”, dùng để đề nghị người khác làm việc: câu khiến.'],
    ['Ôi, cánh diều bay cao quá', 'Câu cảm', 'Có “ôi … quá”, bộc lộ cảm xúc: câu cảm.'],
    ['Ngày mai lớp mình có đi tham quan không', 'Câu hỏi', 'Có “có … không” để hỏi: câu hỏi.'],
    ['Mỗi sáng, ông em đều tưới cây trong vườn', 'Câu kể', 'Kể lại một việc: câu kể.'],
    ['Các em đừng chạy nhảy trên cầu thang', 'Câu khiến', 'Có “đừng”, dùng để khuyên bảo, yêu cầu: câu khiến.'],
    ['Chà, bức tranh này đẹp thật', 'Câu cảm', 'Có “chà … thật”, bộc lộ cảm xúc: câu cảm.'],
    ['Vì sao bầu trời lại có màu xanh', 'Câu hỏi', 'Có “vì sao” để hỏi: câu hỏi.']
  ];
  const KIEUS = ['Câu kể', 'Câu hỏi', 'Câu cảm', 'Câu khiến'];
  const HN3 = [ // từ láy, hỏi/ngã
    ['lặng lẽ', ['lặng lẻ', 'lẳng lẽ'], 'Từ láy có tiếng đầu thanh nặng thì tiếng sau thường thanh ngã: lặng lẽ.'],
    ['nho nhỏ', ['nho nhõ', 'nhỏ nhõ'], 'Tiếng đầu thanh ngang thì tiếng sau thường thanh hỏi: nho nhỏ.'],
    ['mạnh mẽ', ['mạnh mẻ', 'mãnh mẽ'], 'Thanh nặng đi với thanh ngã: mạnh mẽ.'],
    ['vui vẻ', ['vui vẽ', 'vủi vẻ'], 'Thanh ngang đi với thanh hỏi: vui vẻ.'],
    ['rõ ràng', ['rỏ ràng', 'rõ rãng'], 'Thanh ngã đi với thanh huyền: rõ ràng.'],
    ['đẹp đẽ', ['đẹp đẻ', 'đẹp đẹ'], 'Thanh nặng đi với thanh ngã: đẹp đẽ.'],
    ['nghĩ ngợi', ['nghỉ ngợi', 'nghĩ ngởi'], 'Thanh ngã đi với thanh nặng: nghĩ ngợi.'],
    ['sẵn sàng', ['sẳn sàng', 'sẵn sãng'], 'Thanh ngã đi với thanh huyền: sẵn sàng.'],
    ['thăm thẳm', ['thăm thẵm', 'thẳm thẳm'], 'Thanh ngang đi với thanh hỏi: thăm thẳm.'],
    ['mỏng manh', ['mõng manh', 'mỏng mãnh'], 'Thanh hỏi đi với thanh ngang: mỏng manh.']
  ];
  const TNGU3 = [ // [tình huống, thành ngữ đúng, sai…]
    ['Bạn Na làm gì cũng rất chậm, ăn cơm mất cả giờ. Có thể nói Na:', 'chậm như rùa', ['nhanh như cắt', 'khoẻ như voi']],
    ['Chú bộ đội vác bao gạo nặng mà vẫn đi băng băng. Chú:', 'khoẻ như voi', ['hiền như bụt', 'nhát như cáy']],
    ['Con mèo vồ chuột rất nhanh. Con mèo:', 'nhanh như cắt', ['chậm như rùa', 'cao như sếu']],
    ['Bà em không bao giờ mắng ai, lúc nào cũng nhẹ nhàng. Bà:', 'hiền như bụt', ['dữ như cọp', 'nhanh như cắt']],
    ['Bạn Tí sợ cả con gián, nghe tiếng động là trốn. Tí:', 'nhát như cáy', ['gan như cóc tía', 'khoẻ như voi']],
    ['Cả xóm bị mất điện, không nhìn thấy gì. Trời tối:', 'tối như mực', ['trắng như tuyết', 'sáng như gương']],
    ['Mặt hồ phẳng lặng, soi rõ cả mây trời. Mặt hồ:', 'phẳng lặng như gương', ['nóng như lửa', 'cao như núi']]
  ];
  const DOC3 = [
    { title: 'Hạt giống của Bin', text: 'Cô giáo phát cho mỗi bạn một hạt đậu để gieo vào cốc đất. Bin tưới nước mỗi ngày nhưng mãi không thấy mầm. Các bạn khác cây đã lên xanh. Bin định vứt cốc đất đi. Bố bảo: “Con đào thử xem hạt có còn không.” Bin đào lên thì thấy hạt bị chôn quá sâu. Bin gieo lại hạt mới, nông hơn. Ba hôm sau, một mầm nhỏ đã nhú lên.',
      qs: [['Vì sao lúc đầu hạt đậu của Bin không mọc?', 'Vì hạt bị chôn quá sâu', ['Vì Bin không tưới nước', 'Vì hạt đậu bị hỏng'], 'Bài nói Bin tưới mỗi ngày, nhưng hạt bị chôn quá sâu.'],
        ['Câu nào nói đúng bài học của câu chuyện?', 'Gặp khó thì tìm nguyên nhân rồi thử lại', ['Không mọc thì nên bỏ cuộc', 'Cứ làm giống hệt các bạn là được'], 'Bin tìm ra lí do (gieo quá sâu) rồi gieo lại và thành công.'],
        ['Nếu bài kiểm tra của em bị điểm thấp, em nên làm như Bin thế nào?', 'Xem lại bài sai để biết vì sao rồi ôn lại', ['Vứt bài kiểm tra đi', 'Buồn và không học nữa'], 'Giống Bin: tìm nguyên nhân rồi sửa.']] },
    { title: 'Chiếc lá bàng', text: 'Mùa đông, cây bàng trút lá. Chiếc lá cuối cùng run rẩy trên cành, nó sợ phải rời mẹ cây. Gió thì thầm: “Lá rụng xuống sẽ thành đất mềm, nuôi những chồi non mùa xuân.” Chiếc lá thôi run, nhẹ nhàng đáp xuống gốc cây. Mùa xuân năm ấy, cây bàng ra lộc non xanh biếc.',
      qs: [['Trong bài, sự vật nào được tả như con người?', 'Chiếc lá và gió', ['Mùa đông và đất', 'Chồi non và gốc cây'], 'Chiếc lá biết “sợ”, gió biết “thì thầm” như người.'],
        ['Vì sao chiếc lá “thôi run”?', 'Vì lá hiểu mình rụng xuống sẽ giúp chồi non', ['Vì trời hết lạnh', 'Vì gió ngừng thổi'], 'Lời gió làm lá hiểu và không sợ nữa.']] }
  ];
  const L3 = [
    { id: 'y3a', name: 'Tìm câu có hình ảnh so sánh', req: ['e5'],
      gens: [() => { const it = pick(SS3); const o = mc('Câu nào có hình ảnh so sánh?', it[0], it[1], { explain: `“${it[0]}”: hai sự vật được so sánh với nhau.`, p: { right: it[0] } });
        o.hints = ['So sánh là đặt hai sự vật cạnh nhau vì chúng có nét giống nhau.', 'Từ so sánh hay gặp: như, tựa, tựa như, hệt, giống như, là.', 'Tìm câu có HAI sự vật khác nhau được nối bằng từ so sánh.']; o.why = {}; it[1].forEach((w) => { o.why[w] = 'Câu này chỉ tả một sự vật, chưa đem so với sự vật khác.'; }); return o; }],
      verify: checkRight },
    { id: 'y3b', name: 'Từ trái nghĩa (có bẫy gần nghĩa)', req: ['e6'],
      gens: [() => { const it = pick(TN3); const o = mc(`Từ nào trái nghĩa với “${it[0]}”?`, it[1], it[2], { explain: `“${it[0]}” trái nghĩa với “${it[1].replace(/\.$/, "")}”.`, p: { right: it[1] } });
        o.hints = ['Từ trái nghĩa có nghĩa NGƯỢC lại, không phải giống.', `Thử đặt vào câu: “Bạn ấy rất ${it[0]}” rồi nghĩ: điều ngược lại là gì?`, 'Loại các từ có nghĩa giống hoặc gần giống.']; o.why = {}; it[2].forEach((w) => { o.why[w] = `“${w}” không có nghĩa ngược với “${it[0]}”. Có từ còn gần nghĩa với nó nữa.`; }); return o; }],
      verify: checkRight },
    { id: 'y3c', name: 'Nhận ra kiểu câu khi thiếu dấu', req: ['e3'],
      gens: [() => { const it = pick(KIEU3); const o = mc(`Câu “${it[0]}” là kiểu câu gì?`, it[1], KIEUS.filter((x) => x !== it[1]), { keepOrder: KIEUS, explain: it[2], p: { right: it[1] } });
        o.hints = ['Câu không có dấu cuối, em dựa vào từ ngữ và mục đích của câu.', 'Câu hỏi thường có: ai, gì, đâu, vì sao, có … không. Câu cảm thường có: ôi, chà, quá, thật là. Câu khiến thường có: hãy, đừng, chớ, nhé.', 'Không có những từ trên, chỉ kể một việc thì là câu kể.']; o.why = {}; return o; }],
      verify: checkRight },
    { id: 'y3d', name: 'Dấu hỏi, dấu ngã trong từ láy', req: ['e9'],
      gens: [() => fromBank(HN3, 'Từ nào viết đúng?', () => ['Mẹo từ láy: thanh ngang, sắc đi với thanh hỏi; thanh huyền, nặng đi với thanh ngã. Dễ nhớ: Không – Sắc – Hỏi; Huyền – Ngã – Nặng.', 'Nhìn dấu của tiếng còn lại trong từ để đoán dấu tiếng kia.', 'Mẹo này đúng với hầu hết từ láy, chưa đúng với mọi từ.'], () => 'Em thử mẹo: ngang – sắc – hỏi đi một nhóm; huyền – nặng – ngã đi một nhóm.')],
      verify: checkRight },
    { id: 'y3e', name: 'Chọn thành ngữ hợp tình huống', req: ['e7', 'e5'],
      gens: [() => { const it = pick(TNGU3); const o = mc(it[0], it[1], it[2], { explain: `Dùng “${it[1]}” là hợp nhất.`, p: { right: it[1] } });
        o.hints = ['Đọc kĩ tình huống: người hoặc vật đó có đặc điểm gì nổi bật?', 'Thành ngữ so sánh thường mượn con vật, đồ vật có đặc điểm đó rất rõ.', 'Chọn thành ngữ nói đúng đặc điểm, không ngược lại.']; o.why = {}; it[2].forEach((w) => { o.why[w] = `“${w}” nói về đặc điểm khác, không hợp tình huống này.`; }); return o; }],
      verify: checkRight },
    readingType('y3f', 'Đọc hiểu: bài học và vận dụng', ['e12', 'e13'], DOC3)
  ];

  /* ============================== LỚP 4 ============================== */
  const LOAI4 = [ // [câu, từ, loại, giải thích]
    ['Em mơ thấy mình bay lên trời.', 'mơ', 'động từ', '“mơ” chỉ hoạt động (em làm gì? em mơ).'],
    ['Đêm qua em có một giấc mơ đẹp.', 'giấc mơ', 'danh từ', '“giấc mơ” gọi tên sự vật.'],
    ['Bạn Lan hát rất hay.', 'hay', 'tính từ', '“hay” chỉ đặc điểm của việc hát.'],
    ['Cuốn sách này kể nhiều câu chuyện hay.', 'cuốn sách', 'danh từ', '“cuốn sách” là tên gọi sự vật.'],
    ['Những bông hoa đua nhau nở rộ.', 'nở', 'động từ', '“nở” chỉ hoạt động của hoa.'],
    ['Bầu trời mùa thu trong xanh.', 'trong xanh', 'tính từ', '“trong xanh” tả đặc điểm của bầu trời.'],
    ['Niềm vui của cả lớp là được đi cắm trại.', 'niềm vui', 'danh từ', '“niềm vui” là danh từ (chỉ khái niệm), có “niềm” đứng trước.'],
    ['Cả lớp vui khi được đi cắm trại.', 'vui', 'tính từ', '“vui” chỉ đặc điểm (tâm trạng) của cả lớp; thêm “rất” được: rất vui, nên là tính từ.'],
    ['Ông em đang sửa chiếc xe đạp.', 'sửa', 'động từ', '“sửa” chỉ hoạt động.'],
    ['Sự cố gắng của bạn Minh được cô khen.', 'sự cố gắng', 'danh từ', 'Có “sự” đứng trước, “sự cố gắng” là danh từ.']
  ];
  const NH4 = [ // [câu, sự vật được nhân hoá, nhiễu…, cách]
    ['Chị gió nhẹ nhàng hát ru trên cánh đồng lúa.', 'gió', ['cánh đồng', 'lúa'], 'Gọi gió là “chị” và tả gió biết “ru” như người.'],
    ['Ông mặt trời thức dậy, vươn vai chào buổi sáng.', 'mặt trời', ['buổi sáng', 'bầu trời'], 'Gọi mặt trời là “ông”, tả “thức dậy, vươn vai” như người.'],
    ['Cây bàng già đứng trầm ngâm giữa sân trường.', 'cây bàng', ['sân trường', 'mùa đông'], 'Cây bàng “trầm ngâm” như người đang suy nghĩ.'],
    ['Mấy chú chim sẻ tranh nhau kể chuyện trên mái nhà.', 'chim sẻ', ['mái nhà', 'câu chuyện'], 'Gọi chim là “chú”, tả chim biết “kể chuyện”.'],
    ['Dòng sông hiền hoà ôm lấy làng quê.', 'dòng sông', ['làng quê', 'mái nhà'], 'Sông được tả biết “ôm lấy” làng quê như người.']
  ];
  const BP4 = [ // [câu, biện pháp]
    ['Trăng tròn như cái đĩa bạc.', 'So sánh', 'Trăng được so với đĩa bạc qua từ “như”; không tả trăng như người.'],
    ['Ông trăng tròn mỉm cười với em.', 'Nhân hoá', 'Gọi trăng là “ông”, tả trăng biết “mỉm cười” như người; không có từ so sánh.'],
    ['Chị mây trắng như bông, nhởn nhơ dạo chơi.', 'Cả so sánh và nhân hoá', '“Mây trắng như bông” là so sánh; gọi mây là “chị”, tả mây “dạo chơi” là nhân hoá.'],
    ['Mặt trăng tròn và sáng.', 'Không có biện pháp nào', 'Câu chỉ tả đặc điểm, không có từ so sánh, không tả trăng như người.'],
    ['Những giọt sương long lanh như hạt ngọc.', 'So sánh', 'Sương được so với hạt ngọc qua từ “như”; không tả sương như người.'],
    ['Bác chuông đồng gọi các bạn vào lớp.', 'Nhân hoá', 'Gọi chuông là “bác”, tả chuông biết “gọi” như người; không có từ so sánh.'],
    ['Hôm nay em dậy sớm.', 'Không có biện pháp nào', 'Câu chỉ kể một việc, không có so sánh, không có nhân hoá.']
  ];
  const BPS = ['So sánh', 'Nhân hoá', 'Cả so sánh và nhân hoá', 'Không có biện pháp nào'];
  const HOA4 = ['Trường Tiểu học Kim Đồng', 'Bộ Giáo dục và Đào tạo', 'Đội Thiếu niên Tiền phong Hồ Chí Minh', 'Thư viện Quốc gia Việt Nam', 'Bệnh viện Nhi Trung ương', 'Hội Chữ thập đỏ Việt Nam', 'Nhà văn hoá Thanh niên', 'Trường Trung học cơ sở Lê Lợi'];
  const PROPER = ['Kim', 'Đồng', 'Hồ', 'Chí', 'Minh', 'Việt', 'Nam', 'Lê', 'Lợi', 'Nhi'];
  const allCap = (s) => s.split(' ').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
  const lowFirst = (s) => s[0].toLowerCase() + s.slice(1);
  const noCap = (s) => s.split(' ').map((w, i) => (i === 0 || PROPER.includes(w)) ? w : w.toLowerCase()).join(' ');
  const TNG4 = [ // [thành ngữ/tục ngữ, nghĩa đúng, nghĩa sai…]
    ['Chân cứng đá mềm', 'Chúc người đi xa khoẻ mạnh, vượt được khó khăn', ['Đi trên đá thì phải đi giày', 'Đá mềm hơn chân người']],
    ['Nước chảy đá mòn', 'Kiên trì mãi thì việc khó cũng làm được', ['Nước làm hỏng đá', 'Không nên chơi gần sông suối']],
    ['Một nắng hai sương', 'Làm lụng vất vả từ sáng sớm đến chiều tối', ['Thời tiết thay đổi thất thường', 'Một ngày có nắng và sương']],
    ['Thất bại là mẹ thành công', 'Thất bại giúp ta rút kinh nghiệm để thành công', ['Mẹ giúp con làm bài', 'Ai thất bại cũng sẽ buồn']],
    ['Cầu được ước thấy', 'Mong điều gì thì được điều đó', ['Đi qua cầu thì phải ước', 'Ước mơ không bao giờ thành']],
    ['Ăn vóc học hay', 'Ăn uống đủ thì khoẻ, học hành chăm thì giỏi', ['Vừa ăn vừa học', 'Ăn nhiều thì học hay']],
    ['Tốt gỗ hơn tốt nước sơn', 'Phẩm chất bên trong quý hơn vẻ ngoài', ['Đồ gỗ tốt hơn đồ sơn', 'Nên sơn đồ gỗ cho đẹp']]
  ];
  const DOC4 = [
    { title: 'Chiếc máy bay giấy', text: 'Nam gấp chiếc máy bay giấy thứ mười. Chín chiếc trước đều cắm đầu xuống đất. Lần này, Nam không vội phóng đi. Cậu ngồi ngắm kĩ hai cánh, thấy một bên cao hơn bên kia. Nam vuốt lại nếp gấp cho hai cánh bằng nhau. Chiếc máy bay lượn một vòng qua sân rồi đáp nhẹ trên bãi cỏ. Nam reo lên, rồi lấy sổ ghi lại cách gấp.',
      qs: [['Vì sao chiếc máy bay thứ mười bay được?', 'Vì Nam tìm ra hai cánh lệch và sửa lại', ['Vì hôm đó có gió to', 'Vì Nam dùng giấy mới'], 'Nam quan sát, thấy cánh lệch và sửa cho cân.'],
        ['Việc Nam ghi lại cách gấp cho thấy điều gì?', 'Nam muốn nhớ cách làm đúng để lần sau làm được nữa', ['Nam thích viết chữ đẹp', 'Nam sợ bị cô kiểm tra'], 'Ghi lại để rút kinh nghiệm, dùng cho lần sau.'],
        ['Câu tục ngữ nào hợp với câu chuyện?', 'Thất bại là mẹ thành công', ['Ăn quả nhớ kẻ trồng cây', 'Lá lành đùm lá rách'], 'Chín lần hỏng giúp Nam rút kinh nghiệm để thành công.']] },
    { title: 'Người bạn mới', text: 'Hoa mới chuyển đến lớp, nói giọng miền Trung nên vài bạn trêu. Hoa đỏ mặt, giờ ra chơi chỉ ngồi một góc. Thu đến ngồi cạnh, rủ Hoa dạy mình câu hát ru quê Hoa. Hôm sau, cả nhóm cùng tập. Đến buổi văn nghệ, tiết mục hát ru của nhóm được cả trường vỗ tay.',
      qs: [['Vì sao Hoa ngồi một mình giờ ra chơi?', 'Hoa buồn vì bị trêu giọng nói', ['Hoa không thích chơi', 'Hoa đang ôn bài'], 'Bị trêu nên Hoa ngại, buồn.'],
        ['Thu đã làm gì khiến Hoa vui trở lại?', 'Ngồi cạnh Hoa và nhờ Hoa dạy câu hát ru quê Hoa', ['Mắng các bạn trêu Hoa', 'Cho Hoa mượn đồ chơi'], 'Thu nhờ Hoa dạy hát ru: điều khác biệt trở thành niềm tự hào.'],
        ['Em học được gì từ cách làm của Thu?', 'Tôn trọng và học hỏi những điểm khác biệt của bạn', ['Nên chơi với bạn giống mình', 'Không nên chơi với bạn mới'], 'Mỗi người một vẻ, biết tôn trọng thì cùng làm được việc hay.']] }
  ];
  const L4 = [
    { id: 'y4a', name: 'Từ loại trong câu (có bẫy)', req: ['h4'],
      gens: [() => { const it = pick(LOAI4); const o = mc(`Trong câu “${it[0]}”, từ “${it[1]}” là:`, it[2], ['danh từ', 'động từ', 'tính từ'].filter((x) => x !== it[2]), { keepOrder: ['danh từ', 'động từ', 'tính từ'], explain: it[3], p: { right: it[2] } });
        o.hints = ['Cùng một chữ, đứng ở chỗ khác nhau có thể thuộc loại khác nhau. Phải xem nó làm gì TRONG câu.', 'Danh từ: gọi tên (có thể thêm “những, các, một” phía trước). Động từ: hoạt động (thêm “đang” được). Tính từ: đặc điểm (thêm “rất” được).', 'Có “sự, niềm, nỗi, cuộc, giấc” đứng trước thì cả cụm thường là danh từ.']; o.why = {}; return o; }],
      verify: checkRight },
    { id: 'y4b', name: 'Sự vật nào được nhân hoá', req: ['h6'],
      gens: [() => { const it = pick(NH4); const o = mc(`Trong câu “${it[0]}”, sự vật nào được nhân hoá?`, it[1], it[2], { explain: it[3], p: { right: it[1] } });
        o.hints = ['Nhân hoá: gọi hoặc tả con vật, đồ vật, cây cối như con người.', 'Tìm từ gọi người (ông, bà, chị, chú, bác) hoặc từ chỉ việc làm, tính nết của người.', 'Từ đó đang nói về sự vật nào? Đó là sự vật được nhân hoá.']; o.why = {}; it[2].forEach((w) => { o.why[w] = `“${w}” có trong câu nhưng không được tả như người.`; }); return o; }],
      verify: checkRight },
    { id: 'y4c', name: 'So sánh hay nhân hoá', req: ['h6'],
      gens: [() => { const it = pick(BP4); const o = mc(`Câu “${it[0]}” dùng biện pháp gì?`, it[1], BPS.filter((x) => x !== it[1]), { keepOrder: BPS, explain: it[2], p: { right: it[1] } });
        o.hints = ['So sánh có từ như, tựa, giống, là… nối hai sự vật. Nhân hoá gọi, tả sự vật như người.', 'Câu có “như” chưa chắc là so sánh: phải có HAI sự vật được so với nhau.', 'Kiểm tra lần lượt: có so sánh không? có nhân hoá không? Có thể có cả hai hoặc không có.']; o.why = {}; return o; }],
      verify: checkRight },
    { id: 'y4d', name: 'Viết hoa tên cơ quan, tổ chức', req: ['h5'],
      gens: [() => { const right = pick(HOA4), wrongs = [allCap(right), lowFirst(right), noCap(right).replace(/^./, (c) => c.toLowerCase())].filter((w) => w !== right);
        const o = mc('Tên nào được viết hoa đúng?', right, wrongs.slice(0, 3), { explain: `Viết hoa chữ cái đầu của mỗi bộ phận tạo thành tên: ${right}.`, p: { right } });
        o.hints = ['Tên cơ quan, tổ chức: viết hoa chữ cái đầu của mỗi BỘ PHẬN tạo thành tên, không phải mọi tiếng.', 'Ví dụ “Trường / Tiểu học / Kim Đồng”: mỗi bộ phận chỉ viết hoa tiếng đầu; tên người “Kim Đồng” viết hoa cả hai tiếng.', 'Loại tên viết hoa tất cả các tiếng và tên không viết hoa chữ đầu.']; o.why = {}; o.why[allCap(right)] = 'Không viết hoa tất cả các tiếng, chỉ viết hoa chữ đầu mỗi bộ phận.'; return o; }],
      verify: (q) => checkRight(q) && HOA4.includes(optVal(q)) },
    { id: 'y4e', name: 'Hiểu nghĩa thành ngữ, tục ngữ', req: ['h11', 'h12'],
      gens: [() => { const it = pick(TNG4); const o = mc(`“${it[0]}” có nghĩa là gì?`, it[1], it[2], { explain: `“${it[0]}”: ${it[1].charAt(0).toLowerCase() + it[1].slice(1)}.`, p: { right: it[1] } });
        o.hints = ['Thành ngữ, tục ngữ thường có nghĩa bóng, không hiểu theo từng chữ.', 'Hỏi mình: ông bà muốn khuyên hay chúc điều gì khi nói câu này?', 'Loại đáp án hiểu theo nghĩa đen của từng chữ.']; o.why = {}; it[2].forEach((w) => { o.why[w] = 'Đây là hiểu theo nghĩa đen từng chữ. Thành ngữ có nghĩa bóng.'; }); return o; }],
      verify: checkRight },
    readingType('y4f', 'Đọc hiểu: suy luận và liên hệ', ['h11', 'h12'], DOC4)
  ];

  /* ============================== LỚP 5 ============================== */
  const DN5 = [ // [câu …, từ đúng, sai…, giải thích]
    ['Em … bà chiếc khăn len do em tự đan.', 'biếu', ['cho', 'thí'], 'Đưa quà cho người trên, dùng “biếu” để tỏ lòng kính trọng.'],
    ['Mẹ … em quyển truyện vào ngày sinh nhật.', 'tặng', ['biếu', 'nộp'], 'Người trên đưa quà cho người dưới dùng “tặng” hoặc “cho”.'],
    ['Mời bác … nước ạ.', 'xơi', ['đớp', 'tọng'], '“xơi” là cách nói lịch sự khi mời người lớn.'],
    ['Con cá voi … dài tới hai mươi mét.', 'khổng lồ', ['nhỏ nhắn', 'vĩ đại'], '“khổng lồ” tả kích thước rất to; “vĩ đại” dùng cho người, sự nghiệp.'],
    ['Bác Hồ là vị lãnh tụ … của dân tộc.', 'vĩ đại', ['khổng lồ', 'to tướng'], '“vĩ đại” dùng cho người có công lao to lớn.'],
    ['Em đứng trên đồi … cả cánh đồng lúa chín.', 'ngắm', ['liếc', 'nhòm'], '“ngắm” là nhìn lâu, thích thú cái đẹp.'],
    ['Cánh đồng lúa chín … dưới nắng.', 'vàng óng', ['vàng khè', 'vàng vọt'], '“vàng óng” tả màu vàng đẹp (khen); “vàng vọt”, “vàng khè” tả màu vàng xấu (chê).']
  ];
  const LAC5 = [ // [nhóm đúng nghĩa…, từ lạc]
    [['chăm chỉ', 'siêng năng', 'cần cù'], 'thông minh'], [['to lớn', 'khổng lồ', 'to tướng'], 'nhỏ nhắn'], [['nhìn', 'ngắm', 'xem'], 'nghe'],
    [['xinh đẹp', 'xinh xắn', 'tươi đẹp'], 'sạch sẽ'], [['Tổ quốc', 'đất nước', 'non sông'], 'đồng bào'], [['hiền lành', 'hiền hậu', 'hiền từ'], 'hiền tài'],
    [['vui vẻ', 'vui tươi', 'hớn hở'], 'vui lòng']
  ];
  const DNG5 = [ // [từ, câu nghĩa gốc, câu nghĩa chuyển…]
    ['chân', 'Bé bị ngã, xước cả chân.', ['Chân núi phủ đầy mây.', 'Chân bàn bị gãy rồi.', 'Mẹ đứng dưới chân cầu thang.']],
    ['mũi', 'Em bị sổ mũi vì cảm lạnh.', ['Mũi thuyền rẽ sóng.', 'Mũi kim rất nhọn.', 'Mũi dao sáng loáng.']],
    ['mắt', 'Bà đeo kính vì mắt kém.', ['Quả na đã mở mắt.', 'Mắt lưới bị rách.', 'Cây tre có nhiều mắt.']],
    ['ăn', 'Cả nhà quây quần ăn cơm tối.', ['Tàu ăn hàng ở cảng.', 'Da bé ăn nắng.', 'Hồ dán không ăn giấy.']],
    ['chạy', 'Các bạn chạy thi trên sân trường.', ['Đồng hồ chạy đúng giờ.', 'Con đường chạy quanh núi.', 'Máy chạy êm.']],
    ['đầu', 'Em đội mũ lên đầu.', ['Nhà bà ở đầu làng.', 'Đầu bút bị gãy.', 'Em đứng đầu hàng.']],
    ['ngọt', 'Quả xoài chín rất ngọt.', ['Giọng hò của chị rất ngọt.', 'Con dao này cắt rất ngọt.', 'Gió rét ngọt.'], 'Nghĩa gốc của “ngọt” là có vị như đường, mật; giọng ngọt, dao cắt ngọt, rét ngọt là nghĩa chuyển.']
  ];
  const DT5 = [ // [đoạn, đại từ, thay cho, sai…]
    ['Lớp em trồng một vườn hoa. Ai đi qua cũng dừng lại ngắm nó.', 'nó', 'vườn hoa', ['lớp em', 'ai đi qua']],
    ['Nam muốn trở thành bác sĩ. Bố mẹ rất mừng khi biết vậy.', 'vậy', 'việc Nam muốn trở thành bác sĩ', ['bố mẹ', 'bác sĩ']],
    ['Cô giáo dặn cả lớp ôn bài kĩ. Chúng em làm đúng như thế.', 'thế', 'lời cô dặn ôn bài kĩ', ['cô giáo', 'cả lớp']],
    ['Mai và Lan là đôi bạn thân. Họ luôn giúp nhau học tập.', 'Họ', 'Mai và Lan', ['cả lớp', 'Mai']],
    ['Con mèo nhà em rất lười. Suốt ngày nó chỉ nằm sưởi nắng.', 'nó', 'con mèo', ['em', 'nắng']]
  ];
  const KT5 = [ // [câu có … …, cặp đúng, sai…]
    ['… trời mưa to … con đường trở nên lầy lội.', 'Vì … nên', ['Tuy … nhưng', 'Không những … mà còn']],
    ['… nhà xa trường … Hùng chưa bao giờ đi học muộn.', 'Tuy … nhưng', ['Vì … nên', 'Nếu … thì']],
    ['… em chăm chỉ luyện tập … em sẽ viết chữ đẹp hơn.', 'Nếu … thì', ['Tuy … nhưng', 'Không những … mà còn']],
    ['Bạn Linh … học giỏi … còn hát rất hay.', 'không những … mà', ['vì … nên', 'nếu … thì']],
    ['… bị ốm … Hà vẫn cố gắng làm xong bài tập.', 'Tuy … nhưng', ['Vì … nên', 'Nếu … thì']],
    ['… cả lớp đoàn kết … lớp đã giành giải nhất hội diễn.', 'Nhờ … mà', ['Tuy … nhưng', 'Nếu … thì']]
  ];
  const HV5 = [ // [từ, nghĩa đúng, sai…]
    ['vô hình', 'không nhìn thấy được hình dạng', ['có hình dáng rất đẹp', 'hình vẽ trên tường']], ['vô giá', 'quý đến mức không thể tính bằng tiền', ['không đáng giá gì', 'giá rất rẻ'], '“vô giá” là quý đến mức không thể định ra giá, chứ không phải “không có giá trị”.'],
    ['vô tận', 'không có chỗ kết thúc', ['đã kết thúc rồi', 'rất ngắn']], ['vô danh', 'không ai biết tên', ['rất nổi tiếng', 'có tên rất dài']],
    ['bất tận', 'không bao giờ hết', ['sắp hết', 'hết rất nhanh']], ['bất ngờ', 'không đoán trước được', ['đã biết từ lâu', 'chờ đợi rất lâu']]
  ];
  const DOC5 = [
    { title: 'Ngọn hải đăng', text: 'Ông Tư giữ ngọn hải đăng trên đảo đã ba mươi năm. Đêm nào ông cũng leo hơn trăm bậc thang để kiểm tra đèn. Có lần bão to, điện mất, ông thức trắng đêm thắp đèn dự phòng. Sáng ra, một chiếc thuyền đánh cá cập đảo, người thuyền trưởng nắm tay ông: “Nhờ ánh đèn mà chúng tôi tìm được đường về.” Ông Tư chỉ cười: “Đèn sáng là việc của tôi.”',
      qs: [['Câu “Đèn sáng là việc của tôi” cho thấy ông Tư là người thế nào?', 'Coi trọng trách nhiệm, không kể công', ['Ít nói và khó gần', 'Không thích người lạ'], 'Ông làm việc đến cùng nhưng không nhận công.'],
        ['Vì sao người thuyền trưởng cảm ơn ông Tư?', 'Vì ánh đèn giúp thuyền tìm đường về trong bão', ['Vì ông Tư cho thuyền mượn dầu', 'Vì ông Tư đánh được nhiều cá'], 'Đêm bão, nhờ đèn dự phòng ông thắp mà thuyền về được.'],
        ['Câu chuyện muốn nhắn nhủ điều gì?', 'Bền bỉ làm tốt công việc của mình, dù thầm lặng, có thể giúp được nhiều người', ['Làm việc chỉ để được khen', 'Gặp bão thì nên nghỉ việc'], 'Ba mươi năm ông Tư lặng lẽ giữ đèn; một đêm bão, ánh đèn ấy giúp cả thuyền người về được.']] },
    { title: 'Bức tranh dang dở', text: 'Minh vẽ cảnh làng quê cho cuộc thi của trường. Gần xong, em lỡ tay làm đổ nước, một vệt màu loang giữa tranh. Minh định xé bỏ. Nhìn vệt màu một lúc, em chợt thấy nó giống một dòng sông. Minh vẽ thêm con đò, mấy cánh cò bay. Bức tranh được treo ở hành lang trường, ai đi qua cũng dừng lại ngắm.',
      qs: [['Điều gì khiến Minh không xé bức tranh nữa?', 'Minh nhìn ra vệt màu có thể thành dòng sông', ['Cô giáo không cho xé', 'Minh hết giấy vẽ'], 'Minh quan sát kĩ và nghĩ ra cách biến lỗi thành ý mới.'],
        ['Câu chuyện muốn nói điều gì?', 'Bình tĩnh và sáng tạo có thể biến lỗi thành điều hay', ['Vẽ tranh thì không được dùng nước', 'Tranh đẹp là tranh không có lỗi'], 'Minh không bỏ cuộc mà sáng tạo từ chính lỗi của mình.']] }
  ];
  const L5 = [
    { id: 'y5a', name: 'Từ đồng nghĩa: chọn đúng sắc thái', req: ['k3'],
      gens: [() => { const it = pick(DN5); const o = mc(`Chọn từ thích hợp nhất: ${it[0]}`, it[1], it[2], { explain: it[3], p: { right: it[1] } });
        o.hints = ['Các từ đồng nghĩa có nghĩa gần nhau nhưng sắc thái khác nhau (kính trọng, thân mật, khen, chê).', 'Xem ai nói với ai, nói về cái gì: người trên hay người dưới, vật hay người?', 'Thay lần lượt từng từ vào câu, đọc to xem câu nào lịch sự và đúng ý nhất.']; o.why = {}; it[2].forEach((w) => { o.why[w] = `“${w}” chưa hợp sắc thái của câu này.`; }); return o; }],
      verify: checkRight },
    { id: 'y5b', name: 'Tìm từ lạc nhóm', req: ['k3'],
      gens: [() => { const it = pick(LAC5); const o = mc('Từ nào KHÔNG cùng nhóm nghĩa với các từ còn lại?', it[1], it[0], { explain: `${it[0].join(', ')} là các từ đồng nghĩa; “${it[1]}” có nghĩa khác.`, p: { right: it[1] } });
        o.hints = ['Ba từ đồng nghĩa với nhau, một từ thì không.', 'Chú ý: có từ trông giống (cùng một tiếng) nhưng nghĩa lại khác.', 'Thử đặt từng từ vào cùng một câu, từ nào làm câu đổi nghĩa là từ lạc.']; o.why = {}; it[0].forEach((w) => { o.why[w] = `“${w}” đồng nghĩa với các từ khác trong nhóm.`; }); return o; }],
      verify: checkRight },
    { id: 'y5c', name: 'Nghĩa gốc hay nghĩa chuyển', req: ['k4'],
      gens: [() => { const it = pick(DNG5); const o = mc(`Câu nào dùng từ “${it[0]}” với NGHĨA GỐC?`, it[1], it[2], { explain: it[3] || `Nghĩa gốc là nghĩa có trước, các nghĩa khác chuyển ra từ nó: “${it[1].replace(/\.$/, "")}”.`, p: { right: it[1] } });
        o.hints = ['“' + it[0] + '” là từ nhiều nghĩa. Nghĩa gốc: nghĩa có trước. Nghĩa chuyển: nghĩa mới, được chuyển ra từ nghĩa gốc.', `Nghĩ xem nghĩa đầu tiên, quen thuộc nhất của “${it[0]}” là gì.`, 'Câu nào dùng từ đúng với nghĩa đầu tiên ấy thì từ mang nghĩa gốc.']; o.why = {}; it[2].forEach((w) => { o.why[w] = 'Ở câu này từ được dùng theo nghĩa chuyển, chuyển ra từ nghĩa gốc.'; }); return o; }],
      verify: checkRight },
    { id: 'y5d', name: 'Đại từ thay cho gì', req: ['k2'],
      gens: [() => { const it = pick(DT5); const o = mc(`“${it[0]}” Từ “${it[1]}” thay cho:`, it[2], it[3], { explain: `“${it[1]}” thay cho “${it[2]}”, giúp câu văn không lặp từ.`, p: { right: it[2] } });
        o.hints = ['Đại từ dùng để thay thế, tránh lặp lại từ ngữ đã nói ở câu trước.', `Thay ngược lại: đặt từng đáp án vào chỗ “${it[1]}” rồi đọc lại xem câu có đúng ý không.`, 'Đại từ “vậy, thế” thường thay cho cả một việc, không chỉ một người hay vật.']; o.why = {}; return o; }],
      verify: checkRight },
    { id: 'y5e', name: 'Chọn cặp kết từ', req: ['k8'],
      gens: [() => { const it = pick(KT5); const o = mc(`Chọn cặp kết từ điền vào chỗ trống: “${it[0]}”`, it[1], it[2], { explain: `Dùng “${it[1]}”: hai vế có quan hệ ${({ 'vì': 'nguyên nhân – kết quả', 'nhờ': 'nguyên nhân – kết quả (điều tốt)', 'tuy': 'trái ngược', 'nếu': 'điều kiện – kết quả', 'không': 'tăng tiến' })[it[1].split(' ')[0].toLowerCase()]}.`, p: { right: it[1] } });
        o.hints = ['Xem quan hệ giữa hai vế: nguyên nhân – kết quả, điều kiện – kết quả, trái ngược, hay tăng tiến?', 'Vì/Nhờ … nên/mà: nguyên nhân – kết quả. Nếu … thì: điều kiện. Tuy … nhưng: trái ngược. Không những … mà còn: thêm ý.', 'Đọc to câu với từng cặp, chọn cặp làm câu hợp lí.']; o.why = {}; it[2].forEach((w) => { o.why[w] = `Cặp “${w}” không đúng quan hệ giữa hai vế câu này.`; }); return o; }],
      verify: checkRight },
    { id: 'y5f', name: 'Nghĩa của từ có “vô”, “bất”', req: ['k1', 'k3'],
      gens: [() => { const it = pick(HV5); const o = mc(`Từ “${it[0]}” có nghĩa là:`, it[1], it[2], { explain: it[3] || `“${it[0].split(' ')[0]}” nghĩa là không. “${it[0]}”: ${it[1]}.`, p: { right: it[1] } });
        o.hints = ['“vô”, “bất” là tiếng Hán Việt, có nghĩa là “không”.', `Tách từ: “${it[0].split(' ')[0]}” + “${it[0].split(' ')[1]}”. Tiếng sau nghĩa là gì?`, `Ghép: không + nghĩa tiếng sau.`]; o.why = {}; it[2].forEach((w) => { o.why[w] = '“vô, bất” nghĩa là “không”, em ghép lại thử nhé.'; }); return o; }],
      verify: checkRight },
    readingType('y5g', 'Đọc hiểu: thông điệp và vận dụng', ['k11', 'k12'], DOC5)
  ];

  /* ============================== DẠNG BỔ SUNG (2026-12-28) ==============================
     Các bài học kì 1 còn thiếu theo báo cáo rà soát và dạng câu hay gặp trong đề cuối kì.
     Kho: [đề, đúng, [sai…], giải thích] */
  const more = (L, id, name, req, BANK, hints, keep) => L.push({ id, name, req, bank: BANK,
    gens: [() => { const it = pick(BANK); const o = mc(it[0], it[1], it[2], Object.assign({ explain: it[3], p: { right: it[1] } }, keep ? { keepOrder: keep } : {})); o.hints = hints; o.why = {}; if (L !== L1) o.noPic = true; return o; }],
    verify: (q) => checkRight(q) && q.options.length >= 3 });
  /* Từ khác nhóm: [tên nhóm, [từ cùng nhóm…], [từ lạc, vì sao]] */
  const oddTV = (L, id, name, req, BANK, hints) => L.push({ id, name, req, bank: BANK,
    gens: [(lv) => { const [ten, cung, lac] = pick(BANK), [w, vs] = pick(lac), as = shuffle(cung).slice(0, 3);
      const o = mc('Từ nào không cùng nhóm với các từ còn lại?', w, as, { explain: `${as.join(', ')} đều là ${ten}; “${w}” ${vs}.`, p: { right: w, as, ten }, noPic: true });
      o.hints = hints; o.why = {}; as.forEach((x) => { o.why[x] = `“${x}” là ${ten}, giống hai từ khác.`; }); return o; }],
    verify: (q) => { const b = BANK.find((x) => x[0] === q.p.ten); return checkRight(q) && q.options.length === 4 && !b[1].includes(q.p.right) && q.p.as.every((x) => b[1].includes(x)); } });

  /* ----- Lớp 1 ----- */
  const DCH = ['dấu chấm (.)', 'dấu chấm hỏi (?)', 'dấu phẩy (,)'];
  more(L1, 'y1g', 'Dấu chấm hay dấu chấm hỏi', ['b8', 'b9'], [
    ['Bạn tên là gì', 1], ['Nhà bạn ở đâu', 1], ['Ai đưa em đi học', 1], ['Vì sao bé khóc', 1], ['Con gì kêu meo meo', 1], ['Mấy giờ lớp em tan học', 1], ['Bạn có thích vẽ không', 1],
    ['Em tên là Hà', 0], ['Nhà em có vườn rau', 0], ['Bố đưa em đi học', 0], ['Mèo con nằm trên ghế', 0], ['Lớp em có hai mươi bạn', 0], ['Bà kể chuyện cho bé nghe', 0]
  ].map(([s, k]) => [`Điền dấu gì vào cuối câu: “${s} …”`, DCH[k], DCH.filter((_, i) => i !== k), k ? 'Câu này dùng để hỏi, cuối câu đặt dấu chấm hỏi.' : 'Câu này kể một việc, cuối câu đặt dấu chấm.']),
  ['Đọc to câu lên. Câu đó hỏi hay kể?', 'Câu hỏi thường có: ai, gì, đâu, mấy, vì sao, có … không.', 'Câu hỏi thì dùng dấu chấm hỏi, câu kể thì dùng dấu chấm. Dấu phẩy không đứng cuối câu.'], DCH);
  const HOA1 = [['Bé Lan đi học', 'Lan'], ['Bạn Minh đá bóng', 'Minh'], ['Chị Hoa tưới cây', 'Hoa'], ['Cô Mai dạy em hát', 'Mai'], ['Em Tú vẽ con cá', 'Tú'], ['Bà cho bé Na quả cam', 'Na'], ['Chú Nam lái xe', 'Nam']];
  more(L1, 'y1h', 'Viết hoa đầu câu và tên riêng', ['b8', 'b9'], HOA1.map(([s, n]) => { const low = (x) => x[0].toLowerCase() + x.slice(1);
    return ['Câu nào viết hoa đúng?', s + '.', [low(s) + '.', s.replace(n, low(n)) + '.', low(s).replace(n, low(n)) + '.'], `Viết hoa chữ đầu câu và tên riêng “${n}”.`]; }),
  ['Chữ đầu tiên của câu phải viết hoa.', 'Tên của người cũng phải viết hoa.', 'Câu đúng phải có đủ cả hai: đầu câu viết hoa và tên người viết hoa.']);

  /* ----- Lớp 2 ----- */
  more(L2, 'y2g', 'Đáp lời mời, lời đề nghị, lời chia tay', ['t15'], [
    ['Bạn mời: “Chiều nay cậu sang nhà tớ chơi nhé!” Em bận học đàn. Em đáp thế nào cho lịch sự?', 'Cảm ơn cậu, chiều nay tớ bận học đàn, hẹn cậu hôm khác nhé!', ['Không đi đâu!', 'Cậu rủ người khác đi!'], 'Từ chối lịch sự: cảm ơn, nói lí do và hẹn dịp khác.'],
    ['Bạn nhờ: “Cậu cho tớ mượn cục tẩy nhé!” Em đồng ý. Em đáp thế nào?', 'Ừ, cậu cứ dùng đi!', ['Sao cậu không tự mua?', 'Tớ cảm ơn cậu!'], 'Đồng ý thì đáp vui vẻ, sẵn lòng. Người mượn mới là người nói cảm ơn.'],
    ['Bà về quê, bà nói: “Bà về nhé, cháu ở lại ngoan!” Em đáp thế nào?', 'Dạ, cháu chào bà ạ! Bà đi đường cẩn thận nhé!', ['Bà về đi!', 'Cháu chúc mừng bà ạ!'], 'Chia tay người lớn: chào có dạ, ạ và dặn dò.'],
    ['Cô giáo nói: “Em giúp cô phát vở cho các bạn nhé!” Em đáp thế nào?', 'Vâng ạ, em làm ngay ạ!', ['Để bạn khác làm!', 'Em xin lỗi cô ạ!'], 'Nhận lời người lớn nhờ: có vâng, ạ.'],
    ['Bạn chuyển trường nói: “Tạm biệt cậu, tớ sẽ nhớ cậu lắm!” Em đáp thế nào?', 'Tạm biệt cậu, nhớ viết thư cho tớ nhé!', ['Cậu đi thì kệ cậu!', 'Chúc mừng sinh nhật cậu!'], 'Đáp lời chia tay: chào tạm biệt và nói điều mình mong.'],
    ['Bạn mời: “Cậu ăn bánh với tớ nhé!” Em muốn ăn. Em đáp thế nào?', 'Tớ cảm ơn cậu nhé!', ['Sao bánh bé thế?', 'Tớ xin lỗi cậu!'], 'Nhận lời mời thì cảm ơn bạn.'],
    ['Em đi học về muộn nên mẹ lo. Em nói với mẹ thế nào?', 'Con xin lỗi mẹ, lần sau con sẽ về đúng giờ ạ!', ['Con về rồi đây thôi!', 'Con cảm ơn mẹ ạ!'], 'Làm người khác lo thì xin lỗi và hứa sửa.']
  ], ['Đọc kĩ: ai nói với em, và em đồng ý hay không?', 'Lời đáp lịch sự có cảm ơn, xin lỗi, hoặc dạ, vâng, ạ với người lớn.', 'Loại lời cộc lốc và lời không hợp với tình huống.']);
  const PHAY = [['Lan', ' Hoa và Mai đang nhảy dây.'], ['Em thích đọc sách', ' vẽ tranh.'], ['Mẹ mua cam', ' táo và chuối.'], ['Bạn Nam chăm chỉ', ' ngoan ngoãn.'], ['Trong vườn có hoa hồng', ' hoa cúc.'], ['Bút', ' thước và vở nằm trên bàn.'], ['Bố quét sân', ' tưới cây.']];
  more(L2, 'y2h', 'Đặt dấu phẩy đúng chỗ', ['t4'], PHAY.map(([a, b]) => { const wa = a.split(' '), wb = b.trim().split(' ');
    const right = `${a},${b}`, w1 = `${a} ${wb[0]}, ${wb.slice(1).join(' ')}`, w2 = wa.length > 1 ? `${wa[0]}, ${wa.slice(1).join(' ')}${b}` : `${a} ${wb.slice(0, 2).join(' ')}, ${wb.slice(2).join(' ')}`;
    return ['Câu nào đặt dấu phẩy đúng chỗ?', right, [w1, w2], `Dấu phẩy ngăn cách các từ ngữ cùng loại đứng cạnh nhau: ${right}`]; }),
  ['Tìm các từ ngữ cùng loại đứng cạnh nhau: cùng chỉ vật, cùng chỉ việc làm hoặc cùng chỉ đặc điểm.', 'Đọc to, nghỉ hơi ở chỗ có dấu phẩy, xem câu có bị ngắt vụn không.', 'Dấu phẩy phải đứng giữa hai từ ngữ cùng loại.']);
  oddTV(L2, 'y2i', 'Tìm từ khác nhóm', ['t2', 't9'], [
    ['từ chỉ đồ dùng học tập', ['bút chì', 'thước kẻ', 'cục tẩy', 'quyển vở'], [['cái chảo', 'là đồ dùng nấu ăn'], ['cái chổi', 'là đồ dùng quét nhà']]],
    ['từ chỉ hoạt động', ['chạy', 'nhảy', 'viết', 'đọc'], [['cao', 'chỉ đặc điểm'], ['bàn ghế', 'chỉ đồ vật']]],
    ['từ chỉ đặc điểm', ['xinh xắn', 'chăm chỉ', 'cao lớn', 'hiền lành'], [['nấu cơm', 'chỉ hoạt động'], ['cô giáo', 'chỉ người']]],
    ['từ chỉ người trong gia đình', ['ông', 'bà', 'bố', 'mẹ'], [['bác sĩ', 'chỉ người làm một nghề'], ['bạn cùng lớp', 'chỉ người ở trường']]],
    ['từ chỉ đồ chơi', ['búp bê', 'con quay', 'chong chóng', 'đèn ông sao'], [['cái nồi', 'là đồ dùng nấu ăn'], ['cái tủ', 'là đồ dùng trong nhà']]],
    ['từ chỉ tình cảm', ['yêu thương', 'quý mến', 'kính trọng', 'thương nhớ'], [['quét dọn', 'chỉ việc nhà'], ['chạy nhảy', 'chỉ hoạt động vui chơi']]]
  ], ['Xem mỗi từ chỉ gì: người, vật, hoạt động hay đặc điểm.', 'Tìm ba từ chỉ cùng một loại.', 'Từ còn lại là từ khác nhóm.']);

  /* ----- Lớp 3 ----- */
  more(L3, 'y3g', 'Chuyển câu kể thành câu cảm, câu khiến, câu hỏi', ['e3'], [
    ['Bầu trời đêm nay đẹp.', 'Ôi, bầu trời đêm nay đẹp quá!'], ['Bông hoa này thơm.', 'Bông hoa này thơm quá!'], ['Con đường này dài.', 'Con đường này dài thật!'], ['Bức tranh của em rực rỡ.', 'Chà, bức tranh của em rực rỡ quá!']
  ].map(([s, r]) => { const b = s.slice(0, -1); return [`Chuyển câu kể “${s}” thành câu cảm.`, r, [`${b} không?`, `${b} lắm.`], 'Câu cảm bộc lộ cảm xúc, thường có ôi, chà, quá, thật và kết thúc bằng dấu chấm than.']; }).concat([
    ['Nam đọc sách.', 'Nam hãy đọc sách đi!'], ['Các em xếp hàng.', 'Các em hãy xếp hàng nào!'], ['Lan mở cửa sổ.', 'Lan mở cửa sổ giúp tớ nhé!'], ['Cả lớp trật tự.', 'Cả lớp trật tự nào!']
  ].map(([s, r]) => { const b = s.slice(0, -1); return [`Chuyển câu kể “${s}” thành câu khiến.`, r, [`${b} chưa?`, `${b} rồi.`], 'Câu khiến nêu yêu cầu, đề nghị, thường có hãy, đi, nào, nhé và kết thúc bằng dấu chấm than.']; }), [
    ['Mẹ đi chợ.', 'Mẹ đi chợ chưa?', 'Mẹ đi chợ rồi.', 'Mẹ hãy đi chợ đi!'], ['Hà thích học vẽ.', 'Hà có thích học vẽ không?', 'Hà thích học vẽ lắm.', 'Hà hãy học vẽ đi!'], ['Đàn chim bay về tổ.', 'Đàn chim bay về tổ chưa?', 'Đàn chim đang bay về tổ.', 'Đàn chim bay đẹp quá!']
  ].map(([s, r, a, b]) => [`Chuyển câu kể “${s}” thành câu hỏi.`, r, [a, b], 'Câu hỏi có từ để hỏi như chưa, không, à và kết thúc bằng dấu chấm hỏi.'])),
  ['Câu cảm: bộc lộ cảm xúc. Câu khiến: yêu cầu, đề nghị. Câu hỏi: để hỏi.', 'Tìm từ đặc biệt: quá, ôi (cảm); hãy, đi, nhé (khiến); không, chưa (hỏi).', 'Kiểm tra cả dấu cuối câu.']);
  const CD3 = ['Báo hiệu phần liệt kê', 'Báo hiệu lời nói của nhân vật', 'Kết thúc câu hỏi'];
  more(L3, 'y3h', 'Dấu hai chấm dùng để làm gì', ['e4'], [
    ['Trong cặp em có: sách, vở, bút và thước.', 0], ['Vườn nhà bà trồng nhiều cây: cam, bưởi, chanh.', 0], ['Lớp em chuẩn bị ba tiết mục: hát, múa, kể chuyện.', 0], ['Chợ quê bán đủ thứ: rau, cá, bánh, trái cây.', 0],
    ['Mẹ dặn: “Con nhớ mang áo mưa nhé!”', 1], ['Thỏ con reo lên: “Mẹ đã về!”', 1], ['Cô giáo hỏi: “Hôm nay ai trực nhật?”', 1], ['Bà cười, bảo em: “Cháu của bà ngoan lắm.”', 1]
  ].map(([s, k]) => [`Dấu hai chấm trong câu sau dùng để làm gì? ${s}`, CD3[k], CD3.filter((_, i) => i !== k), k ? 'Sau dấu hai chấm là lời nói của nhân vật, đặt trong ngoặc kép.' : 'Sau dấu hai chấm là các sự vật, sự việc được kể ra lần lượt: phần liệt kê.']),
  ['Đọc phần đứng SAU dấu hai chấm.', 'Đó là lời của ai nói, hay là nhiều thứ được kể ra?', 'Có dấu ngoặc kép là lời nói; có nhiều thứ cách nhau bằng dấu phẩy là liệt kê.'], CD3);
  oddTV(L3, 'y3i', 'Tìm từ khác nhóm', ['e1', 'e7'], [
    ['từ chỉ người trong trường học', ['thầy giáo', 'cô giáo', 'học sinh', 'cô thủ thư'], [['thợ xây', 'chỉ người làm việc ở công trường'], ['ngư dân', 'chỉ người đánh cá']]],
    ['từ chỉ hoạt động', ['trò chuyện', 'leo núi', 'khám phá', 'cắm trại'], [['thú vị', 'chỉ đặc điểm'], ['chiếc lều', 'chỉ sự vật']]],
    ['từ chỉ đặc điểm', ['rộng rãi', 'ấm áp', 'gọn gàng', 'sạch sẽ'], [['quét dọn', 'chỉ hoạt động'], ['căn nhà', 'chỉ sự vật']]],
    ['từ chỉ đồ dùng trong nhà', ['tủ lạnh', 'nồi cơm', 'cái quạt', 'bộ ấm chén'], [['cây cầu', 'là công trình ở ngoài đường'], ['dòng suối', 'là cảnh thiên nhiên']]],
    ['từ chỉ nghề nghiệp', ['bác sĩ', 'thợ may', 'nông dân', 'lính cứu hoả'], [['hàng xóm', 'chỉ người sống gần nhà'], ['em gái', 'chỉ người trong gia đình']]],
    ['từ chỉ âm thanh', ['rì rào', 'ríu rít', 'róc rách', 'ào ào'], [['lung linh', 'tả hình ảnh, ánh sáng'], ['cao vút', 'tả hình dáng']]]
  ], ['Xem mỗi từ chỉ gì: sự vật, hoạt động hay đặc điểm.', 'Gọi tên nhóm của ba từ giống nhau.', 'Từ không nằm trong nhóm đó là đáp án.']);

  /* ----- Lớp 4 ----- */
  const GN = ['Đánh dấu lời nói trực tiếp', 'Đánh dấu các ý liệt kê', 'Nối các từ ngữ trong một liên danh'];
  more(L4, 'y4g', 'Công dụng của dấu gạch ngang', ['h7'], [
    ['Minh chạy ào vào nhà, gọi to: – Mẹ ơi, con được điểm mười!', 0], ['Ông xoa đầu cháu: – Cháu giỏi lắm!', 0], ['Thấy tôi loay hoay, chị hỏi: – Em cần chị giúp không?', 0], ['Cậu bé lễ phép: – Cháu cảm ơn bác ạ!', 0],
    ['Khi đi bơi, em cần nhớ: – Khởi động kĩ. – Không bơi một mình. – Lên bờ khi thấy mệt.', 1], ['Đồ dùng cần mang: – Mũ. – Bình nước. – Áo mưa.', 1], ['Việc của tổ Một: – Lau bảng. – Quét lớp. – Tưới cây.', 1],
    ['Tàu Hà Nội – Hải Phòng khởi hành lúc 6 giờ.', 2], ['Tuyến xe Huế – Đà Nẵng rất đông khách.', 2], ['Chuyến bay Cần Thơ – Hà Nội hạ cánh đúng giờ.', 2]
  ].map(([s, k]) => [`Dấu gạch ngang trong đoạn sau dùng để làm gì? ${s}`, GN[k], GN.filter((_, i) => i !== k), ['Sau dấu gạch ngang là lời nói của nhân vật.', 'Mỗi dấu gạch ngang mở đầu một ý được liệt kê.', 'Dấu gạch ngang nối hai địa danh trong tên một tuyến đường.'][k]]),
  ['Dấu gạch ngang đứng ở đâu: đầu lời nói, đầu mỗi ý, hay giữa hai tên?', 'Đứng giữa hai tên thì là nối; đứng đầu nhiều ý thì là liệt kê.', 'Phần sau dấu gạch ngang có phải lời ai đó nói ra không?'], GN);
  oddTV(L4, 'y4h', 'Tìm từ khác loại', ['h1', 'h4'], [
    ['danh từ chung', ['dòng sông', 'ngọn núi', 'thành phố', 'học sinh'], [['Cửu Long', 'là danh từ riêng'], ['chảy xiết', 'không phải danh từ']]],
    ['danh từ riêng', ['Hà Nội', 'Trần Hưng Đạo', 'Hồng Hà', 'Phú Quốc'], [['thủ đô', 'là danh từ chung'], ['hòn đảo', 'là danh từ chung']]],
    ['động từ', ['suy nghĩ', 'chế tạo', 'bay lượn', 'quan sát'], [['nhà phát minh', 'là danh từ'], ['thông minh', 'là tính từ']]],
    ['tính từ', ['xanh mướt', 'tí hon', 'dũng cảm', 'mát rượi'], [['bay nhảy', 'là động từ'], ['cánh đồng', 'là danh từ']]],
    ['danh từ chỉ thời gian', ['buổi sáng', 'mùa hè', 'tháng Năm', 'hoàng hôn'], [['cơn mưa', 'là danh từ chỉ hiện tượng tự nhiên'], ['cái bàn', 'là danh từ chỉ vật']]],
    ['danh từ chỉ hiện tượng tự nhiên', ['sấm', 'gió', 'bão', 'sương mù'], [['bác sĩ', 'là danh từ chỉ người'], ['buổi trưa', 'là danh từ chỉ thời gian']]]
  ], ['Xác định từ loại từng từ: danh từ, động từ hay tính từ.', 'Nếu đều là danh từ, xem đó là danh từ chung hay riêng, chỉ người, vật hay thời gian.', 'Ba từ cùng loại, từ còn lại là đáp án.']);
  const KB = ['Kết bài mở rộng', 'Kết bài không mở rộng'];
  L4.push({ id: 'y4i', name: 'Kết bài mở rộng hay không mở rộng', req: ['h9'], gens: [() => {
    const M = [['Từ câu chuyện của Rùa, em hiểu rằng kiên trì thì việc khó cũng làm được. Em sẽ chăm luyện chữ mỗi ngày.', 'Thế là Rùa về đích trước Thỏ.', 'cuộc thi chạy của Rùa và Thỏ'], ['Câu chuyện nhắc em biết chia sẻ với bạn bè. Giá như ai cũng làm như hai anh em thì cuộc sống sẽ ấm áp biết bao.', 'Hai anh em ôm nhau mừng rỡ, cùng gánh lúa về nhà.', 'hai anh em nhường lúa cho nhau'],
      ['Em rất khâm phục cậu bé. Câu chuyện giúp em tự tin nói lên ước mơ của mình.', 'Cuối cùng, cậu bé đã làm được chiếc diều bay cao.', 'cậu bé làm diều'], ['Đọc xong, em tự nhủ phải trung thực như bạn nhỏ, vì trung thực đem lại niềm tin cho mọi người.', 'Bạn nhỏ trả lại chiếc ví rồi vui vẻ về nhà.', 'bạn nhỏ trả lại chiếc ví']];
    const it = pick(M), ask2 = Math.random() < 0.5;
    const start = `Hôm nay, em xin kể câu chuyện về ${it[2]}.`;
    const right = ask2 ? it[0] : it[1], o = mc(`Đoạn nào là ${KB[ask2 ? 0 : 1].toLowerCase()} cho bài văn kể chuyện về ${it[2]}?`, right, [ask2 ? it[1] : it[0], start], { explain: 'Kết bài không mở rộng chỉ nêu kết thúc câu chuyện. Kết bài mở rộng nêu thêm suy nghĩ, cảm xúc, bài học hoặc liên hệ bản thân.', p: { right } });
    o.hints = ['Kết bài nằm ở cuối, không phải lời mở đầu câu chuyện.', 'Mở rộng: có thêm suy nghĩ, bài học, liên hệ. Không mở rộng: chỉ kể việc kết thúc ra sao.', 'Tìm các từ như em hiểu rằng, em sẽ, câu chuyện nhắc em.']; o.why = { [start]: 'Đây là lời mở bài, chưa phải kết bài.' }; return o; }],
    verify: (q) => checkRight(q) && q.options.length === 3 });

  /* ----- Lớp 5 ----- */
  const NN = ['Lu-i Pa-xtơ', 'Tô-mát Ê-đi-xơn', 'Vích-to Huy-gô', 'An-phrét Nô-ben', 'Ma-ri Quy-ri', 'Lốt An-giơ-lét', 'Mát-xcơ-va', 'Tô-ki-ô', 'Bra-xin', 'I-ta-li-a'];
  L5.push({ id: 'y5h', name: 'Viết tên người, tên địa lí nước ngoài', req: ['k14'], gens: [() => {
    const right = pick(NN), up = right.replace(/-(\p{Ll})/gu, (_, c) => '-' + c.toUpperCase()), wr = [up, right.replace(/-/g, ' '), right.toLowerCase()];
    const o = mc('Tên nước ngoài nào được viết đúng?', right, wr, { explain: `Viết hoa chữ cái đầu mỗi bộ phận của tên; giữa các tiếng trong một bộ phận có dấu gạch nối: ${right}.`, p: { right } });
    o.hints = ['Viết hoa chữ cái đầu của mỗi bộ phận tạo thành tên.', 'Các tiếng trong cùng một bộ phận nối với nhau bằng dấu gạch nối.', 'Sau dấu gạch nối thì không viết hoa.'];
    o.why = { [wr[0]]: 'Chỉ viết hoa chữ đầu của mỗi bộ phận, không viết hoa sau dấu gạch nối.', [wr[1]]: 'Thiếu dấu gạch nối giữa các tiếng trong một bộ phận.', [wr[2]]: 'Tên riêng phải viết hoa.' }; return o; }],
    verify: (q) => checkRight(q) && q.options.length === 4 && NN.includes(optVal(q)) });
  more(L5, 'y5i', 'Điệp từ, điệp ngữ', ['k7'], [
    ['Sóng gọi thuyền ra khơi, sóng ru thuyền ngủ, sóng đưa thuyền về bến.', 'sóng', ['bến', 'khơi', 'ngủ'], 'nhấn mạnh sự gắn bó của sóng với thuyền'], ['Em yêu góc sân, em yêu hàng cau, em yêu tiếng gà mỗi sáng.', 'em yêu', ['góc sân', 'hàng cau', 'mỗi sáng'], 'nhấn mạnh tình yêu của bạn nhỏ với quê nhà'],
    ['Còn hạt giống là còn mùa vàng, còn bàn tay là còn hi vọng.', 'còn', ['mùa vàng', 'bàn tay', 'hi vọng'], 'nhấn mạnh niềm tin vào ngày mai'], ['Mưa trên mái lá, mưa trên sân gạch, mưa trên những luống rau xanh.', 'mưa trên', ['mái lá', 'sân gạch', 'rau xanh'], 'gợi tả mưa rơi khắp mọi nơi'],
    ['Mẹ dậy sớm nhóm bếp, mẹ dậy sớm giặt áo, mẹ dậy sớm cho kịp chợ phiên.', 'mẹ dậy sớm', ['nhóm bếp', 'giặt áo', 'chợ phiên'], 'nhấn mạnh sự tần tảo của mẹ'], ['Đâu cũng thấy hoa, đâu cũng thấy cờ, đâu cũng thấy những nụ cười.', 'đâu cũng thấy', ['hoa', 'cờ', 'nụ cười'], 'nhấn mạnh không khí vui tươi ở khắp nơi']
  ].flatMap(([s, r, w, td]) => [[`Từ ngữ nào được lặp lại để tạo điệp từ, điệp ngữ trong câu: “${s}”`, r, w, `“${r}” được lặp lại nhiều lần, ${td}.`],
    [`Trong câu “${s}”, việc lặp lại “${r}” có tác dụng gì?`, td[0].toUpperCase() + td.slice(1), ['Giúp câu văn ngắn gọn hơn', 'So sánh hai sự vật với nhau'], `Lặp lại “${r}” để ${td}.`]]),
  ['Điệp từ, điệp ngữ là từ ngữ được lặp lại có chủ ý.', 'Đếm xem từ ngữ nào xuất hiện nhiều lần trong câu.', 'Lặp lại thường để nhấn mạnh, gợi tả hoặc tạo nhịp điệu.']);
  more(L5, 'y5j', 'Câu nào dùng kết từ đúng', ['k8'], [
    ['Tuy trời mưa to nhưng các bạn vẫn đến lớp đúng giờ.', ['Vì trời mưa to nhưng các bạn vẫn đến lớp đúng giờ.', 'Tuy trời mưa to nên các bạn vẫn đến lớp đúng giờ.'], 'Hai vế trái ngược nhau: tuy … nhưng.'],
    ['Vì chăm luyện tập nên đội bóng lớp em đã thắng.', ['Tuy chăm luyện tập nên đội bóng lớp em đã thắng.', 'Vì chăm luyện tập nhưng đội bóng lớp em đã thắng.'], 'Vế đầu là nguyên nhân, vế sau là kết quả: vì … nên.'],
    ['Nếu ngày mai nắng đẹp thì lớp em sẽ đi cắm trại.', ['Tuy ngày mai nắng đẹp thì lớp em sẽ đi cắm trại.', 'Nếu ngày mai nắng đẹp nhưng lớp em sẽ đi cắm trại.'], 'Vế đầu là điều kiện, vế sau là kết quả: nếu … thì.'],
    ['Lan không những học giỏi mà còn hát hay.', ['Lan không những học giỏi nên còn hát hay.', 'Lan vì học giỏi mà còn hát hay.'], 'Vế sau bổ sung thêm cho vế trước: không những … mà còn.'],
    ['Quyển sách của Nam nằm trên giá.', ['Quyển sách nhưng Nam nằm trên giá.', 'Quyển sách nếu Nam nằm trên giá.'], '“của” chỉ quan hệ sở hữu.'],
    ['Bé Na nhỏ tuổi nhưng rất dũng cảm.', ['Bé Na nhỏ tuổi của rất dũng cảm.', 'Bé Na nhỏ tuổi nếu rất dũng cảm.'], '“nhưng” nối hai ý trái ngược.']
  ].map(([r, w, e]) => ['Câu nào dùng kết từ đúng?', r, w, e]), ['Xem hai phần của câu có quan hệ gì: nguyên nhân, điều kiện, trái ngược hay thêm vào?', 'Nhớ các cặp: vì … nên; nếu … thì; tuy … nhưng; không những … mà còn.', 'Đọc cả câu, kiểm tra cả hai kết từ có đi đúng cặp không.']);

  const LIST = { 1: L1, 2: L2, 3: L3, 4: L4, 5: L5 };
  Object.values(LIST).forEach((arr) => arr.forEach((t) => { t.chu = 'Thử thách của Mít'; t.sgk = 'Bài nâng cao'; t.challenge = true; }));
  g.THUTHACH_TV = LIST;
})(window);
