/* Ngân hàng sinh đề Tiếng Việt 5, học kì 1 – bám theo mục lục SGK Tiếng Việt 5 tập một (Kết nối tri thức với cuộc sống).
   Câu ví dụ và bài đọc hiểu đều tự soạn theo chủ điểm của sách, không chép nguyên văn SGK. Mã chủ đề: k1…k14. */
(function (g) {
  const { pick, shuffle, sample, mc, esc } = g.U;

  const CHU = ['Thế giới tuổi thơ', 'Thiên nhiên kì thú', 'Trên con đường học tập', 'Nghệ thuật muôn màu'];

  /* ---------- Từ loại ---------- */
  const DT = ['tuổi thơ', 'cánh đồng', 'bến sông', 'hạt mầm', 'ngọn núi', 'hang động', 'thư viện', 'bức tranh', 'tiếng đàn', 'khu rừng', 'mặt trời', 'sa mạc', 'cuốn sách', 'nghệ sĩ'];
  const DG = ['reo hò', 'nảy mầm', 'nhảy', 'tự học', 'ca hát', 'biểu diễn', 'tìm hiểu', 'chạy', 'leo', 'lắng nghe', 'vẽ', 'múa'];
  const TT = ['kì thú', 'hùng vĩ', 'trong trẻo', 'tươi mát', 'chăm chỉ', 'sâu thẳm', 'rực rỡ', 'mênh mông', 'kiên trì', 'mộc mạc', 'uyển chuyển', 'lung linh'];
  const TAG = [
    { s: 'Những hạt giống nhỏ bé nảy mầm sau cơn mưa.', dt: 'hạt giống', dg: 'nảy mầm', tt: 'nhỏ bé' },
    { s: 'Hang động sâu thẳm ẩn chứa nhiều điều kì thú.', dt: 'hang động', dg: 'ẩn chứa', tt: 'sâu thẳm' },
    { s: 'Cô bé chăm chỉ tự học mỗi tối.', dt: 'cô bé', dg: 'tự học', tt: 'chăm chỉ' },
    { s: 'Nghệ sĩ biểu diễn uyển chuyển trên sân khấu.', dt: 'nghệ sĩ', dg: 'biểu diễn', tt: 'uyển chuyển' },
    { s: 'Bầy trẻ hồn nhiên thả diều trên đê.', dt: 'bầy trẻ', dg: 'thả', tt: 'hồn nhiên' },
    { s: 'Dòng sông hiền hoà chảy qua làng.', dt: 'dòng sông', dg: 'chảy', tt: 'hiền hoà' }
  ];

  /* ---------- Đại từ ---------- */
  const DAI_TU = ['tôi', 'chúng tôi', 'ta', 'chúng ta', 'mình', 'tớ', 'cậu', 'nó', 'họ', 'chúng nó', 'đâu', 'đó', 'vậy', 'thế', 'ai', 'gì', 'nào', 'bao nhiêu'];
  const DT_SENT = [
    { s: 'Nam thích đọc sách. Cậu ấy đọc hết tủ sách của lớp.', dt: 'cậu ấy', thay: 'Nam' },
    { s: 'Mai có con mèo trắng. Nó rất thích nằm sưởi nắng.', dt: 'nó', thay: 'con mèo trắng' },
    { s: 'Bố mẹ em là nông dân. Họ làm việc rất chăm chỉ.', dt: 'họ', thay: 'bố mẹ em' },
    { s: 'Lan học giỏi, em cũng vậy.', dt: 'vậy', thay: 'học giỏi' },
    { s: 'Bạn Hoa vẽ rất đẹp. Em cũng muốn vẽ được như thế.', dt: 'thế', thay: 'vẽ rất đẹp' }
  ];
  const DT_KIND = [['tôi', 'Đại từ xưng hô'], ['chúng ta', 'Đại từ xưng hô'], ['họ', 'Đại từ xưng hô'], ['ai', 'Đại từ nghi vấn'], ['bao nhiêu', 'Đại từ nghi vấn'], ['gì', 'Đại từ nghi vấn'], ['đâu', 'Đại từ nghi vấn'], ['tớ', 'Đại từ xưng hô'], ['đó', 'Đại từ thay thế'], ['vậy', 'Đại từ thay thế'], ['thế', 'Đại từ thay thế']];

  /* ---------- Từ đồng nghĩa ---------- */
  const DONG_NGHIA = [['to lớn', 'khổng lồ', 'vĩ đại'], ['xinh đẹp', 'xinh xắn', 'đẹp đẽ'], ['chăm chỉ', 'siêng năng', 'cần cù'], ['dũng cảm', 'can đảm', 'gan dạ'], ['nhanh nhẹn', 'nhanh nhảu', 'lẹ làng'], ['ăn', 'xơi', 'chén'], ['chết', 'mất', 'qua đời'], ['quê hương', 'quê nhà', 'quê quán'], ['bao la', 'mênh mông', 'bát ngát'], ['học tập', 'học hành', 'học hỏi'], ['thông minh', 'sáng dạ', 'nhanh trí'], ['im lặng', 'yên tĩnh', 'tĩnh lặng']];
  const TU_DN_SENT = [['Cánh đồng lúa … trải dài tới chân trời.', 'mênh mông', ['chật hẹp', 'nhỏ bé', 'ồn ào']], ['Bà nội em rất …, ngày nào cũng dậy sớm làm vườn.', 'cần cù', ['lười biếng', 'nóng nảy', 'nhút nhát']], ['Chú bộ đội … lao vào đám cháy cứu em bé.', 'dũng cảm', ['nhút nhát', 'chậm chạp', 'lười nhác']]];

  /* ---------- Từ đa nghĩa ---------- */
  const DA_NGHIA = [
    { w: 'chân', goc: 'Bé bị đau chân phải.', chuyen: ['Chân núi phủ đầy sương.', 'Chân bàn bị gãy một chiếc.'] },
    { w: 'mắt', goc: 'Đôi mắt bé đen láy.', chuyen: ['Quả na đã mở mắt.', 'Mắt lưới rất thưa.'] },
    { w: 'đầu', goc: 'Em đội mũ lên đầu.', chuyen: ['Nhà em ở đầu làng.', 'Đầu bút bị gãy.'] },
    { w: 'mũi', goc: 'Chú mèo có cái mũi hồng.', chuyen: ['Mũi thuyền rẽ sóng.', 'Mũi dao rất nhọn.'] },
    { w: 'lưng', goc: 'Ông bị đau lưng.', chuyen: ['Lưng đồi trồng toàn chè.', 'Lưng ghế cao.'] },
    { w: 'tay', goc: 'Em giơ tay phát biểu.', chuyen: ['Tay áo bị rách.', 'Tay ghế được làm bằng gỗ.'] },
    { w: 'miệng', goc: 'Bé há miệng ăn cơm.', chuyen: ['Miệng bát bị sứt.', 'Miệng hang tối om.'] }
  ];

  /* ---------- Điệp từ, điệp ngữ ---------- */
  const DIEP = [
    { s: 'Học, học nữa, học mãi.', w: 'học' },
    { s: 'Quê hương là cánh diều biếc, quê hương là con đò nhỏ.', w: 'quê hương' },
    { s: 'Nắng vàng trên đồng, nắng vàng trên sông, nắng vàng trên mái nhà.', w: 'nắng vàng' },
    { s: 'Em yêu màu xanh, màu xanh của lá, màu xanh của trời.', w: 'màu xanh' },
    { s: 'Đi khắp phố, đi khắp làng, đi khắp mọi miền đất nước.', w: 'đi khắp' }
  ];
  const NO_DIEP = ['Mặt trời mọc ở đằng đông.', 'Em thích đọc truyện cổ tích.', 'Lớp em có ba mươi bạn.', 'Chiều nay trời có mưa rào.'];

  /* ---------- Kết từ ---------- */
  const KET_TU = ['và', 'với', 'hay', 'hoặc', 'nhưng', 'mà', 'của', 'thì', 'vì', 'nên', 'nếu', 'để', 'tuy', 'bởi'];
  const KT_SENT = [['Trời mưa … đường trơn.', 'nên', ['nhưng', 'của', 'hay']], ['Em thích vẽ, … chị em thích hát.', 'còn', ['vì', 'nếu', 'để']], ['… trời mưa thì lớp nghỉ chào cờ.', 'Nếu', ['Nhưng', 'Và', 'Của']], ['Nhà … nghèo nhưng bạn ấy học rất giỏi.', 'tuy', ['vì', 'nên', 'và']], ['Em cố gắng học … bố mẹ vui lòng.', 'để', ['nhưng', 'hay', 'của']], ['Quyển sách … Lan rất đẹp.', 'của', ['nhưng', 'nên', 'vì']]];
  const KT_PAIR = [['Vì … nên …', 'nguyên nhân – kết quả'], ['Nếu … thì …', 'điều kiện – kết quả'], ['Tuy … nhưng …', 'tương phản'], ['Không những … mà còn …', 'tăng tiến']];

  /* ---------- Dấu gạch ngang ---------- */
  const GACH = [
    ['Cô giáo hỏi:\n– Ai đã đọc xong cuốn sách?', 'Đánh dấu lời nói của nhân vật'],
    ['Chuẩn bị cho buổi dã ngoại:\n– Mũ, nón\n– Nước uống\n– Đồ ăn nhẹ', 'Đánh dấu các ý liệt kê'],
    ['Chuyến bay Hà Nội – Đà Lạt cất cánh lúc 7 giờ.', 'Nối các từ ngữ trong một liên danh'],
    ['Thầy Hùng – người dạy em môn Toán – vừa đạt giải giáo viên giỏi.', 'Đánh dấu bộ phận chú thích, giải thích'],
    ['Hang Sơn Đoòng – hang động lớn nhất thế giới – nằm ở Quảng Bình.', 'Đánh dấu bộ phận chú thích, giải thích'],
    ['Bạn Hà – lớp trưởng lớp 5A – được tuyên dương trước toàn trường.', 'Đánh dấu bộ phận chú thích, giải thích'],
    ['Bà dặn:\n– Cháu nhớ đội mũ khi ra nắng nhé!', 'Đánh dấu lời nói của nhân vật'],
    ['Muốn trồng cây, em cần:\n– Chọn hạt giống\n– Làm đất\n– Tưới nước hằng ngày', 'Đánh dấu các ý liệt kê'],
    ['Tuyến đường sắt Bắc – Nam chạy dọc đất nước.', 'Nối các từ ngữ trong một liên danh']
  ];
  const GACH_OPTS = ['Đánh dấu lời nói của nhân vật', 'Đánh dấu các ý liệt kê', 'Nối các từ ngữ trong một liên danh', 'Đánh dấu bộ phận chú thích, giải thích'];

  /* ---------- Từ điển ---------- */
  const MEANING = [
    ['kì thú', 'Lạ và hấp dẫn, gây hứng thú', ['Buồn tẻ, nhàm chán', 'Rất nhỏ bé', 'Nóng bức']],
    ['hùng vĩ', 'To lớn, đồ sộ, gây cảm giác choáng ngợp', ['Nhỏ xinh', 'Yếu ớt', 'Mềm mại']],
    ['tự học', 'Tự mình tìm hiểu, học tập không cần người kèm', ['Chép bài của bạn', 'Chỉ học khi có cô giáo', 'Nghỉ học']],
    ['tuổi thơ', 'Quãng thời gian khi còn nhỏ', ['Tuổi già', 'Ngày sinh nhật', 'Năm học mới']],
    ['khổ luyện', 'Chịu khó luyện tập lâu dài, vất vả', ['Luyện tập qua loa', 'Nghỉ ngơi thoải mái', 'Chơi đùa']],
    ['muôn màu', 'Có rất nhiều màu sắc, nhiều vẻ khác nhau', ['Chỉ có một màu', 'Không có màu', 'Màu tối']]
  ];

  /* ---------- Viết ---------- */
  const VIET = [
    ['Bài văn kể chuyện sáng tạo là bài văn:', 'Kể lại câu chuyện với những chi tiết, tình tiết mới do người viết sáng tạo thêm', ['Chép nguyên văn câu chuyện trong sách', 'Liệt kê tên nhân vật', 'Tả một đồ vật']],
    ['Báo cáo công việc cần nêu:', 'Công việc đã làm, kết quả, những điều cần rút kinh nghiệm', ['Một bài thơ yêu thích', 'Thời tiết ngày hôm đó', 'Tên các món ăn']],
    ['Bài văn tả phong cảnh thường tả theo trình tự:', 'Không gian (từ xa đến gần, từ trên xuống dưới) hoặc thời gian', ['Ngẫu nhiên, nhớ gì tả nấy', 'Theo thứ tự bảng chữ cái', 'Chỉ tả một chi tiết']],
    ['Mở bài gián tiếp trong bài văn tả phong cảnh là:', 'Nói chuyện khác có liên quan rồi dẫn vào cảnh định tả', ['Giới thiệu ngay cảnh định tả', 'Nêu cảm nghĩ cuối bài', 'Tả chi tiết từng bộ phận']],
    ['Kết bài mở rộng là:', 'Nêu cảm nghĩ, liên hệ, mở rộng thêm về đối tượng', ['Nhắc lại tên bài', 'Không viết gì thêm', 'Tả lại từ đầu']],
    ['Đoạn văn giới thiệu nhân vật trong một cuốn sách cần có:', 'Tên sách, tên nhân vật, đặc điểm nổi bật và cảm nghĩ của em', ['Giá tiền cuốn sách', 'Số trang của sách', 'Tên nhà in']],
    ['Đoạn văn thể hiện tình cảm, cảm xúc về một bài thơ nên:', 'Nêu ấn tượng, chi tiết em thích và lí do', ['Chép lại cả bài thơ', 'Kể tiểu sử nhà thơ thật dài', 'Liệt kê các từ khó']],
    ['Khi đánh giá, chỉnh sửa bài văn, em nên:', 'Đọc lại, phát hiện lỗi chính tả, dùng từ, đặt câu và sửa', ['Nộp ngay không đọc lại', 'Xoá hết viết lại', 'Nhờ bạn viết hộ']]
  ];

  /* ---------- Sắp xếp câu ---------- */
  const ORDER = [
    ['Tuổi thơ', 'em', 'gắn với', 'cánh diều', 'trên đê'], ['Hang Sơn Đoòng', 'là', 'một kì quan', 'thiên nhiên'], ['Chúng em', 'tự giác', 'ôn lại', 'bài cũ'],
    ['Tiếng đàn', 'bầu', 'ngân lên', 'thánh thót'], ['Vịnh Hạ Long', 'có', 'hàng nghìn', 'hòn đảo'], ['Em', 'đọc', 'cuốn sách', 'về các nhà khoa học'],
    ['Những hạt mầm', 'đang', 'vươn lên', 'đón nắng'], ['Vì', 'trời mưa to', 'nên', 'trận đấu', 'bị hoãn'],
    ['Cánh đồng lúa', 'chín vàng', 'trải dài', 'tới chân trời'], ['Thư viện', 'trường em', 'có', 'rất nhiều', 'truyện tranh']
  ];

  const SPELL_GAME = [
    ['tuổi', 'Thời thơ ấu còn gọi là … thơ.', 2], ['mầm', 'Hạt nảy …, vươn lên thành cây.', 1], ['rừng', 'Nơi có rất nhiều cây cối, chim thú sinh sống.', 1], ['đảo', 'Vùng đất có nước bao quanh.', 1],
    ['hang', 'Sơn Đoòng là một … động rất lớn.', 1], ['sách', 'Em mượn … ở thư viện.', 1], ['nghệ', '… thuật muôn màu.', 2], ['tranh', 'Làng Đông Hồ nổi tiếng với … dân gian.', 2],
    ['múa', 'Ba lê là nghệ thuật … trên sân khấu.', 2], ['phim', 'Hoạt hình là một loại …', 2], ['điệp', '… từ là lặp lại một từ để nhấn mạnh.', 3], ['đồng', 'Từ … nghĩa là từ có nghĩa giống nhau.', 3],
    ['sông', 'Dòng nước lớn chảy qua làng, có bến đò.', 1], ['núi', 'Phan-xi-păng là ngọn … cao nhất Việt Nam.', 1], ['diều', 'Đồ chơi bay cao trên đê nhờ gió.', 1]
  ];
  const letters = (w) => [...w.normalize('NFC').replace(/\s+/g, '')];

  /* ---------- Bài đọc hiểu tự soạn ---------- */
  const READINGS = [
    { chu: CHU[0], title: 'Con diều tuổi thơ', text: 'Chiều hè, lũ trẻ trong xóm rủ nhau ra đê thả diều. Chiếc diều của Tùng làm bằng giấy báo, khung tre do ông nội vót. Gió nam thổi lồng lộng, cánh diều vút lên cao, chao nghiêng giữa trời xanh. Tiếng sáo diều vi vu như một khúc nhạc. Nhiều năm sau, đi học xa nhà, mỗi lần thấy cánh diều, Tùng lại nhớ những buổi chiều tuổi thơ trên con đê làng.',
      qs: [['Lũ trẻ thả diều ở đâu?', 'Trên đê', ['Trong sân trường', 'Ngoài bãi biển', 'Trên sân thượng']], ['Ai vót khung tre cho chiếc diều của Tùng?', 'Ông nội', ['Bố', 'Anh trai', 'Tùng tự làm']], ['Tiếng sáo diều được so sánh với gì?', 'Một khúc nhạc', ['Tiếng mưa', 'Tiếng chim hót', 'Tiếng trống']], ['Vì sao Tùng nhớ những buổi chiều trên đê?', 'Vì đó là kỉ niệm đẹp của tuổi thơ', ['Vì bị ngã trên đê', 'Vì làm mất diều', 'Vì bị ông mắng']], ['Từ “vi vu” gợi tả điều gì?', 'Âm thanh của sáo diều', ['Màu sắc của diều', 'Hình dáng của diều', 'Gió lặng']]] },
    { chu: CHU[0], title: 'Bộ sưu tập của Minh', text: 'Minh có một bộ sưu tập rất đặc biệt: những chiếc lá khô. Mỗi chiếc lá được ép phẳng, dán vào cuốn sổ, ghi tên cây và nơi nhặt được. Có lá bàng đỏ ở sân trường, lá phong Minh nhặt khi đi Đà Lạt, lá sen từ ao làng ngoại. Nhìn bộ sưu tập, cô giáo khen Minh biết quan sát và yêu thiên nhiên. Cả lớp cùng góp lá để làm một cuốn sổ chung.',
      qs: [['Bộ sưu tập của Minh gồm những gì?', 'Những chiếc lá khô', ['Những con tem', 'Những viên bi', 'Những bức tranh']], ['Minh ghi những gì bên cạnh mỗi chiếc lá?', 'Tên cây và nơi nhặt được', ['Ngày sinh của mình', 'Giá tiền', 'Tên các bạn']], ['Chiếc lá phong được nhặt ở đâu?', 'Đà Lạt', ['Sân trường', 'Ao làng ngoại', 'Công viên']], ['Cô giáo khen Minh điều gì?', 'Biết quan sát và yêu thiên nhiên', ['Viết chữ đẹp', 'Chạy nhanh', 'Hát hay']], ['Trong câu “Mỗi chiếc lá được ép phẳng, dán vào cuốn sổ”, từ nào là động từ?', 'dán', ['chiếc lá', 'phẳng', 'cuốn sổ']]] },
    { chu: CHU[1], title: 'Hang động trong lòng núi', text: 'Hang động nằm sâu trong lòng núi đá vôi. Bước vào cửa hang, du khách thấy những khối thạch nhũ rủ xuống như những chùm đèn pha lê khổng lồ. Ánh đèn chiếu vào, thạch nhũ lấp lánh muôn màu. Dưới chân là dòng sông ngầm chảy róc rách. Hang động được hình thành qua hàng triệu năm, là món quà kì diệu mà thiên nhiên ban tặng.',
      qs: [['Hang động nằm ở đâu?', 'Trong lòng núi đá vôi', ['Dưới đáy biển', 'Giữa sa mạc', 'Trên đỉnh đồi cát']], ['Thạch nhũ được so sánh với gì?', 'Những chùm đèn pha lê khổng lồ', ['Những bông hoa', 'Những ngọn núi', 'Những con thuyền']], ['Dưới chân hang có gì?', 'Dòng sông ngầm', ['Bãi cát trắng', 'Rừng cây', 'Đường nhựa']], ['Hang động hình thành trong bao lâu?', 'Hàng triệu năm', ['Vài năm', 'Một trăm năm', 'Một nghìn năm']], ['Từ nào đồng nghĩa với “khổng lồ”?', 'to lớn', ['nhỏ bé', 'lấp lánh', 'róc rách']]] },
    { chu: CHU[1], title: 'Vịnh biển buổi sớm', text: 'Buổi sớm, mặt vịnh phẳng lặng như tấm gương xanh. Hàng trăm hòn đảo đá nhô lên, hòn như con gà chọi, hòn như chiếc mâm xôi. Những chiếc thuyền buồm nâu thong thả lướt trên mặt nước. Khi mặt trời lên, nắng dát vàng lên từng đỉnh núi. Vịnh biển đẹp như một bức tranh thuỷ mặc khổng lồ.',
      qs: [['Buổi sớm, mặt vịnh được so sánh với gì?', 'Tấm gương xanh', ['Tấm thảm vàng', 'Bầu trời đêm', 'Dòng sông']], ['Các hòn đảo có hình dáng thế nào?', 'Mỗi hòn một vẻ, như con gà chọi, mâm xôi', ['Tất cả đều giống nhau', 'Đều tròn như quả bóng', 'Đều rất thấp']], ['Thuyền buồm lướt trên mặt nước ra sao?', 'Thong thả', ['Vội vã', 'Chòng chành', 'Đứng yên']], ['Câu “Vịnh biển đẹp như một bức tranh thuỷ mặc khổng lồ” dùng biện pháp gì?', 'So sánh', ['Nhân hoá', 'Điệp từ', 'Không dùng biện pháp nào']], ['Bài văn tả cảnh gì?', 'Vịnh biển buổi sớm', ['Cánh đồng buổi chiều', 'Thành phố ban đêm', 'Khu rừng mùa đông']]] },
    { chu: CHU[1], title: 'Rừng xanh kì diệu', text: 'Bước vào rừng, tôi nghe tiếng chim gọi nhau ríu rít. Những thân cây cổ thụ cao vút, tán lá xoè rộng che kín bầu trời. Một chú sóc chuyền cành nhanh thoăn thoắt. Dưới gốc cây, nấm mọc thành từng cụm như những chiếc ô tí hon. Rừng như một ngôi nhà chung của muôn loài, cần được con người gìn giữ.',
      qs: [['Khi bước vào rừng, tác giả nghe thấy gì?', 'Tiếng chim gọi nhau ríu rít', ['Tiếng xe cộ', 'Tiếng sóng biển', 'Tiếng trống']], ['Chú sóc chuyền cành thế nào?', 'Nhanh thoăn thoắt', ['Chậm chạp', 'Rụt rè', 'Nặng nề']], ['Nấm được so sánh với gì?', 'Những chiếc ô tí hon', ['Những ngôi sao', 'Những viên bi', 'Những chiếc lá']], ['Theo tác giả, rừng là gì?', 'Ngôi nhà chung của muôn loài', ['Nơi đổ rác', 'Nơi chỉ có cây', 'Nơi nguy hiểm, cần tránh xa']], ['Thông điệp của bài đọc là gì?', 'Cần gìn giữ, bảo vệ rừng', ['Nên chặt cây lấy gỗ', 'Không nên vào rừng', 'Rừng không quan trọng']]] },
    { chu: CHU[2], title: 'Cậu bé tự học', text: 'Nhà nghèo, Lực phải ở nhà chăn trâu. Mỗi ngày, cậu đứng ngoài cửa lớp nghe thầy giảng rồi lấy que viết chữ lên nền đất. Tối đến, cậu học dưới ánh đèn dầu leo lét. Thầy giáo thấy cậu ham học, xin cho cậu vào lớp. Nhờ kiên trì tự học, Lực trở thành học sinh giỏi nhất trường.',
      qs: [['Vì sao Lực không được đến lớp?', 'Vì nhà nghèo, phải chăn trâu', ['Vì bị ốm', 'Vì lười học', 'Vì nhà quá xa']], ['Lực học bằng cách nào?', 'Đứng ngoài cửa lớp nghe giảng, viết chữ lên đất', ['Học qua mạng', 'Thuê thầy dạy riêng', 'Đọc sách ở thư viện lớn']], ['Ai giúp Lực được vào lớp?', 'Thầy giáo', ['Bố mẹ', 'Bạn bè', 'Trưởng làng']], ['Đức tính nổi bật của Lực là gì?', 'Ham học, kiên trì', ['Nóng nảy', 'Nhút nhát', 'Kiêu ngạo']], ['Trong câu “Tối đến, cậu học dưới ánh đèn dầu”, từ “cậu” là:', 'Đại từ', ['Tính từ', 'Kết từ', 'Động từ']]] },
    { chu: CHU[2], title: 'Lá thư gửi học trò', text: 'Ngày khai trường, thầy hiệu trưởng đọc lá thư gửi các em học sinh. Thầy viết: “Các em là những mầm non của đất nước. Sau này, các em sẽ xây dựng quê hương ngày càng tươi đẹp. Muốn vậy, các em phải chăm học, biết tự học và biết yêu thương nhau.” Cả sân trường im lặng lắng nghe, ai cũng thấy mình lớn thêm một chút.',
      qs: [['Lá thư được đọc vào dịp nào?', 'Ngày khai trường', ['Ngày bế giảng', 'Tết Trung thu', 'Ngày sinh nhật thầy']], ['Thầy gọi học sinh là gì?', 'Những mầm non của đất nước', ['Những ngôi sao', 'Những chiến sĩ', 'Những bông hoa đỏ']], ['Thầy mong học sinh làm gì?', 'Chăm học, tự học và yêu thương nhau', ['Chơi thật nhiều', 'Đi du lịch', 'Học thuộc lá thư']], ['Trong câu “Muốn vậy, các em phải chăm học”, “vậy” là:', 'Đại từ thay thế', ['Kết từ', 'Danh từ', 'Tính từ']], ['Khi nghe thư, học sinh cảm thấy thế nào?', 'Thấy mình lớn thêm một chút', ['Buồn ngủ', 'Sợ hãi', 'Chán nản']]] },
    { chu: CHU[2], title: 'Thế giới trong trang sách', text: 'Mỗi tối, Hà dành nửa giờ để đọc sách. Qua trang sách, Hà được theo chân những nhà thám hiểm lên đỉnh núi tuyết, xuống đáy đại dương. Hà làm quen với Dế Mèn, với cậu bé Tích Chu, với cô bé bán diêm. Hà ghi lại câu hay vào cuốn sổ nhỏ. Hà hiểu rằng sách là người bạn không bao giờ rời xa mình.',
      qs: [['Mỗi tối Hà dành bao lâu để đọc sách?', 'Nửa giờ', ['Hai giờ', 'Mười phút', 'Cả buổi tối']], ['Qua trang sách, Hà được đi đâu?', 'Lên núi tuyết, xuống đáy đại dương', ['Đến trường học', 'Ra chợ', 'Về quê ngoại']], ['Hà ghi câu hay vào đâu?', 'Cuốn sổ nhỏ', ['Bảng lớp', 'Tờ lịch', 'Vở Toán']], ['Theo Hà, sách là gì?', 'Người bạn không bao giờ rời xa mình', ['Đồ chơi', 'Món quà đắt tiền', 'Bài tập về nhà']], ['Câu “Hà làm quen với Dế Mèn, với cậu bé Tích Chu, với cô bé bán diêm” lặp lại từ nào?', 'với', ['Hà', 'làm quen', 'cô bé']]] },
    { chu: CHU[3], title: 'Tranh làng quê', text: 'Ở làng em có một nghệ nhân làm tranh dân gian. Giấy làm tranh được quét lớp hồ điệp óng ánh. Màu đỏ lấy từ sỏi son, màu đen từ than lá tre, màu vàng từ hoa hoè. Những bức tranh vẽ đàn lợn, đàn gà, cảnh chợ quê mộc mạc mà tươi vui. Mỗi dịp Tết, người ta lại mua tranh về treo cho nhà thêm ấm cúng.',
      qs: [['Nghệ nhân ở làng em làm gì?', 'Làm tranh dân gian', ['Đan nón lá', 'Làm gốm', 'Dệt vải']], ['Màu đen được lấy từ đâu?', 'Than lá tre', ['Sỏi son', 'Hoa hoè', 'Mực tàu']], ['Tranh thường vẽ những gì?', 'Đàn lợn, đàn gà, cảnh chợ quê', ['Nhà cao tầng', 'Tàu vũ trụ', 'Siêu nhân']], ['Người ta thường mua tranh vào dịp nào?', 'Tết', ['Trung thu', 'Khai giảng', 'Mùa hè']], ['Từ nào là tính từ?', 'mộc mạc', ['nghệ nhân', 'quét', 'bức tranh']]] },
    { chu: CHU[3], title: 'Cô bé học múa', text: 'Lan mê múa từ khi còn nhỏ. Mỗi chiều, Lan đến nhà văn hoá tập múa cùng cô giáo. Có những hôm chân đau, Lan vẫn không bỏ buổi tập nào. Cô dặn: “Muốn múa đẹp thì phải tập chăm, tập đúng.” Đến hội diễn của huyện, Lan múa uyển chuyển như một cánh bướm. Tiếng vỗ tay vang lên không ngớt.',
      qs: [['Lan tập múa ở đâu?', 'Nhà văn hoá', ['Sân trường', 'Nhà hát lớn', 'Công viên']], ['Khi chân đau, Lan làm gì?', 'Vẫn không bỏ buổi tập nào', ['Nghỉ tập cả tuần', 'Bỏ múa', 'Khóc với mẹ']], ['Cô giáo dặn Lan điều gì?', 'Phải tập chăm, tập đúng', ['Múa thật nhanh', 'Không cần tập', 'Chỉ tập khi thích']], ['Lan múa được so sánh với gì?', 'Một cánh bướm', ['Một con chim', 'Một làn gió', 'Một bông hoa']], ['Trong câu “Muốn múa đẹp thì phải tập chăm”, kết từ là:', 'thì', ['muốn', 'múa', 'chăm']]] },
    { chu: CHU[3], title: 'Bộ phim hoạt hình đầu tiên', text: 'Nhóm bạn lớp 5A quyết định làm một bộ phim hoạt hình ngắn. Mai vẽ nhân vật chú ốc sên mơ ước được bay. Huy chụp từng khung hình bằng điện thoại. Lan lồng tiếng và chọn nhạc. Sau hai tuần, bộ phim dài ba phút ra đời. Khi chiếu cho cả trường xem, các bạn vừa cười vừa vỗ tay. Nhóm hiểu rằng nghệ thuật cần cả sự sáng tạo và tinh thần làm việc nhóm.',
      qs: [['Nhóm bạn làm gì?', 'Một bộ phim hoạt hình ngắn', ['Một vở kịch', 'Một tờ báo tường', 'Một bài hát']], ['Nhân vật chính trong phim là ai?', 'Chú ốc sên mơ ước được bay', ['Chú mèo đi học', 'Cô bé bán diêm', 'Chú dế mèn']], ['Huy làm việc gì?', 'Chụp từng khung hình', ['Vẽ nhân vật', 'Lồng tiếng', 'Chọn nhạc']], ['Bộ phim dài bao lâu?', 'Ba phút', ['Ba giờ', 'Ba mươi phút', 'Một phút']], ['Nhóm rút ra điều gì?', 'Nghệ thuật cần sáng tạo và làm việc nhóm', ['Làm phim rất dễ', 'Chỉ cần một người là đủ', 'Không nên làm phim']]] }
  ];

  const T = [];

  T.push({
    id: 'k1', chu: 'Luyện từ và câu', name: 'Danh từ, động từ, tính từ', sgk: 'Bài 1',
    gens: [
      (lv) => { const k = pick(['Danh từ', 'Động từ', 'Tính từ']); const w = pick(k === 'Danh từ' ? DT : k === 'Động từ' ? DG : TT); return mc(`“${w}” là từ loại gì?`, k, ['Danh từ', 'Động từ', 'Tính từ'], { keepOrder: ['Danh từ', 'Động từ', 'Tính từ'], explain: `“${w}” là ${k.toLowerCase()}.` }); },
      (lv) => { const t = pick(TAG); const k = pick(['dt', 'dg', 'tt']); const nm = { dt: 'danh từ', dg: 'động từ', tt: 'tính từ' }[k]; return mc(`Trong câu “${t.s}”, từ nào là ${nm}?`, t[k], ['dt', 'dg', 'tt'].filter((x) => x !== k).map((x) => t[x]).concat(pick(k === 'dt' ? DG : DT)), { explain: `“${t[k]}” là ${nm}.` }); },
      (lv) => { const k = pick(['danh từ', 'động từ', 'tính từ']); const src = { 'danh từ': DT, 'động từ': DG, 'tính từ': TT }; const grp = sample(src[k], 3); const odd = pick(src[pick(Object.keys(src).filter((x) => x !== k))]); return mc('Từ nào KHÔNG cùng từ loại với các từ còn lại?', odd, grp, { explain: `${grp.join(', ')} đều là ${k}.` }); }
    ]
  });

  T.push({
    id: 'k2', chu: 'Luyện từ và câu', name: 'Đại từ', sgk: 'Bài 3, 5, 7',
    gens: [
      (lv) => { const right = pick(DAI_TU); return mc('Từ nào là đại từ?', right, sample(DT.concat(TT), 3), { explain: `“${right}” là đại từ: dùng để xưng hô, để hỏi hoặc để thay thế cho từ ngữ khác.` }); },
      (lv) => { const s = pick(DT_SENT); return mc(`Trong đoạn “${s.s}”, đại từ “${s.dt}” thay thế cho từ ngữ nào?`, s.thay, sample(DT_SENT.filter((x) => x !== s).map((x) => x.thay), 3), { explain: `“${s.dt}” thay cho “${s.thay}” để tránh lặp từ.` }); },
      (lv) => { const [w, k] = pick(DT_KIND); return mc(`Đại từ “${w}” thuộc loại nào?`, k, ['Đại từ xưng hô', 'Đại từ nghi vấn', 'Đại từ thay thế'].filter((x) => x !== k), { explain: `“${w}” là ${k.toLowerCase()}.` }); },
      (lv) => mc('Đại từ dùng để làm gì?', 'Xưng hô, để hỏi hoặc thay thế cho danh từ, động từ, tính từ', ['Chỉ màu sắc của sự vật', 'Nối các vế câu', 'Chỉ hoạt động'], { explain: 'Đại từ dùng để xưng hô (tôi, tớ, chúng ta…), để hỏi (ai, gì, đâu, bao nhiêu…) hoặc để thay thế cho từ ngữ khác, tránh lặp từ (vậy, thế, đó…).' })
    ]
  });

  T.push({
    id: 'k3', chu: 'Luyện từ và câu', name: 'Từ đồng nghĩa', sgk: 'Bài 9, 11',
    gens: [
      (lv) => { const grp = pick(DONG_NGHIA); const [a, b] = sample(grp, 2); return mc(`Từ nào đồng nghĩa với “${a}”?`, b, sample(DONG_NGHIA.filter((x) => x !== grp).map((x) => pick(x)), 3), { explain: `${grp.join(', ')} là các từ đồng nghĩa.` }); },
      (lv) => { const grp = pick(DONG_NGHIA); const odd = pick(pick(DONG_NGHIA.filter((x) => x !== grp))); return mc('Từ nào KHÔNG cùng nghĩa với các từ còn lại?', odd, grp, { explain: `${grp.join(', ')} là các từ đồng nghĩa; “${odd}” khác nghĩa.` }); },
      (lv) => { const [s, a, w] = pick(TU_DN_SENT); return mc(`Chọn từ thích hợp điền vào chỗ trống: ${s}`, a, w, { explain: `Từ phù hợp: “${a}”.` }); },
      (lv) => mc('Từ đồng nghĩa là:', 'Những từ có nghĩa giống nhau hoặc gần giống nhau', ['Những từ có nghĩa trái ngược nhau', 'Những từ phát âm giống nhau nhưng nghĩa khác', 'Những từ có nhiều nghĩa'], { explain: 'Ví dụ: chăm chỉ – siêng năng – cần cù.' })
    ]
  });

  T.push({
    id: 'k4', chu: 'Luyện từ và câu', name: 'Từ đa nghĩa', sgk: 'Bài 13, 15',
    gens: [
      (lv) => { const d = pick(DA_NGHIA); return mc(`Câu nào dùng từ “${d.w}” với nghĩa gốc?`, d.goc, d.chuyen.concat(pick(DA_NGHIA.filter((x) => x !== d)).chuyen[0]), { explain: `Nghĩa gốc của “${d.w}” chỉ bộ phận cơ thể người, động vật: “${d.goc}”` }); },
      (lv) => { const d = pick(DA_NGHIA); const c = pick(d.chuyen); return mc(`Trong câu “${c}”, từ “${d.w}” được dùng với nghĩa gì?`, 'Nghĩa chuyển', ['Nghĩa gốc', 'Nghĩa chuyển'], { keepOrder: ['Nghĩa gốc', 'Nghĩa chuyển'], explain: `Ở đây “${d.w}” không chỉ bộ phận cơ thể mà chỉ bộ phận của sự vật khác: nghĩa chuyển.` }); },
      (lv) => mc('Từ đa nghĩa là:', 'Từ có một nghĩa gốc và một hay nhiều nghĩa chuyển', ['Từ có nghĩa giống từ khác', 'Từ có nghĩa trái ngược với từ khác', 'Từ chỉ có một nghĩa'], { explain: 'Các nghĩa của từ đa nghĩa có liên quan với nhau.' })
    ]
  });

  T.push({
    id: 'k5', chu: 'Luyện từ và câu', name: 'Sử dụng từ điển', sgk: 'Bài 17, 19',
    gens: [
      (lv) => { const [w, m, wr] = pick(MEANING); return mc(`Theo từ điển, “${w}” có nghĩa là:`, m, wr, { explain: `“${w}”: ${m.toLowerCase()}.` }); },
      (lv) => { const ws = pick([['sách', 'sáng', 'sông'], ['học', 'hang', 'hùng'], ['mầm', 'mây', 'múa'], ['tranh', 'trăng', 'trường']]); const sorted = ws.slice().sort((a, b) => a.localeCompare(b, 'vi')); return mc(`Trong từ điển, từ nào xếp trước nhất: ${shuffle(ws).join(', ')}?`, sorted[0], sorted.slice(1), { explain: `Thứ tự bảng chữ cái: ${sorted.join(' → ')}.` }); },
      (lv) => mc('Khi tra từ điển, ta tìm từ theo:', 'Chữ cái đầu tiên, rồi các chữ cái tiếp theo', ['Số trang ngẫu nhiên', 'Màu bìa sách', 'Độ dài của từ'], { explain: 'Từ điển xếp theo thứ tự bảng chữ cái.' })
    ]
  });

  T.push({
    id: 'k6', chu: 'Luyện từ và câu', name: 'Dấu gạch ngang', sgk: 'Bài 21, 23',
    gens: [
      (lv) => { const [s, a] = pick(GACH); return mc('Dấu gạch ngang trong đoạn dưới đây dùng để làm gì?', a, GACH_OPTS, { keepOrder: GACH_OPTS, visual: `<p style="text-align:left;font-size:1.1em;line-height:1.6;margin:.4em 0">${s.split('\n').map(esc).join('<br>')}</p>`, explain: `${a}.` }); },
      (lv) => mc('Dấu gạch ngang KHÔNG dùng để:', 'Kết thúc một câu hỏi', ['Đánh dấu lời nói của nhân vật', 'Đánh dấu bộ phận chú thích', 'Nối các từ ngữ trong một liên danh'], { explain: 'Kết thúc câu hỏi dùng dấu chấm hỏi.' })
    ]
  });

  T.push({
    id: 'k7', chu: 'Luyện từ và câu', name: 'Biện pháp điệp từ, điệp ngữ', sgk: 'Bài 25, 27',
    gens: [
      (lv) => { const d = pick(DIEP); return mc('Câu nào sử dụng biện pháp điệp từ, điệp ngữ?', d.s, sample(NO_DIEP, 3), { explain: `Câu lặp lại “${d.w}” để nhấn mạnh.` }); },
      (lv) => { const d = pick(DIEP); return mc(`Trong câu “${d.s}”, từ ngữ nào được lặp lại?`, d.w, sample(DIEP.filter((x) => x !== d).map((x) => x.w), 3), { explain: `Từ ngữ được lặp lại là “${d.w}”.` }); },
      (lv) => mc('Điệp từ, điệp ngữ có tác dụng gì?', 'Nhấn mạnh ý, tạo nhịp điệu, gây ấn tượng', ['Thay thế danh từ', 'Nối hai câu', 'Đặt câu hỏi'], { explain: 'Lặp lại từ ngữ giúp nhấn mạnh và tạo nhịp điệu cho câu văn, câu thơ.' })
    ]
  });

  T.push({
    id: 'k8', chu: 'Luyện từ và câu', name: 'Kết từ', sgk: 'Bài 29, 31',
    gens: [
      (lv) => { const right = pick(KET_TU); return mc('Từ nào là kết từ?', right, sample(DT.concat(TT, DG), 3), { explain: `“${right}” là kết từ, dùng để nối các từ ngữ hoặc các câu.` }); },
      (lv) => { const [s, a, w] = pick(KT_SENT); return mc(`Chọn kết từ thích hợp: ${s}`, a, w, { explain: `Điền “${a}”.` }); },
      (lv) => { const [p, k] = pick(KT_PAIR); return mc(`Cặp kết từ “${p}” biểu thị quan hệ gì?`, k, KT_PAIR.map((x) => x[1]).filter((x) => x !== k), { explain: `“${p}” biểu thị quan hệ ${k}.` }); }
    ]
  });

  T.push({
    id: 'k9', chu: 'Viết', name: 'Kể chuyện sáng tạo, báo cáo, tả phong cảnh, giới thiệu nhân vật', sgk: 'Bài 1–32 · phần Viết',
    gens: [(lv) => { const [q, a, w] = pick(VIET); return mc(q, a, w, { explain: a + '.' }); }]
  });

  T.push({
    id: 'k10', chu: 'Luyện từ và câu', name: 'Sắp xếp từ thành câu', sgk: 'Ôn tập luyện câu',
    gens: [(lv) => { const parts = pick(ORDER); return { kind: 'order', q: 'Bấm lần lượt các từ để sắp xếp thành câu đúng:', parts: shuffle(parts.map((p, i) => ({ t: p, i }))), answer: parts.join(' ') + '.', explain: `Câu đúng: “${parts.join(' ')}.”` }; }]
  });

  /* ---------- Viết tên người, tên địa lí nước ngoài (chuyển từ lớp 4 sang theo GDPT 2018) ---------- */
  const NN = ['Mát-xcơ-va', 'Lu-i Pa-xtơ', 'An-đéc-xen', 'Ma-ri Quy-ri', 'Xin-ga-po', 'Ác-hen-ti-na', 'Pa-ri', 'Li-ơn'];
  const HV = ['Bắc Kinh', 'Nhật Bản', 'Hàn Quốc', 'Ấn Độ', 'Thượng Hải'];
  T.push({
    id: 'k14', chu: 'Luyện từ và câu', name: 'Viết tên người, tên địa lí nước ngoài', sgk: 'Quy tắc viết hoa',
    gens: [
      (lv) => {
        const ok = pick(NN);
        const wr = [ok.toLowerCase(), ok.split(' ').map((b) => b.split('-').map((x) => x[0].toUpperCase() + x.slice(1)).join('-')).join(' '), ok.replace(/-/g, ' ')].filter((x) => x !== ok);
        return mc('Tên nước ngoài nào viết đúng?', ok, wr, { explain: `Viết đúng: ${ok}. Viết hoa chữ cái đầu của mỗi bộ phận tạo thành tên; các tiếng trong một bộ phận nối với nhau bằng dấu gạch nối.` });
      },
      (lv) => mc('Khi viết tên người, tên địa lí nước ngoài phiên âm theo cách đọc, ta làm thế nào?', 'Viết hoa chữ cái đầu của mỗi bộ phận, các tiếng trong một bộ phận nối bằng dấu gạch nối', ['Viết hoa chữ cái đầu của mọi tiếng, không dùng dấu gạch nối', 'Viết thường tất cả', 'Viết hoa tất cả các chữ cái'], { explain: 'Ví dụ: Lu-i Pa-xtơ có hai bộ phận: Lu-i và Pa-xtơ.' }),
      (lv) => { const ok = pick(HV); return mc('Tên nào được viết theo âm Hán Việt, viết hoa như tên riêng Việt Nam?', ok, sample(NN, 3), { explain: `${ok} đọc theo âm Hán Việt nên viết hoa chữ cái đầu mỗi tiếng, không dùng dấu gạch nối.` }); },
      (lv) => { const ok = pick(['Lu-i Pa-xtơ', 'Ma-ri Quy-ri']); return mc(`Tên “${ok}” có mấy bộ phận?`, '2 bộ phận', ['1 bộ phận', '3 bộ phận', '4 bộ phận'], { explain: `${ok}: mỗi bộ phận viết hoa chữ cái đầu, hai bộ phận cách nhau một khoảng trắng.` }); }
    ]
  });

  const readingGen = (chu) => (lv) => {
    const r = pick(READINGS.filter((x) => x.chu === chu));
    const [q, a, w] = pick(r.qs);
    return mc(q, a, w, { passage: { title: r.title, text: r.text }, explain: `Đọc lại bài “${r.title}”: ${a}${/[.!?]$/.test(a) ? '' : '.'}` });
  };
  T.push({ id: 'k11', chu: 'Đọc hiểu', name: 'Đọc hiểu: Thế giới tuổi thơ · Thiên nhiên kì thú', sgk: 'Chủ điểm tuần 1–8', gens: [readingGen(CHU[0]), readingGen(CHU[1])] });
  T.push({ id: 'k12', chu: 'Đọc hiểu', name: 'Đọc hiểu: Trên con đường học tập · Nghệ thuật muôn màu', sgk: 'Chủ điểm tuần 10–17', gens: [readingGen(CHU[2]), readingGen(CHU[3])] });
  READINGS.forEach((r) => { r.topic = CHU.indexOf(r.chu) < 2 ? 'k11' : 'k12'; });

  T.push({
    id: 'k13', chu: 'Trò chơi chữ', name: 'Xếp chữ cái thành từ', sgk: 'Ôn vốn từ cả học kì',
    gens: [(lv) => {
      const [w, hint] = pick(SPELL_GAME.filter((x) => x[2] <= lv));
      const L = letters(w);
      let tiles = shuffle(L); for (let k = 0; k < 5 && tiles.join('') === L.join(''); k++) tiles = shuffle(L);
      return { kind: 'spell', q: `Đố em: ${hint} Xếp các chữ cái thành từ đúng.`, tiles, answer: w, explain: `Từ đúng là “${w}”: ${L.join(' – ')}.` };
    }]
  });

  g.TV5 = { topics: T, READINGS, SPELL_GAME, letters, CHU };
})(window);
