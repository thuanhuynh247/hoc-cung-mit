/* Ngân hàng sinh đề Tiếng Việt 2, học kì 1 – bám theo mục lục SGK Tiếng Việt 2 tập một (Kết nối tri thức với cuộc sống).
   Bài đọc hiểu là văn bản tự soạn theo chủ điểm của sách (không chép nguyên văn SGK). */
(function (g) {
  const { pick, shuffle, sample, mc, esc } = g.U;

  const ALPHABET = ['a', 'ă', 'â', 'b', 'c', 'd', 'đ', 'e', 'ê', 'g', 'h', 'i', 'k', 'l', 'm', 'n', 'o', 'ô', 'ơ', 'p', 'q', 'r', 's', 't', 'u', 'ư', 'v', 'x', 'y'];
  const FIRST_NAMES = { a: 'An', ă: 'Ăng', â: 'Ân', b: 'Bình', c: 'Cúc', d: 'Dung', đ: 'Đức', e: 'Em', ê: 'Ếch', g: 'Giang', h: 'Hùng', i: 'Inh', k: 'Khánh', l: 'Lan', m: 'Minh', n: 'Nga', o: 'Oanh', ô: 'Ông', ơ: 'Ơn', p: 'Phúc', q: 'Quân', r: 'Rạng', s: 'Sơn', t: 'Tú', u: 'Uyên', ư: 'Ưng', v: 'Vy', x: 'Xuân', y: 'Yến' };
  const NAME_KEYS = ['a', 'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 's', 't', 'u', 'v', 'x', 'y'];

  const WORDS = {
    'sự vật': ['cái bàn', 'cặp sách', 'bút chì', 'cô giáo', 'học sinh', 'con mèo', 'cây bàng', 'quả bóng', 'sân trường', 'bông hoa', 'quyển vở', 'con gà', 'mặt trời', 'búp bê', 'thước kẻ', 'xe đạp', 'ngôi nhà', 'cái trống', 'ông nội', 'dòng sông'],
    'hoạt động': ['chạy', 'nhảy dây', 'đọc sách', 'viết bài', 'hát', 'múa', 'quét nhà', 'tưới cây', 'đá bóng', 'nấu cơm', 'học bài', 'bơi', 'vẽ tranh', 'rửa bát', 'đi học', 'kể chuyện', 'gấp quần áo', 'xếp hàng', 'thả diều', 'lau bàn'],
    'đặc điểm': ['đỏ thắm', 'xanh biếc', 'cao lớn', 'thấp bé', 'chăm chỉ', 'ngoan ngoãn', 'hiền lành', 'xinh xắn', 'nhanh nhẹn', 'tròn xoe', 'vàng óng', 'mềm mại', 'thơm ngát', 'ngọt lịm', 'dũng cảm', 'thông minh', 'vui vẻ', 'trắng muốt', 'sạch sẽ', 'rộng rãi']
  };

  const SENTENCES = {
    'Câu giới thiệu (Ai là gì?)': ['Em là học sinh lớp 2.', 'Bố em là bác sĩ.', 'Đây là cô giáo chủ nhiệm của em.', 'Mai là bạn thân của em.', 'Mẹ em là giáo viên.', 'Bút chì là đồ dùng học tập.', 'Chú Tư là bác nông dân.'],
    'Câu nêu hoạt động (Ai làm gì?)': ['Bạn Nam đang đá bóng.', 'Bà tưới cây trong vườn.', 'Chúng em xếp hàng vào lớp.', 'Mẹ nấu cơm cho cả nhà.', 'Chú chim hót trên cành cây.', 'Em quét nhà giúp mẹ.', 'Các bạn nhảy dây trong giờ ra chơi.'],
    'Câu nêu đặc điểm (Ai thế nào?)': ['Mái tóc của bà bạc trắng.', 'Bông hoa hồng rất thơm.', 'Chú mèo con trắng muốt.', 'Bạn Lan rất chăm chỉ.', 'Sân trường rộng và sạch.', 'Quả cam chín vàng.', 'Đôi mắt em bé tròn xoe.']
  };

  /* Câu có đánh dấu từ: hd = hoạt động, dd = đặc điểm, sv = sự vật */
  const TAGGED = [
    { s: 'Bé quét nhà giúp mẹ.', hd: 'quét', sv: 'nhà', other: ['Bé', 'mẹ', 'giúp'] },
    { s: 'Bà tưới cây trong vườn.', hd: 'tưới', sv: 'cây', other: ['Bà', 'vườn', 'trong'] },
    { s: 'Anh Hai thả diều trên đê.', hd: 'thả', sv: 'diều', other: ['Anh Hai', 'đê', 'trên'] },
    { s: 'Cô giáo giảng bài rất hay.', hd: 'giảng', sv: 'bài', other: ['Cô giáo', 'hay', 'rất'] },
    { s: 'Bông hoa cúc vàng tươi.', dd: 'vàng tươi', sv: 'hoa cúc', other: ['Bông', 'hoa cúc'] },
    { s: 'Chú mèo nhà em rất lười.', dd: 'lười', sv: 'mèo', other: ['Chú', 'nhà', 'em'] },
    { s: 'Bạn Hà rất chăm chỉ.', dd: 'chăm chỉ', sv: 'Hà', other: ['Bạn', 'rất', 'Hà'] },
    { s: 'Mẹ đọc truyện cho em nghe.', hd: 'đọc', sv: 'truyện', other: ['Mẹ', 'em', 'cho'] }
  ];

  /* Chính tả âm đầu: [từ có chỗ trống, đáp án, các lựa chọn] */
  const SPELL_START = [
    ['con _iến', 'k', ['c', 'k']], ['cái _éo', 'k', ['c', 'k']], ['thước _ẻ', 'k', ['c', 'k']], ['_ể chuyện', 'k', ['c', 'k']], ['_ính mắt', 'k', ['c', 'k']], ['que _em', 'k', ['c', 'k']],
    ['con _á', 'c', ['c', 'k']], ['quả _am', 'c', ['c', 'k']], ['_ặp sách', 'c', ['c', 'k']], ['con _ò', 'c', ['c', 'k']], ['_ô giáo', 'c', ['c', 'k']], ['_ửa sổ', 'c', ['c', 'k']],
    ['_ế đá', 'gh', ['g', 'gh']], ['_i nhớ', 'gh', ['g', 'gh']], ['_é thăm', 'gh', ['g', 'gh']], ['con _ẹ', 'gh', ['g', 'gh']],
    ['con _à', 'g', ['g', 'gh']], ['_ấu bông', 'g', ['g', 'gh']], ['_ọi bạn', 'g', ['g', 'gh']], ['_ạo nếp', 'g', ['g', 'gh']],
    ['_ỉ hè', 'ngh', ['ng', 'ngh']], ['lắng _e', 'ngh', ['ng', 'ngh']], ['_ệ sĩ', 'ngh', ['ng', 'ngh']], ['suy _ĩ', 'ngh', ['ng', 'ngh']],
    ['_ôi nhà', 'ng', ['ng', 'ngh']], ['_ày mai', 'ng', ['ng', 'ngh']], ['_ủ trưa', 'ng', ['ng', 'ngh']], ['_ón tay', 'ng', ['ng', 'ngh']],
    ['_ường học', 'tr', ['ch', 'tr']], ['_ăng sáng', 'tr', ['ch', 'tr']], ['cây _e', 'tr', ['ch', 'tr']], ['_ò chơi', 'tr', ['ch', 'tr']], ['_ang sách', 'tr', ['ch', 'tr']],
    ['_ơi đùa', 'ch', ['ch', 'tr']], ['quả _anh', 'ch', ['ch', 'tr']], ['câu _uyện', 'ch', ['ch', 'tr']], ['_ăm chỉ', 'ch', ['ch', 'tr']], ['con _ó', 'ch', ['ch', 'tr']],
    ['_ân trường', 's', ['s', 'x']], ['_ách vở', 's', ['s', 'x']], ['hoa _en', 's', ['s', 'x']], ['_ạch sẽ', 's', ['s', 'x']], ['chim _áo', 's', ['s', 'x']],
    ['màu _anh', 'x', ['s', 'x']], ['_e đạp', 'x', ['s', 'x']], ['_ếp hàng', 'x', ['s', 'x']], ['_inh đẹp', 'x', ['s', 'x']], ['đĩa _ôi', 'x', ['s', 'x']],
    ['_ớp học', 'l', ['l', 'n']], ['_á cây', 'l', ['l', 'n']], ['_ắng nghe', 'l', ['l', 'n']], ['_àm việc', 'l', ['l', 'n']],
    ['_ăm học', 'n', ['l', 'n']], ['cái _ón', 'n', ['l', 'n']], ['_ước mắt', 'n', ['l', 'n']], ['_ụ cười', 'n', ['l', 'n']],
    ['_a đình', 'gi', ['r', 'd', 'gi']], ['cơn _ó', 'gi', ['r', 'd', 'gi']], ['_ọt mưa', 'gi', ['r', 'd', 'gi']], ['_ỏ hoa', 'gi', ['r', 'd', 'gi']],
    ['con _ùa', 'r', ['r', 'd', 'gi']], ['_ửa tay', 'r', ['r', 'd', 'gi']], ['_ừng cây', 'r', ['r', 'd', 'gi']], ['bó _au', 'r', ['r', 'd', 'gi']],
    ['_ạy học', 'd', ['r', 'd', 'gi']], ['_ịu dàng', 'd', ['r', 'd', 'gi']], ['quả _ưa', 'd', ['r', 'd', 'gi']], ['con _ế', 'd', ['r', 'd', 'gi']]
  ];

  /* Chính tả vần và dấu thanh: [đúng, sai] */
  const SPELL_RHYME = {
    'an / ang': [['cái bàn', 'cái bàng'], ['cây bàng', 'cây bàn'], ['buổi sáng', 'buổi sán'], ['hoa lan', 'hoa lang'], ['làng xóm', 'làn xóm'], ['trang sách', 'tran sách']],
    'ăn / ăng': [['mặt trăng', 'mặt trăn'], ['khăn mặt', 'khăng mặt'], ['răng sữa', 'răn sữa'], ['cái chăn', 'cái chăng']],
    'ân / âng': [['nâng niu', 'nân niu'], ['sân trường', 'sâng trường'], ['vâng lời', 'vân lời'], ['bàn chân', 'bàn châng']],
    'en / eng': [['cái xẻng', 'cái xẻn'], ['leng keng', 'len ken'], ['hoa sen', 'hoa seng'], ['khen ngợi', 'kheng ngợi']],
    'iu / ưu': [['cái rìu', 'cái rừu'], ['nghỉ hưu', 'nghỉ hiu'], ['con cừu', 'con cìu'], ['trĩu quả', 'trữu quả']],
    'iêu / ươu': [['con hươu', 'con hiêu'], ['cánh diều', 'cánh dườu'], ['chim khướu', 'chim khiếu'], ['buổi chiều', 'buổi chườu']],
    'uôn / uông': [['chuông reo', 'chuôn reo'], ['rau muống', 'rau muốn'], ['luôn luôn', 'luông luông'], ['cuốn sách', 'cuống sách']],
    'ươn / ương': [['vườn hoa', 'vường hoa'], ['con đường', 'con đườn'], ['mượn bút', 'mượng bút'], ['vươn vai', 'vương vai']],
    'ai / ay': [['máy bay', 'mái bai'], ['bàn tay', 'bàn tai'], ['con nai', 'con nay'], ['chạy nhảy', 'chại nhải']],
    'iên / iêng / uyên': [['cái kiềng', 'cái kiền'], ['tiếng chim', 'tiến chim'], ['siêng năng', 'siên năng'], ['bờ biển', 'bờ biểng'], ['khuyên bảo', 'khiên bảo'], ['kể chuyện', 'kể chiện']],
    'dấu hỏi / dấu ngã': [['sạch sẽ', 'sạch sẻ'], ['vẽ tranh', 'vẻ tranh'], ['kể chuyện', 'kễ chuyện'], ['nghỉ ngơi', 'nghĩ ngơi'], ['suy nghĩ', 'suy nghỉ'], ['quyển vở', 'quyễn vở'], ['đồ gỗ', 'đồ gổ'], ['mũ len', 'mủ len'], ['bảo vệ', 'bão vệ']]
  };

  const TOPIC_WORDS = {
    'thể thao, vui chơi': ['đá bóng', 'bơi lội', 'nhảy dây', 'cầu lông', 'kéo co', 'đá cầu', 'chạy bộ', 'bóng rổ'],
    'đồ dùng học tập': ['bút chì', 'thước kẻ', 'cục tẩy', 'quyển vở', 'cặp sách', 'hộp bút', 'bảng con', 'bút mực'],
    'tình cảm bạn bè': ['thân thiết', 'quý mến', 'giúp đỡ', 'chia sẻ', 'đoàn kết', 'gắn bó', 'thương yêu'],
    'đồ chơi': ['búp bê', 'ô tô đồ chơi', 'con diều', 'đèn ông sao', 'rô-bốt', 'chong chóng', 'lê-gô', 'gấu bông'],
    'người trong gia đình': ['ông bà', 'bố mẹ', 'anh trai', 'chị gái', 'em bé', 'cô chú', 'dì', 'cháu']
  };

  const PUNCT = [
    ['Bạn tên là gì', '?'], ['Hôm nay bạn có đi học không', '?'], ['Bạn thích đồ chơi nào nhất', '?'], ['Nhà bạn ở đâu', '?'], ['Mấy giờ chúng mình đi học', '?'], ['Ai đã giúp bạn làm bài', '?'],
    ['Ôi, bông hoa đẹp quá', '!'], ['Chà, chiếc diều bay cao quá', '!'], ['Bạn giỏi quá', '!'], ['A, mẹ về rồi', '!'], ['Ồ, quả bóng to quá', '!'],
    ['Em đi học lúc sáu giờ', '.'], ['Bố đưa em đến trường', '.'], ['Cây bàng trước sân rất cao', '.'], ['Chúng em chơi nhảy dây', '.'], ['Mẹ mua cho em một chiếc cặp mới', '.']
  ];
  const PUNCT_NAME = { '.': 'dấu chấm (.)', '?': 'dấu chấm hỏi (?)', '!': 'dấu chấm than (!)' };

  const LISTS = [
    ['Trong cặp của em có', ['sách', 'vở', 'bút', 'thước kẻ']],
    ['Em thích chơi', ['búp bê', 'đá cầu', 'nhảy dây', 'kéo co']],
    ['Vườn nhà bà trồng', ['cam', 'bưởi', 'nhãn', 'xoài']],
    ['Nhà em có', ['ông bà', 'bố mẹ', 'anh trai', 'em']],
    ['Trên bàn học có', ['đèn', 'sách', 'hộp bút', 'lọ hoa']]
  ];

  const ORDER = [
    ['Bé', 'quét nhà', 'giúp', 'mẹ'], ['Chúng em', 'chăm chỉ', 'học bài'], ['Cô giáo', 'giảng bài', 'rất hay'],
    ['Ông', 'kể chuyện', 'cho', 'cả nhà', 'nghe'], ['Em', 'là', 'học sinh', 'lớp 2'], ['Mẹ', 'mua cho em', 'một chiếc', 'cặp mới'],
    ['Bạn Lan', 'là', 'lớp trưởng', 'lớp em'], ['Chú gà trống', 'gáy', 'vang', 'mỗi sáng'], ['Sân trường', 'em', 'rất', 'sạch đẹp'],
    ['Bố', 'dạy em', 'đi', 'xe đạp'], ['Em', 'yêu', 'ông bà', 'của em'], ['Các bạn', 'xếp hàng', 'ngay ngắn']
  ];

  const NAME_CAP = [
    ['Nguyễn Minh Anh', ['nguyễn Minh Anh', 'Nguyễn minh anh', 'Nguyễn Minh anh']],
    ['Trần Thu Hà', ['Trần thu hà', 'trần Thu Hà', 'Trần Thu hà']],
    ['Lê Văn Nam', ['Lê văn Nam', 'lê văn nam', 'Lê Văn nam']],
    ['Phạm Gia Bảo', ['Phạm gia Bảo', 'phạm Gia Bảo', 'Phạm Gia bảo']],
    ['Hoàng Ngọc Mai', ['Hoàng ngọc Mai', 'hoàng Ngọc Mai', 'Hoàng Ngọc mai']],
    ['Võ Đức Khôi', ['Võ đức Khôi', 'võ Đức Khôi', 'Võ Đức khôi']]
  ];
  const SENT_CAP = [
    ['Em rất yêu ông bà.', ['em rất yêu ông bà.', 'Em rất yêu ông bà', 'em rất Yêu ông bà.']],
    ['Bạn Hùng đá cầu rất giỏi.', ['bạn hùng đá cầu rất giỏi.', 'Bạn hùng đá cầu rất giỏi.', 'bạn Hùng đá cầu rất giỏi.']],
    ['Mẹ đưa em đến trường.', ['mẹ đưa em đến trường.', 'Mẹ đưa em đến trường', 'mẹ Đưa em đến trường.']]
  ];

  /* Bài đọc hiểu tự soạn theo chủ điểm */
  const READINGS = [
    { chu: 'Em lớn lên từng ngày', title: 'Chiếc cặp mới', text: 'Năm nay Na lên lớp 2. Mẹ mua cho Na một chiếc cặp màu xanh có hình chú gấu. Tối nào Na cũng tự xếp sách vở vào cặp. Na nghĩ: “Mình lớn rồi, mình phải tự làm lấy việc của mình.”',
      qs: [['Na học lớp mấy?', 'Lớp 2', ['Lớp 1', 'Lớp 3', 'Mẫu giáo']], ['Chiếc cặp mới của Na màu gì?', 'Màu xanh', ['Màu đỏ', 'Màu vàng', 'Màu hồng']], ['Tối nào Na cũng làm gì?', 'Tự xếp sách vở vào cặp', ['Nhờ mẹ xếp cặp', 'Đi chơi với bạn', 'Xem ti vi']], ['Câu chuyện khen Na điều gì?', 'Biết tự làm việc của mình', ['Học giỏi nhất lớp', 'Chạy nhanh', 'Hát hay']]] },
    { chu: 'Em lớn lên từng ngày', title: 'Bé giúp bà', text: 'Sáng chủ nhật, bà ra vườn hái rau. Bin chạy theo, xách giúp bà chiếc rổ nhỏ. Bà nhổ cỏ, Bin nhặt cỏ bỏ vào sọt. Trưa về, bà xoa đầu Bin: “Cháu bà ngoan quá!”',
      qs: [['Bà ra vườn làm gì?', 'Hái rau', ['Tưới hoa', 'Bắt sâu', 'Hái cam']], ['Bin giúp bà những việc gì?', 'Xách rổ và nhặt cỏ', ['Nấu cơm', 'Quét sân', 'Rửa bát']], ['Từ nào chỉ hoạt động?', 'nhặt', ['rổ', 'vườn', 'ngoan']], ['Bà khen Bin thế nào?', 'Cháu bà ngoan quá!', ['Cháu học giỏi quá!', 'Cháu lớn nhanh quá!', 'Cháu hát hay quá!']]] },
    { chu: 'Đi học vui sao', title: 'Giờ ra chơi', text: 'Trống báo giờ ra chơi vang lên. Sân trường bỗng rộn rã tiếng cười. Các bạn nữ nhảy dây dưới gốc bàng. Các bạn nam đá cầu ở góc sân. Mấy bạn khác ngồi đọc truyện trong thư viện.',
      qs: [['Cái gì báo giờ ra chơi?', 'Tiếng trống', ['Tiếng chuông điện thoại', 'Tiếng cô giáo gọi', 'Tiếng còi xe']], ['Các bạn nữ chơi gì?', 'Nhảy dây', ['Đá cầu', 'Kéo co', 'Đá bóng']], ['Mấy bạn khác làm gì trong thư viện?', 'Đọc truyện', ['Vẽ tranh', 'Ăn quà', 'Ngủ trưa']], ['Từ nào chỉ hoạt động?', 'nhảy dây', ['gốc bàng', 'sân trường', 'thư viện']]] },
    { chu: 'Đi học vui sao', title: 'Cô giáo của em', text: 'Cô Hạnh là cô giáo lớp em. Cô có giọng nói ấm áp và nụ cười hiền. Khi em viết chưa đẹp, cô cầm tay em, uốn từng nét chữ. Em rất yêu quý cô.',
      qs: [['Cô giáo lớp em tên là gì?', 'Cô Hạnh', ['Cô Hoa', 'Cô Lan', 'Cô Mai']], ['Giọng nói của cô thế nào?', 'Ấm áp', ['To và nhanh', 'Nhỏ và yếu', 'Khàn khàn']], ['Khi em viết chưa đẹp, cô làm gì?', 'Cầm tay em uốn từng nét chữ', ['Bắt em viết lại mười lần', 'Gọi bố mẹ em', 'Không nói gì']], ['Câu “Cô Hạnh là cô giáo lớp em.” thuộc kiểu câu nào?', 'Câu giới thiệu', ['Câu nêu hoạt động', 'Câu nêu đặc điểm', 'Câu cảm thán']]] },
    { chu: 'Đi học vui sao', title: 'Quyển sách của em', text: 'Em có một quyển truyện tranh rất đẹp. Bìa sách vẽ một chú mèo đội mũ đỏ. Mỗi trang sách là một câu chuyện vui. Đọc xong, em luôn cất sách lên giá để sách không bị quăn mép.',
      qs: [['Bìa sách vẽ con vật gì?', 'Chú mèo', ['Chú chó', 'Chú thỏ', 'Chú gà']], ['Chú mèo đội mũ màu gì?', 'Màu đỏ', ['Màu xanh', 'Màu vàng', 'Màu tím']], ['Đọc xong, em làm gì với quyển sách?', 'Cất lên giá sách', ['Để dưới gầm bàn', 'Cho bạn mượn luôn', 'Gấp mép đánh dấu']], ['Việc làm của em cho thấy em là người thế nào?', 'Biết giữ gìn sách vở', ['Lười đọc sách', 'Hay quên', 'Hay nói chuyện']]] },
    { chu: 'Niềm vui tuổi thơ', title: 'Con diều của anh', text: 'Chiều hè, anh Tuấn dẫn em ra bãi cỏ thả diều. Con diều giấy màu vàng do anh tự làm. Gió thổi mạnh, diều bay vút lên cao. Em reo lên: “Ôi, diều bay cao quá!”',
      qs: [['Hai anh em thả diều ở đâu?', 'Ở bãi cỏ', ['Ở sân trường', 'Trên sân thượng', 'Ở bờ sông']], ['Ai làm con diều?', 'Anh Tuấn', ['Bố', 'Em', 'Ông nội']], ['Con diều màu gì?', 'Màu vàng', ['Màu đỏ', 'Màu xanh', 'Màu trắng']], ['Câu “Ôi, diều bay cao quá!” kết thúc bằng dấu gì?', 'Dấu chấm than', ['Dấu chấm', 'Dấu chấm hỏi', 'Dấu phẩy']]] },
    { chu: 'Niềm vui tuổi thơ', title: 'Đôi bạn', text: 'Thỏ và Sóc là đôi bạn thân. Một hôm, Sóc bị ngã, đau chân. Thỏ hái quả chín mang đến cho bạn và ngồi kể chuyện vui. Ít hôm sau, chân Sóc khỏi hẳn. Hai bạn lại cùng nhau chạy nhảy khắp rừng.',
      qs: [['Thỏ và Sóc là gì của nhau?', 'Đôi bạn thân', ['Hai anh em', 'Hàng xóm mới', 'Không quen nhau']], ['Chuyện gì xảy ra với Sóc?', 'Sóc bị ngã, đau chân', ['Sóc bị lạc đường', 'Sóc bị mất nhà', 'Sóc bị ốm sốt']], ['Thỏ đã làm gì để giúp bạn?', 'Mang quả chín và kể chuyện vui', ['Đưa Sóc đi chơi xa', 'Mắng Sóc', 'Bỏ đi chơi một mình']], ['Câu chuyện khuyên em điều gì?', 'Biết quan tâm, giúp đỡ bạn', ['Không nên chạy nhảy', 'Nên chơi một mình', 'Không cần có bạn']]] },
    { chu: 'Niềm vui tuổi thơ', title: 'Chú rô-bốt nhỏ', text: 'Sinh nhật em, bố tặng em một chú rô-bốt nhỏ. Chú có đôi mắt xanh, biết đi và biết vẫy tay. Em đặt tên chú là Bíp. Chơi xong, em lau sạch Bíp rồi cất vào hộp.',
      qs: [['Ai tặng em chú rô-bốt?', 'Bố', ['Mẹ', 'Ông', 'Cô giáo']], ['Chú rô-bốt có đôi mắt màu gì?', 'Màu xanh', ['Màu đỏ', 'Màu đen', 'Màu vàng']], ['Em đặt tên chú rô-bốt là gì?', 'Bíp', ['Bốp', 'Bin', 'Bông']], ['Từ chỉ đồ chơi trong bài là:', 'rô-bốt', ['sinh nhật', 'hộp', 'tay']]] },
    { chu: 'Mái ấm gia đình', title: 'Bữa cơm tối', text: 'Tối nào cả nhà em cũng quây quần bên mâm cơm. Mẹ nấu canh chua, bố rán cá. Em xới cơm mời ông bà. Cả nhà vừa ăn vừa kể chuyện, tiếng cười vang khắp căn nhà nhỏ.',
      qs: [['Mẹ nấu món gì?', 'Canh chua', ['Cá rán', 'Thịt kho', 'Rau luộc']], ['Em làm việc gì trong bữa cơm?', 'Xới cơm mời ông bà', ['Rửa bát', 'Đi chợ', 'Rán cá']], ['Không khí bữa cơm thế nào?', 'Vui vẻ, đầm ấm', ['Buồn bã', 'Im lặng', 'Vội vàng']], ['Từ nào chỉ người trong gia đình?', 'ông bà', ['mâm cơm', 'canh chua', 'căn nhà']]] },
    { chu: 'Mái ấm gia đình', title: 'Bàn tay mẹ', text: 'Bàn tay mẹ chăm chỉ làm bao nhiêu việc. Bàn tay ấy nấu cơm, giặt áo, tưới rau. Tối đến, bàn tay mẹ nhẹ nhàng quạt cho em ngủ. Em thương bàn tay mẹ biết bao.',
      qs: [['Bài văn nói về điều gì?', 'Bàn tay mẹ', ['Bàn tay bố', 'Đôi mắt bà', 'Mái tóc chị']], ['Tối đến, bàn tay mẹ làm gì?', 'Quạt cho em ngủ', ['Giặt áo', 'Tưới rau', 'Viết thư']], ['Từ nào chỉ đặc điểm?', 'nhẹ nhàng', ['nấu cơm', 'giặt áo', 'bàn tay']], ['Tình cảm của em với mẹ thế nào?', 'Em rất thương mẹ', ['Em sợ mẹ', 'Em giận mẹ', 'Em không để ý']]] },
    { chu: 'Mái ấm gia đình', title: 'Ông em', text: 'Ông em năm nay đã bảy mươi tuổi. Tóc ông bạc trắng nhưng ông vẫn khỏe. Sáng nào ông cũng tập thể dục rồi tưới cây cảnh. Ông hay kể cho em nghe chuyện ngày xưa.',
      qs: [['Ông em bao nhiêu tuổi?', 'Bảy mươi tuổi', ['Sáu mươi tuổi', 'Tám mươi tuổi', 'Năm mươi tuổi']], ['Tóc ông thế nào?', 'Bạc trắng', ['Đen nhánh', 'Vàng hoe', 'Xoăn tít']], ['Sáng nào ông cũng làm gì?', 'Tập thể dục và tưới cây', ['Đi chợ', 'Đọc báo', 'Đưa em đi học']], ['Câu “Tóc ông bạc trắng.” là câu gì?', 'Câu nêu đặc điểm', ['Câu giới thiệu', 'Câu nêu hoạt động', 'Câu hỏi']]] }
  ];

  const T = [];

  T.push({
    id: 't1', chu: 'Em lớn lên từng ngày', name: 'Bảng chữ cái', sgk: 'Bài 2, 4, 6 · trang 14–28',
    gens: [
      (lv) => { const i = Math.floor(Math.random() * (ALPHABET.length - 1)); return mc(`Trong bảng chữ cái, chữ đứng ngay sau chữ “${ALPHABET[i]}” là chữ nào?`, ALPHABET[i + 1], sample(ALPHABET.filter((x, j) => j !== i + 1 && j !== i), 3), { explain: `Thứ tự: ${ALPHABET.slice(Math.max(0, i - 1), i + 3).join(', ')}.` }); },
      (lv) => { const i = 1 + Math.floor(Math.random() * (ALPHABET.length - 1)); return mc(`Chữ đứng ngay trước chữ “${ALPHABET[i]}” là chữ nào?`, ALPHABET[i - 1], sample(ALPHABET.filter((x, j) => j !== i - 1 && j !== i), 3), { explain: `Thứ tự: ${ALPHABET.slice(Math.max(0, i - 2), i + 2).join(', ')}.` }); },
      (lv) => { const keys = sample(NAME_KEYS, 4); const names = keys.map((k) => FIRST_NAMES[k]); const sorted = keys.slice().sort((a, b) => ALPHABET.indexOf(a) - ALPHABET.indexOf(b)).map((k) => FIRST_NAMES[k]); return mc(`Xếp tên các bạn theo thứ tự bảng chữ cái: ${names.join(', ')}. Bạn nào đứng đầu danh sách?`, sorted[0], names.filter((n) => n !== sorted[0]), { explain: `Thứ tự đúng: ${sorted.join(', ')}.` }); },
      (lv) => mc('Bảng chữ cái tiếng Việt có bao nhiêu chữ cái?', '29 chữ cái', ['24 chữ cái', '26 chữ cái', '30 chữ cái'], { explain: 'Bảng chữ cái tiếng Việt có 29 chữ cái.' })
    ]
  });

  T.push({
    id: 't2', chu: 'Luyện từ và câu', name: 'Từ chỉ sự vật, hoạt động, đặc điểm', sgk: 'Bài 2, 4, 6, 10, 12, 16, 20, 22',
    gens: [
      (lv) => { const cat = pick(Object.keys(WORDS)); const right = pick(WORDS[cat]); const wr = Object.keys(WORDS).filter((c) => c !== cat).map((c) => pick(WORDS[c])); return mc(`Từ nào là từ chỉ ${cat}?`, right, wr, { explain: `“${right}” là từ chỉ ${cat}.` }); },
      (lv) => { const cat = pick(Object.keys(WORDS)); const w = pick(WORDS[cat]); return mc(`Từ “${w}” là từ chỉ gì?`, `Từ chỉ ${cat}`, Object.keys(WORDS).filter((c) => c !== cat).map((c) => `Từ chỉ ${c}`), { keepOrder: ['Từ chỉ sự vật', 'Từ chỉ hoạt động', 'Từ chỉ đặc điểm'], explain: `“${w}” là từ chỉ ${cat}.` }); },
      (lv) => { const s = pick(TAGGED); const type = s.hd ? 'hoạt động' : 'đặc điểm'; const right = s.hd || s.dd; return mc(`Trong câu “${s.s}”, từ chỉ ${type} là:`, right, s.other.filter((x) => x !== right).concat(s.sv).slice(0, 3), { explain: `“${right}” là từ chỉ ${type}.` }); },
      (lv) => { const cat = pick(Object.keys(WORDS)); const odd = Object.keys(WORDS).filter((c) => c !== cat); const intr = pick(WORDS[pick(odd)]); const group = sample(WORDS[cat], 3); return mc(`Từ nào KHÔNG cùng nhóm với các từ còn lại?`, intr, group, { explain: `${group.join(', ')} là từ chỉ ${cat}; “${intr}” thì không.` }); }
    ]
  });

  T.push({
    id: 't3', chu: 'Luyện từ và câu', name: 'Câu giới thiệu, câu nêu hoạt động, câu nêu đặc điểm', sgk: 'Bài 2, 4, 6, 10, 12, 16, 22, 26',
    gens: [
      (lv) => { const type = pick(Object.keys(SENTENCES)); const s = pick(SENTENCES[type]); return mc(`Câu “${s}” thuộc kiểu câu nào?`, type, Object.keys(SENTENCES).filter((t) => t !== type), { keepOrder: Object.keys(SENTENCES), explain: `Đây là ${type.charAt(0).toLowerCase() + type.slice(1)}.` }); },
      (lv) => { const type = pick(Object.keys(SENTENCES)); const right = pick(SENTENCES[type]); const wr = Object.keys(SENTENCES).filter((t) => t !== type).map((t) => pick(SENTENCES[t])); return mc(`Câu nào là ${type.split(' (')[0].toLowerCase()}?`, right, wr, { explain: `“${right}” trả lời câu hỏi ${type.match(/\((.*)\)/)[1]}` }); },
      (lv) => { const map = { 'Câu giới thiệu (Ai là gì?)': 'Ai là gì?', 'Câu nêu hoạt động (Ai làm gì?)': 'Ai làm gì?', 'Câu nêu đặc điểm (Ai thế nào?)': 'Ai thế nào?' }; const type = pick(Object.keys(SENTENCES)); const s = pick(SENTENCES[type]); return mc(`Câu “${s}” trả lời cho câu hỏi nào?`, map[type], Object.values(map).filter((x) => x !== map[type]), { keepOrder: Object.values(map), explain: `Câu này trả lời câu hỏi ${map[type]}` }); }
    ]
  });

  T.push({
    id: 't4', chu: 'Luyện từ và câu', name: 'Dấu chấm, dấu chấm hỏi, dấu chấm than, dấu phẩy', sgk: 'Bài 14, 16, 18, 24',
    gens: [
      (lv) => { const [s, p] = pick(PUNCT); return mc(`Chọn dấu câu thích hợp cho câu: “${s} ☐”`, PUNCT_NAME[p], Object.values(PUNCT_NAME).filter((x) => x !== PUNCT_NAME[p]), { keepOrder: Object.values(PUNCT_NAME), explain: p === '?' ? 'Câu dùng để hỏi thì cuối câu có dấu chấm hỏi.' : p === '!' ? 'Câu bộc lộ cảm xúc (ngạc nhiên, vui mừng) thì dùng dấu chấm than.' : 'Câu kể thì cuối câu có dấu chấm.' }); },
      (lv) => { const [head, items] = pick(LISTS); const it = items.slice(); const right = `${head} ${it[0]}, ${it[1]}, ${it[2]} và ${it[3]}.`; const w1 = `${head}, ${it[0]} ${it[1]}, ${it[2]} và ${it[3]}.`; const w2 = `${head} ${it[0]} ${it[1]} ${it[2]}, và ${it[3]}.`; const w3 = `${head} ${it[0]}, ${it[1]} ${it[2]}, và, ${it[3]}.`; return mc('Câu nào đặt dấu phẩy đúng?', right, [w1, w2, w3], { explain: 'Dấu phẩy dùng để ngăn cách các từ cùng loại đứng liền nhau; trước chữ “và” không cần dấu phẩy.' }); },
      (lv) => { const ask = pick(PUNCT.filter((x) => x[1] === '?')); const tell = pick(PUNCT.filter((x) => x[1] === '.')); const ex = pick(PUNCT.filter((x) => x[1] === '!')); return mc('Câu nào là câu hỏi?', ask[0] + '?', [tell[0] + '.', ex[0] + '!'], { explain: 'Câu hỏi kết thúc bằng dấu chấm hỏi.' }); }
    ]
  });

  const spellStart = (filter) => (lv) => { const pool = SPELL_START.filter(filter); const [w, a, opts] = pick(pool); return mc(`Điền chữ thích hợp vào chỗ trống: “${w.replace('_', '…')}”`, a, opts.filter((o) => o !== a), { keepOrder: opts, explain: `Viết đúng là “${w.replace('_', a)}”.` + (['k', 'gh', 'ngh'].includes(a) ? ` Viết ${a} trước các vần bắt đầu bằng i, e, ê.` : '') }); };
  T.push({
    id: 't5', chu: 'Chính tả', name: 'Phân biệt c/k, g/gh, ng/ngh', sgk: 'Bài 10, 12, 14, 18, 20, 22',
    gens: [spellStart((x) => x[2].includes('k')), spellStart((x) => x[2].includes('gh')), spellStart((x) => x[2].includes('ngh'))]
  });
  T.push({
    id: 't6', chu: 'Chính tả', name: 'Phân biệt ch/tr, s/x, l/n, r/d/gi', sgk: 'Bài 10, 12, 14, 16, 24, 26',
    gens: [spellStart((x) => x[2].includes('tr')), spellStart((x) => x[2].includes('x')), spellStart((x) => x[2].includes('l')), spellStart((x) => x[2].includes('gi'))]
  });

  T.push({
    id: 't7', chu: 'Chính tả', name: 'Phân biệt vần và dấu hỏi, dấu ngã', sgk: 'Bài 12, 14, 16, 18, 20, 22, 24, 26',
    gens: [
      (lv) => { const key = pick(Object.keys(SPELL_RHYME)); const [right, wrong] = pick(SPELL_RHYME[key]); const other = pick(SPELL_RHYME[pick(Object.keys(SPELL_RHYME).filter((k) => k !== key))]); return mc(`Từ nào viết đúng chính tả? (${key})`, right, [wrong], { explain: `Viết đúng là “${right}”.` }); },
      (lv) => { const key = pick(Object.keys(SPELL_RHYME)); const pairs = sample(SPELL_RHYME[key], 3); const wrongPair = pairs[0]; const opts = [wrongPair[1], pairs[1][0], pairs[2][0]]; return mc(`Từ nào viết SAI chính tả? (${key})`, wrongPair[1], opts.slice(1), { explain: `“${wrongPair[1]}” viết sai, đúng là “${wrongPair[0]}”.` }); }
    ]
  });

  T.push({
    id: 't8', chu: 'Viết', name: 'Viết hoa tên người, đầu câu', sgk: 'Bài 8, 16 · trang 36, 67',
    gens: [
      (lv) => { const [r, w] = pick(NAME_CAP); return mc('Tên bạn nào được viết hoa đúng?', r, w, { explain: 'Tên người viết hoa chữ cái đầu của mỗi tiếng: ' + r + '.' }); },
      (lv) => { const [r, w] = pick(SENT_CAP); return mc('Câu nào viết đúng?', r, w, { explain: 'Chữ đầu câu viết hoa, tên riêng viết hoa, cuối câu có dấu chấm.' }); }
    ]
  });

  T.push({
    id: 't9', chu: 'Luyện từ và câu', name: 'Mở rộng vốn từ theo chủ điểm', sgk: 'Bài 8, 14, 18, 24, 26',
    gens: [
      (lv) => { const cat = pick(Object.keys(TOPIC_WORDS)); const right = pick(TOPIC_WORDS[cat]); const wr = sample(Object.keys(TOPIC_WORDS).filter((c) => c !== cat), 3).map((c) => pick(TOPIC_WORDS[c])); return mc(`Từ nào thuộc nhóm “${cat}”?`, right, wr, { explain: `“${right}” thuộc nhóm ${cat}.` }); },
      (lv) => { const cat = pick(Object.keys(TOPIC_WORDS)); const group = sample(TOPIC_WORDS[cat], 3); const intr = pick(TOPIC_WORDS[pick(Object.keys(TOPIC_WORDS).filter((c) => c !== cat))]); return mc(`Từ nào KHÔNG cùng nhóm?`, intr, group, { explain: `${group.join(', ')} thuộc nhóm ${cat}.` }); },
      (lv) => { const cat = pick(Object.keys(TOPIC_WORDS)); const w = pick(TOPIC_WORDS[cat]); return mc(`Từ “${w}” thuộc nhóm nào?`, cat, sample(Object.keys(TOPIC_WORDS).filter((c) => c !== cat), 3), { explain: `“${w}” thuộc nhóm ${cat}.` }); }
    ]
  });

  T.push({
    id: 't10', chu: 'Luyện từ và câu', name: 'Sắp xếp từ thành câu', sgk: 'Ôn tập luyện câu',
    gens: [
      (lv) => { const parts = pick(ORDER.filter((o) => (lv === 1 ? o.length <= 3 : lv === 2 ? o.length <= 4 : true))); return { kind: 'order', q: 'Bấm lần lượt các từ để sắp xếp thành câu đúng:', parts: shuffle(parts.map((p, i) => ({ t: p, i }))), answer: parts.join(' ') + '.', explain: `Câu đúng: “${parts.join(' ')}.”` }; }
    ]
  });

  const readingGen = (filter) => (lv) => {
    const r = pick(READINGS.filter(filter));
    const [q, a, w] = pick(r.qs);
    return mc(q, a, w, { passage: { title: r.title, text: r.text }, explain: `Đọc lại bài “${r.title}” để tìm ý: ${a}${/[.!?]$/.test(a) ? '' : '.'}` });
  };
  T.push({
    id: 't11', chu: 'Đọc hiểu', name: 'Đọc hiểu: Em lớn lên từng ngày · Đi học vui sao', sgk: 'Chủ điểm tuần 1–8',
    gens: [readingGen((r) => r.chu === 'Em lớn lên từng ngày'), readingGen((r) => r.chu === 'Đi học vui sao')]
  });
  T.push({
    id: 't12', chu: 'Đọc hiểu', name: 'Đọc hiểu: Niềm vui tuổi thơ · Mái ấm gia đình', sgk: 'Chủ điểm tuần 10–17',
    gens: [readingGen((r) => r.chu === 'Niềm vui tuổi thơ'), readingGen((r) => r.chu === 'Mái ấm gia đình')]
  });

  g.TV = { topics: T, READINGS };
})(window);
