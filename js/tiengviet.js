/* Ngân hàng sinh đề Tiếng Việt 2, học kì 1 – bám theo mục lục SGK Tiếng Việt 2 tập một (Kết nối tri thức với cuộc sống).
   Bài đọc hiểu là văn bản tự soạn theo chủ điểm của sách (không chép nguyên văn SGK). */
(function (g) {
  const { pick, shuffle, sample, mc, esc, rnd, num, img } = g.U;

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
    { s: 'Bé quét nhà giúp mẹ.', hd: 'quét', sv: 'nhà', other: ['Bé', 'mẹ', 'nhà'] },
    { s: 'Bà tưới cây trong vườn.', hd: 'tưới', sv: 'cây', other: ['Bà', 'vườn', 'trong'] },
    { s: 'Anh Hai thả diều trên đê.', hd: 'thả', sv: 'diều', other: ['Anh Hai', 'đê', 'trên'] },
    { s: 'Cô giáo giảng bài rất hay.', hd: 'giảng', sv: 'bài', other: ['Cô giáo', 'hay', 'rất'] },
    { s: 'Bông hoa cúc vàng tươi.', dd: 'vàng tươi', sv: 'hoa cúc', other: ['Bông', 'hoa cúc'] },
    { s: 'Chú mèo nhà em rất lười.', dd: 'lười', sv: 'mèo', other: ['Chú', 'nhà', 'em'] },
    { s: 'Bạn Hà rất chăm chỉ.', dd: 'chăm chỉ', sv: 'Hà', other: ['Bạn', 'rất', 'Hà'] },
    { s: 'Mẹ đọc truyện cho em nghe.', hd: 'đọc', sv: 'truyện', other: ['Mẹ', 'em', 'truyện'] }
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
    ['_ành khuyên', 'v', ['v', 'd']], ['_ạ vâng', 'd', ['v', 'd']], ['_ui vẻ', 'v', ['v', 'd']], ['_ễ thương', 'd', ['v', 'd']], ['con _oi', 'v', ['v', 'd']], ['_ạy bảo', 'd', ['v', 'd']], ['quả _ải', 'v', ['v', 'd']], ['_ịu dàng', 'd', ['v', 'd']],
    ['cặp _a', 'd', ['d', 'gi']], ['_a đình', 'gi', ['d', 'gi']], ['_a vị', 'gi', ['d', 'gi']], ['_a dẻ', 'd', ['d', 'gi']],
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
    'ao / au': [['lau nhà', 'lao nhà'], ['cao vút', 'cau vút'], ['sau nhà', 'sao nhà'], ['ngôi sao', 'ngôi sau'], ['rau muống', 'rao muống'], ['chào cờ', 'chàu cờ']],
    'ac / at': [['rửa bát', 'rửa bác'], ['quét rác', 'quét rát'], ['ca nhạc', 'ca nhạt'], ['phát quà', 'phác quà'], ['bác sĩ', 'bát sĩ'], ['hát hay', 'hác hay']],
    'ăc / ăt, âc / ât': [['mặt trời', 'mặc trời'], ['mặc áo', 'mặt áo'], ['bậc thang', 'bật thang'], ['thật thà', 'thậc thà'], ['giấc ngủ', 'giất ngủ'], ['cắt giấy', 'cắc giấy']],
    'iên / yên / uyên': [['ngoài hiên', 'ngoài hyên'], ['đứng yên', 'đứng iên'], ['chim vành khuyên', 'chim vành khiên'], ['bình yên', 'bình iên'], ['thuyền buồm', 'thiền buồm'], ['tiên nữ', 'tyên nữ']],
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
    ['Bố', 'dạy em', 'đi', 'xe đạp'], ['Em', 'yêu', 'ông bà', 'của em'], ['Các bạn', 'xếp hàng', 'ngay ngắn'],
    ['Bố', 'sửa', 'xe đạp'], ['Bạn Hà', 'tưới', 'hoa'], ['Chú mèo', 'bắt', 'chuột'], ['Bà', 'kể', 'chuyện cổ tích'], ['Em', 'yêu', 'trường lớp']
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

  /* Trò chơi xếp chữ: [từ đúng, lời đố (không chứa từ đúng), mức 1-3]. Từ chọn theo chủ điểm sách và các cặp chính tả dễ nhầm. */
  const SPELL_GAME = [
    ['cặp', 'Em đeo nó trên vai, bên trong có sách vở.', 1], ['bút', 'Em cầm nó để viết bài.', 1], ['vở', 'Những trang giấy có dòng kẻ, em viết bài vào đây.', 1], ['bảng', 'Cô giáo viết phấn lên đó.', 1],
    ['mèo', 'Con vật hay rửa mặt bằng chân, thích bắt chuột.', 1], ['gà', 'Con vật gáy ò ó o mỗi sáng.', 1], ['cá', 'Con vật sống dưới nước, thở bằng mang.', 1], ['bà', 'Người sinh ra bố hoặc mẹ của em (là nữ).', 1],
    ['ông', 'Người sinh ra bố hoặc mẹ của em (là nam).', 1], ['mẹ', 'Người sinh ra em, hằng ngày chăm sóc em.', 1], ['diều', 'Đồ chơi bay cao trên trời nhờ gió.', 1], ['hoa', 'Nó nở trên cành, có hương thơm, ong bướm hay đến.', 1],
    ['kéo', 'Đồ dùng có hai lưỡi, dùng để cắt giấy.', 1], ['ghế', 'Đồ dùng để ngồi, có bốn chân.', 1], ['nghé', 'Con của con trâu.', 2], ['kiến', 'Con vật nhỏ xíu, đi thành hàng dài.', 1],
    ['thước', 'Đồ dùng học tập dùng để kẻ đường thẳng.', 2], ['tẩy', 'Đồ dùng để xoá vết bút chì.', 2], ['sách', 'Em đọc nó để học bài và nghe kể chuyện.', 1], ['trống', 'Bác bảo vệ đánh nó báo giờ vào lớp.', 2],
    ['trường', 'Nơi em đến học mỗi ngày cùng thầy cô và bạn bè.', 2], ['lớp', 'Phòng học của em và các bạn.', 1], ['bạn', 'Người cùng học, cùng chơi với em.', 1], ['chăn', 'Đồ dùng đắp cho ấm khi ngủ.', 2],
    ['trăng', 'Nó sáng trên bầu trời vào ban đêm.', 2], ['sân', 'Nơi các bạn chơi nhảy dây giờ ra chơi.', 1], ['xe', 'Em đạp nó đến trường.', 1], ['nghỉ', 'Không làm việc nữa để lấy lại sức.', 2],
    ['gấu', 'Đồ chơi lông mềm, em ôm khi ngủ: … bông.', 1], ['búp', 'Đồ chơi hình em bé: … bê.', 1], ['bóng', 'Đồ chơi tròn, em đá hoặc ném.', 1], ['rùa', 'Con vật có mai cứng, bò rất chậm.', 1],
    ['nhà', 'Nơi gia đình em cùng sống.', 1], ['khăn', 'Em dùng nó để lau mặt.', 2], ['giường', 'Đồ dùng để nằm ngủ.', 3], ['quạt', 'Nó làm ra gió mát khi trời nóng.', 2],
    ['chuông', 'Nó kêu reng reng báo hết giờ.', 3], ['hươu', 'Con vật có cổ rất dài.', 3], ['khướu', 'Một loài chim hót hay, có tên vần ươu.', 3], ['chiều', 'Buổi sau buổi trưa, trước buổi tối.', 2],
    ['xoài', 'Quả có vị ngọt, khi chín vỏ màu vàng.', 2], ['bưởi', 'Quả to, tròn, có nhiều múi, hay bày mâm cỗ Trung thu.', 3], ['nhãn', 'Quả nhỏ, vỏ nâu, cùi trắng, rất ngọt.', 2], ['chuối', 'Quả dài, vỏ vàng khi chín, khỉ rất thích.', 2],
    ['ngựa', 'Con vật chạy rất nhanh, có bờm dài.', 2], ['nghệ', 'Củ màu vàng, dùng nấu ăn.', 3], ['nghĩ', 'Dùng đầu óc để tìm cách giải bài: suy …', 3], ['kể', 'Ông … chuyện cho em nghe.', 1],
    ['vẽ', 'Em … tranh bằng bút màu.', 1], ['sạch', 'Trái nghĩa với bẩn.', 2], ['xanh', 'Màu của lá cây.', 1], ['chăm', 'Siêng năng: … chỉ.', 2],
    ['ngoan', 'Biết vâng lời ông bà, cha mẹ.', 2], ['hiền', 'Trái nghĩa với dữ.', 2], ['khoẻ', 'Không ốm, có nhiều sức.', 3], ['giỏi', 'Học … là học tốt.', 3],
    ['múa', 'Hoạt động dùng tay chân uốn lượn theo nhạc.', 1], ['hát', 'Hoạt động cất tiếng theo một bài nhạc.', 1], ['nhảy', 'Bật người lên cao, như khi chơi … dây.', 2], ['tưới', 'Đổ nước cho cây.', 2],
    ['quét', 'Dùng chổi làm sạch nhà.', 2], ['giặt', 'Làm sạch quần áo bằng nước và xà phòng.', 3], ['rửa', 'Làm sạch bát đĩa hoặc tay bằng nước.', 2], ['ngủ', 'Nhắm mắt nghỉ ngơi vào ban đêm.', 2]
  ];
  const letters = (w) => [...w.normalize('NFC').replace(/\s+/g, '')];

  /* Bài đọc hiểu tự soạn theo chủ điểm */
  const READINGS = [
    { chu: 'Em lớn lên từng ngày', title: 'Chiếc cặp mới', text: 'Năm nay Na lên lớp 2. Mẹ mua cho Na một chiếc cặp màu xanh có hình chú gấu. Tối nào Na cũng tự xếp sách vở vào cặp. Na nghĩ: “Mình lớn rồi, mình phải tự làm lấy việc của mình.”',
      qs: [['Na học lớp mấy?', 'Lớp 2', ['Lớp 1', 'Lớp 3', 'Mẫu giáo']], ['Chiếc cặp mới của Na màu gì?', 'Màu xanh', ['Màu đỏ', 'Màu vàng', 'Màu hồng']], ['Tối nào Na cũng làm gì?', 'Tự xếp sách vở vào cặp', ['Nhờ mẹ xếp cặp', 'Đi chơi với bạn', 'Xem ti vi']], ['Câu chuyện khen Na điều gì?', 'Biết tự làm việc của mình', ['Học giỏi nhất lớp', 'Chạy nhanh', 'Hát hay']]] },
    { chu: 'Em lớn lên từng ngày', title: 'Bé giúp bà', text: 'Sáng chủ nhật, bà ra vườn hái rau. Bin chạy theo, xách giúp bà chiếc rổ nhỏ. Bà nhổ cỏ, Bin nhặt cỏ bỏ vào sọt. Trưa về, bà xoa đầu Bin: “Cháu bà ngoan quá!”',
      qs: [['Bà ra vườn làm gì?', 'Hái rau', ['Tưới hoa', 'Bắt sâu', 'Hái cam']], ['Bin giúp bà những việc gì?', 'Xách rổ và nhặt cỏ', ['Nấu cơm', 'Quét sân', 'Rửa bát']], ['Từ nào chỉ hoạt động?', 'nhặt', ['rổ', 'vườn', 'ngoan']], ['Bà khen Bin thế nào?', 'Cháu bà ngoan quá!', ['Cháu học giỏi quá!', 'Cháu lớn nhanh quá!', 'Cháu hát hay quá!']]] },
    { chu: 'Đi học vui sao', title: 'Giờ ra chơi', text: 'Trống báo giờ ra chơi vang lên. Sân trường bỗng rộn rã tiếng cười. Các bạn nữ nhảy dây dưới gốc bàng. Các bạn nam đá cầu ở góc sân. Mấy bạn khác ngồi đọc truyện trong thư viện.',
      qs: [['Cái gì báo giờ ra chơi?', 'Tiếng trống', ['Tiếng chuông điện thoại', 'Tiếng cô giáo gọi', 'Tiếng còi xe']], ['Các bạn nữ chơi gì?', 'Nhảy dây', ['Đá cầu', 'Kéo co', 'Đá bóng']], ['Mấy bạn khác làm gì trong thư viện?', 'Đọc truyện', ['Vẽ tranh', 'Ăn quà', 'Ngủ trưa']], ['Từ nào chỉ hoạt động?', 'nhảy dây', ['gốc bàng', 'sân trường', 'thư viện']]] },
    { chu: 'Đi học vui sao', title: 'Cô giáo của em', text: 'Cô Hạnh là cô giáo lớp em. Cô có giọng nói ấm áp và nụ cười hiền. Khi em viết chưa đẹp, cô cầm tay em, uốn từng nét chữ. Em rất yêu quý cô.',
      qs: [['Cô giáo lớp em tên là gì?', 'Cô Hạnh', ['Cô Hoa', 'Cô Lan', 'Cô Mai']], ['Giọng nói của cô thế nào?', 'Ấm áp', ['To và nhanh', 'Nhỏ và yếu', 'Khàn khàn']], ['Khi em viết chưa đẹp, cô làm gì?', 'Cầm tay em uốn từng nét chữ', ['Bắt em viết lại mười lần', 'Gọi bố mẹ em', 'Không nói gì']], ['Câu “Cô Hạnh là cô giáo lớp em.” thuộc kiểu câu nào?', 'Câu giới thiệu', ['Câu nêu hoạt động', 'Câu nêu đặc điểm', 'Câu hỏi']]] },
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
    { chu: 'Mái ấm gia đình', title: 'Ông em', text: 'Ông em năm nay đã bảy mươi tuổi. Tóc ông bạc trắng nhưng ông vẫn khoẻ. Sáng nào ông cũng tập thể dục rồi tưới cây cảnh. Ông hay kể cho em nghe chuyện ngày xưa.',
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
    id: 't6', chu: 'Chính tả', name: 'Phân biệt ch/tr, s/x, l/n, r/d/gi, v/d', sgk: 'Bài 10, 12, 14, 16, 24, 26',
    gens: [spellStart((x) => x[2].includes('tr')), spellStart((x) => x[2].includes('x')), spellStart((x) => x[2].includes('l')), spellStart((x) => x[2].includes('gi')), spellStart((x) => x[2].includes('v'))]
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


  /* ---------- Bổ sung theo SGK Tiếng Việt 2 tập một (đọc kĩ lại sách, 04/12) ---------- */
  const add = (id, gens) => { const t = T.find((x) => x.id === id); t.gens.push(...gens); };

  /* Xưng hô trong gia đình, câu tục ngữ (Bài 26, 32) */
  const KIN = [['Em trai của mẹ gọi là gì?', 'cậu', ['chú', 'bác', 'dượng']], ['Em trai của bố gọi là gì?', 'chú', ['cậu', 'dượng', 'dì']], ['Em gái của mẹ gọi là gì?', 'dì', ['cô', 'thím', 'mợ']], ['Em gái của bố gọi là gì?', 'cô', ['dì', 'mợ', 'thím']], ['Bố của mẹ em gọi là gì?', 'ông ngoại', ['ông nội', 'bác', 'cậu']], ['Mẹ của bố em gọi là gì?', 'bà nội', ['bà ngoại', 'cô', 'dì']]];
  const PROVERB_FAMILY = ['Anh em như thể chân tay', 'Chị ngã em nâng', 'Anh thuận em hoà là nhà có phúc'];
  const PROVERB_OTHER = ['Có công mài sắt, có ngày nên kim', 'Đi một ngày đàng, học một sàng khôn', 'Ăn quả nhớ kẻ trồng cây', 'Kiến tha lâu cũng đầy tổ'];
  const FEEL_WORDS = { 'tình cảm gia đình': ['yêu thương', 'chăm sóc', 'quan tâm', 'kính trọng', 'che chở', 'chiều chuộng'], 'không phải tình cảm': ['chăm chỉ', 'vui chơi', 'chạy nhảy', 'quét nhà', 'cao lớn', 'đọc sách'] };
  add('t9', [
    (lv) => { const [q, a, w] = pick(KIN); return mc(q, a, w, { explain: `${q.replace(' gọi là gì?', '')} gọi là ${a}.` }); },
    (lv) => { const right = pick(PROVERB_FAMILY); return mc('Câu nào nói về tình cảm anh chị em?', right, sample(PROVERB_OTHER, 3), { explain: `“${right}” nói về tình cảm anh chị em trong nhà.` }); },
    (lv) => { const right = pick(FEEL_WORDS['tình cảm gia đình']); return mc('Từ nào chỉ tình cảm của người thân trong gia đình?', right, sample(FEEL_WORDS['không phải tình cảm'], 3), { explain: `“${right}” là từ chỉ tình cảm.` }); }
  ]);

  /* Ghép từ tạo câu nêu đặc điểm, câu nêu hoạt động (dạng “kết hợp cột A với cột B”) */
  const PAIRS_DD = [['Đôi mắt em bé', 'đen láy'], ['Mái tóc của mẹ', 'mượt mà'], ['Giọng nói của bố', 'trầm ấm'], ['Lời cô giáo', 'ngọt ngào'], ['Sân trường giờ ra chơi', 'nhộn nhịp'], ['Cục tẩy', 'nhỏ xíu như viên kẹo'], ['Bầu trời sao', 'lung linh'], ['Cánh đồng lúa', 'vàng óng']];
  /* Những vế B cũng ghép hợp nghĩa với vế A thì không dùng làm nhiễu (tránh hai đáp án đúng) */
  const PAIRS_CLASH = { 'Giọng nói của bố': ['ngọt ngào'], 'Lời cô giáo': ['trầm ấm'], 'Đôi mắt em bé': ['lung linh'], 'Mái tóc của mẹ': ['đen láy'], 'Bạn Nam': ['gặt lúa trên đồng'] };
  const PAIRS_HD = [['Con gà trống', 'gáy vang báo trời sắp sáng'], ['Cái đồng hồ', 'tích tắc báo phút, báo giờ'], ['Cành đào', 'nở hoa đón xuân'], ['Bác nông dân', 'gặt lúa trên đồng'], ['Chú ong', 'bay đi tìm hoa làm mật'], ['Bạn Nam', 'quét lớp sạch sẽ']];
  add('t3', [
    (lv) => { const [a, b] = pick(PAIRS_DD); const wr = sample(PAIRS_DD.filter((x) => x[0] !== a && !(PAIRS_CLASH[a] || []).includes(x[1])), 3).map((x) => x[1]); return mc(`Chọn từ ngữ ghép với “${a}” để tạo câu nêu đặc điểm hợp lí nhất:`, b, wr, { explain: `${a} ${b}.` }); },
    (lv) => { const [a, b] = pick(PAIRS_HD); const wr = sample(PAIRS_HD.filter((x) => x[0] !== a && !(PAIRS_CLASH[a] || []).includes(x[1])), 2).map((x) => x[1]); return mc(`Chọn từ ngữ ghép với “${a}” để tạo câu nêu hoạt động:`, b, wr, { explain: `${a} ${b}.` }); },
    (lv) => { const rows = [['Bác An là nông dân.', 'Câu giới thiệu'], ['Bác đang gặt lúa.', 'Câu nêu hoạt động'], ['Bác rất chăm chỉ và cẩn thận.', 'Câu nêu đặc điểm'], ['Tiếng Việt là môn học em yêu thích nhất.', 'Câu giới thiệu'], ['Thân trống nâu bóng.', 'Câu nêu đặc điểm'], ['Em quét nhà giúp mẹ.', 'Câu nêu hoạt động']]; const [c, t] = pick(rows); return mc(`Câu “${c}” thuộc kiểu câu nào?`, t, ['Câu giới thiệu', 'Câu nêu hoạt động', 'Câu nêu đặc điểm'].filter((x) => x !== t), { keepOrder: ['Câu giới thiệu', 'Câu nêu hoạt động', 'Câu nêu đặc điểm'], explain: `${t === 'Câu giới thiệu' ? 'Câu giới thiệu trả lời câu hỏi Ai là gì?' : t === 'Câu nêu hoạt động' ? 'Câu nêu hoạt động trả lời câu hỏi Ai làm gì?' : 'Câu nêu đặc điểm trả lời câu hỏi Ai thế nào?'}` }); }
  ]);

  /* Dấu phẩy ngăn cách các từ cùng loại (Bài 24, 32) */
  const COMMA = [['Em thích đồ chơi', 'ô tô', 'máy bay'], ['Bố dạy em làm', 'đèn ông sao', 'diều giấy'], ['Các bạn', 'đá bóng', 'đá cầu', 'nhảy dây trên sân trường'], ['Chi nhận được', 'búp bê', 'hộp bút', 'đồng hồ báo thức'], ['Chú thỏ bông rất', 'mềm mại', 'dễ thương']];
  add('t4', [
    (lv) => { const [head, ...it] = pick(COMMA); const right = `${head} ${it.join(', ')}.`; const w1 = `${head}, ${it.join(' ')}.`; const w2 = `${head} ${it[0]} ${it.slice(1).join(', ')}.`.replace(/ ,/g, ','); const w3 = `${head} ${it.join(' ')}.`; return mc('Câu nào đặt dấu phẩy đúng chỗ?', right, [w1, w2, w3].filter((x) => x !== right), { explain: 'Dấu phẩy ngăn cách các từ ngữ cùng loại đứng liền nhau trong câu.' }); },
    (lv) => { const items = [['Tớ muốn xoá hình vẽ này', '.'], ['Cậu muốn tớ giúp gì nào', '?'], ['Cảm ơn cậu nhiều lắm', '!'], ['Tại sao vậy', '?'], ['Em sẽ làm xong bài tập trước', '.'], ['Thế từ “đường” đâu', '?'], ['Ôi, trường mình đẹp quá', '!']]; const [c, p] = pick(items); const NAME = { '.': 'Dấu chấm', '?': 'Dấu chấm hỏi', '!': 'Dấu chấm than' }; return mc(`Chọn dấu câu cho ô trống: “${c} ☐”`, NAME[p], Object.values(NAME).filter((x) => x !== NAME[p]), { keepOrder: Object.values(NAME), explain: p === '?' ? 'Câu hỏi dùng dấu chấm hỏi.' : p === '!' ? 'Câu bộc lộ cảm xúc dùng dấu chấm than.' : 'Câu kể dùng dấu chấm.' }); }
  ]);

  /* Viết hoa tên riêng địa lí (Bài 28) */
  const PLACE = [['Hà Nội', ['hà Nội', 'Hà nội', 'hà nội']], ['Lào Cai', ['lào Cai', 'Lào cai', 'lào cai']], ['sông Hồng', ['sông hồng', 'Sông hồng', 'sông hông']], ['Thành phố Hồ Chí Minh', ['Thành phố hồ Chí Minh', 'thành phố Hồ chí Minh', 'Thành phố Hồ Chí minh']], ['Đà Nẵng', ['đà Nẵng', 'Đà nẵng', 'đà nẵng']], ['Huế', ['huế', 'HUế', 'hUế']]];
  add('t8', [
    (lv) => { const [r, w] = pick(PLACE); return mc('Tên địa danh nào viết hoa đúng?', r, w, { explain: `Tên riêng địa lí viết hoa chữ cái đầu mỗi tiếng của tên riêng: ${r}.` }); }
  ]);

  /* Nhớ lại bài đọc trong sách (câu hỏi tự soạn, không chép văn bản) */
  const SGK_READ = [
    ['Tôi là học sinh lớp 2', 'Ngày khai trường, bạn nhỏ muốn điều gì?', 'Đến sớm nhất lớp', ['Được nghỉ học', 'Được mẹ đưa đi chơi', 'Ngủ thêm một chút']],
    ['Tôi là học sinh lớp 2', 'Các em lớp 1 trong ngày khai trường thế nào?', 'Rụt rè, níu chặt tay bố mẹ', ['Chạy nhảy khắp sân', 'Đến sớm nhất trường', 'Hát vang trên sân']],
    ['Ngày hôm qua đâu rồi?', 'Theo lời bố, làm gì để “ngày qua vẫn còn”?', 'Học hành chăm chỉ', ['Giữ tờ lịch cũ', 'Ngủ thật nhiều', 'Đi chơi thật xa']],
    ['Niềm vui của Bi và Bống', 'Bi và Bống nhìn thấy gì sau cơn mưa?', 'Cầu vồng', ['Mặt trăng', 'Bảy hũ vàng', 'Đàn chim']],
    ['Niềm vui của Bi và Bống', 'Không có hũ vàng, hai anh em định làm gì?', 'Vẽ tặng nhau những món quà', ['Đi tìm hũ vàng', 'Khóc vì buồn', 'Đi ngủ']],
    ['Làm việc thật là vui', 'Trong bài, con gà trống làm việc gì?', 'Gáy báo trời sắp sáng', ['Bắt sâu bảo vệ mùa màng', 'Báo phút, báo giờ', 'Nở hoa đón xuân']],
    ['Làm việc thật là vui', 'Bé làm những việc gì?', 'Làm bài, đi học, quét nhà, nhặt rau', ['Chỉ đi chơi', 'Chỉ xem ti vi', 'Ngủ cả ngày']],
    ['Em có xinh không?', 'Voi em hỏi mọi người câu gì?', 'Em có xinh không?', ['Em có khoẻ không?', 'Em có ngoan không?', 'Em có cao không?']],
    ['Em có xinh không?', 'Cuối cùng voi em hiểu ra điều gì?', 'Mình chỉ xinh đẹp khi đúng là voi', ['Phải có sừng mới đẹp', 'Phải có râu mới đẹp', 'Phải giống hươu mới đẹp']],
    ['Một giờ học', 'Thầy giáo cho cả lớp tập làm gì?', 'Tập nói trước lớp', ['Tập hát', 'Tập vẽ', 'Tập chạy']],
    ['Một giờ học', 'Nhờ đâu Quang tự tin hơn?', 'Thầy và các bạn động viên', ['Quang được thưởng quà', 'Quang đọc theo sách', 'Bạn nói giúp Quang']],
    ['Cây xấu hổ', 'Nghe tiếng động lạ, cây xấu hổ làm gì?', 'Co rúm mình lại', ['Vươn cao lên', 'Nở hoa', 'Hát vang']],
    ['Cây xấu hổ', 'Cây xấu hổ tiếc điều gì?', 'Không được nhìn thấy con chim xanh', ['Bị gió thổi', 'Không có nước', 'Bị lá khô rơi vào']],
    ['Cầu thủ dự bị', 'Vì sao lúc đầu chưa đội nào nhận gấu con?', 'Gấu chậm chạp, đá bóng chưa tốt', ['Gấu không thích bóng đá', 'Gấu đến muộn', 'Gấu hay cãi nhau']],
    ['Cầu thủ dự bị', 'Hằng ngày gấu con làm gì để đá bóng giỏi?', 'Đến sân từ sớm để luyện tập', ['Ngủ thật nhiều', 'Xem các bạn đá', 'Bỏ đi chơi']],
    ['Cô giáo lớp em', 'Khi học sinh chào, cô giáo đáp lại thế nào?', 'Cô mỉm cười thật tươi', ['Cô gật đầu im lặng', 'Cô vẫy tay chào', 'Cô không nghe thấy']],
    ['Thời khoá biểu', 'Thời khoá biểu cho biết điều gì?', 'Thời gian học các môn của từng ngày trong tuần', ['Tên các bạn trong lớp', 'Thực đơn bữa trưa', 'Điểm số của em']],
    ['Thời khoá biểu', 'Đọc thời khoá biểu theo trình tự nào?', 'Thứ - buổi - tiết - môn', ['Môn - tiết - buổi - thứ', 'Tiết - thứ - môn - buổi', 'Buổi - môn - thứ - tiết']],
    ['Cái trống trường em', 'Trong những ngày hè, trống trường thế nào?', 'Nằm ngẫm nghĩ, buồn vì vắng các bạn', ['Đánh vang suốt ngày', 'Được mang đi sửa', 'Đi chơi cùng các bạn']],
    ['Danh sách học sinh', 'Tên học sinh trong bản danh sách được xếp thế nào?', 'Theo thứ tự bảng chữ cái', ['Theo chiều cao', 'Theo tuổi', 'Ngẫu nhiên']],
    ['Em học vẽ', 'Bạn nhỏ vẽ con thuyền có cánh buồm màu gì?', 'Đỏ thắm', ['Xanh biếc', 'Trắng tinh', 'Vàng óng']],
    ['Cuốn sách của em', 'Người viết cuốn sách gọi là gì?', 'Tác giả', ['Nhà xuất bản', 'Mục lục', 'Người đọc']],
    ['Cuốn sách của em', 'Phần cho biết các mục chính và vị trí của chúng trong sách gọi là gì?', 'Mục lục', ['Tên sách', 'Tác giả', 'Bìa sách']],
    ['Cuốn sách của em', 'Tên nhà xuất bản thường được ghi ở đâu trên bìa sách?', 'Phía dưới bìa sách', ['Phía trên bìa sách', 'Ở giữa bìa sách', 'Ở trang cuối']],
    ['Gọi bạn', 'Bê vàng và dê trắng là gì của nhau?', 'Đôi bạn thân', ['Hai anh em', 'Hai người lạ', 'Hàng xóm mới']],
    ['Gọi bạn', 'Vì sao bê vàng phải đi tìm cỏ?', 'Trời hạn hán, suối cạn, cỏ khô', ['Bê vàng bị lạc', 'Dê trắng sai bê đi', 'Bê vàng muốn đi chơi']],
    ['Tớ nhớ cậu', 'Vì sao kiến và sóc phải xa nhau?', 'Nhà kiến chuyển đến khu rừng khác', ['Hai bạn giận nhau', 'Sóc đi học xa', 'Kiến bị lạc đường']],
    ['Tớ nhớ cậu', 'Kiến viết gì trong lá thư gửi sóc?', 'Sóc ơi, tớ cũng nhớ cậu!', ['Chào sóc!', 'Sóc thân mến!', 'Tạm biệt sóc!']],
    ['Chữ A và những người bạn', 'Chữ A đứng ở vị trí nào trong bảng chữ cái tiếng Việt?', 'Đứng đầu', ['Đứng cuối', 'Đứng giữa', 'Đứng thứ hai']],
    ['Chữ A và những người bạn', 'Chữ A muốn nhắn nhủ các bạn nhỏ điều gì?', 'Chăm đọc sách', ['Chăm xếp chữ cái', 'Chỉ học chữ A', 'Chăm chơi']],
    ['Nhím nâu kết bạn', 'Lúc đầu nhím nâu là bạn thế nào?', 'Hiền lành, nhút nhát', ['Nghịch ngợm', 'Hay khoe khoang', 'Dữ tợn']],
    ['Nhím nâu kết bạn', 'Vì sao nhím nâu nhận lời kết bạn với nhím trắng?', 'Nhím trắng tốt bụng, không có bạn thì buồn', ['Nhím trắng cho nhím nâu quà', 'Nhím trắng bắt phải chơi', 'Vì trời mưa to']],
    ['Thả diều', 'Trong bài thơ, cánh diều được so sánh với những gì?', 'Trăng vàng, chiếc thuyền, hạt cau, lưỡi liềm', ['Con chim, đám mây', 'Bông hoa, chiếc lá', 'Ngôi sao, mặt trời']],
    ['Tớ là lê-gô', 'Đồ chơi lê-gô còn được gọi là gì?', 'Đồ chơi lắp ráp', ['Đồ chơi nhồi bông', 'Đồ chơi điện tử', 'Đồ chơi dân gian']],
    ['Rồng rắn lên mây', 'Nếu thầy thuốc bắt được khúc đuôi thì sao?', 'Bạn khúc đuôi đổi vai làm thầy thuốc', ['Trò chơi kết thúc', 'Cả nhóm thắng', 'Thầy thuốc phải hát']],
    ['Nặn đồ chơi', 'Bé nặn thằng chuột để tặng ai?', 'Chú mèo', ['Bà', 'Mẹ', 'Cha']],
    ['Sự tích hoa tỉ muội', 'Hai chị em trong truyện tên là gì?', 'Nết và Na', ['Bi và Bống', 'An và Mai', 'Hoa và Lan']],
    ['Sự tích hoa tỉ muội', 'Vì sao dân làng đặt tên hoa là hoa tỉ muội?', 'Hoa đẹp như tình chị em Nết và Na', ['Hoa có màu đỏ', 'Hoa mọc bên sườn núi', 'Bụt đặt tên cho hoa']],
    ['Em mang về yêu thương', 'Em bé mang đến cho gia đình điều gì?', 'Tình yêu thương', ['Nắng vàng và biển rộng', 'Mây và hoa', 'Quả nhãn']],
    ['Mẹ', 'Trong đêm hè oi bức, mẹ làm gì cho con ngủ?', 'Ngồi đưa võng, quạt cho con', ['Kể chuyện cổ tích', 'Bật đèn sáng', 'Hát thật to']],
    ['Trò chơi của bố', 'Khi chơi “ăn cỗ”, bố dạy Hường nết ngoan nào?', 'Lễ phép, đón đồ bằng hai tay', ['Biết nấu ăn', 'Ăn thật nhanh', 'Chăm quét nhà']],
    ['Cánh cửa nhớ bà', 'Khi cháu còn nhỏ, ai cài then trên của cánh cửa?', 'Bà', ['Cháu', 'Bố', 'Mẹ']],
    ['Thương ông', 'Khi ông bị đau chân, Việt đã làm gì?', 'Để ông vịn vai rồi đỡ ông lên', ['Mang gậy đến cho ông', 'Chạy đi chơi', 'Gọi bác sĩ']],
    ['Ánh sáng của yêu thương', 'Ê-đi-xơn làm cách nào để phòng sáng hơn?', 'Đặt đèn nến trước tấm gương', ['Mở toang cửa sổ', 'Đốt lửa to', 'Ra ngoài sân cho sáng']],
    ['Chơi chong chóng', 'An nghĩ ra cách gì để bé Mai thắng?', 'Cho em giơ chong chóng trước quạt máy', ['Chạy chậm lại', 'Đổi chong chóng cho em', 'Không chơi nữa']]
  ];
  T.push({
    id: 't14', chu: 'Đọc hiểu', name: 'Nhớ lại bài đọc trong sách', sgk: 'Bài 1–32 · Tiếng Việt 2 tập một',
    gens: [(lv) => { const [title, q, a, w] = pick(SGK_READ); return mc(`Bài “${title}”: ${q}`, a, w, { explain: `Trong bài “${title}”: ${a}${/[.!?]$/.test(a) ? '' : '.'}` }); }]
  });

  /* Nói và đáp lời: chào hỏi, cảm ơn, xin lỗi, lịch sự (phần Nói và nghe của sách) */
  const POLITE = [
    ['Câu nào thể hiện thái độ lịch sự?', 'Dạ, cháu xin bác bát miến ạ.', ['Đưa tôi bát miến!', 'Bát miến đâu?', 'Cho cái bát miến.']],
    ['Bạn va vào em làm em ngã. Bạn nên nói gì?', 'Xin lỗi bạn, mình không cố ý.', ['Tại bạn đứng đấy.', 'Đứng dậy đi.', 'Không sao đâu.']],
    ['Bạn nhặt giúp em cái bút bị rơi. Em nói gì?', 'Cảm ơn bạn nhé!', ['Bút của tớ đấy.', 'Sao bạn nhặt chậm thế?', 'Đưa đây.']],
    ['Bạn bị ốm phải nghỉ học. Em nên nói gì để an ủi bạn?', 'Bạn nghỉ ngơi cho khoẻ nhé, mình sẽ chép bài giúp bạn.', ['Bạn ốm thì kệ bạn.', 'Mai bạn đi học đi.', 'Ai bảo bạn ốm.']],
    ['Sinh nhật bạn, em nói gì?', 'Chúc mừng sinh nhật bạn!', ['Bạn mấy tuổi rồi?', 'Quà của tớ đâu?', 'Tớ về đây.']],
    ['Đến lớp gặp cô giáo, em nói gì?', 'Em chào cô ạ!', ['Chào!', 'Cô đến muộn thế.', 'Ê, cô ơi!']],
    ['Trước khi đến trường, em chào mẹ thế nào?', 'Con chào mẹ, con đi học ạ!', ['Con đi đây.', 'Mẹ đưa con tiền đi.', 'Đi học chán quá.']],
    ['Bạn chuyển đến trường khác. Em nói gì khi chia tay?', 'Tạm biệt bạn, nhớ giữ liên lạc với mình nhé!', ['Bạn đi luôn đi.', 'Kệ bạn.', 'Mình không quan tâm.']],
    ['Bạn viết chữ rất đẹp. Em khen bạn thế nào?', 'Chữ bạn đẹp quá!', ['Chữ bạn bình thường.', 'Viết thế ai chẳng được.', 'Chữ tớ đẹp hơn.']],
    ['Mẹ hướng dẫn em học bài. Em nói câu nào thể hiện lòng biết ơn?', 'Con cảm ơn mẹ đã giúp con học bài ạ.', ['Mẹ giảng chậm quá.', 'Con tự làm được rồi.', 'Mẹ làm hộ con đi.']]
  ];
  T.push({
    id: 't15', chu: 'Nói và nghe', name: 'Nói và đáp lời (chào, cảm ơn, xin lỗi, chúc mừng)', sgk: 'Bài 1, 7, 18, 19, 28 · Nói và nghe',
    gens: [(lv) => { const [q, a, w] = pick(POLITE); return mc(q, a, w, { explain: `Nên nói: “${a}”` }); }]
  });

  /* Đọc thời khoá biểu, danh sách học sinh (Bài 10, 12) */
  const SUBJ = ['Toán', 'Tiếng Việt', 'Tiếng Anh', 'Âm nhạc', 'Mĩ thuật', 'Đạo đức', 'Tự nhiên và Xã hội', 'Giáo dục thể chất'];
  const DAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu'];
  const tkbTable = (tkb) => `<table class="tkb"><thead><tr><th>Tiết</th>${DAYS.map((d) => `<th>${d}</th>`).join('')}</tr></thead><tbody>${[0, 1, 2, 3].map((i) => `<tr><td>${i + 1}</td>${DAYS.map((d) => `<td>${tkb[d][i]}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const makeTkb = () => { const tkb = {}; const special = shuffle(['Âm nhạc', 'Mĩ thuật', 'Đạo đức', 'Tự nhiên và Xã hội', 'Giáo dục thể chất']); DAYS.forEach((d, k) => { tkb[d] = shuffle(['Tiếng Việt', 'Tiếng Việt', 'Toán', special[k]]); }); return tkb; };
  const KID_NAMES = ['Trần Trường An', 'Nguyễn Hà Anh', 'Đỗ Duy Bắc', 'Vũ Tiến Bình', 'Lê Thị Cúc', 'Phạm Minh Đức', 'Lê Hương Giang', 'Lê Gia Hân', 'Nguyễn Thanh Hương', 'Trịnh Cao Khải', 'Phùng Minh Khánh', 'Trần Hải Phong'];
  T.push({
    id: 't16', chu: 'Đi học vui sao', name: 'Đọc thời khoá biểu, danh sách học sinh', sgk: 'Bài 10, 12 · trang 44, 52',
    gens: [
      (lv) => { const tkb = makeTkb(); const subj = pick(['Âm nhạc', 'Mĩ thuật', 'Đạo đức', 'Tự nhiên và Xã hội', 'Giáo dục thể chất']); const day = DAYS.find((d) => tkb[d].includes(subj)); return mc(`Xem thời khoá biểu: lớp có tiết ${subj} vào thứ mấy?`, day, DAYS.filter((d) => d !== day).slice(0, 3), { visual: tkbTable(tkb), explain: `Tìm ô ghi “${subj}” rồi nhìn lên đầu cột: ${day}.` }); },
      (lv) => { const tkb = makeTkb(); const day = pick(DAYS); const n = tkb[day].filter((x) => x === 'Tiếng Việt').length; return num(`Xem thời khoá biểu: ${day} có mấy tiết Tiếng Việt?`, n, { visual: tkbTable(tkb), explain: `Đếm các ô “Tiếng Việt” trong cột ${day}: ${n} tiết.` }); },
      (lv) => { const tkb = makeTkb(); const day = pick(DAYS), i = rnd(0, 3); return mc(`Xem thời khoá biểu: tiết ${i + 1} ${day.toLowerCase()} học môn gì?`, tkb[day][i], SUBJ.filter((x) => x !== tkb[day][i]).slice(0, 3), { visual: tkbTable(tkb), explain: `Cột ${day}, hàng tiết ${i + 1}: ${tkb[day][i]}.` }); },
      (lv) => { const list = sample(KID_NAMES, 5); const sorted = list.slice().sort((a, b) => a.split(' ').pop().localeCompare(b.split(' ').pop(), 'vi')); const k = rnd(1, 5); return mc(`Xếp tên các bạn theo thứ tự bảng chữ cái của tên (chữ cuối): ${list.join('; ')}. Bạn nào đứng thứ ${k}?`, sorted[k - 1], list.filter((x) => x !== sorted[k - 1]).slice(0, 3), { explain: `Thứ tự đúng: ${sorted.join('; ')}.` }); }
    ]
  });

  const spellGame = (lv) => {
    let pool = SPELL_GAME.filter((x) => x[2] === lv);
    const [w, hint] = pick(pool);
    const L = letters(w);
    let tiles = shuffle(L), k = 0;
    while (k++ < 12 && L.length > 1 && tiles.join('') === L.join('')) tiles = shuffle(L);
    const pic = SPELL_PIC[w];
    return { kind: 'spell', q: `Đố em: ${hint} Xếp các chữ cái thành từ đúng.`, tiles, answer: w, explain: `Từ đúng là “${w}”: ${L.join(' – ')}.`, visual: pic && lv === 1 ? `<div class="pic-hero">${img(pic, 'Tranh gợi ý', 'pic big')}</div>` : undefined };
  };
  T.push({
    id: 't13', chu: 'Trò chơi chữ', name: 'Xếp chữ cái thành từ', sgk: 'Ôn chính tả và vốn từ cả học kì',
    gens: [spellGame]
  });

  /* ---------- Tranh minh hoạ: nhìn tranh, chọn từ (bộ hình Fluent Emoji, MIT) ---------- */
  const SPELL_PIC = { 'cặp': 'backpack', 'bút': 'pencil', 'vở': 'notebook', 'mèo': 'catfull', 'gà': 'rooster', 'cá': 'fish', 'diều': 'kite', 'hoa': 'flower', 'sách': 'book', 'trường': 'school', 'xe': 'bicycle', 'gấu': 'teddy', 'bóng': 'ball', 'rùa': 'turtle', 'trăng': 'moon', 'bà': 'grandma', 'ông': 'grandpa', 'mẹ': 'woman' };
  /* [tên hình, từ đúng, các từ viết sai/nhiễu, loại từ] */
  const PICS = [
    ['buffalo', 'con trâu', ['con châu', 'con trau', 'con bò'], 'vật'], ['cow', 'con bò', ['con bõ', 'con trâu', 'con dê'], 'vật'], ['pig', 'con lợn', ['con nợn', 'con lợm', 'con chó'], 'vật'],
    ['rooster', 'con gà trống', ['con gà chống', 'con ga trống', 'con vịt'], 'vật'], ['duck', 'con vịt', ['con vịch', 'con dịt', 'con ngỗng'], 'vật'], ['fish', 'con cá', ['con cà', 'con ká', 'con tôm'], 'vật'],
    ['bird', 'con chim', ['con trim', 'con chiêm', 'con gà'], 'vật'], ['butterfly', 'con bướm', ['con bước', 'con bươm', 'con ong'], 'vật'], ['bee', 'con ong', ['con onh', 'con oong', 'con bướm'], 'vật'],
    ['turtle', 'con rùa', ['con dùa', 'con rua', 'con ếch'], 'vật'], ['frog', 'con ếch', ['con ết', 'con ích', 'con cóc'], 'vật'], ['owl', 'con cú', ['con cụ', 'con kú', 'con quạ'], 'vật'],
    ['monkey', 'con khỉ', ['con khĩ', 'con khi', 'con mèo'], 'vật'], ['penguin', 'chim cánh cụt', ['chim cánh cục', 'chim cáng cụt', 'con vịt'], 'vật'],
    ['pencil', 'bút chì', ['bút trì', 'bút chỉ', 'thước kẻ'], 'đồ dùng'], ['book', 'quyển sách', ['quyển xách', 'quyển sạch', 'quyển vở'], 'đồ dùng'], ['notebook', 'quyển vở', ['quyển dở', 'quyển võ', 'quyển sách'], 'đồ dùng'],
    ['backpack', 'cặp sách', ['cặp xách', 'cập sách', 'hộp bút'], 'đồ dùng'], ['ruler', 'thước kẻ', ['thướt kẻ', 'thước kẽ', 'bút chì'], 'đồ dùng'], ['crayon', 'bút sáp màu', ['bút xáp màu', 'bút sắp màu', 'bút mực'], 'đồ dùng'],
    ['clock', 'đồng hồ', ['đồng hố', 'đồn hồ', 'cái chuông'], 'đồ dùng'], ['umbrella', 'cái ô', ['cái ố', 'cái o', 'cái nón'], 'đồ dùng'], ['broom', 'cái chổi', ['cái trổi', 'cái chỗi', 'cái xẻng'], 'đồ dùng'],
    ['basket', 'cái giỏ', ['cái dỏ', 'cái giõ', 'cái túi'], 'đồ dùng'], ['shirt', 'áo phông', ['áo fông', 'áo phôn', 'quần đùi'], 'đồ dùng'], ['hat', 'mũ lưỡi trai', ['mũ lưỡi chai', 'mủ lưỡi trai', 'nón lá'], 'đồ dùng'],
    ['ball', 'quả bóng', ['quả bống', 'quả bón', 'con quay'], 'đồ chơi'], ['kite', 'con diều', ['con dìu', 'con diêu', 'quả bóng'], 'đồ chơi'], ['teddy', 'gấu bông', ['gấu bôn', 'gâu bông', 'búp bê'], 'đồ chơi'],
    ['balloon', 'bóng bay', ['bóng bai', 'bón bay', 'con diều'], 'đồ chơi'], ['bicycle', 'xe đạp', ['se đạp', 'xe đạt', 'xe máy'], 'xe'],
    ['mango', 'quả xoài', ['quả soài', 'quả xoái', 'quả cam'], 'quả'], ['orange', 'quả cam', ['quả cang', 'quả căm', 'quả quýt chua'], 'quả'], ['banana', 'quả chuối', ['quả truối', 'quả chuổi', 'quả na'], 'quả'],
    ['watermelon', 'quả dưa hấu', ['quả dưa hâu', 'quả giưa hấu', 'quả bí'], 'quả'], ['pineapple', 'quả dứa', ['quả giứa', 'quả dửa', 'quả mít'], 'quả'], ['coconut', 'quả dừa', ['quả giừa', 'quả dứa', 'quả dưa'], 'quả'],
    ['grapes', 'chùm nho', ['trùm nho', 'chùm nhô', 'chùm vải'], 'quả'], ['strawberry', 'quả dâu tây', ['quả giâu tây', 'quả dâu tay', 'quả táo'], 'quả'], ['apple', 'quả táo', ['quả tráo', 'quả táu', 'quả lê'], 'quả'],
    ['sunflower', 'hoa hướng dương', ['hoa hướn dương', 'hoa hướng giương', 'hoa sen'], 'cây'], ['lotus', 'hoa sen', ['hoa xen', 'hoa sên', 'hoa hồng'], 'cây'], ['tree', 'cây xanh', ['cây sanh', 'cay xanh', 'bông hoa'], 'cây'],
    ['school', 'trường học', ['chường học', 'trường hộc', 'nhà ở'], 'nơi'], ['house', 'ngôi nhà', ['ngôi nha', 'ngồi nhà', 'trường học'], 'nơi'], ['bus', 'xe buýt', ['xe búyt', 'se buýt', 'xe đạp'], 'xe'],
    ['boat', 'con thuyền', ['con thuền', 'con thuyên', 'ô tô'], 'xe'], ['car', 'ô tô', ['ô tố', 'o tô', 'xe buýt'], 'xe'], ['sun', 'ông mặt trời', ['ông mặt chời', 'ông mặc trời', 'mặt trăng'], 'trời'],
    ['moon', 'mặt trăng', ['mặt chăng', 'mặc trăng', 'ngôi sao'], 'trời'], ['rainbow', 'cầu vồng', ['cầu dồng', 'cầu vòng', 'đám mây'], 'trời'], ['cloud', 'đám mây', ['đám mấy', 'đám mai', 'cầu vồng'], 'trời'],
    ['rice', 'bát cơm', ['bát cớm', 'bác cơm', 'bát phở'], 'đồ ăn'], ['noodle', 'bát phở', ['bát phỡ', 'bát fở', 'bát cơm'], 'đồ ăn'], ['egg', 'quả trứng', ['quả chứng', 'quả trừng', 'quả bóng'], 'đồ ăn'],
    ['grandma', 'bà', ['ba', 'bá', 'mẹ'], 'người'], ['grandpa', 'ông', ['ôn', 'óng', 'bố'], 'người'], ['teacher', 'cô giáo', ['cô dáo', 'cô giao', 'bác sĩ'], 'người'], ['baby', 'em bé', ['em bế', 'em be', 'anh trai'], 'người']
  ];
  const picCard = (name) => `<div class="pic-hero">${img(name, 'Tranh', 'pic big')}</div>`;
  T.push({
    id: 't17', chu: 'Nhìn tranh, học từ', name: 'Nhìn tranh, chọn từ viết đúng', sgk: 'Vốn từ, chính tả các chủ điểm học kì 1',
    gens: [
      /* Mức 1: chọn tên đúng của vật trong tranh (nhiễu là vật khác) */
      (lv) => { const [pic, w, wr] = pick(PICS); const others = sample(PICS.filter((x) => x[1] !== w && !wr.includes(x[1])), 3).map((x) => x[1]); return mc(lv === 1 ? 'Tranh vẽ gì? Chọn từ đúng.' : 'Tranh vẽ gì? Chọn tên đúng và viết đúng chính tả.', w, lv === 1 ? others : wr.slice(0, 2).concat(others[0]), { visual: picCard(pic), explain: `Tranh vẽ ${w}. Viết đúng là “${w}”.` }); },
      /* Mức 2-3: chọn cách viết đúng chính tả */
      (lv) => { const [pic, w, wr] = pick(PICS); return mc('Tranh vẽ gì? Chọn tên đúng và viết đúng chính tả.', w, wr.slice(0, lv === 1 ? 1 : 2).concat(wr[2]), { visual: picCard(pic), explain: `Viết đúng là “${w}”.` }); },
      /* Xếp nhóm: tranh này thuộc nhóm từ nào */
      (lv) => { const groups = { 'vật': 'Từ chỉ con vật', 'đồ dùng': 'Từ chỉ đồ dùng', 'đồ chơi': 'Từ chỉ đồ chơi', 'quả': 'Từ chỉ hoa quả', 'người': 'Từ chỉ người' }; const pool = PICS.filter((x) => groups[x[3]]); const [pic, w, , g2] = pick(pool); return mc(`Từ “${w}” (trong tranh) thuộc nhóm nào?`, groups[g2], Object.values(groups).filter((x) => x !== groups[g2]).slice(0, 3), { visual: picCard(pic), explain: `“${w}” là ${groups[g2].toLowerCase().replace('từ chỉ ', '')}, nên thuộc nhóm “${groups[g2]}”.` }); }
    ]
  });

  g.TV = { topics: T, READINGS, SPELL_GAME, letters, PICS };
})(window);
