/* Ngân hàng sinh đề Tiếng Việt 3, học kì 1 – bám theo mục lục SGK Tiếng Việt 3 tập một (Kết nối tri thức với cuộc sống).
   Bài đọc hiểu, câu ví dụ đều tự soạn theo chủ điểm của sách, không chép nguyên văn SGK. Mã chủ đề: e1…e14. */
(function (g) {
  const { pick, shuffle, sample, mc, rnd } = g.U;

  const CHU = ['Những trải nghiệm thú vị', 'Cổng trường rộng mở', 'Mái nhà yêu thương', 'Cộng đồng gắn bó'];

  /* ---------- Từ ngữ ---------- */
  const WORDS = {
    'sự vật': ['cánh đồng', 'con đê', 'bãi biển', 'cây phượng', 'quyển sổ', 'ngọn hải đăng', 'chiếc áo ấm', 'bậc đá', 'thư viện', 'cái nồi', 'ông nội', 'con sóng', 'chú bộ đội', 'cô y tá', 'cái thang', 'vầng trăng', 'mái nhà', 'khăn quàng đỏ'],
    'hoạt động': ['tập bơi', 'nấu cơm', 'tưới rau', 'leo núi', 'mượn sách', 'nhặt vỏ sò', 'xếp hàng', 'chào cờ', 'lau nhà', 'đan áo', 'thả diều', 'giặt khăn', 'chăm sóc', 'trò chuyện', 'kể chuyện', 'tập thể dục', 'phơi thóc', 'hái chè'],
    'đặc điểm': ['xanh ngắt', 'rực rỡ', 'mát rượi', 'chói chang', 'thơm phức', 'hiền hậu', 'vui vẻ', 'cao vút', 'lấp lánh', 'mềm mại', 'ấm áp', 'chăm chỉ', 'gọn gàng', 'nhanh nhẹn', 'trong veo', 'vàng óng', 'bao la', 'cần cù']
  };
  const TAGGED = [
    { s: 'Bố dạy em tập bơi ở bể bơi.', hd: 'tập bơi', sv: 'bể bơi', dd: null },
    { s: 'Bầu trời mùa hè xanh ngắt.', hd: null, sv: 'bầu trời', dd: 'xanh ngắt' },
    { s: 'Bà nội đang đan chiếc áo len.', hd: 'đan', sv: 'áo len', dd: null },
    { s: 'Hoa phượng nở đỏ rực sân trường.', hd: 'nở', sv: 'hoa phượng', dd: 'đỏ rực' },
    { s: 'Chú mèo mướp nằm sưởi nắng.', hd: 'sưởi nắng', sv: 'mèo mướp', dd: null },
    { s: 'Ngọn hải đăng cao vút giữa biển.', hd: null, sv: 'hải đăng', dd: 'cao vút' },
    { s: 'Mẹ nấu canh chua rất ngon.', hd: 'nấu', sv: 'canh chua', dd: 'ngon' },
    { s: 'Các bạn xếp hàng vào thư viện.', hd: 'xếp hàng', sv: 'thư viện', dd: null },
    { s: 'Nước biển trong veo.', hd: null, sv: 'nước biển', dd: 'trong veo' },
    { s: 'Ông tưới cây trong vườn mỗi sáng.', hd: 'tưới', sv: 'vườn', dd: null }
  ];

  /* ---------- Kiểu câu ---------- */
  const SENT_KIND = {
    'Câu giới thiệu': ['Đây là ngôi trường của em.', 'Bố em là kĩ sư cầu đường.', 'Hà Nội là thủ đô của nước ta.', 'Bạn Minh là lớp trưởng lớp 3A.', 'Cô Lan là thủ thư của trường.', 'Đây là bà ngoại của mình.'],
    'Câu nêu hoạt động': ['Chúng em trồng cây ở vườn trường.', 'Bố em sửa chiếc xe đạp cũ.', 'Các bạn đang tập văn nghệ.', 'Mẹ đi chợ từ sáng sớm.', 'Đàn cò bay về tổ.', 'Bé Na giúp bà nhặt rau.'],
    'Câu nêu đặc điểm': ['Bãi cát trắng mịn.', 'Lớp học của em rất sáng sủa.', 'Đôi mắt của bà hiền từ.', 'Những quả cam chín vàng óng.', 'Gió biển mát rượi.', 'Con đường đến trường rợp bóng cây.']
  };
  const SENT_FUNC = {
    'Câu kể': ['Em đi học lúc sáu giờ rưỡi.', 'Nhà em ở gần bờ sông.', 'Hôm qua lớp em được đi thăm vườn quốc gia.', 'Ông em thích đọc báo buổi sáng.', 'Trường em có một thư viện xanh.'],
    'Câu hỏi': ['Bạn đã đọc quyển truyện này chưa?', 'Vì sao lá cây lại có màu xanh?', 'Ai là người trực nhật hôm nay?', 'Khi nào lớp mình đi tham quan?', 'Cậu thích mùa nào nhất?'],
    'Câu cảm': ['Ôi, biển đẹp quá!', 'Chà, chiếc bánh thơm thật!', 'Bạn Nam vẽ giỏi quá!', 'Ồ, cầu vồng kìa!', 'Ngày khai giảng vui ơi là vui!'],
    'Câu khiến': ['Em hãy đóng cửa sổ lại giúp cô!', 'Các con nhớ đội mũ khi ra nắng nhé!', 'Bạn cho mình mượn cái thước nhé!', 'Đừng đùa nghịch khi qua đường!', 'Cả lớp giữ trật tự!']
  };
  const MARK = { 'Câu kể': '.', 'Câu hỏi': '?', 'Câu cảm': '!', 'Câu khiến': '!' };
  /* Câu thiếu dấu: [câu không dấu cuối, dấu đúng] */
  const PUNCT = [
    ['Mẹ ơi, mấy giờ bố về', '?'], ['Năm nay em lên lớp ba', '.'], ['Ôi, đàn cá đẹp quá', '!'], ['Bạn có thích đi biển không', '?'], ['Sáng nay trời mưa to', '.'], ['A, mẹ về', '!'],
    ['Ai đã vẽ bức tranh này', '?'], ['Chiếc lá vàng rơi nhẹ xuống sân', '.'], ['Chà, con diều bay cao quá', '!'], ['Thư viện mở cửa lúc mấy giờ', '?'], ['Ông em là cựu chiến binh', '.'], ['Chà, bạn Lan hát hay quá', '!']
  ];
  const COLON = [
    ['Mẹ dặn em_ “Con nhớ khoá cửa nhé!”', ':', 'Dấu hai chấm báo hiệu sau đó là lời nói của nhân vật.'],
    ['Trong vườn có nhiều loại cây_ cam, bưởi, nhãn, xoài.', ':', 'Dấu hai chấm báo hiệu phần liệt kê.'],
    ['Cô giáo hỏi_ “Ai đã làm xong bài?”', ':', 'Dấu hai chấm đặt trước lời nói của nhân vật.'],
    ['Cặp sách của em có_ sách, vở, bút và thước kẻ.', ':', 'Dấu hai chấm báo hiệu phần liệt kê.'],
    ['Hè này em được đi biển_ Em rất vui.', '.', 'Hết một ý trọn vẹn, ta dùng dấu chấm.'],
    ['Bạn Minh nói_ “Mình sẽ cố gắng hơn.”', ':', 'Dấu hai chấm đặt trước lời nói của nhân vật.'],
    ['Mùa hè có nhiều trò chơi thú vị_ thả diều, tắm sông, bắt dế.', ':', 'Dấu hai chấm báo hiệu phần liệt kê.'],
    ['Sáng sớm, bà đã ra vườn_ Bà hái rau nấu canh.', '.', 'Hết một ý trọn vẹn, ta dùng dấu chấm.']
  ];

  /* ---------- So sánh ---------- */
  const COMPARE = [
    { s: 'Mặt trăng tròn như chiếc đĩa bạc.', a: 'mặt trăng', b: 'chiếc đĩa bạc', w: 'như' },
    { s: 'Tiếng ve kêu như một dàn đồng ca.', a: 'tiếng ve', b: 'dàn đồng ca', w: 'như' },
    { s: 'Cô giáo như mẹ hiền của em.', a: 'cô giáo', b: 'mẹ hiền', w: 'như' },
    { s: 'Những bậc đá tựa chiếc thang dẫn lên mây.', a: 'những bậc đá', b: 'chiếc thang', w: 'tựa' },
    { s: 'Ngọn hải đăng giống một người lính gác biển.', a: 'ngọn hải đăng', b: 'người lính gác', w: 'giống' },
    { s: 'Mắt bé tròn như hai hạt nhãn.', a: 'mắt bé', b: 'hai hạt nhãn', w: 'như' },
    { s: 'Ông mặt trời là chiếc đèn lồng đỏ.', a: 'ông mặt trời', b: 'chiếc đèn lồng đỏ', w: 'là' },
    { s: 'Lá cờ đỏ thắm như ngọn lửa.', a: 'lá cờ', b: 'ngọn lửa', w: 'như' },
    { s: 'Bàn tay mẹ ấm như tia nắng sớm.', a: 'bàn tay mẹ', b: 'tia nắng sớm', w: 'như' },
    { s: 'Cánh đồng lúa chín như tấm thảm vàng.', a: 'cánh đồng lúa', b: 'tấm thảm vàng', w: 'như' }
  ];
  const NO_COMPARE = ['Mặt trăng chiếu sáng cả khu vườn.', 'Tiếng ve kêu râm ran trên cành.', 'Cô giáo đang giảng bài.', 'Em leo lên những bậc đá.', 'Ngọn hải đăng đứng giữa biển.', 'Bé có đôi mắt đen láy.', 'Mẹ đi làm về muộn.', 'Lá cờ bay phấp phới.'];

  /* ---------- Trái nghĩa ---------- */
  const ANTONYM = [['cao', 'thấp'], ['nhanh', 'chậm'], ['sáng', 'tối'], ['nóng', 'lạnh'], ['vui', 'buồn'], ['khoẻ', 'yếu'], ['dài', 'ngắn'], ['đầy', 'vơi'], ['trước', 'sau'], ['chăm chỉ', 'lười biếng'], ['dũng cảm', 'hèn nhát'], ['sạch', 'bẩn'], ['mới', 'cũ'], ['rộng', 'hẹp'], ['xa', 'gần'], ['thắng', 'thua'], ['khóc', 'cười'], ['to', 'nhỏ'], ['ngọt', 'đắng'], ['nặng', 'nhẹ'], ['im lặng', 'ồn ào']];

  /* ---------- Vốn từ theo chủ điểm ---------- */
  const TOPIC_WORDS = {
    'mùa hè': ['nắng chói chang', 'tiếng ve', 'hoa phượng', 'tắm biển', 'nghỉ hè', 'oi bức', 'dưa hấu', 'quạt mát'],
    'nhà trường': ['lớp học', 'sân trường', 'bảng lớp', 'bàn ghế', 'giờ ra chơi', 'lễ khai giảng', 'bục giảng', 'trống trường'],
    'thư viện': ['giá sách', 'thẻ thư viện', 'mượn sách', 'trả sách', 'phiếu mượn', 'tủ sách', 'phòng đọc', 'mục lục sách'],
    'người thân': ['ông bà', 'cha mẹ', 'anh chị', 'cô dì', 'chú bác', 'em gái', 'cậu mợ', 'anh họ'],
    'nghề nghiệp': ['bác sĩ', 'kĩ sư', 'nông dân', 'giáo viên', 'công nhân', 'thợ may', 'lính cứu hoả', 'đầu bếp'],
    'thành thị': ['nhà cao tầng', 'đường phố', 'xe buýt', 'siêu thị', 'công viên', 'đèn giao thông'],
    'nông thôn': ['cánh đồng', 'luỹ tre', 'con trâu', 'mái đình', 'bờ ruộng', 'ao làng']
  };
  const JOB = [['Người chữa bệnh cho mọi người là', 'bác sĩ'], ['Người trồng lúa, trồng rau là', 'nông dân'], ['Người dạy học là', 'giáo viên'], ['Người dập tắt đám cháy là', 'lính cứu hoả'], ['Người may quần áo là', 'thợ may'], ['Người nấu ăn ở nhà hàng là', 'đầu bếp'], ['Người lái máy bay là', 'phi công'], ['Người canh giữ biên giới, biển đảo là', 'bộ đội']];
  const KIN = [['Anh của bố em gọi là', 'bác'], ['Em trai của bố em gọi là', 'chú'], ['Em trai của mẹ em gọi là', 'cậu'], ['Em gái của mẹ em gọi là', 'dì'], ['Chị gái của bố em gọi là', 'bác'], ['Mẹ của mẹ em gọi là', 'bà ngoại'], ['Bố của bố em gọi là', 'ông nội'], ['Con của chú em gọi là', 'anh, chị hoặc em họ']];

  /* ---------- Chính tả ---------- */
  /* Âm đầu: [từ có chỗ trống, đáp án, lựa chọn] */
  const SPELL_START = [
    ['con _iến', 'k', ['c', 'k']], ['_ỉ niệm', 'k', ['c', 'k']], ['cái _ẻng', 'k', ['c', 'k']], ['_ì nghỉ', 'k', ['c', 'k']], ['_on cò', 'c', ['c', 'k']], ['_ánh rừng', 'c', ['c', 'k']], ['_ổng trường', 'c', ['c', 'k']],
    ['_ồ ghề', 'g', ['g', 'gh']], ['_i chép', 'gh', ['g', 'gh']], ['_ặp lại', 'g', ['g', 'gh']], ['cái _ế', 'gh', ['g', 'gh']], ['_ỗ quý', 'g', ['g', 'gh']], ['con _ẹ', 'gh', ['g', 'gh']],
    ['_ỉ ngơi', 'ngh', ['ng', 'ngh']], ['_ọn núi', 'ng', ['ng', 'ngh']], ['_iêng ngả', 'ngh', ['ng', 'ngh']], ['_ày hè', 'ng', ['ng', 'ngh']], ['_ề nghiệp', 'ngh', ['ng', 'ngh']], ['_ước nhìn', 'ng', ['ng', 'ngh']],
    ['_ải nghiệm', 'tr', ['ch', 'tr']], ['_ăm sóc', 'ch', ['ch', 'tr']], ['bóng _uyền', 'ch', ['ch', 'tr']], ['_òn xoe', 'tr', ['ch', 'tr']], ['_ân thành', 'ch', ['ch', 'tr']], ['_uyện trò', 'tr', ['ch', 'tr']], ['_ợ giúp', 'tr', ['ch', 'tr']], ['_ơi chuyền', 'ch', ['ch', 'tr']],
    ['_ẫy tay', 'v', ['v', 'd']], ['_ỗ dành', 'd', ['v', 'd']], ['_ững vàng', 'v', ['v', 'd']], ['_ịu dàng', 'd', ['v', 'd']], ['_ui chơi', 'v', ['v', 'd']], ['_ành dụm', 'd', ['v', 'd']],
    ['_âu xa', 's', ['s', 'x']], ['_ung quanh', 'x', ['s', 'x']], ['_ắc màu', 's', ['s', 'x']], ['_inh xắn', 'x', ['s', 'x']], ['_ương sớm', 's', ['s', 'x']], ['_ôn xao', 'x', ['s', 'x']], ['_ẻ chia', 's', ['s', 'x']], ['ngôi _ao', 's', ['s', 'x']],
    ['_ộn ràng', 'r', ['r', 'd', 'gi']], ['_ó mát', 'gi', ['r', 'd', 'gi']], ['_ạy dỗ', 'd', ['r', 'd', 'gi']], ['_ữ gìn', 'gi', ['r', 'd', 'gi']], ['_ực rỡ', 'r', ['r', 'd', 'gi']], ['_ẻo dai', 'd', ['r', 'd', 'gi']], ['_ặt giũ', 'gi', ['r', 'd', 'gi']], ['_ừng cây', 'r', ['r', 'd', 'gi']],
    ['_ặng lẽ', 'l', ['l', 'n']], ['_ồng nàn', 'n', ['l', 'n']], ['_ung linh', 'l', ['l', 'n']], ['_o lắng', 'l', ['l', 'n']], ['_ắng nóng', 'n', ['l', 'n']], ['_ấp lánh', 'l', ['l', 'n']], ['_ở hoa', 'n', ['l', 'n']], ['_uỹ tre', 'l', ['l', 'n']]
  ];
  /* Vần: [đúng, sai] */
  const SPELL_RHYME = {
    'an / ang': [['lan man', 'lang mang'], ['mênh mang', 'mênh man'], ['hàng cây', 'hàn cây'], ['nhà sàn', 'nhà sàng'], ['ngỡ ngàng', 'ngỡ ngàn'], ['bàn chân', 'bàng chân']],
    'ăn / ăng': [['nắng gắt', 'nắn gắt'], ['băn khoăn', 'băng khoăng'], ['khăn quàng', 'khăng quàng'], ['vắng lặng', 'vắn lặn'], ['chăn bông', 'chăng bông']],
    'ân / âng': [['tần ngần', 'tầng ngầng'], ['nâng niu', 'nân niu'], ['vầng trăng', 'vần trăng'], ['thân thiết', 'thâng thiết'], ['tầng lầu', 'tần lầu']],
    'iêu / ươu': [['con hươu', 'con hiêu'], ['yêu thương', 'yươu thương'], ['chim khướu', 'chim khiếu'], ['buổi chiều', 'buổi chườu'], ['rượu nếp', 'riệu nếp']],
    'en / eng': [['leng keng', 'len ken'], ['khen ngợi', 'kheng ngợi'], ['cái xẻng', 'cái xẻn'], ['quen thuộc', 'queng thuộc'], ['eng éc', 'en éc']],
    'iu / ưu': [['nghỉ hưu', 'nghỉ hiu'], ['trĩu nặng', 'trữu nặng'], ['cứu giúp', 'cíu giúp'], ['líu lo', 'lứu lo'], ['bưu điện', 'biu điện']],
    'iên / iêng': [['siêng năng', 'siên năng'], ['hiền lành', 'hiềng lành'], ['cái kiềng', 'cái kiền'], ['tiếng chim', 'tiến chim'], ['biển xanh', 'biểng xanh']],
    'uôn / uông': [['buôn làng', 'buông làng'], ['luống rau', 'luốn rau'], ['cuộn chỉ', 'cuộng chỉ'], ['chuồng gà', 'chuồn gà'], ['muốn đi', 'muống đi']],
    'ươn / ương': [['vườn rau', 'vường rau'], ['con đường', 'con đườn'], ['vươn vai', 'vương vai'], ['thương yêu', 'thươn yêu'], ['con lươn', 'con lương']],
    'ao / au': [['mai sau', 'mai sao'], ['ngôi sao', 'ngôi sau'], ['rau cải', 'rao cải'], ['lao xao', 'lau xau'], ['cháu ngoan', 'cháo ngoan']]
  };
  /* Dấu hỏi / dấu ngã: [đúng, sai] */
  const HOI_NGA = [['bãi biển', 'bải biển'], ['nghĩ ngợi', 'nghỉ ngợi'], ['sẵn sàng', 'sẳn sàng'], ['vẽ tranh', 'vẻ tranh'], ['dũng cảm', 'dủng cảm'], ['kỉ niệm', 'kĩ niệm'], ['nhỏ nhẹ', 'nhõ nhẹ'], ['đỏ thắm', 'đõ thắm'], ['rõ ràng', 'rỏ ràng'], ['mãi mãi', 'mải mải'], ['ngỡ ngàng', 'ngở ngàng'], ['giữ gìn', 'giử gìn'], ['tưởng tượng', 'tưỡng tượng'], ['sửa chữa', 'sữa chửa'], ['chim sẻ', 'chim sẽ'], ['bổ ích', 'bỗ ích']];

  /* ---------- Viết ---------- */
  const CAP = [
    ['Thành phố Hồ Chí Minh', ['thành phố hồ chí minh', 'Thành Phố Hồ chí minh', 'thành phố Hồ chí Minh']],
    ['sông Hồng', ['Sông hồng', 'sông hồng', 'Sông Hồng hồng']],
    ['Đà Lạt', ['đà lạt', 'Đà lạt', 'đà Lạt']],
    ['Nguyễn Văn Bình', ['nguyễn văn bình', 'Nguyễn văn Bình', 'Nguyễn Văn bình']],
    ['Đội Thiếu niên Tiền phong Hồ Chí Minh', ['đội thiếu niên tiền phong hồ chí minh', 'Đội thiếu niên tiền phong Hồ chí minh', 'Đội Thiếu Niên Tiền Phong hồ chí minh']],
    ['vịnh Hạ Long', ['vịnh hạ long', 'Vịnh hạ long', 'vịnh Hạ long']],
    ['Phú Quốc', ['phú quốc', 'Phú quốc', 'phú Quốc']],
    ['Trần Thị Mai Anh', ['trần thị mai anh', 'Trần thị Mai anh', 'Trần Thị mai Anh']]
  ];
  const FORM = [
    ['Một tin nhắn cần có những phần nào?', 'Người nhận, nội dung ngắn gọn, người gửi', ['Chỉ cần vẽ một bức tranh', 'Tên bài hát và lời bài hát', 'Mục lục và số trang']],
    ['Thông báo của lớp nên ghi rõ điều gì?', 'Việc gì, thời gian, địa điểm, ai thông báo', ['Cảm xúc của người viết', 'Một câu chuyện cổ tích', 'Tên các món ăn yêu thích']],
    ['Phần đầu bức thư thường ghi gì?', 'Địa điểm, ngày tháng năm và lời xưng hô', ['Lời chào tạm biệt', 'Chữ kí của người viết', 'Địa chỉ người nhận']],
    ['Phần cuối bức thư thường có gì?', 'Lời chúc, lời hứa hẹn và chữ kí, tên người viết', ['Ngày tháng năm', 'Tên bài học', 'Địa chỉ ngôi trường']],
    ['Trên phong bì thư cần ghi những gì?', 'Họ tên, địa chỉ người gửi và người nhận', ['Toàn bộ nội dung bức thư', 'Tên các bạn trong lớp', 'Thời khoá biểu']],
    ['Phiếu mượn sách thư viện cần ghi gì?', 'Tên sách, tác giả, ngày mượn, ngày trả', ['Giá tiền quyển sách', 'Số trang của mỗi chương', 'Màu bìa sách']],
    ['Khi viết đoạn văn kể về một việc, câu mở đầu nên nói gì?', 'Giới thiệu việc định kể', ['Lời chào tạm biệt', 'Ghi ngày tháng năm', 'Kể chuyện không liên quan']],
    ['Khi tả đồ vật, em nên làm gì trước tiên?', 'Quan sát kĩ hình dáng, màu sắc, đặc điểm', ['Viết thật nhanh cho xong', 'Chép bài của bạn', 'Chỉ ghi tên đồ vật']]
  ];

  /* ---------- Sắp xếp câu ---------- */
  const ORDER = [
    ['Mùa hè', 'em', 'được', 'về quê', 'thăm bà'], ['Bố', 'dạy', 'em', 'tập bơi'], ['Thư viện', 'có', 'rất nhiều', 'sách hay'], ['Bà', 'kể chuyện', 'cổ tích', 'cho em'],
    ['Em', 'tự hào', 'được vào', 'Đội'], ['Ngọn hải đăng', 'soi đường', 'cho', 'tàu thuyền'], ['Mẹ', 'đan', 'chiếc áo ấm', 'cho em'], ['Chúng em', 'chào cờ', 'mỗi', 'sáng thứ Hai'],
    ['Cô giáo', 'khen', 'bài văn', 'của Lan'], ['Đàn cò', 'bay', 'về', 'tổ'], ['Ông', 'tưới', 'rau', 'mỗi chiều'], ['Em', 'giúp', 'bố mẹ', 'việc nhà'],
    ['Những bậc đá', 'dẫn', 'lên', 'đỉnh núi'], ['Cả nhà', 'quây quần', 'bên', 'mâm cơm'], ['Bạn Hùng', 'là', 'lớp trưởng', 'lớp em']
  ];

  /* ---------- Trò chơi chữ: [từ, lời đố, mức] ---------- */
  const SPELL_GAME = [
    ['biển', 'Nơi có sóng và cát, hè em hay đi tắm.', 1], ['sách', 'Em mượn ở thư viện để đọc.', 1], ['nắng', 'Mùa hè trời … chói chang.', 1], ['phượng', 'Hoa đỏ rực nở vào mùa hè ở sân trường.', 2],
    ['bơi', 'Hoạt động dưới nước, phải tập mới biết.', 1], ['trường', 'Nơi em đến học mỗi ngày.', 2], ['bạn', 'Người cùng học, cùng chơi với em.', 1], ['khăn', 'Đội viên đeo … quàng đỏ.', 2],
    ['ngoại', 'Bà … là mẹ của mẹ em.', 3], ['nghề', 'Bác sĩ, giáo viên, kĩ sư là những … nghiệp.', 3], ['sóng', 'Nước biển dâng lên rồi hạ xuống thành từng đợt.', 2], ['thuyền', 'Phương tiện đi trên sông, có mái chèo.', 3],
    ['diều', 'Đồ chơi bay cao nhờ gió, có dây dài.', 2], ['chăm', 'Siêng năng: … chỉ.', 2], ['hiền', 'Trái nghĩa với dữ.', 2], ['nhanh', 'Trái nghĩa với chậm.', 2],
    ['trăng', 'Vầng … sáng trên bầu trời đêm rằm.', 2], ['quê', 'Nơi ông bà em sống, có đồng lúa, luỹ tre.', 2], ['nấu', 'Mẹ … cơm cho cả nhà.', 1], ['giường', 'Đồ vật trong nhà để nằm ngủ.', 3],
    ['hè', 'Mùa nóng nhất trong năm, em được nghỉ học.', 1], ['ve', 'Con vật kêu râm ran trên cành cây mùa hè.', 1], ['mưa', 'Nước từ trên trời rơi xuống.', 1], ['cờ', 'Sáng thứ Hai, cả trường đứng nghiêm chào lá … Tổ quốc.', 1], ['lớp', 'Phòng học của em và các bạn.', 1], ['cá', 'Con vật sống dưới nước, bơi bằng vây.', 1]
  ];
  const letters = (w) => [...w.normalize('NFC').replace(/\s+/g, '')];

  /* ---------- Bài đọc hiểu tự soạn ---------- */
  const READINGS = [
    { chu: CHU[0], title: 'Lần đầu đi biển', text: 'Hè năm nay, bố mẹ cho Na đi biển Cửa Lò. Vừa nhìn thấy biển, Na reo lên vì biển rộng quá. Những con sóng trắng xoá xô vào bờ, tung bọt như những chiếc bờm ngựa. Na cùng bố xây một lâu đài cát rồi nhặt vỏ sò. Buổi chiều, Na ngồi ngắm mặt trời đỏ rực lặn dần sau những rặng phi lao.',
      qs: [['Na đi biển với ai?', 'Bố mẹ', ['Ông bà', 'Các bạn cùng lớp', 'Cô giáo']], ['Khi nhìn thấy biển, Na thấy biển thế nào?', 'Rộng quá', ['Nhỏ bé', 'Đục ngầu', 'Lạnh lẽo']], ['Sóng biển được so sánh với gì?', 'Những chiếc bờm ngựa', ['Những đám mây', 'Tấm thảm vàng', 'Chiếc đĩa bạc']], ['Na cùng bố làm gì trên bãi cát?', 'Xây lâu đài cát, nhặt vỏ sò', ['Thả diều, đá bóng', 'Câu cá, bắt cua', 'Bơi ra xa bờ']], ['Từ nào chỉ đặc điểm?', 'đỏ rực', ['vỏ sò', 'nhặt', 'phi lao']]] },
    { chu: CHU[0], title: 'Bữa cơm đầu tiên', text: 'Chủ nhật, Bin xin mẹ cho tự nấu bữa tối. Mẹ đưa Bin đi chợ, chỉ cách chọn rau tươi và cá ngon. Về nhà, Bin vo gạo, nhặt rau, còn mẹ đứng bên hướng dẫn. Món canh hơi mặn, cá hơi cháy một chút, nhưng cả nhà vẫn ăn rất ngon. Bố xoa đầu Bin: “Con trai bố lớn thật rồi!”',
      qs: [['Bin xin mẹ điều gì?', 'Cho tự nấu bữa tối', ['Cho đi chơi công viên', 'Cho mua đồ chơi', 'Cho đi ngủ muộn']], ['Ở chợ, mẹ chỉ cho Bin điều gì?', 'Cách chọn rau tươi và cá ngon', ['Cách mặc cả giá', 'Đường về nhà', 'Cách đếm tiền']], ['Bữa cơm Bin nấu thế nào?', 'Chưa thật khéo nhưng cả nhà ăn rất ngon', ['Ngon như đầu bếp', 'Không ai ăn được', 'Mẹ phải nấu lại']], ['Câu “Con trai bố lớn thật rồi!” là kiểu câu gì?', 'Câu cảm', ['Câu hỏi', 'Câu khiến', 'Câu kể']], ['Từ nào chỉ hoạt động?', 'vo gạo', ['rau tươi', 'bữa tối', 'hơi mặn']]] },
    { chu: CHU[0], title: 'Nhật kí tập bơi', text: 'Thứ Bảy, ngày 15 tháng 6. Hôm nay là buổi đầu em học bơi. Nước bể mát lạnh làm em run run. Thầy dạy em cách thở và đạp chân. Em uống mấy ngụm nước, suýt khóc. Thầy động viên: “Cứ bình tĩnh, em làm được!” Cuối buổi, em đã nổi được một lúc. Em thấy mình thật dũng cảm.',
      qs: [['Bài văn được viết theo hình thức nào?', 'Nhật kí', ['Lá thư', 'Tin nhắn', 'Thông báo']], ['Buổi đầu học bơi, em cảm thấy thế nào khi xuống nước?', 'Run run vì nước mát lạnh', ['Rất nóng', 'Buồn ngủ', 'Không cảm thấy gì']], ['Thầy dạy em điều gì?', 'Cách thở và đạp chân', ['Cách lặn sâu', 'Cách nhảy cầu', 'Cách bơi bướm']], ['Thầy đã làm gì khi em suýt khóc?', 'Động viên em bình tĩnh', ['Cho em về nhà', 'Mắng em', 'Bơi thay em']], ['Cuối buổi, em thấy mình thế nào?', 'Thật dũng cảm', ['Thật xấu hổ', 'Rất mệt mỏi', 'Rất sợ nước']]] },
    { chu: CHU[1], title: 'Ngày khai giảng', text: 'Sáng mùng năm tháng chín, sân trường rực rỡ cờ hoa. Các bạn học sinh mặc áo trắng tinh, quàng khăn đỏ thắm. Tiếng trống khai trường vang lên “tùng… tùng… tùng…”. Thầy hiệu trưởng chúc chúng em một năm học mới chăm ngoan, học giỏi. Em thầm hứa sẽ cố gắng hơn năm trước.',
      qs: [['Ngày khai giảng là ngày nào?', 'Mùng năm tháng chín', ['Mùng một tháng sáu', 'Hai mươi tháng mười một', 'Mùng hai tháng chín']], ['Sân trường hôm khai giảng thế nào?', 'Rực rỡ cờ hoa', ['Vắng vẻ', 'Ướt sũng nước mưa', 'Đầy lá vàng']], ['Ai chúc học sinh năm học mới?', 'Thầy hiệu trưởng', ['Bác bảo vệ', 'Chú công an', 'Bạn lớp trưởng']], ['Em thầm hứa điều gì?', 'Sẽ cố gắng hơn năm trước', ['Sẽ nghỉ học', 'Sẽ đi chơi nhiều hơn', 'Sẽ không nói chuyện với ai']], ['Từ nào là từ chỉ âm thanh?', 'tùng', ['rực rỡ', 'trắng tinh', 'đỏ thắm']]] },
    { chu: CHU[1], title: 'Thư viện xanh', text: 'Trường em có một thư viện xanh đặt dưới tán cây bàng. Những giá sách nhỏ được sơn màu xanh lá. Giờ ra chơi, các bạn kéo đến chọn truyện, ngồi đọc trên ghế đá. Ai mượn sách về nhà thì ghi vào phiếu mượn và trả đúng hẹn. Nhờ thư viện, em biết thêm bao điều lí thú.',
      qs: [['Thư viện xanh đặt ở đâu?', 'Dưới tán cây bàng', ['Trong phòng học', 'Trên tầng ba', 'Cạnh cổng trường']], ['Giá sách được sơn màu gì?', 'Xanh lá', ['Đỏ', 'Vàng', 'Trắng']], ['Muốn mượn sách về nhà, các bạn phải làm gì?', 'Ghi vào phiếu mượn và trả đúng hẹn', ['Mua sách', 'Xin phép bố mẹ', 'Đổi sách với bạn']], ['Nhờ thư viện, em được gì?', 'Biết thêm bao điều lí thú', ['Được nghỉ học', 'Có nhiều đồ chơi', 'Được điểm mười']], ['Từ “thư viện” thuộc nhóm từ nào?', 'Từ chỉ sự vật', ['Từ chỉ hoạt động', 'Từ chỉ đặc điểm', 'Từ chỉ âm thanh']]] },
    { chu: CHU[1], title: 'Cô giáo của chúng em', text: 'Cô Thu dạy lớp 3A đã ba năm. Cô có giọng nói nhẹ nhàng như tiếng suối. Bạn nào viết chưa đẹp, cô cầm tay uốn từng nét. Bạn nào buồn, cô ân cần hỏi han. Cuối tuần, cô thường kể cho cả lớp nghe những câu chuyện về lòng tốt. Cả lớp ai cũng yêu quý cô.',
      qs: [['Cô Thu dạy lớp nào?', 'Lớp 3A', ['Lớp 2B', 'Lớp 4C', 'Lớp 1A']], ['Giọng nói của cô được so sánh với gì?', 'Tiếng suối', ['Tiếng chim', 'Tiếng trống', 'Tiếng mưa']], ['Khi bạn viết chưa đẹp, cô làm gì?', 'Cầm tay uốn từng nét', ['Bắt viết lại cả trang', 'Gọi bố mẹ đến', 'Không để ý']], ['Cuối tuần, cô thường làm gì?', 'Kể chuyện về lòng tốt', ['Kiểm tra bài', 'Cho cả lớp đi chơi', 'Dọn lớp một mình']], ['Câu “Cả lớp ai cũng yêu quý cô.” là kiểu câu gì?', 'Câu kể', ['Câu hỏi', 'Câu cảm', 'Câu khiến']]] },
    { chu: CHU[2], title: 'Chiếc áo len của bà', text: 'Mùa đông năm ấy, bà ngồi bên cửa sổ đan cho em một chiếc áo len màu đỏ. Mắt bà đã kém, bà phải đeo kính và đan rất chậm. Mỗi tối, em ngồi cạnh, cuộn len giúp bà. Áo đan xong, em mặc vào thấy ấm áp lạ thường. Em ôm bà và nói: “Cháu cảm ơn bà nhiều lắm!”',
      qs: [['Bà đan áo vào mùa nào?', 'Mùa đông', ['Mùa hè', 'Mùa xuân', 'Mùa thu']], ['Chiếc áo len màu gì?', 'Màu đỏ', ['Màu xanh', 'Màu vàng', 'Màu trắng']], ['Vì sao bà đan rất chậm?', 'Vì mắt bà đã kém', ['Vì bà bận nấu cơm', 'Vì thiếu len', 'Vì bà không thích đan']], ['Mỗi tối, em giúp bà việc gì?', 'Cuộn len', ['Nấu cơm', 'Đọc báo', 'Quét nhà']], ['Câu chuyện nói lên điều gì?', 'Tình yêu thương giữa bà và cháu', ['Cách đan áo len', 'Mùa đông rất lạnh', 'Cửa sổ nhà bà rất đẹp']]] },
    { chu: CHU[2], title: 'Em trông em', text: 'Mẹ đi chợ, dặn Hà trông bé Su. Su mới hai tuổi, hay khóc nhè. Hà lấy hộp bút màu vẽ cho em một chú cá vàng. Su thích lắm, cười khanh khách. Hai chị em còn xếp hình một ngôi nhà nhỏ. Mẹ về, thấy em ngoan, mẹ khen Hà đã ra dáng chị cả.',
      qs: [['Mẹ dặn Hà làm gì?', 'Trông bé Su', ['Nấu cơm', 'Đi học thêm', 'Tưới cây']], ['Bé Su mấy tuổi?', 'Hai tuổi', ['Một tuổi', 'Bốn tuổi', 'Năm tuổi']], ['Hà làm gì để em vui?', 'Vẽ chú cá vàng và cùng xếp hình', ['Bật ti vi', 'Cho em ăn kẹo', 'Hát ru em ngủ']], ['Từ nào gợi tả tiếng cười của bé Su?', 'khanh khách', ['khóc nhè', 'cá vàng', 'ngôi nhà']], ['Mẹ khen Hà thế nào?', 'Đã ra dáng chị cả', ['Vẽ đẹp nhất lớp', 'Học giỏi Toán', 'Nấu ăn ngon']]] },
    { chu: CHU[2], title: 'Ông và cháu', text: 'Chiều nào ông cũng dắt em ra công viên. Ông chậm rãi bước, còn em tung tăng chạy trước. Ông dạy em gọi tên các loài cây: cây sấu, cây bàng, cây hoa sữa. Lúc ông mỏi chân, em dìu ông ngồi nghỉ trên ghế đá. Ông bảo: “Có cháu, ông như trẻ lại.”',
      qs: [['Chiều nào ông cũng dắt em đi đâu?', 'Ra công viên', ['Đi chợ', 'Về quê', 'Đến trường']], ['Ông dạy em điều gì?', 'Gọi tên các loài cây', ['Đọc thơ', 'Đánh cờ', 'Đá bóng']], ['Dấu hai chấm trong câu “Ông dạy em gọi tên các loài cây: cây sấu, …” dùng để làm gì?', 'Báo hiệu phần liệt kê', ['Kết thúc câu', 'Báo hiệu câu hỏi', 'Tách hai câu']], ['Khi ông mỏi chân, em làm gì?', 'Dìu ông ngồi nghỉ', ['Chạy về nhà', 'Gọi bố đến', 'Đi chơi tiếp']], ['Từ nào chỉ đặc điểm bước đi của ông?', 'chậm rãi', ['tung tăng', 'ghế đá', 'dìu']]] },
    { chu: CHU[3], title: 'Bác đưa thư', text: 'Bác Tâm là người đưa thư của phường em. Dù nắng hay mưa, bác vẫn đạp xe đến từng nhà. Bác nhớ tên từng người, nhớ cả ngõ nào có con chó dữ. Có lá thư của chú bộ đội gửi về, bác đi tìm suốt buổi chiều cho đúng người nhận. Ai cũng quý mến bác.',
      qs: [['Bác Tâm làm nghề gì?', 'Đưa thư', ['Bán hàng', 'Lái xe buýt', 'Xây nhà']], ['Bác đi đưa thư bằng gì?', 'Xe đạp', ['Xe máy', 'Ô tô', 'Đi bộ']], ['Chi tiết nào cho thấy bác rất tận tâm?', 'Tìm suốt buổi chiều để trao thư đúng người', ['Bác hay nghỉ khi trời mưa', 'Bác đạp xe', 'Bác ở phường em']], ['Bác Tâm là người thế nào?', 'Chăm chỉ, tận tâm', ['Lười biếng', 'Hay quên', 'Nóng tính']], ['“Nắng” và từ nào có nghĩa trái ngược nhau trong bài?', 'mưa', ['xe', 'thư', 'chiều']]] },
    { chu: CHU[3], title: 'Áo ấm cho bạn vùng cao', text: 'Mùa đông, trên bản làng vùng cao rất lạnh. Liên đội trường em phát động phong trào “Áo ấm tặng bạn”. Em chọn chiếc áo khoác còn mới, gấp gọn gàng. Lan góp chiếc khăn len, Minh góp đôi tất. Cô Tổng phụ trách nói những chiếc áo sẽ sưởi ấm các bạn nhỏ đến trường.',
      qs: [['Vùng cao vào mùa đông thế nào?', 'Rất lạnh', ['Rất nóng', 'Có tuyết dày', 'Mưa to suốt ngày']], ['Liên đội phát động phong trào gì?', 'Áo ấm tặng bạn', ['Kế hoạch nhỏ thu giấy vụn', 'Trồng cây xanh', 'Đọc sách mỗi ngày']], ['Lan góp gì?', 'Chiếc khăn len', ['Đôi tất', 'Áo khoác', 'Quyển vở']], ['Việc làm của các bạn thể hiện điều gì?', 'Tình thương, chia sẻ với bạn khó khăn', ['Muốn khoe đồ mới', 'Muốn dọn tủ quần áo', 'Thích được khen']], ['Từ nào chỉ hoạt động?', 'góp', ['ấm', 'mới', 'gọn gàng']]] },
    { chu: CHU[3], title: 'Phố nhỏ của em', text: 'Phố nhà em nhỏ nhưng lúc nào cũng rộn ràng. Sáng sớm, cô bán xôi đã dọn hàng đầu ngõ. Chú thợ sửa xe ngồi dưới gốc cây sấu. Bác tổ trưởng dân phố hay nhắc mọi người giữ vệ sinh chung. Chiều chủ nhật, cả phố cùng nhau quét dọn, trồng thêm hoa. Em yêu phố nhỏ của mình.',
      qs: [['Phố nhà em thế nào?', 'Nhỏ nhưng rộn ràng', ['Rộng và vắng vẻ', 'Toàn nhà cao tầng', 'Rất buồn tẻ']], ['Chú thợ sửa xe ngồi ở đâu?', 'Dưới gốc cây sấu', ['Đầu ngõ', 'Trong chợ', 'Bên bờ sông']], ['Bác tổ trưởng hay nhắc mọi người điều gì?', 'Giữ vệ sinh chung', ['Đi ngủ sớm', 'Tắt ti vi', 'Đóng cửa']], ['Chiều chủ nhật, mọi người cùng làm gì?', 'Quét dọn, trồng thêm hoa', ['Đi xem phim', 'Đá bóng', 'Đi chợ']], ['Bài đọc nói về chủ điểm nào?', 'Cộng đồng gắn bó', ['Mùa hè lấp lánh', 'Cổng trường rộng mở', 'Thế giới động vật']]] }
  ];

  const T = [];
  const KIND_NAMES = Object.keys(SENT_KIND), FUNC_NAMES = Object.keys(SENT_FUNC);

  T.push({
    id: 'e1', chu: 'Luyện từ và câu', name: 'Từ chỉ sự vật, hoạt động, đặc điểm', sgk: 'Bài 2, 4, 6, 10, 18, 22, 30',
    gens: [
      (lv) => { const cat = pick(Object.keys(WORDS)); const right = pick(WORDS[cat]); const wr = Object.keys(WORDS).filter((c) => c !== cat).flatMap((c) => sample(WORDS[c], 2)); return mc(`Từ nào là từ chỉ ${cat}?`, right, sample(wr, 3), { explain: `“${right}” là từ chỉ ${cat}.` }); },
      (lv) => { const cat = pick(Object.keys(WORDS)); const w = pick(WORDS[cat]); return mc(`“${w}” là từ chỉ gì?`, `Từ chỉ ${cat}`, Object.keys(WORDS).filter((c) => c !== cat).map((c) => `Từ chỉ ${c}`), { explain: `“${w}” là từ chỉ ${cat}.` }); },
      (lv) => { const cat = pick(Object.keys(WORDS)); const grp = sample(WORDS[cat], 3); const odd = pick(WORDS[pick(Object.keys(WORDS).filter((c) => c !== cat))]); return mc('Từ nào KHÔNG cùng nhóm với các từ còn lại?', odd, grp, { explain: `${grp.join(', ')} là từ chỉ ${cat}; “${odd}” thì không.` }); },
      (lv) => { const t = pick(TAGGED.filter((x) => x.hd)); return mc(`Trong câu “${t.s}”, từ nào chỉ hoạt động?`, t.hd, [t.sv, ...(t.dd ? [t.dd] : []), pick(WORDS['đặc điểm'])], { explain: `“${t.hd}” chỉ hoạt động.` }); },
      (lv) => { const t = pick(TAGGED.filter((x) => x.dd)); return mc(`Trong câu “${t.s}”, từ nào chỉ đặc điểm?`, t.dd, [t.sv, ...(t.hd ? [t.hd] : []), pick(WORDS['hoạt động'])], { explain: `“${t.dd}” chỉ đặc điểm (màu sắc, hình dáng, tính chất…).` }); },
      (lv) => { const t = pick(TAGGED); return mc(`Trong câu “${t.s}”, từ nào chỉ sự vật?`, t.sv, [t.hd || pick(WORDS['hoạt động']), t.dd || pick(WORDS['đặc điểm']), pick(WORDS['hoạt động'])], { explain: `“${t.sv}” là từ chỉ sự vật.` }); }
    ]
  });

  T.push({
    id: 'e2', chu: 'Luyện từ và câu', name: 'Câu giới thiệu, câu nêu hoạt động, câu nêu đặc điểm', sgk: 'Bài 2, 4, 6, 10',
    gens: [
      (lv) => { const k = pick(KIND_NAMES); const s = pick(SENT_KIND[k]); return mc(`Câu “${s}” thuộc kiểu câu nào?`, k, KIND_NAMES.filter((x) => x !== k).concat(['Câu hỏi']), { explain: `“${s}” là ${k.toLowerCase()}.` }); },
      (lv) => { const k = pick(KIND_NAMES); const right = pick(SENT_KIND[k]); const wr = KIND_NAMES.filter((x) => x !== k).map((x) => pick(SENT_KIND[x])); return mc(`Câu nào là ${k.toLowerCase()}?`, right, wr, { explain: `“${right}” là ${k.toLowerCase()}.` }); },
      (lv) => mc('Câu nêu đặc điểm thường trả lời cho câu hỏi nào?', 'Thế nào?', ['Làm gì?', 'Là gì?', 'Ở đâu?'], { explain: 'Câu nêu đặc điểm trả lời câu hỏi “Thế nào?”. Câu giới thiệu: “Là gì?”. Câu nêu hoạt động: “Làm gì?”.' }),
      (lv) => mc('Câu “Bố em sửa chiếc xe đạp cũ.” trả lời cho câu hỏi nào?', 'Bố em làm gì?', ['Bố em là ai?', 'Bố em thế nào?', 'Xe đạp ở đâu?'], { explain: 'Câu nêu hoạt động trả lời câu hỏi “Làm gì?”.' })
    ]
  });

  T.push({
    id: 'e3', chu: 'Luyện từ và câu', name: 'Câu kể, câu hỏi, câu cảm, câu khiến', sgk: 'Bài 12, 14, 16, 18, 26, 28',
    gens: [
      (lv) => { const k = pick(FUNC_NAMES); const s = pick(SENT_FUNC[k]); return mc(`Câu “${s}” là kiểu câu gì?`, k, FUNC_NAMES.filter((x) => x !== k), { explain: { 'Câu kể': 'Câu kể dùng để kể, tả, giới thiệu; cuối câu có dấu chấm.', 'Câu hỏi': 'Câu hỏi dùng để hỏi; cuối câu có dấu chấm hỏi.', 'Câu cảm': 'Câu cảm bộc lộ cảm xúc (ôi, chà, quá, thật…); cuối câu thường có dấu chấm than.', 'Câu khiến': 'Câu khiến dùng để đề nghị, yêu cầu (hãy, đừng, nhé…); cuối câu thường có dấu chấm than.' }[k] }); },
      (lv) => { const k = pick(FUNC_NAMES); const right = pick(SENT_FUNC[k]); return mc(`Câu nào là ${k.toLowerCase()}?`, right, FUNC_NAMES.filter((x) => x !== k).map((x) => pick(SENT_FUNC[x])), { explain: `“${right}” là ${k.toLowerCase()}.` }); },
      (lv) => mc('Từ nào thường có trong câu khiến?', pick(['hãy', 'đừng', 'chớ']), ['quá', 'ai', 'vì sao'], { explain: 'Câu khiến thường có các từ: hãy, đừng, chớ, nhé, đi.' }),
      (lv) => mc('Từ nào thường có trong câu cảm?', pick(['ôi', 'chà', 'quá']), ['hãy', 'đừng', 'ai'], { explain: 'Câu cảm thường có các từ: ôi, chà, quá, thật, lắm.' }),
      (lv) => { const w = pick(['ai', 'gì', 'đâu', 'khi nào', 'vì sao', 'bao nhiêu']); return mc('Từ nào là từ để hỏi?', w, ['hãy', 'quá', 'và'], { explain: `“${w}” là từ để hỏi, thường có trong câu hỏi.` }); },
      (lv) => { const k = pick(FUNC_NAMES); return mc(`Cuối ${k.toLowerCase()} thường đặt dấu gì?`, { '.': 'Dấu chấm', '?': 'Dấu chấm hỏi', '!': 'Dấu chấm than' }[MARK[k]], k === 'Câu khiến' ? ['Dấu chấm hỏi', 'Dấu chấm than', 'Dấu phẩy', 'Dấu hai chấm'] : ['Dấu chấm', 'Dấu chấm hỏi', 'Dấu chấm than', 'Dấu phẩy'], { explain: `Cuối ${k.toLowerCase()} thường đặt dấu ${MARK[k]}` }); }
    ]
  });

  T.push({
    id: 'e4', chu: 'Luyện từ và câu', name: 'Dấu chấm, chấm hỏi, chấm than, hai chấm', sgk: 'Bài 8, 14, 20',
    gens: [
      (lv) => { const [s, m] = pick(PUNCT); return mc(`Chọn dấu câu đặt cuối câu: “${s} ☐”`, m, ['.', '?', '!'], { keepOrder: ['.', '?', '!'], explain: `${s}${m} – ${m === '?' ? 'câu hỏi dùng dấu chấm hỏi' : m === '!' ? 'câu bộc lộ cảm xúc hoặc yêu cầu dùng dấu chấm than' : 'câu kể dùng dấu chấm'}.` }); },
      (lv) => { const [s, m, why] = pick(COLON); return mc(`Chọn dấu câu thích hợp điền vào ô trống: “${s.replace('_', ' ☐')}”`, m, ['.', ':', ','], { keepOrder: ['.', ':', ','], explain: why }); },
      (lv) => mc('Dấu hai chấm dùng để làm gì?', 'Báo hiệu lời nói của nhân vật hoặc phần liệt kê', ['Kết thúc câu hỏi', 'Kết thúc câu kể', 'Ngăn cách hai tiếng trong một từ'], { explain: 'Dấu hai chấm báo hiệu sau đó là lời nói của nhân vật hoặc phần liệt kê.' })
    ]
  });

  T.push({
    id: 'e5', chu: 'Luyện từ và câu', name: 'Biện pháp so sánh', sgk: 'Bài 24, 32',
    gens: [
      (lv) => { const c = pick(COMPARE); return mc('Câu nào có hình ảnh so sánh?', c.s, sample(NO_COMPARE, 3), { explain: `Trong câu “${c.s}”, ${c.a} được so sánh với ${c.b}.` }); },
      (lv) => { const c = pick(COMPARE); return mc(`Trong câu “${c.s}”, ${c.a} được so sánh với gì?`, c.b, sample(COMPARE.filter((x) => x !== c).map((x) => x.b), 3), { explain: `${c.a[0].toUpperCase() + c.a.slice(1)} được so sánh với ${c.b}.` }); },
      (lv) => { const c = pick(COMPARE); return mc(`Trong câu “${c.s}”, từ nào dùng để so sánh?`, c.w, ['như', 'tựa', 'giống', 'là', 'và', 'rất'].filter((x) => x !== c.w && !c.s.includes(' ' + x + ' ')).slice(0, 3), { explain: `Từ so sánh là “${c.w}”. Các từ so sánh hay gặp: như, tựa, giống, là.` }); },
      (lv) => mc('Câu so sánh có mấy sự vật được so sánh với nhau?', 'Hai sự vật', ['Một sự vật', 'Ba sự vật', 'Không có sự vật nào'], { explain: 'So sánh là đối chiếu sự vật này với sự vật khác có nét giống nhau.' })
    ]
  });

  T.push({
    id: 'e6', chu: 'Luyện từ và câu', name: 'Từ có nghĩa trái ngược nhau', sgk: 'Bài 26',
    gens: [
      (lv) => { const [a, b] = pick(ANTONYM); const rev = Math.random() < 0.5; const [x, y] = rev ? [b, a] : [a, b]; return mc(`Từ nào có nghĩa trái ngược với “${x}”?`, y, sample(ANTONYM.filter((p) => !p.includes(x)).map((p) => pick(p)), 3), { explain: `“${x}” trái nghĩa với “${y}”.` }); },
      (lv) => { const right = pick(ANTONYM); const wr = sample(ANTONYM.filter((p) => p !== right), 3).map((p, i, arr) => [p[0], arr[(i + 1) % arr.length][1]]); return mc('Cặp từ nào có nghĩa trái ngược nhau?', `${right[0]} – ${right[1]}`, wr.map((p) => `${p[0]} – ${p[1]}`), { explain: `“${right[0]}” và “${right[1]}” có nghĩa trái ngược nhau.` }); },
      (lv) => { const [a, b] = pick([['to', 'nhỏ'], ['cao', 'thấp'], ['dài', 'ngắn'], ['nặng', 'nhẹ'], ['nhanh', 'chậm']]); const S = { to: 'Con voi rất to, còn con kiến thì rất …', cao: 'Cây cau thì cao, cây lúa thì …', dài: 'Thước kẻ dài, cục tẩy thì …', nặng: 'Quả dưa hấu nặng, quả nho thì …', nhanh: 'Thỏ chạy nhanh, rùa bò …' }; return mc(`Điền từ trái nghĩa thích hợp: ${S[a]}`, b, sample(ANTONYM.filter((p) => !p.includes(b) && !p.includes(a) && !['to', 'cao', 'dài', 'nặng', 'nhanh', 'rộng'].includes(p[0])).map((p) => p[1]), 3), { explain: `“${a}” trái nghĩa với “${b}”.` }); }
    ]
  });

  T.push({
    id: 'e7', chu: 'Luyện từ và câu', name: 'Mở rộng vốn từ theo chủ điểm', sgk: 'Bài 8, 12, 16, 20, 24, 28, 32',
    gens: [
      (lv) => { const cat = pick(Object.keys(TOPIC_WORDS)); const right = pick(TOPIC_WORDS[cat]); const wr = sample(Object.keys(TOPIC_WORDS).filter((c) => c !== cat), 3).map((c) => pick(TOPIC_WORDS[c])); return mc(`Từ ngữ nào thuộc chủ điểm “${cat}”?`, right, wr, { explain: `“${right}” thuộc chủ điểm ${cat}.` }); },
      (lv) => { const cat = pick(Object.keys(TOPIC_WORDS)); const grp = sample(TOPIC_WORDS[cat], 3); const odd = pick(TOPIC_WORDS[pick(Object.keys(TOPIC_WORDS).filter((c) => c !== cat))]); return mc('Từ ngữ nào KHÔNG cùng nhóm?', odd, grp, { explain: `${grp.join(', ')} thuộc chủ điểm ${cat}.` }); },
      (lv) => { const [q, a] = pick(JOB); return mc(q + ':', a, sample(JOB.map((x) => x[1]).filter((x) => x !== a), 3), { explain: `${q} ${a}.` }); },
      (lv) => { const [q, a] = pick(KIN); return mc(q + ':', a, ['bác', 'chú', 'cậu', 'dì', 'cô', 'bà ngoại', 'ông nội'].filter((x) => x !== a && !(q.startsWith('Chị gái của bố') && x === 'cô')).sort(() => Math.random() - 0.5).slice(0, 3), { explain: `${q} ${a}.` }); },
      (lv) => { const city = Math.random() < 0.5; const cat = city ? 'thành thị' : 'nông thôn'; return mc(`Từ ngữ nào gợi tả cảnh ${cat}?`, pick(TOPIC_WORDS[cat]), sample(TOPIC_WORDS[city ? 'nông thôn' : 'thành thị'], 3), { explain: `Các từ chỉ cảnh ${cat}: ${TOPIC_WORDS[cat].slice(0, 4).join(', ')}…` }); }
    ]
  });

  const spellQ = ([w, ans, opts]) => mc(`Điền chữ còn thiếu: ${w.replace('_', '…')}`, ans, opts, { keepOrder: opts, explain: `Viết đúng là “${w.replace('_', ans)}”.` });
  T.push({
    id: 'e8', chu: 'Chính tả', name: 'Phân biệt c/k, g/gh, ng/ngh, ch/tr, s/x, v/d, r/d/gi, l/n', sgk: 'Bài 1, 3, 5, 7, 9, 11, 13, 15, 21, 23, 25, 27, 29',
    gens: [
      (lv) => spellQ(pick(SPELL_START)),
      (lv) => { const groups = [['c', 'k'], ['g', 'gh'], ['ng', 'ngh'], ['ch', 'tr'], ['s', 'x'], ['l', 'n'], ['v', 'd']]; const pair = pick(groups); const pool = SPELL_START.filter((x) => x[2].join() === pair.join()); const right = pick(pool); const ok = right[0].replace('_', right[1]); const wrong = pool.filter((x) => x !== right).slice(0, 3).map((x) => x[0].replace('_', x[2].find((o) => o !== x[1]))); return mc('Từ nào viết đúng chính tả?', ok, sample(wrong, 3), { explain: `“${ok}” viết đúng.` }); },
      (lv) => mc('Chữ “k” đứng trước những chữ cái nào?', 'i, e, ê', ['a, o, u', 'ă, â, ơ', 'ô, ư, u'], { explain: 'Viết k trước i, e, ê; viết c trước các chữ còn lại. Tương tự gh, ngh đứng trước i, e, ê.' })
    ]
  });

  T.push({
    id: 'e9', chu: 'Chính tả', name: 'Phân biệt vần và dấu hỏi, dấu ngã', sgk: 'Bài 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29',
    gens: [
      (lv) => { const k = pick(Object.keys(SPELL_RHYME)); const [ok, bad] = pick(SPELL_RHYME[k]); const others = sample(SPELL_RHYME[k].filter((p) => p[0] !== ok), 2).map((p) => p[1]); return mc(`Từ nào viết đúng (${k})?`, ok, [bad, ...others], { explain: `Viết đúng là “${ok}”.` }); },
      (lv) => { const [ok, bad] = pick(HOI_NGA); const others = sample(HOI_NGA.filter((p) => p[0] !== ok), 2).map((p) => p[1]); return mc('Từ nào viết đúng dấu hỏi, dấu ngã?', ok, [bad, ...others], { explain: `Viết đúng là “${ok}”.` }); },
      (lv) => { const k = pick(Object.keys(SPELL_RHYME)); const [ok, bad] = pick(SPELL_RHYME[k]); return mc(`Cách viết nào đúng?`, ok, [bad], { keepOrder: shuffle([ok, bad]), explain: `Viết đúng là “${ok}” (${k}).` }); }
    ]
  });

  T.push({
    id: 'e10', chu: 'Viết', name: 'Viết hoa tên riêng. Tin nhắn, thông báo, thư', sgk: 'Bài 2, 16, 30, 31, 32',
    gens: [
      (lv) => { const [ok, wr] = pick(CAP); return mc('Tên riêng nào được viết hoa đúng?', ok, wr, { explain: `Viết hoa chữ cái đầu của tên riêng người, địa danh, tổ chức: ${ok}.` }); },
      (lv) => { const [q, a, w] = pick(FORM); return mc(q, a, w, { explain: a + '.' }); },
      (lv) => mc('Câu nào viết đúng?', 'Hè này, em được về quê ở Bến Tre.', ['hè này, em được về quê ở Bến Tre.', 'Hè này, em được về quê ở bến tre.', 'Hè này, em được về quê ở Bến tre'], { explain: 'Chữ đầu câu viết hoa, tên địa danh viết hoa từng tiếng, cuối câu có dấu chấm.' })
    ]
  });

  T.push({
    id: 'e11', chu: 'Luyện từ và câu', name: 'Sắp xếp từ thành câu', sgk: 'Ôn tập luyện câu',
    gens: [
      (lv) => { const parts = pick(ORDER.filter((o) => (lv === 1 ? o.length <= 4 : true))); return { kind: 'order', q: 'Bấm lần lượt các từ để sắp xếp thành câu đúng:', parts: shuffle(parts.map((p, i) => ({ t: p, i }))), answer: parts.join(' ') + '.', explain: `Câu đúng: “${parts.join(' ')}.”` }; }
    ]
  });

  const readingGen = (chu) => (lv) => {
    const r = pick(READINGS.filter((x) => x.chu === chu));
    const [q, a, w] = pick(r.qs);
    return mc(q, a, w, { passage: { title: r.title, text: r.text }, explain: `Đọc lại bài “${r.title}”: ${a}${/[.!?]$/.test(a) ? '' : '.'}` });
  };
  T.push({ id: 'e12', chu: 'Đọc hiểu', name: 'Đọc hiểu: Những trải nghiệm thú vị · Cổng trường rộng mở', sgk: 'Chủ điểm tuần 1–8', gens: [readingGen(CHU[0]), readingGen(CHU[1])] });
  T.push({ id: 'e13', chu: 'Đọc hiểu', name: 'Đọc hiểu: Mái nhà yêu thương · Cộng đồng gắn bó', sgk: 'Chủ điểm tuần 10–17', gens: [readingGen(CHU[2]), readingGen(CHU[3])] });
  READINGS.forEach((r) => { r.topic = CHU.indexOf(r.chu) < 2 ? 'e12' : 'e13'; });

  T.push({
    id: 'e14', chu: 'Trò chơi chữ', name: 'Xếp chữ cái thành từ', sgk: 'Ôn chính tả và vốn từ cả học kì',
    gens: [
      (lv) => {
        const [w, hint] = pick(SPELL_GAME.filter((x) => x[2] <= lv));
        const L = letters(w);
        let tiles = shuffle(L); for (let k = 0; k < 5 && tiles.join('') === L.join(''); k++) tiles = shuffle(L);
        return { kind: 'spell', q: `Đố em: ${hint} Xếp các chữ cái thành từ đúng.`, tiles, answer: w, explain: `Từ đúng là “${w}”: ${L.join(' – ')}.` };
      }
    ]
  });

  g.TV3 = { topics: T, READINGS, SPELL_GAME, letters, CHU };
})(window);
