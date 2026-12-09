/* Ngân hàng sinh đề Tiếng Việt 4, học kì 1 – bám theo mục lục SGK Tiếng Việt 4 tập một (Kết nối tri thức với cuộc sống).
   Câu ví dụ và bài đọc hiểu đều tự soạn theo chủ điểm của sách, không chép nguyên văn SGK. Mã chủ đề: h1…h13. */
(function (g) {
  const { pick, shuffle, sample, mc, esc } = g.U;

  const CHU = ['Mỗi người một vẻ', 'Trải nghiệm và khám phá', 'Niềm vui sáng tạo', 'Chắp cánh ước mơ'];

  /* ---------- Từ loại ---------- */
  const DT = {
    'người': ['học sinh', 'bác sĩ', 'nhạc sĩ', 'nông dân', 'cô giáo', 'nhà khoa học', 'người lái đò', 'hoạ sĩ'],
    'vật': ['cây đàn', 'con đò', 'bức tranh', 'chiếc diều', 'cuốn sách', 'cái trống', 'tờ giấy', 'kính lúp'],
    'hiện tượng': ['cơn mưa', 'cầu vồng', 'tiếng sấm', 'gió mùa', 'sương mù', 'bão', 'ánh nắng', 'tuyết'],
    'thời gian': ['buổi sáng', 'mùa thu', 'thế kỉ', 'ngày mai', 'tuần trước', 'giờ ra chơi', 'năm học', 'bình minh'],
    'đơn vị': ['cái', 'con', 'chiếc', 'quyển', 'bông', 'mét', 'lít', 'ki-lô-gam']
  };
  const DT_ALL = Object.values(DT).flat().filter((w) => !DT['đơn vị'].includes(w));
  const DONG = ['chạy', 'đọc', 'vẽ', 'nhặt', 'tưới', 'viết', 'hát', 'trồng', 'gấp', 'lắng nghe', 'chèo', 'gặt', 'bơi', 'nhảy múa', 'leo', 'quan sát', 'yêu thương', 'reo hò'];
  const TINH = ['xanh biếc', 'cao vút', 'chăm chỉ', 'thông minh', 'rực rỡ', 'mềm mại', 'trong veo', 'dũng cảm', 'kiên nhẫn', 'tò mò', 'lấp lánh', 'hiền lành', 'tươi tắn', 'mênh mông', 'nhỏ xíu', 'thơm ngát', 'nhanh nhẹn', 'vui vẻ'];
  const DT_CHUNG = ['sông', 'thủ đô', 'nhạc sĩ', 'ngọn núi', 'vịnh', 'dòng kênh', 'nhà văn', 'hòn đảo', 'quốc gia', 'cố đô'];
  const DT_RIENG = ['Hồng', 'Hà Nội', 'Văn Cao', 'Phan-xi-păng', 'Hạ Long', 'Nhiêu Lộc', 'Tô Hoài', 'Phú Quốc', 'Việt Nam', 'Huế'];
  /* Câu gắn nhãn từ loại */
  const TAG = [
    { s: 'Bạn Nam chăm chỉ đọc sách mỗi tối.', dt: 'sách', dg: 'đọc', tt: 'chăm chỉ' },
    { s: 'Bầu trời mùa thu xanh biếc.', dt: 'bầu trời', dg: null, tt: 'xanh biếc' },
    { s: 'Người lái đò chèo thuyền qua sông.', dt: 'người lái đò', dg: 'chèo', tt: null },
    { s: 'Cô bé tò mò quan sát chú kiến nhỏ.', dt: 'chú kiến', dg: 'quan sát', tt: 'tò mò' },
    { s: 'Những bông hoa rực rỡ khoe sắc.', dt: 'bông hoa', dg: 'khoe', tt: 'rực rỡ' },
    { s: 'Nhà khoa học kiên nhẫn thử nghiệm.', dt: 'nhà khoa học', dg: 'thử nghiệm', tt: 'kiên nhẫn' },
    { s: 'Tiếng trống trường vang lên rộn ràng.', dt: 'tiếng trống', dg: 'vang', tt: 'rộn ràng' },
    { s: 'Em mơ ước trở thành hoạ sĩ.', dt: 'hoạ sĩ', dg: 'mơ ước', tt: null },
    { s: 'Dòng suối nhỏ chảy róc rách.', dt: 'dòng suối', dg: 'chảy', tt: 'nhỏ' },
    { s: 'Bà nội hiền lành kể chuyện cổ tích.', dt: 'bà nội', dg: 'kể', tt: 'hiền lành' }
  ];

  /* ---------- Viết hoa tên cơ quan, tổ chức ---------- */
  const ORG = [
    ['Trường Tiểu học Kim Đồng', ['trường tiểu học Kim Đồng', 'Trường tiểu học kim đồng', 'Trường Tiểu Học Kim Đồng']],
    ['Bộ Giáo dục và Đào tạo', ['bộ giáo dục và đào tạo', 'Bộ Giáo Dục Và Đào Tạo', 'Bộ giáo dục và Đào tạo']],
    ['Đội Thiếu niên Tiền phong Hồ Chí Minh', ['đội thiếu niên tiền phong Hồ Chí Minh', 'Đội Thiếu Niên Tiền Phong Hồ Chí Minh', 'Đội thiếu niên tiền phong hồ chí minh']],
    ['Hội Chữ thập đỏ Việt Nam', ['hội chữ thập đỏ việt nam', 'Hội Chữ Thập Đỏ Việt Nam', 'Hội chữ thập đỏ Việt nam']],
    ['Nhà xuất bản Kim Đồng', ['nhà xuất bản Kim Đồng', 'Nhà Xuất Bản Kim Đồng', 'Nhà xuất bản kim đồng']],
    ['Thư viện Quốc gia Việt Nam', ['thư viện quốc gia Việt Nam', 'Thư Viện Quốc Gia Việt Nam', 'Thư viện quốc gia việt nam']],
    ['Liên hợp quốc', ['liên hợp quốc', 'Liên Hợp Quốc', 'liên Hợp quốc']],
    ['Đài Truyền hình Việt Nam', ['đài truyền hình Việt Nam', 'Đài Truyền Hình Việt Nam', 'Đài truyền hình việt nam']]
  ];

  /* ---------- Nhân hoá ---------- */
  const NHANHOA = [
    { s: 'Ông mặt trời thức dậy, vươn vai chào ngày mới.', w: 'Gọi mặt trời là “ông”, tả mặt trời “thức dậy, vươn vai” như người.' },
    { s: 'Chị gió nhẹ nhàng ru những tán lá ngủ say.', w: 'Gọi gió là “chị”, gió “ru” lá như người.' },
    { s: 'Những chú chim sẻ trò chuyện ríu rít trên mái nhà.', w: 'Chim sẻ được gọi là “chú” và “trò chuyện” như người.' },
    { s: 'Cây bàng đứng trầm ngâm giữa sân trường.', w: 'Cây bàng được tả “trầm ngâm” như người đang suy nghĩ.' },
    { s: 'Bác trống trường gọi chúng em vào lớp.', w: 'Gọi trống là “bác”, trống “gọi” học sinh như người.' },
    { s: 'Dòng sông hiền hoà kể chuyện ngày xưa.', w: 'Dòng sông “kể chuyện” như người.' },
    { s: 'Cô mây trắng dạo chơi trên bầu trời.', w: 'Gọi mây là “cô”, mây “dạo chơi” như người.' },
    { s: 'Bút chì và tẩy là đôi bạn thân không rời nhau.', w: 'Bút chì và tẩy được coi là “đôi bạn thân” như người.' }
  ];
  const KHONG_NHANHOA = ['Mặt trời mọc ở đằng đông.', 'Gió thổi mạnh làm lá rơi.', 'Chim sẻ đậu trên mái nhà.', 'Cây bàng có lá rất to.', 'Trống trường vang lên ba hồi.', 'Dòng sông chảy qua làng em.', 'Mây trắng bay trên trời.', 'Em dùng bút chì để vẽ.'];
  const NH_CACH = ['Gọi sự vật bằng từ ngữ dùng để gọi người', 'Tả sự vật bằng từ ngữ dùng để tả người', 'Nói với sự vật như nói với người'];

  /* ---------- Dấu gạch ngang ---------- */
  const GACH = [
    ['Mẹ hỏi:\n– Con đã làm xong bài chưa?', 'Đánh dấu lời nói của nhân vật'],
    ['Cô giáo dặn:\n– Các em nhớ mang áo mưa nhé!', 'Đánh dấu lời nói của nhân vật'],
    ['Trong vườn nhà em có:\n– Cây bưởi\n– Cây khế\n– Cây ổi', 'Đánh dấu các ý liệt kê'],
    ['Chuẩn bị đồ đi cắm trại:\n– Lều bạt\n– Đèn pin\n– Nước uống', 'Đánh dấu các ý liệt kê'],
    ['Chuyến tàu Hà Nội – Lào Cai khởi hành lúc 9 giờ tối.', 'Nối các từ ngữ trong một liên danh'],
    ['Trận đấu Việt Nam – Thái Lan diễn ra rất hấp dẫn.', 'Nối các từ ngữ trong một liên danh'],
    ['Đường bay Thành phố Hồ Chí Minh – Đà Nẵng rất đông khách.', 'Nối các từ ngữ trong một liên danh']
  ];
  const GACH_OPTS = ['Đánh dấu lời nói của nhân vật', 'Đánh dấu các ý liệt kê', 'Nối các từ ngữ trong một liên danh'];

  /* ---------- Từ điển ---------- */
  const DICT_WORDS = [['ăn', 'ân', 'anh'], ['bút', 'bàn', 'bảng'], ['mưa', 'mây', 'múa'], ['hoa', 'học', 'hát'], ['sông', 'sách', 'suối'], ['trăng', 'trường', 'tranh'], ['ước', 'ươm', 'ướt']];
  const MEANING = [
    ['kiên nhẫn', 'Bền bỉ làm một việc, không nản lòng dù gặp khó khăn', ['Rất nhanh nhẹn', 'Hay nói đùa', 'Thích đi chơi xa']],
    ['sáng tạo', 'Nghĩ ra cái mới, cách làm mới', ['Làm theo đúng mẫu có sẵn', 'Ngủ dậy sớm', 'Chép lại bài của bạn']],
    ['khám phá', 'Tìm ra những điều mới, chưa ai biết', ['Cất giấu đồ vật', 'Quên mất điều đã học', 'Ngồi yên một chỗ']],
    ['ước mơ', 'Điều mong muốn tốt đẹp trong tương lai', ['Giấc ngủ trưa', 'Điều đã xảy ra từ lâu', 'Một món ăn ngon']],
    ['trải nghiệm', 'Tự mình làm, tự mình trải qua để hiểu biết', ['Nghe người khác kể lại', 'Đọc tên sách', 'Xem tranh ảnh']],
    ['tự tin', 'Tin vào khả năng của bản thân', ['Luôn sợ hãi', 'Không dám nói', 'Hay ganh tị']],
    ['phát minh', 'Tìm ra, chế tạo ra cái mới có ích', ['Làm hỏng đồ vật', 'Vẽ lại tranh cũ', 'Mua đồ ở chợ']]
  ];

  /* ---------- Viết (kiến thức làm văn) ---------- */
  const VIET = [
    ['Câu chủ đề của đoạn văn là câu:', 'Nêu ý chính của cả đoạn', ['Luôn đứng cuối bài văn', 'Chỉ có dấu chấm than', 'Kể tên các nhân vật']],
    ['Đoạn văn nêu ý kiến cần có:', 'Ý kiến của em và lí do vì sao em có ý kiến đó', ['Chỉ liệt kê tên đồ vật', 'Lời chào và chữ kí', 'Danh sách số điện thoại']],
    ['Bài văn kể lại một câu chuyện thường có mấy phần?', 'Ba phần: mở bài, thân bài, kết bài', ['Hai phần: đầu và cuối', 'Một phần duy nhất', 'Năm phần']],
    ['Mở bài gián tiếp là:', 'Nói chuyện khác có liên quan rồi mới dẫn vào câu chuyện', ['Kể ngay vào sự việc chính', 'Nêu kết thúc câu chuyện', 'Ghi tên tác giả']],
    ['Bài văn thuật lại một sự việc nên kể theo trình tự nào?', 'Theo thứ tự diễn ra: trước, trong và sau sự việc', ['Ngẫu nhiên, nhớ đâu kể đó', 'Từ cuối lên đầu', 'Chỉ kể phần cuối']],
    ['Báo cáo thảo luận nhóm cần ghi rõ:', 'Nội dung thảo luận, ý kiến các thành viên, kết luận', ['Tên món ăn yêu thích', 'Lời bài hát', 'Thời khoá biểu cả tuần']],
    ['Đoạn văn tưởng tượng là đoạn văn:', 'Kể về điều do em tưởng tượng ra, có thể không có thật', ['Chỉ chép lại sách', 'Ghi số liệu thống kê', 'Liệt kê đồ dùng học tập']],
    ['Bài hướng dẫn thực hiện một công việc cần có:', 'Đồ dùng cần chuẩn bị và các bước làm theo thứ tự', ['Cảm xúc khi xem phim', 'Một bài thơ', 'Lời chúc mừng năm mới']],
    ['Khi viết bài văn miêu tả con vật, em nên:', 'Tả hình dáng, hoạt động, thói quen của con vật', ['Chỉ ghi tên con vật', 'Kể về thời tiết', 'Tả ngôi nhà']],
    ['Phần cuối bức thư thường có:', 'Lời chúc, lời hứa hẹn và chữ kí, tên người viết', ['Địa điểm, ngày tháng', 'Lời xưng hô', 'Tên bài học']]
  ];

  /* ---------- Sắp xếp câu ---------- */
  const ORDER = [
    ['Mỗi người', 'đều có', 'một vẻ đẹp', 'riêng'], ['Nhà khoa học', 'kiên nhẫn', 'làm', 'thí nghiệm'], ['Chú bé', 'mơ ước', 'được bay', 'vào vũ trụ'],
    ['Bức tranh', 'của em', 'có', 'nhiều màu sắc'], ['Người lái đò', 'đưa', 'khách', 'sang sông'], ['Chúng em', 'gấp', 'những chú thỏ', 'bằng giấy'],
    ['Tiếng đàn', 'của Vy', 'vang lên', 'thật êm ái'], ['Bầu trời', 'mùa thu', 'trong xanh', 'và cao vời vợi'], ['Em', 'thích', 'khám phá', 'thế giới tự nhiên'],
    ['Cả lớp', 'cùng', 'thảo luận', 'theo nhóm']
  ];

  /* ---------- Trò chơi chữ ---------- */
  const SPELL_GAME = [
    ['ước', 'Điều em mong muốn trong tương lai: … mơ.', 1], ['sáng', 'Nghĩ ra cái mới: … tạo.', 2], ['khám', 'Tìm ra điều mới: … phá.', 2], ['tranh', 'Hoạ sĩ vẽ một bức …', 1],
    ['nhạc', 'Người sáng tác bài hát gọi là … sĩ.', 2], ['trứng', 'Gà mẹ ấp … để nở ra gà con.', 2], ['diều', 'Đồ chơi bay cao nhờ gió.', 1], ['đàn', 'Nhạc cụ có phím hoặc dây.', 1],
    ['thuyền', 'Phương tiện đi trên sông, có mái chèo.', 3], ['trống', 'Bác … trường gọi chúng em vào lớp.', 2], ['giấy', 'Dùng để gấp thỏ con, gấp máy bay.', 2], ['nghệ', 'Người biểu diễn trên sân khấu gọi là … sĩ.', 3],
    ['mực', 'Chất lỏng màu tím, xanh dùng cho bút máy.', 1], ['thu', 'Mùa có bầu trời trong xanh, lá vàng rơi.', 1], ['tương', 'Thời gian sắp tới: … lai.', 3], ['phép', 'Ông Bụt có … lạ, biến điều ước thành sự thật.', 2],
    ['bút', 'Đồ dùng học tập để viết chữ.', 1], ['mưa', 'Nước từ trên mây rơi xuống.', 1], ['sách', 'Em đọc nó mỗi ngày, có nhiều trang chữ.', 1]
  ];
  const letters = (w) => [...w.normalize('NFC').replace(/\s+/g, '')];

  /* ---------- Bài đọc hiểu tự soạn ---------- */
  const READINGS = [
    { chu: CHU[0], title: 'Hai bạn cùng bàn', text: 'Minh và Khang ngồi cùng bàn đã ba năm. Minh nói nhiều, lúc nào cũng có chuyện để kể. Khang ít nói nhưng vẽ rất đẹp. Có lần lớp làm báo tường, Minh viết bài, Khang vẽ tranh minh hoạ. Tờ báo của tổ được cả trường khen. Cô giáo bảo: “Mỗi em một vẻ, ghép lại thành một bức tranh đẹp.”',
      qs: [['Minh và Khang khác nhau thế nào?', 'Minh nói nhiều, Khang ít nói nhưng vẽ đẹp', ['Hai bạn giống hệt nhau', 'Minh vẽ đẹp, Khang hát hay', 'Khang nói nhiều, Minh ít nói']], ['Khi làm báo tường, Khang làm việc gì?', 'Vẽ tranh minh hoạ', ['Viết bài', 'Đọc báo', 'Trang trí lớp']], ['Kết quả tờ báo của tổ ra sao?', 'Được cả trường khen', ['Bị xé rách', 'Không ai đọc', 'Làm chưa xong']], ['Câu nói của cô giáo muốn khuyên điều gì?', 'Mỗi người có điểm mạnh riêng, hợp sức sẽ làm nên việc tốt', ['Ai cũng phải giống nhau', 'Nên làm việc một mình', 'Vẽ quan trọng hơn viết']], ['Từ nào là danh từ?', 'báo tường', ['nói', 'đẹp', 'khen']]] },
    { chu: CHU[0], title: 'Người lái đò trên sông Gianh', text: 'Bác Hai đã làm nghề lái đò trên sông Gianh hơn hai mươi năm. Sáng nào bác cũng dậy từ khi sương còn phủ trắng mặt sông. Con đò nhỏ của bác chở học sinh sang trường, chở các bà, các chị đi chợ. Ngày mưa to, bác vẫn chèo đò cẩn thận, không để ai bị ướt sách vở. Người trong làng ai cũng quý bác.',
      qs: [['Bác Hai làm nghề gì?', 'Lái đò', ['Đánh cá', 'Dạy học', 'Bán hàng']], ['Bác Hai làm nghề bao lâu rồi?', 'Hơn hai mươi năm', ['Hai năm', 'Mười năm', 'Năm mươi năm']], ['Con đò của bác chở những ai?', 'Học sinh và người đi chợ', ['Chỉ chở hàng hoá', 'Khách du lịch nước ngoài', 'Bộ đội']], ['Chi tiết nào cho thấy bác Hai rất chu đáo?', 'Ngày mưa vẫn chèo cẩn thận, không để ai ướt sách vở', ['Bác dậy sớm', 'Con đò nhỏ', 'Bác ở gần sông']], ['“Sông Gianh” là loại danh từ gì?', 'Danh từ riêng', ['Danh từ chung', 'Động từ', 'Tính từ']]] },
    { chu: CHU[0], title: 'Tiếng đàn của Vy', text: 'Vy không học giỏi Toán như anh trai, cũng không chạy nhanh như cô em gái. Vy thường buồn vì nghĩ mình chẳng có gì nổi bật. Một hôm, bà tặng Vy cây đàn ghi-ta cũ. Vy tập đàn mỗi tối. Đến ngày hội của trường, Vy đánh đàn cho cả lớp hát. Tiếng vỗ tay vang lên, Vy hiểu rằng ai cũng có một điểm sáng của riêng mình.',
      qs: [['Vì sao Vy thường buồn?', 'Vì nghĩ mình chẳng có gì nổi bật', ['Vì bị mất đồ', 'Vì bị ốm', 'Vì không có bạn']], ['Ai tặng Vy cây đàn?', 'Bà', ['Mẹ', 'Anh trai', 'Cô giáo']], ['Vy tập đàn khi nào?', 'Mỗi tối', ['Mỗi sáng', 'Chỉ cuối tuần', 'Trong giờ học']], ['Cuối cùng Vy hiểu ra điều gì?', 'Ai cũng có một điểm sáng của riêng mình', ['Học đàn rất khó', 'Phải học giỏi Toán mới vui', 'Không nên tham gia ngày hội']], ['Từ nào là động từ?', 'tập', ['bà', 'cũ', 'tối']]] },
    { chu: CHU[1], title: 'Quả trứng chim sẻ', text: 'Trong một lần về quê, Hùng nhặt được một quả trứng chim sẻ rơi dưới gốc cây. Ông nội bảo Hùng đặt quả trứng vào tổ chim trên cành thấp. Mấy ngày liền, Hùng lấy kính lúp ra quan sát. Một buổi sáng, vỏ trứng nứt ra, một chú chim non đỏ hỏn ló đầu. Hùng reo lên sung sướng. Cậu ghi lại tất cả vào cuốn sổ khám phá của mình.',
      qs: [['Hùng nhặt được gì?', 'Một quả trứng chim sẻ', ['Một chú chim non', 'Một chiếc lông chim', 'Một tổ chim']], ['Ông nội bảo Hùng làm gì?', 'Đặt quả trứng vào tổ chim', ['Mang trứng về nhà', 'Bỏ trứng đi', 'Đem trứng cho bạn']], ['Hùng dùng gì để quan sát?', 'Kính lúp', ['Ống nhòm', 'Điện thoại', 'Đèn pin']], ['Hùng ghi lại mọi điều vào đâu?', 'Cuốn sổ khám phá', ['Vở Toán', 'Tờ báo tường', 'Bảng lớp']], ['Câu chuyện khuyến khích chúng ta điều gì?', 'Tò mò quan sát, khám phá thiên nhiên', ['Lấy trứng chim về nuôi', 'Ở trong nhà cả ngày', 'Không nên về quê']]] },
    { chu: CHU[1], title: 'Cây đậu biết nói', text: 'Cô giáo giao cho mỗi bạn trồng một hạt đậu trong cốc nhựa. Lan đặt một cốc ngoài cửa sổ, một cốc trong tủ tối. Sau một tuần, cây ngoài cửa sổ xanh tốt, vươn về phía ánh sáng. Cây trong tủ vàng vọt, yếu ớt. Lan viết báo cáo: “Cây cần ánh sáng để lớn lên.” Lan thấy như cây đậu đã biết nói với mình.',
      qs: [['Cô giáo giao cho các bạn việc gì?', 'Trồng một hạt đậu trong cốc nhựa', ['Vẽ tranh cây đậu', 'Mua đậu ở chợ', 'Nấu chè đậu']], ['Lan đặt hai cốc ở đâu?', 'Ngoài cửa sổ và trong tủ tối', ['Trong bếp và ngoài vườn', 'Trên bàn và dưới gầm giường', 'Ở lớp và ở nhà']], ['Cây trong tủ tối thế nào?', 'Vàng vọt, yếu ớt', ['Xanh tốt', 'Ra hoa', 'Cao nhất']], ['Lan rút ra điều gì?', 'Cây cần ánh sáng để lớn lên', ['Cây không cần nước', 'Cây thích bóng tối', 'Đậu không mọc được']], ['Từ “vàng vọt” là từ loại gì?', 'Tính từ', ['Danh từ', 'Động từ', 'Danh từ riêng']]] },
    { chu: CHU[1], title: 'Chuyến tham quan bảo tàng', text: 'Thứ Bảy vừa qua, lớp 4B đi tham quan Bảo tàng Lịch sử. Cô hướng dẫn viên dẫn cả lớp qua từng gian trưng bày. Chúng em được ngắm trống đồng, mũi tên đồng và nhiều đồ vật cổ. Nam hỏi rất nhiều câu, cô đều giải thích tận tình. Trên đường về, cả lớp bàn nhau sẽ làm một tập san về chuyến đi.',
      qs: [['Lớp 4B đi tham quan ở đâu?', 'Bảo tàng Lịch sử', ['Vườn bách thú', 'Công viên nước', 'Nhà máy']], ['Các bạn được ngắm những gì?', 'Trống đồng, mũi tên đồng và đồ vật cổ', ['Các con thú lạ', 'Xe ô tô đời mới', 'Tranh hoạt hình']], ['Ai hỏi rất nhiều câu?', 'Nam', ['Lan', 'Cô giáo', 'Bác bảo vệ']], ['Trên đường về, cả lớp bàn nhau làm gì?', 'Làm một tập san về chuyến đi', ['Đi thêm nơi khác', 'Nghỉ học ngày mai', 'Mua quà lưu niệm']], ['Tên “Bảo tàng Lịch sử” được viết hoa thế nào?', 'Viết hoa chữ cái đầu của mỗi bộ phận tạo thành tên', ['Không viết hoa chữ nào', 'Viết hoa tất cả các chữ cái', 'Chỉ viết hoa chữ “Lịch”']]] },
    { chu: CHU[2], title: 'Chú thỏ bằng giấy', text: 'Trời mưa, không ra sân chơi được, Bống buồn thiu. Mẹ đưa cho Bống mấy tờ giấy màu và bảo: “Mình gấp thỏ con nhé!” Mẹ hướng dẫn từng bước: gấp đôi tờ giấy, gấp hai góc lên, rồi tạo hai cái tai dài. Bống làm theo, lúc đầu còn méo mó, sau thì đẹp dần. Chẳng mấy chốc, cả một đàn thỏ trắng, thỏ hồng đã nằm ngay ngắn trên bàn.',
      qs: [['Vì sao Bống buồn?', 'Vì trời mưa, không ra sân chơi được', ['Vì bị mẹ mắng', 'Vì làm mất đồ chơi', 'Vì bị ốm']], ['Mẹ rủ Bống làm gì?', 'Gấp thỏ con bằng giấy', ['Vẽ tranh', 'Đọc truyện', 'Nấu ăn']], ['Bước đầu tiên khi gấp thỏ là gì?', 'Gấp đôi tờ giấy', ['Tạo hai cái tai', 'Tô màu mắt thỏ', 'Cắt tờ giấy thành hai']], ['Những chú thỏ đầu tiên Bống gấp thế nào?', 'Còn méo mó', ['Đẹp ngay từ đầu', 'Bị rách', 'Rất to']], ['Bài đọc gần với kiểu bài viết nào?', 'Hướng dẫn thực hiện một công việc', ['Viết thư', 'Báo cáo thảo luận nhóm', 'Miêu tả con vật']]] },
    { chu: CHU[2], title: 'Bức tường biết kể chuyện', text: 'Bức tường cũ cuối sân trường loang lổ vết rêu. Câu lạc bộ Mĩ thuật quyết định biến nó thành bức tranh lớn. Bạn vẽ cánh đồng, bạn vẽ dòng sông, bạn vẽ những chú cá chép đang bơi. Mỗi lần đi ngang qua, các em nhỏ lại dừng chân, chỉ trỏ, tưởng như bức tường đang thì thầm kể chuyện về quê hương.',
      qs: [['Bức tường cũ lúc đầu trông thế nào?', 'Loang lổ vết rêu', ['Sơn màu mới', 'Có nhiều tranh', 'Rất cao và sạch']], ['Ai quyết định vẽ lên bức tường?', 'Câu lạc bộ Mĩ thuật', ['Bác bảo vệ', 'Ban phụ huynh', 'Thầy hiệu trưởng']], ['Các bạn vẽ những gì?', 'Cánh đồng, dòng sông, cá chép', ['Nhà cao tầng', 'Xe cộ', 'Rô-bốt']], ['Câu “bức tường đang thì thầm kể chuyện” dùng biện pháp gì?', 'Nhân hoá', ['So sánh', 'Liệt kê', 'Không dùng biện pháp nào']], ['Bức tranh kể chuyện về điều gì?', 'Quê hương', ['Vũ trụ', 'Biển sâu', 'Thành phố tương lai']]] },
    { chu: CHU[2], title: 'Nhà sáng chế nhí', text: 'Thấy bà hay quên tắt vòi nước tưới rau, Phong nghĩ cách giúp bà. Cậu lấy một chai nhựa, đục mấy lỗ nhỏ rồi treo ngược lên giàn. Nước nhỏ từng giọt xuống gốc cây suốt buổi chiều. Bà khen cháu sáng tạo. Phong còn vẽ lại sơ đồ, gửi tham dự cuộc thi “Ý tưởng xanh” của trường.',
      qs: [['Phong muốn giúp bà điều gì?', 'Tưới rau mà không phải lo quên tắt vòi nước', ['Hái rau nhanh hơn', 'Bắt sâu cho rau', 'Bán rau ở chợ']], ['Phong dùng vật gì để làm dụng cụ tưới?', 'Chai nhựa đục lỗ', ['Ống tre', 'Xô nhựa', 'Bình hoa']], ['Nước chảy từ chai xuống thế nào?', 'Nhỏ từng giọt', ['Ồ ạt', 'Không chảy', 'Phun lên cao']], ['Phong gửi sơ đồ tham dự cuộc thi nào?', 'Ý tưởng xanh', ['Vẽ tranh thiếu nhi', 'Rung chuông vàng', 'Viết chữ đẹp']], ['Trong câu “Bà khen cháu sáng tạo.”, từ nào là tính từ?', 'sáng tạo', ['bà', 'khen', 'cháu']]] },
    { chu: CHU[3], title: 'Ước mơ bay vào vũ trụ', text: 'Từ nhỏ, An đã mê những vì sao. Tối tối, cậu nằm trên sân thượng ngắm bầu trời. An đọc hết sách về các hành tinh trong thư viện. Cậu ước mơ trở thành nhà du hành vũ trụ. Bố bảo: “Muốn bay cao, con phải học giỏi và rèn luyện sức khoẻ.” Từ đó, An dậy sớm tập thể dục và chăm chỉ học Toán, Khoa học.',
      qs: [['An mê điều gì từ nhỏ?', 'Những vì sao', ['Những chiếc xe', 'Những bài hát', 'Những con vật']], ['An ước mơ trở thành ai?', 'Nhà du hành vũ trụ', ['Bác sĩ', 'Ca sĩ', 'Cầu thủ']], ['Bố khuyên An điều gì?', 'Phải học giỏi và rèn luyện sức khoẻ', ['Đừng mơ ước viển vông', 'Chỉ cần đọc truyện', 'Ngủ thật nhiều']], ['An đã làm gì sau lời khuyên của bố?', 'Dậy sớm tập thể dục, chăm học', ['Bỏ ước mơ', 'Chơi điện tử nhiều hơn', 'Ngắm sao suốt đêm']], ['Từ “ước mơ” trong câu “Cậu ước mơ trở thành nhà du hành” là từ loại gì?', 'Động từ', ['Danh từ riêng', 'Tính từ', 'Danh từ chỉ đơn vị']]] },
    { chu: CHU[3], title: 'Khu vườn của bé Na', text: 'Na ước có một khu vườn nhỏ. Bố dành cho Na một góc sân. Na trồng hoa mười giờ, cây húng và mấy khóm cải. Sáng nào Na cũng tưới nước, nhổ cỏ. Một tháng sau, góc sân rực rỡ sắc hoa. Na nói với bố: “Khi lớn lên, con muốn làm kĩ sư nông nghiệp để cả làng mình có nhiều khu vườn đẹp.”',
      qs: [['Na ước có gì?', 'Một khu vườn nhỏ', ['Một chú chó', 'Một chiếc xe đạp', 'Một bộ váy mới']], ['Na trồng những cây gì?', 'Hoa mười giờ, cây húng, khóm cải', ['Cây cam, cây bưởi', 'Lúa và ngô', 'Hoa hồng và hoa lan']], ['Sáng nào Na cũng làm gì?', 'Tưới nước, nhổ cỏ', ['Đi chợ', 'Đọc báo', 'Tập đàn']], ['Na mơ ước làm nghề gì?', 'Kĩ sư nông nghiệp', ['Bác sĩ', 'Hoạ sĩ', 'Phi công']], ['Lời Na nói với bố được đánh dấu bằng gì trong bài?', 'Dấu ngoặc kép', ['Dấu gạch ngang ở đầu dòng', 'Dấu chấm phẩy', 'Không có dấu nào']]] },
    { chu: CHU[3], title: 'Đôi cánh của Mi', text: 'Mi bị đau chân từ nhỏ, không chạy nhảy được như các bạn. Nhưng Mi có một đôi tay khéo léo và một trí tưởng tượng phong phú. Mi vẽ những chú chim bay qua núi, những con tàu đi khắp thế giới. Năm nay, tranh của Mi đoạt giải nhất cuộc thi vẽ của tỉnh. Mi nói: “Bút vẽ chính là đôi cánh của em.”',
      qs: [['Mi gặp khó khăn gì?', 'Bị đau chân, không chạy nhảy được', ['Không có bút vẽ', 'Không có bạn bè', 'Mắt nhìn kém']], ['Mi có điều gì đặc biệt?', 'Đôi tay khéo léo và trí tưởng tượng phong phú', ['Chạy nhanh nhất lớp', 'Hát rất hay', 'Giỏi bơi lội']], ['Mi thường vẽ những gì?', 'Chim bay qua núi, tàu đi khắp thế giới', ['Ngôi nhà của mình', 'Chân dung cô giáo', 'Đồ ăn']], ['Tranh của Mi đạt giải gì?', 'Giải nhất cuộc thi vẽ của tỉnh', ['Giải ba của trường', 'Giải khuyến khích', 'Không đạt giải']], ['Câu “Bút vẽ chính là đôi cánh của em” muốn nói gì?', 'Hội hoạ giúp Mi thực hiện ước mơ, vượt qua khó khăn', ['Mi có cánh thật', 'Mi muốn mua bút mới', 'Mi không thích vẽ']]] }
  ];

  const T = [];
  const DT_TYPES = Object.keys(DT);

  T.push({
    id: 'h1', chu: 'Luyện từ và câu', name: 'Danh từ. Danh từ chung, danh từ riêng', sgk: 'Bài 1, 3, 5',
    gens: [
      (lv) => { const right = pick(DT_ALL); return mc('Từ nào là danh từ?', right, sample(DONG.concat(TINH), 3), { explain: `“${right}” là danh từ (chỉ người, vật, hiện tượng, thời gian…).` }); },
      (lv) => { const t = pick(DT_TYPES); const w = pick(DT[t]); return mc(`Danh từ “${w}” chỉ gì?`, `Chỉ ${t}`, DT_TYPES.filter((x) => x !== t).map((x) => `Chỉ ${x}`).slice(0, 3), { explain: `“${w}” là danh từ chỉ ${t}.` }); },
      (lv) => { const r = Math.random() < 0.5; const w = r ? pick(DT_RIENG) : pick(DT_CHUNG); return mc(`“${w}” là danh từ chung hay danh từ riêng?`, r ? 'Danh từ riêng' : 'Danh từ chung', ['Danh từ chung', 'Danh từ riêng'], { keepOrder: ['Danh từ chung', 'Danh từ riêng'], explain: r ? `“${w}” là tên riêng của một sự vật, phải viết hoa: danh từ riêng.` : `“${w}” là tên gọi chung của một loại sự vật: danh từ chung.` }); },
      (lv) => { const i = Math.floor(Math.random() * DT_CHUNG.length); return mc(`Danh từ riêng nào đi cùng với danh từ chung “${DT_CHUNG[i]}”?`, DT_RIENG[i], sample(DT_RIENG.filter((_, k) => k !== i), 3), { explain: `${DT_CHUNG[i][0].toUpperCase() + DT_CHUNG[i].slice(1)} ${DT_RIENG[i]}.` }); },
      (lv) => { const t = pick(TAG); return mc(`Trong câu “${t.s}”, từ nào là danh từ?`, t.dt, [t.dg, t.tt, pick(DONG), pick(TINH)].filter(Boolean).slice(0, 3), { explain: `“${t.dt}” là danh từ.` }); },
      (lv) => { const w = pick(DT['đơn vị']); return mc('Từ nào là danh từ chỉ đơn vị?', w, sample(DT['vật'].concat(DT['người']), 3), { explain: `“${w}” là danh từ chỉ đơn vị (ví dụ: một ${w}…).` }); }
    ]
  });

  T.push({
    id: 'h2', chu: 'Luyện từ và câu', name: 'Động từ', sgk: 'Bài 9, 11, 13',
    gens: [
      (lv) => { const right = pick(DONG); return mc('Từ nào là động từ?', right, sample(DT_ALL.concat(TINH), 3), { explain: `“${right}” là động từ: chỉ hoạt động, trạng thái.` }); },
      (lv) => { const t = pick(TAG.filter((x) => x.dg)); return mc(`Trong câu “${t.s}”, từ nào là động từ?`, t.dg, [t.dt, t.tt || pick(TINH), pick(DT_ALL)], { explain: `“${t.dg}” là động từ.` }); },
      (lv) => { const w = pick(['yêu thương', 'mong muốn', 'lo lắng', 'vui mừng', 'thích', 'sợ hãi']); return mc('Từ nào là động từ chỉ trạng thái, cảm xúc?', w, ['chạy', 'nhảy', 'cái bàn', 'xanh biếc'].slice(0, 3), { explain: `“${w}” chỉ trạng thái, cảm xúc của con người.` }); },
      (lv) => { const [s, a, w] = pick([['Hôm qua, em … làm xong bài tập.', 'đã', ['sẽ', 'đang']], ['Ngày mai, lớp em … đi tham quan.', 'sẽ', ['đã', 'đang']], ['Bây giờ, mẹ … nấu cơm trong bếp.', 'đang', ['đã', 'sẽ']], ['Tuần trước, bố … sửa xong chiếc xe đạp.', 'đã', ['sẽ', 'đang']], ['Năm sau, chị em … vào lớp 6.', 'sẽ', ['đã', 'đang']], ['Lúc này, cả lớp … chăm chú nghe cô giảng bài.', 'đang', ['đã', 'sẽ']]]); return mc(`Điền từ thích hợp: ${s}`, a, w, { explain: `“đã” chỉ việc xảy ra rồi, “đang” chỉ việc đang xảy ra, “sẽ” chỉ việc sắp xảy ra. Đáp án: “${a}”.` }); },
      (lv) => mc('Động từ là những từ:', 'Chỉ hoạt động, trạng thái của sự vật', ['Chỉ tên gọi của sự vật', 'Chỉ màu sắc, hình dáng', 'Dùng để nối các câu'], { explain: 'Động từ là từ chỉ hoạt động, trạng thái của sự vật.' })
    ]
  });

  T.push({
    id: 'h3', chu: 'Luyện từ và câu', name: 'Tính từ', sgk: 'Bài 21, 23, 25',
    gens: [
      (lv) => { const right = pick(TINH); return mc('Từ nào là tính từ?', right, sample(DT_ALL.concat(DONG), 3), { explain: `“${right}” là tính từ: chỉ đặc điểm, tính chất.` }); },
      (lv) => { const t = pick(TAG.filter((x) => x.tt)); return mc(`Trong câu “${t.s}”, từ nào là tính từ?`, t.tt, [t.dt, t.dg || pick(DONG), pick(DT_ALL)], { explain: `“${t.tt}” là tính từ.` }); },
      (lv) => { const [w, k] = pick([['đỏ thắm', 'màu sắc'], ['tròn xoe', 'hình dáng'], ['thơm ngát', 'mùi vị'], ['chăm chỉ', 'tính tình'], ['cao vút', 'kích thước'], ['ngọt lịm', 'mùi vị'], ['xanh biếc', 'màu sắc'], ['hiền lành', 'tính tình']]); return mc(`Tính từ “${w}” chỉ đặc điểm về gì?`, k, ['màu sắc', 'hình dáng', 'mùi vị', 'tính tình', 'kích thước'].filter((x) => x !== k).slice(0, 3), { explain: `“${w}” chỉ ${k}.` }); },
      (lv) => { const [a, b] = pick([['rất đẹp', 'đẹp'], ['xanh lắm', 'xanh'], ['quá cao', 'cao'], ['đỏ chói', 'đỏ'], ['ngọt lịm', 'ngọt']]); return mc(`Từ ngữ nào thể hiện mức độ cao hơn “${b}”?`, a, [b, 'hơi ' + b, 'không ' + b], { explain: `Thêm “rất, lắm, quá” hoặc dùng từ ghép như “${a}” để chỉ mức độ cao.` }); },
      (lv) => mc('Tính từ là những từ:', 'Chỉ đặc điểm, tính chất của sự vật, hoạt động', ['Chỉ hoạt động', 'Chỉ tên gọi', 'Chỉ đơn vị đo'], { explain: 'Tính từ chỉ đặc điểm (màu sắc, hình dáng, kích thước, tính tình…).' })
    ]
  });

  T.push({
    id: 'h4', chu: 'Luyện từ và câu', name: 'Phân biệt danh từ, động từ, tính từ', sgk: 'Bài 31',
    gens: [
      (lv) => { const k = pick(['Danh từ', 'Động từ', 'Tính từ']); const w = k === 'Danh từ' ? pick(DT_ALL) : k === 'Động từ' ? pick(DONG) : pick(TINH); return mc(`“${w}” là từ loại gì?`, k, ['Danh từ', 'Động từ', 'Tính từ'], { keepOrder: ['Danh từ', 'Động từ', 'Tính từ'], explain: `“${w}” là ${k.toLowerCase()}.` }); },
      (lv) => { const k = pick(['danh từ', 'động từ', 'tính từ']); const src = { 'danh từ': DT_ALL, 'động từ': DONG, 'tính từ': TINH }; const grp = sample(src[k], 3); const odd = pick(src[pick(Object.keys(src).filter((x) => x !== k))]); return mc('Từ nào KHÔNG cùng từ loại với các từ còn lại?', odd, grp, { explain: `${grp.join(', ')} đều là ${k}.` }); },
      (lv) => { const t = pick(TAG.filter((x) => x.dg && x.tt)); const k = pick(['dt', 'dg', 'tt']); const name = { dt: 'danh từ', dg: 'động từ', tt: 'tính từ' }[k]; return mc(`Trong câu “${t.s}”, “${t[k]}” là:`, name[0].toUpperCase() + name.slice(1), ['Danh từ', 'Động từ', 'Tính từ'], { keepOrder: ['Danh từ', 'Động từ', 'Tính từ'], explain: `“${t[k]}” là ${name}.` }); }
    ]
  });

  T.push({
    id: 'h5', chu: 'Luyện từ và câu', name: 'Viết hoa tên cơ quan, tổ chức, tên riêng', sgk: 'Bài 3, 7',
    gens: [
      (lv) => { const [ok, wr] = pick(ORG); return mc('Tên cơ quan, tổ chức nào viết đúng?', ok, wr, { explain: `Viết hoa chữ cái đầu của mỗi bộ phận tạo thành tên: ${ok}.` }); },
      (lv) => mc('Quy tắc viết hoa tên cơ quan, tổ chức là:', 'Viết hoa chữ cái đầu của mỗi bộ phận tạo thành tên đó', ['Viết hoa tất cả các chữ cái', 'Không cần viết hoa', 'Chỉ viết hoa chữ cuối cùng'], { explain: 'Ví dụ: Trường Tiểu học Kim Đồng (Trường / Tiểu học / Kim Đồng).' }),
      (lv) => { const [ok, wr] = pick([['Lê Quý Đôn', ['lê quý đôn', 'Lê quý Đôn', 'Lê Quý đôn']], ['Phan-xi-păng', ['phan-xi-păng', 'Phan-Xi-Păng', 'Phan xi păng']], ['Mát-xcơ-va', ['mát-xcơ-va', 'Mát-Xcơ-Va', 'Mát xcơ va']], ['Hồ Gươm', ['hồ gươm', 'Hồ gươm', 'hồ Gươm']], ['Võ Thị Sáu', ['võ thị sáu', 'Võ thị Sáu', 'Võ Thị sáu']]]); return mc('Tên riêng nào viết đúng?', ok, wr, { explain: `Viết đúng: ${ok}. Tên riêng nước ngoài phiên âm thì viết hoa chữ cái đầu, các tiếng nối bằng dấu gạch nối.` }); }
    ]
  });

  T.push({
    id: 'h6', chu: 'Luyện từ và câu', name: 'Biện pháp nhân hoá', sgk: 'Bài 17, 19',
    gens: [
      (lv) => { const n = pick(NHANHOA); return mc('Câu nào có sử dụng biện pháp nhân hoá?', n.s, sample(KHONG_NHANHOA, 3), { explain: n.w }); },
      (lv) => { const n = pick(NHANHOA); return mc(`Trong câu “${n.s}”, sự vật được nhân hoá bằng cách nào?`, n.w, sample(NHANHOA.filter((x) => x !== n).map((x) => x.w), 2).concat(['Không có sự vật nào được nhân hoá']), { explain: n.w }); },
      (lv) => mc('Nhân hoá là:', 'Gọi, tả, trò chuyện với sự vật như với con người', ['So sánh hai sự vật giống nhau', 'Liệt kê nhiều sự vật', 'Đặt câu hỏi về sự vật'], { explain: 'Nhân hoá làm cho sự vật trở nên gần gũi, sinh động như con người.' }),
      (lv) => { const c = pick(NH_CACH); return mc('Đâu là một cách nhân hoá?', c, ['Dùng dấu chấm cuối câu', 'Viết hoa tên riêng', 'Dùng từ chỉ số lượng'], { explain: `Ba cách nhân hoá: ${NH_CACH.join('; ').toLowerCase()}.` }); }
    ]
  });

  T.push({
    id: 'h7', chu: 'Luyện từ và câu', name: 'Dấu gạch ngang', sgk: 'Bài 27, 29',
    gens: [
      (lv) => { const [s, a] = pick(GACH); return mc('Dấu gạch ngang trong đoạn dưới đây dùng để làm gì?', a, GACH_OPTS, { keepOrder: GACH_OPTS, visual: `<p style="text-align:left;font-size:1.1em;line-height:1.6;margin:.4em 0">${s.split('\n').map(esc).join('<br>')}</p>`, explain: `${a}.` }); },
      (lv) => mc('Câu nào dùng dấu gạch ngang để nối các từ ngữ trong một liên danh?', 'Tuyến xe buýt Bến Thành – Suối Tiên rất đông.', ['Mẹ dặn: “Con đi cẩn thận nhé!”', 'Em thích ăn cam, bưởi, xoài.', 'Hôm nay trời nắng đẹp.'], { explain: 'Dấu gạch ngang nối “Bến Thành” và “Suối Tiên” thành một liên danh (tuyến đường).' }),
      (lv) => mc('Khi viết lời nói của nhân vật ở đầu dòng, ta dùng dấu gì?', 'Dấu gạch ngang', ['Dấu chấm phẩy', 'Dấu chấm hỏi', 'Dấu phẩy'], { explain: 'Dấu gạch ngang đặt đầu dòng để đánh dấu lời nói của nhân vật trong đối thoại.' })
    ]
  });

  T.push({
    id: 'h8', chu: 'Luyện từ và câu', name: 'Cách dùng từ điển', sgk: 'Bài 15',
    gens: [
      (lv) => { const ws = pick(DICT_WORDS); const sorted = ws.slice().sort((a, b) => a.localeCompare(b, 'vi')); return mc(`Trong từ điển, từ nào đứng trước nhất: ${shuffle(ws).join(', ')}?`, sorted[0], sorted.slice(1), { explain: `Các từ được xếp theo thứ tự bảng chữ cái: ${sorted.join(' → ')}.` }); },
      (lv) => { const [w, m, wr] = pick(MEANING); return mc(`Theo từ điển, “${w}” có nghĩa là:`, m, wr, { explain: `“${w}”: ${m.toLowerCase()}.` }); },
      (lv) => mc('Từ điển dùng để làm gì?', 'Tra cứu nghĩa, cách viết, cách dùng của từ', ['Ghi bài tập về nhà', 'Vẽ tranh', 'Tính toán'], { explain: 'Từ điển giúp ta hiểu nghĩa và dùng từ cho đúng.' }),
      (lv) => mc('Các từ trong từ điển được sắp xếp theo:', 'Thứ tự bảng chữ cái', ['Độ dài của từ', 'Ngày tháng', 'Số lần xuất hiện'], { explain: 'Từ điển xếp từ theo thứ tự bảng chữ cái.' })
    ]
  });

  T.push({
    id: 'h9', chu: 'Viết', name: 'Đoạn văn, bài văn kể chuyện, thuật việc, tưởng tượng, hướng dẫn, thư', sgk: 'Bài 1–32 · phần Viết',
    gens: [(lv) => { const [q, a, w] = pick(VIET); return mc(q, a, w, { explain: a + '.' }); }]
  });

  T.push({
    id: 'h10', chu: 'Luyện từ và câu', name: 'Sắp xếp từ thành câu', sgk: 'Ôn tập luyện câu',
    gens: [(lv) => { const parts = pick(ORDER); return { kind: 'order', q: 'Bấm lần lượt các từ để sắp xếp thành câu đúng:', parts: shuffle(parts.map((p, i) => ({ t: p, i }))), answer: parts.join(' ') + '.', explain: `Câu đúng: “${parts.join(' ')}.”` }; }]
  });

  const readingGen = (chu) => (lv) => {
    const r = pick(READINGS.filter((x) => x.chu === chu));
    const [q, a, w] = pick(r.qs);
    return mc(q, a, w, { passage: { title: r.title, text: r.text }, explain: `Đọc lại bài “${r.title}”: ${a}${/[.!?]$/.test(a) ? '' : '.'}` });
  };
  T.push({ id: 'h11', chu: 'Đọc hiểu', name: 'Đọc hiểu: Mỗi người một vẻ · Trải nghiệm và khám phá', sgk: 'Chủ điểm tuần 1–8', gens: [readingGen(CHU[0]), readingGen(CHU[1])] });
  T.push({ id: 'h12', chu: 'Đọc hiểu', name: 'Đọc hiểu: Niềm vui sáng tạo · Chắp cánh ước mơ', sgk: 'Chủ điểm tuần 10–17', gens: [readingGen(CHU[2]), readingGen(CHU[3])] });
  READINGS.forEach((r) => { r.topic = CHU.indexOf(r.chu) < 2 ? 'h11' : 'h12'; });

  T.push({
    id: 'h13', chu: 'Trò chơi chữ', name: 'Xếp chữ cái thành từ', sgk: 'Ôn vốn từ cả học kì',
    gens: [(lv) => {
      const [w, hint] = pick(SPELL_GAME.filter((x) => x[2] <= lv));
      const L = letters(w);
      let tiles = shuffle(L); for (let k = 0; k < 5 && tiles.join('') === L.join(''); k++) tiles = shuffle(L);
      return { kind: 'spell', q: `Đố em: ${hint} Xếp các chữ cái thành từ đúng.`, tiles, answer: w, explain: `Từ đúng là “${w}”: ${L.join(' – ')}.` };
    }]
  });

  g.TV4 = { topics: T, READINGS, SPELL_GAME, letters, CHU };
})(window);
