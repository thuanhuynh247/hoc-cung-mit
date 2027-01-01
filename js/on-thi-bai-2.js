/* Bài tập ôn thi học kì 1, đợt 2 (2027-01-01): xếp câu, xếp chữ, viết hoa, dấu gạch ngang, 5 bài đọc Tiếng Việt, 9 bài đọc Tiếng Anh, dạng Toán đo lường và hình học.
   Gắn vào t.gens như js/on-thi-bai.js. Bản gốc ở t.gens0 giữ cho đề thi thử 1-5.
   Bản sau đợt 2 giữ ở t.gens1 cho đề 6-8: THÊM BÀI ĐỢT SAU phải làm ở tệp khác, nạp sau tệp này, để đề 1-8 không đổi nội dung. */
(function (g) {
  const { mc, num, rnd, pick, shuffle } = g.U;
  const by = {}; Object.keys(g).forEach((k) => /^(TOAN|TV|TA)\d?$/.test(k) && g[k].topics.forEach((t) => { by[t.id] = t; }));
  const TV = {
    t8: [
      ['Tên bạn nào được viết hoa đúng?', 'Đỗ Hải Yến', ['Đỗ hải Yến', 'đỗ Hải Yến'], 'Viết hoa chữ cái đầu của mỗi tiếng trong tên người.'],
      ['Tên bạn nào được viết hoa đúng?', 'Bùi Quang Huy', ['Bùi quang Huy', 'bùi Quang huy'], 'Viết hoa chữ cái đầu của mỗi tiếng trong tên người.'],
      ['Tên địa danh nào viết hoa đúng?', 'Hà Nội', ['hà Nội', 'Hà nội'], 'Viết hoa chữ cái đầu của mỗi tiếng trong tên địa danh.'],
      ['Tên địa danh nào viết hoa đúng?', 'Đà Nẵng', ['Đà nẵng', 'đà Nẵng'], 'Viết hoa chữ cái đầu của mỗi tiếng trong tên địa danh.'],
      ['Câu nào viết đúng?', 'Nhà bà ngoại em ở Nha Trang.', ['Nhà bà ngoại em ở nha trang.', 'nhà bà ngoại em ở Nha Trang.'], 'Viết hoa chữ đầu câu và tên riêng Nha Trang.'],
      ['Câu nào viết đúng?', 'Hôm nay, bạn Mai được cô khen.', ['Hôm nay, bạn mai được cô khen.', 'hôm nay, bạn Mai được cô khen.'], 'Viết hoa chữ đầu câu và tên bạn Mai.'],
      ['Câu “bạn tuấn đang tưới cây.” có mấy chữ cần sửa thành chữ hoa?', '2', ['1', '3'], 'Sửa thành: Bạn Tuấn đang tưới cây. Chữ đầu câu và tên riêng phải viết hoa.'],
      ['Những chữ nào cần viết hoa?', 'Chữ đầu câu và tên riêng', ['Mọi chữ trong câu', 'Chữ cuối câu'], 'Đầu câu và tên riêng luôn viết hoa.']
    ],
    h5: [
      ['Tên cơ quan, tổ chức nào viết đúng?', 'Nhà xuất bản Kim Đồng', ['Nhà Xuất Bản Kim Đồng', 'nhà xuất bản kim đồng'], 'Có hai bộ phận: Nhà xuất bản / Kim Đồng.'],
      ['Tên cơ quan, tổ chức nào viết đúng?', 'Đài Truyền hình Việt Nam', ['Đài truyền hình Việt nam', 'Đài Truyền Hình Việt Nam'], 'Có ba bộ phận: Đài / Truyền hình / Việt Nam.'],
      ['Tên cơ quan, tổ chức nào viết đúng?', 'Bệnh viện Bạch Mai', ['Bệnh Viện bạch mai', 'bệnh viện Bạch mai'], 'Có hai bộ phận: Bệnh viện / Bạch Mai.'],
      ['Tên cơ quan, tổ chức nào viết đúng?', 'Bộ Giáo dục và Đào tạo', ['Bộ giáo dục và đào tạo', 'Bộ Giáo Dục Và Đào Tạo'], 'Có ba bộ phận: Bộ / Giáo dục / và Đào tạo; chữ “và” không viết hoa.'],
      ['Tên cơ quan, tổ chức nào viết đúng?', 'Hội Chữ thập đỏ Việt Nam', ['Hội Chữ Thập Đỏ Việt Nam', 'hội chữ thập đỏ Việt Nam'], 'Có ba bộ phận: Hội / Chữ thập đỏ / Việt Nam.'],
      ['Tên “Trường Tiểu học Kim Đồng” có mấy bộ phận?', '3 bộ phận', ['1 bộ phận', '5 bộ phận'], 'Trường / Tiểu học / Kim Đồng.'],
      ['Câu nào viết đúng?', 'Chị em học ở Trường Tiểu học Lê Lợi.', ['Chị em học ở trường tiểu học lê lợi.', 'Chị em học ở Trường Tiểu Học Lê lợi.'], 'Viết hoa chữ cái đầu mỗi bộ phận của tên trường.'],
      ['Tên riêng nào viết đúng?', 'sông Hồng', ['Sông hồng', 'sông hồng'], '“Hồng” là tên riêng nên viết hoa; “sông” là danh từ chung, viết thường khi ở giữa câu.']
    ],
    h7: [
      ['Câu nào dùng dấu gạch ngang để nối các từ ngữ trong một liên danh?', 'Chuyến tàu Hà Nội – Vinh khởi hành lúc tám giờ.', ['– Mẹ ơi, tàu đến rồi!', 'Chuyến tàu này chạy rất nhanh.'], 'Dấu gạch ngang nối Hà Nội và Vinh, hai đầu của chuyến tàu.'],
      ['Dấu gạch ngang trong câu “Trận đấu Việt Nam – Thái Lan rất hấp dẫn.” dùng để làm gì?', 'Nối các từ ngữ trong một liên danh', ['Đánh dấu lời nói của nhân vật', 'Đánh dấu các ý liệt kê'], 'Dấu gạch ngang nối tên hai đội trong một trận đấu.'],
      ['Dấu gạch ngang ở đầu dòng “– Cháu chào bà ạ!” dùng để làm gì?', 'Đánh dấu lời nói của nhân vật', ['Nối các từ ngữ trong một liên danh', 'Đánh dấu các ý liệt kê'], 'Đó là lời chào của nhân vật.'],
      ['Lớp em viết nội quy, mỗi điều một dòng. Nên đặt dấu gì ở đầu mỗi dòng?', 'Dấu gạch ngang', ['Dấu chấm than', 'Dấu hai chấm'], 'Dấu gạch ngang ở đầu dòng đánh dấu các ý liệt kê.'],
      ['Đoạn hội thoại có 4 lời nói, mỗi lời xuống một dòng. Cần mấy dấu gạch ngang ở đầu dòng?', '4', ['1', '2'], 'Mỗi lời nói của nhân vật có một dấu gạch ngang ở đầu dòng.'],
      ['Dấu gạch ngang KHÔNG dùng để làm gì?', 'Kết thúc câu hỏi', ['Đánh dấu lời nói của nhân vật', 'Đánh dấu các ý liệt kê'], 'Kết thúc câu hỏi phải dùng dấu chấm hỏi.'],
      ['Cách viết nào đúng với tên một tuyến đường?', 'đường bay Huế – Đà Lạt', ['đường bay Huế, Đà Lạt', 'đường bay Huế. Đà Lạt'], 'Dùng dấu gạch ngang để nối tên hai nơi trong một liên danh.']
    ],
    k6: [
      ['Trong câu “Chị Hoa – cô thủ thư của trường – rất vui tính.”, bộ phận chú thích là:', 'cô thủ thư của trường', ['Chị Hoa', 'rất vui tính'], 'Phần giữa hai dấu gạch ngang cho biết chị Hoa là ai.'],
      ['Trong câu “Huế – thành phố bên dòng sông Hương – rất thơ mộng.”, dấu gạch ngang dùng để làm gì?', 'Đánh dấu bộ phận chú thích, giải thích', ['Nối các từ ngữ trong một liên danh', 'Đánh dấu lời nói của nhân vật'], 'Phần nằm giữa giải thích thêm về Huế.'],
      ['Câu nào dùng dấu gạch ngang để nối các từ ngữ trong một liên danh?', 'Tuyến xe Đà Nẵng – Hội An chạy mỗi giờ một chuyến.', ['Bạn An – em trai Bình – đang học lớp Ba.', '– Em chào cô ạ!'], 'Dấu gạch ngang nối tên hai nơi.'],
      ['Cần đặt hai dấu gạch ngang vào đâu trong câu “Anh Nam đội trưởng đội bóng ghi bàn đầu tiên.”?', 'Anh Nam – đội trưởng đội bóng – ghi bàn đầu tiên.', ['Anh – Nam đội trưởng – đội bóng ghi bàn đầu tiên.', 'Anh Nam đội trưởng – đội bóng ghi bàn – đầu tiên.'], '“Đội trưởng đội bóng” là phần giải thích cho anh Nam.'],
      ['Bộ phận nào điền vào để chú thích cho bà ngoại: “Bà ngoại – … – kể chuyện rất hay.”', 'người em yêu quý nhất', ['vì trời mưa', 'nhưng em buồn ngủ'], 'Bộ phận chú thích phải cho biết thêm về bà ngoại.'],
      ['Bỏ phần nằm giữa hai dấu gạch ngang trong câu “Bác Tư – hàng xóm nhà em – trồng nhiều mít.”, ta được câu nào?', 'Bác Tư trồng nhiều mít.', ['Hàng xóm nhà em.', 'Bác Tư hàng xóm.'], 'Bỏ phần chú thích thì câu vẫn đủ ý chính.']
    ]
  };
  /* Xếp từ thành câu: mỗi câu chỉ có một trật tự đúng */
  const XEP = {
    b9: ['Bé|vẽ|ngôi nhà', 'Mẹ|nấu|cơm', 'Bà|tưới|rau', 'Bố|lái|xe', 'Ông|đọc|sách', 'Nam|đá|bóng', 'Bé Hà|rửa|tay', 'Chị|quét|nhà', 'Cô|dạy|em|hát', 'Hoa cúc|có|màu vàng', 'Mẹ|mua|cho bé|quả na', 'Chú thỏ|ăn|cà rốt'],
    t10: ['Bạn Minh|là|tổ trưởng|tổ em', 'Chú thỏ trắng|gặm|củ cà rốt', 'Ông ngoại|trồng|hai cây cam', 'Cô thủ thư|cho em mượn|quyển truyện tranh', 'Bông hoa hồng|nở|rất đẹp', 'Đàn gà con|chạy theo|gà mẹ', 'Chiếc cặp mới|có|màu xanh', 'Bạn Lan|viết chữ|rất nắn nót', 'Bác nông dân|gặt|lúa chín', 'Cả lớp|lắng nghe|cô giáo|giảng bài', 'Chú chim non|chưa|biết bay', 'Quyển vở này|là|của|bạn Nam', 'Tháng Chín|là|tháng|khai giảng'],
    e11: ['Ngôi trường mới|có|hai mươi|phòng học', 'Bác bảo vệ|luôn|mở cổng|rất sớm', 'Tiếng trống trường|báo hiệu|giờ ra chơi|đã hết', 'Chiếc lá bàng|giống như|một|chiếc quạt nhỏ', 'Đôi mắt của bé|tròn xoe|như|hai hạt nhãn', 'Bạn Hà|chưa bao giờ|đi học muộn', 'Bố em|là|kĩ sư|xây dựng', 'Con đường làng|được|rải nhựa|phẳng lì', 'Thầy giáo|hướng dẫn|chúng em|làm thí nghiệm', 'Những hạt sương|long lanh|như|viên ngọc', 'Cô bé|rất thích|đọc|truyện cổ tích', 'Hà Nội|là|thủ đô|của nước ta'],
    h10: ['Những cánh hoa|mỏng manh|như|cánh bướm', 'Chị gió|thì thầm|trò chuyện|với|hàng cây', 'Ước mơ của em|là|trở thành|bác sĩ', 'Bạn nhỏ|đã|tự tay|làm|chiếc đèn lồng', 'Danh từ|là|từ|chỉ sự vật', 'Mỗi cuốn sách|mở ra|một|thế giới mới', 'Ông mặt trời|vén màn mây|nhìn xuống|cánh đồng', 'Thầy Văn|khuyến khích|chúng em|nêu ý kiến', 'Chiếc máy|do|nhóm em|sáng chế|chạy rất êm', 'Nguyễn Hiền|là|trạng nguyên|nhỏ tuổi nhất|nước ta', 'Cô bé|dắt|bà cụ|qua đường', 'Hoạ mi|cất tiếng hót|đánh thức|cả khu vườn'],
    k10: ['Tuy|trời rét|nhưng|các bạn|vẫn đi học đều', 'Nhờ|chăm chỉ luyện tập|nên|Lan đã đoạt giải', 'Nếu|em cố gắng|thì|kết quả sẽ tốt hơn', 'Vì|mưa lớn kéo dài|nên|con đường bị ngập', 'Bức tranh Đông Hồ|được in|trên|giấy điệp', 'Rừng ngập mặn|che chở|làng xóm|khỏi sóng lớn', 'Người nghệ sĩ|say sưa|gảy|cây đàn bầu', 'Trang sách|đưa em|đến với|những miền đất lạ', 'Kết từ|dùng để|nối|các từ ngữ|trong câu', 'Chúng ta|cần|chung tay|bảo vệ|rừng xanh', 'Ông ngoại|kể cho em nghe|về|tuổi thơ của mình', 'Dòng sông|uốn lượn|như|một dải lụa mềm']
  };
  /* Xếp chữ cái thành từ: [từ, lời đố] */
  const CHU = {
    e14: [['chổi', 'Đồ dùng để quét nhà.'], ['đèn', 'Vật phát sáng vào buổi tối.'], ['gương', 'Vật em soi để thấy mặt mình.'], ['chợ', 'Nơi mọi người đến mua bán rau, thịt, cá.'], ['đũa', 'Đồ dùng có hai chiếc, để gắp thức ăn.'], ['núi', 'Khối đất đá rất cao, có đỉnh và sườn.'], ['muối', 'Hạt màu trắng, vị mặn, lấy từ nước biển.'], ['phố', 'Nơi có nhiều nhà cửa, cửa hàng san sát: đường …'], ['thợ', 'Người làm nghề: … xây, … mộc.'], ['chuông', 'Nó kêu leng keng khi em rung.'], ['quét', 'Dùng chổi làm sạch nhà.'], ['ngoan', 'Biết vâng lời, lễ phép.']],
    h13: [['chim', 'Con vật có lông vũ, biết bay.'], ['kịch', 'Vở diễn có nhân vật và lời thoại trên sân khấu.'], ['hồ', 'Vùng nước rộng, lặng yên: … Gươm.'], ['vườn', 'Nơi trồng rau, trồng hoa quanh nhà.'], ['kính', 'Vật đeo ở mắt để nhìn rõ hơn.'], ['vải', 'Người ta dùng nó để may quần áo.'], ['suối', 'Dòng nước nhỏ chảy từ trên núi xuống.'], ['lửa', 'Nó cháy, toả nóng và toả sáng.'], ['ngựa', 'Con vật chạy nhanh, có bờm dài.'], ['giếng', 'Hố sâu đào xuống đất để lấy nước.'], ['khéo', 'Làm việc gì cũng đẹp, cũng giỏi: … tay.'], ['thơ', 'Bài văn có vần, có nhịp.']],
    k13: [['chèo', 'Loại hình sân khấu dân gian: hát …'], ['lụa', 'Vải mềm, bóng, dệt từ tơ tằm.'], ['thác', 'Dòng nước đổ từ trên cao xuống.'], ['vịnh', 'Vùng biển ăn sâu vào đất liền.'], ['sáo', 'Nhạc cụ hình ống, dùng hơi để thổi.'], ['tượng', 'Tác phẩm tạc bằng đá, gỗ hoặc đúc bằng đồng.'], ['bãi', 'Khoảng đất rộng ven biển, ven sông: … cát.'], ['thư', 'Viết ra giấy rồi gửi cho người ở xa.'], ['vần', 'Các câu thơ hay gieo cái này ở cuối dòng.'], ['kho', 'Nơi cất giữ đồ đạc, hàng hoá.'], ['nhạc', 'Âm thanh có giai điệu, nghe thật hay.'], ['trống', 'Nhạc cụ có mặt da, gõ kêu tùng tùng.']]
  };
  const DOC = [
    ['b8', 'Chú vịt con', 'Vịt con theo mẹ ra ao. Lúc đầu, vịt con sợ nước. Mẹ bơi trước, vịt con bơi sau. Một lát sau, vịt con bơi rất giỏi. Vịt mẹ vui lắm.', [
      ['Vịt con theo mẹ đi đâu?', 'Ra ao', ['Ra chợ', 'Ra vườn']], ['Lúc đầu, vịt con sợ gì?', 'Sợ nước', ['Sợ mưa', 'Sợ mẹ']], ['Ai bơi trước?', 'Vịt mẹ', ['Vịt con', 'Gà con']], ['Một lát sau, vịt con thế nào?', 'Bơi rất giỏi', ['Khóc rất to', 'Về nhà ngủ']]]],
    ['t12', 'Cây khế của ông', 'Trước sân nhà Tú có một cây khế. Ông trồng cây khế từ hồi bố Tú còn nhỏ. Mùa khế chín, quả vàng lúc lỉu trên cành. Ông hái những quả to nhất, bảo Tú đem biếu bác Hoà hàng xóm. Tú hỏi: “Sao mình không để dành quả to hả ông?” Ông cười: “Cho đi thì mình cũng vui mà cháu.” Tú xách giỏ khế, chạy thật nhanh sang nhà bác.', [
      ['Ai trồng cây khế?', 'Ông của Tú', ['Bố của Tú', 'Bác Hoà']], ['Ông bảo Tú đem khế biếu ai?', 'Bác Hoà hàng xóm', ['Cô giáo', 'Bà ngoại']], ['Ông chọn những quả khế nào để biếu?', 'Những quả to nhất', ['Những quả nhỏ', 'Những quả còn xanh']], ['Câu chuyện khuyên em điều gì?', 'Biết chia sẻ với mọi người', ['Nên để dành quả to cho mình', 'Không nên trồng cây']], ['Từ nào chỉ màu sắc của quả khế chín?', 'vàng', ['to', 'nhanh']]]],
    ['e13', 'Bác thợ chữa xe', 'Đầu ngõ nhà Duy có bác Tám chữa xe đạp. Một chiều mưa, xe của Duy tuột xích ngay trước quán bác. Bác Tám kê cho Duy chiếc ghế dưới mái hiên, rồi cúi xuống lắp lại xích, lau khô cả yên xe. Duy lục túi, chỉ còn hai nghìn đồng. Bác xua tay: “Cháu cứ về kẻo mẹ mong.” Hôm sau, Duy mang đến tặng bác một bức tranh. Trong tranh, bác Tám cười tươi, bên cạnh là chiếc xe đạp sáng bóng như ngôi sao.', [
      ['Bác Tám làm nghề gì?', 'Chữa xe đạp', ['Vẽ tranh', 'Bán ghế']], ['Chuyện gì xảy ra với xe của Duy?', 'Xe bị tuột xích', ['Xe bị thủng lốp', 'Xe bị mất']], ['Vì sao bác Tám không lấy tiền?', 'Vì bác muốn giúp Duy', ['Vì bác chưa sửa xong', 'Vì Duy đã trả đủ tiền']], ['Duy tặng bác Tám thứ gì?', 'Một bức tranh', ['Một chiếc xe đạp', 'Một cái ghế']], ['Trong tranh, chiếc xe đạp được so sánh với gì?', 'Ngôi sao', ['Mái hiên', 'Bức tranh']]]],
    ['h12', 'Chiếc ô biết gấp gọn', 'Ngày mưa, hành lang lớp 4B ướt nhẹp vì những chiếc ô nhỏ nước. Bảo nghĩ mãi. Em lấy vỏ chai nhựa cắt đáy, lồng vào đầu chiếc ô, khi gấp ô lại thì nước chảy hết vào chai. Chiếc đầu tiên bị rơi vì vỏ chai rộng quá. Bảo thử thêm một vòng dây chun. Lần này, chiếc chai ôm chặt lấy ô. Cả lớp thích thú làm theo. Từ đó, hành lang như vui hẳn lên, khô ráo và sạch sẽ cả những ngày mưa.', [
      ['Vì sao hành lang lớp 4B ướt nhẹp?', 'Vì nước từ những chiếc ô nhỏ xuống', ['Vì mái nhà bị dột', 'Vì các bạn làm đổ nước']], ['Bảo dùng vật gì để hứng nước?', 'Vỏ chai nhựa', ['Cái xô', 'Túi vải']], ['Vì sao chiếc đầu tiên bị rơi?', 'Vì vỏ chai rộng quá', ['Vì dây chun bị đứt', 'Vì chiếc ô bị rách']], ['Bảo đã sửa lại bằng cách nào?', 'Thêm một vòng dây chun', ['Đổi chiếc ô khác', 'Nhờ cô giáo làm giúp']], ['Câu chuyện cho em biết Bảo là người thế nào?', 'Chịu khó quan sát và sáng tạo', ['Hay bỏ cuộc', 'Chỉ thích chơi một mình']]]],
    ['k12', 'Lớp học trên thuyền', 'Làng chài của Nhi nằm giữa đầm phá, nhà nào cũng là một chiếc thuyền. Trước kia, muốn đi học, lũ trẻ phải chèo gần một giờ mới vào đến bờ. Thầy Khang xin lại một chiếc thuyền cũ, sửa thành lớp học nổi. Buổi tối, ngọn đèn trên thuyền sáng như một ngôi sao đậu xuống mặt nước. Hôm gió lớn, chữ viết cứ nghiêng theo nhịp sóng, vậy mà không bạn nào nghỉ. Nhi nắn nót viết trang đầu cuốn vở mới: “Em sẽ trở thành cô giáo của làng.”', [
      ['Trước kia, lũ trẻ làng chài đi học khó khăn thế nào?', 'Phải chèo thuyền gần một giờ mới vào bờ', ['Phải đi bộ qua núi', 'Không có sách vở']], ['Lớp học của thầy Khang đặt ở đâu?', 'Trên một chiếc thuyền cũ đã sửa', ['Trong ngôi nhà trên bờ', 'Ở đình làng']], ['Ngọn đèn trên thuyền được so sánh với gì?', 'Một ngôi sao đậu xuống mặt nước', ['Một con sóng', 'Một cuốn vở']], ['Chi tiết nào cho thấy các bạn rất ham học?', 'Hôm gió lớn vẫn không bạn nào nghỉ', ['Nhà nào cũng là một chiếc thuyền', 'Chữ viết nghiêng theo nhịp sóng']], ['Trong câu “Hôm gió lớn, chữ viết cứ nghiêng theo nhịp sóng, vậy mà không bạn nào nghỉ.”, từ ngữ nào nối hai ý trái ngược?', 'vậy mà', ['hôm', 'theo']]]]
  ];
  /* Bài đọc Tiếng Anh: chỉ dùng từ và mẫu câu học kì 1 của lớp đó. [mã bài, tên, nội dung, câu hỏi] */
  const DOC_TA = [
    ['p5', 'Nam and Ben', 'Hello. I’m Nam. I’m eight years old. This is my friend, Ben. He’s nine years old. My hobby is swimming. I like running, too.', [
      ['Nam is ___ years old.', 'eight', ['nine', 'ten'], 'I’m eight years old.'], ['Nam’s friend is ___.', 'Ben', ['Minh', 'Mary'], 'This is my friend, Ben.'], ['Nam’s hobby is ___.', 'swimming', ['singing', 'drawing'], 'My hobby is swimming.'], ['Nam likes ___, too.', 'running', ['dancing', 'cooking'], 'I like running, too.'], ['Ben is ___ years old.', 'nine', ['eight', 'seven'], 'He’s nine years old.']]],
    ['p8', 'My school bag', 'Hi, I’m Mary. This is my school bag. It’s blue. I have a book, a pencil and a ruler. My ruler is red. I don’t have an eraser. Do you have an eraser?', [
      ['Mary’s school bag is ___.', 'blue', ['red', 'green'], 'It’s blue.'], ['The ruler is ___.', 'red', ['blue', 'yellow'], 'My ruler is red.'], ['Mary doesn’t have ___.', 'an eraser', ['a book', 'a ruler'], 'I don’t have an eraser.'], ['Mary has a ___.', 'pencil', ['pen', 'notebook'], 'I have a book, a pencil and a ruler.']]],
    ['p10', 'At break time', 'I’m Bill. This is our school. Let’s go to the playground. At break time, I play football. My friends Linh and Mary play badminton. Ben plays chess in the classroom.', [
      ['Bill plays ___ at break time.', 'football', ['chess', 'badminton'], 'I play football.'], ['Who plays chess?', 'Ben', ['Linh', 'Mary'], 'Ben plays chess.'], ['Linh and Mary play ___.', 'badminton', ['football', 'volleyball'], 'Linh and Mary play badminton.'], ['Ben is in the ___.', 'classroom', ['library', 'gym'], 'Ben plays chess in the classroom.']]],
    ['q2', 'Mai’s day', 'My name is Mai. I’m from Viet Nam. I get up at six o’clock. I have breakfast at six thirty. I go to school at seven fifteen. On Sundays, I listen to music. I go to bed at nine o’clock.', [
      ['Mai is from ___.', 'Viet Nam', ['Thailand', 'Japan'], 'I’m from Viet Nam.'], ['Mai gets up at ___.', 'six o’clock', ['six thirty', 'seven fifteen'], 'I get up at six o’clock.'], ['At six thirty, Mai has ___.', 'breakfast', ['a party', 'music'], 'I have breakfast at six thirty.'], ['Mai goes to school at ___.', 'seven fifteen', ['six thirty', 'nine o’clock'], 'I go to school at seven fifteen.'], ['On Sundays, Mai ___.', 'listens to music', ['goes to school', 'rides a bike'], 'On Sundays, I listen to music.']]],
    ['q4', 'Tom’s birthday', 'I’m Tom. I’m from Australia. My birthday is in March. At my birthday party, I want some chips and some lemonade. I can play the guitar, but I can’t play the piano. My friend Lucy can sing.', [
      ['Tom is from ___.', 'Australia', ['America', 'Britain'], 'I’m from Australia.'], ['Tom’s birthday is in ___.', 'March', ['January', 'April'], 'My birthday is in March.'], ['Tom wants to drink some ___.', 'lemonade', ['water', 'juice'], 'I want some chips and some lemonade.'], ['Tom can’t play the ___.', 'piano', ['guitar', 'violin'], 'I can’t play the piano.']]],
    ['q8', 'My school', 'My school is in the village. There are two buildings and one computer room at my school. Today is Monday. I have maths, science and art. My favourite subject is art because I want to be a painter.', [
      ['The school is in the ___.', 'village', ['city', 'mountains'], 'My school is in the village.'], ['There are ___ buildings.', 'two', ['one', 'three'], 'There are two buildings.'], ['Today is ___.', 'Monday', ['Sunday', 'Friday'], 'Today is Monday.'], ['My favourite subject is ___.', 'art', ['maths', 'science'], 'My favourite subject is art.'], ['I want to be a ___.', 'painter', ['teacher', 'singer'], 'I want to be a painter.']]],
    ['r3', 'My foreign friend', 'My friend Emma is American. She lives in a big house in the city. She’s clever and friendly. Her favourite colour is pink. In her free time, she likes playing the violin. At the weekend, we water the flowers in her garden.', [
      ['What nationality is Emma?', 'She’s American.', ['She’s Japanese.', 'She’s Australian.'], 'My friend Emma is American.'], ['Where does Emma live?', 'In the city', ['In the countryside', 'In the mountains'], 'She lives in a big house in the city.'], ['What’s Emma like?', 'She’s clever and friendly.', ['She’s active and helpful.', 'She likes pink.'], 'She’s clever and friendly.'], ['What does Emma like doing in her free time?', 'Playing the violin', ['Surfing the Internet', 'Going for a walk'], 'She likes playing the violin.']]],
    ['r7', 'Nam’s favourite activity', 'Nam is in Class 5B. His classroom is on the second floor. The library is on the ground floor. Nam likes reading books because he thinks it’s interesting. He’d like to be a writer in the future. His sister Hoa likes solving maths problems. She’d like to be a teacher.', [
      ['Where is Nam’s classroom?', 'On the second floor', ['On the ground floor', 'On the third floor'], 'His classroom is on the second floor.'], ['What does Nam like doing?', 'Reading books', ['Solving maths problems', 'Playing games'], 'Nam likes reading books.'], ['Why does Nam like it?', 'Because he thinks it’s interesting.', ['Because he thinks it’s easy.', 'Because he likes maths.'], 'He thinks it’s interesting.'], ['What would Hoa like to be?', 'A teacher', ['A writer', 'A reporter'], 'She’d like to be a teacher.']]],
    ['r10', 'Our school trip', 'Last week, our class went to Hoan Kiem Lake. We walked around the lake in the morning. Then we went to the theatre. We played games in the afternoon. We didn’t go to the aquarium. It was a fun day.', [
      ['Where did the class go last week?', 'To Hoan Kiem Lake', ['To Ba Na Hills', 'To Bai Dinh Pagoda'], 'Our class went to Hoan Kiem Lake.'], ['What did they do in the morning?', 'They walked around the lake.', ['They played games.', 'They planted trees.'], 'We walked around the lake in the morning.'], ['When did they play games?', 'In the afternoon', ['In the morning', 'In the evening'], 'We played games in the afternoon.'], ['Did they go to the aquarium?', 'No, they didn’t.', ['Yes, they did.'], 'We didn’t go to the aquarium.']]]
  ];

  const S = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), dau = (a, b) => (a > b ? '>' : a < b ? '<' : '=');
  const canh = () => pick(['ABCD', 'MNPQ', 'EGHK']);
  const SANH = { keepOrder: ['>', '<', '='] };
  const TOAN = {
    m15: [
      () => { const [a, b, c] = [rnd(5, 30), rnd(5, 30), rnd(5, 30)]; return num(`Đường gấp khúc ABCD có AB = ${a} cm, BC = ${b} cm, CD = ${c} cm. Đường gấp khúc ABCD dài bao nhiêu xăng-ti-mét?`, a + b + c, { unit: 'cm', explain: `${a} + ${b} + ${c} = ${a + b + c} (cm)` }); },
      () => { const a = rnd(8, 45), b = rnd(8, 45); return num(`Đường gấp khúc ABC dài ${a + b} cm. Đoạn thẳng AB dài ${a} cm. Đoạn thẳng BC dài bao nhiêu xăng-ti-mét?`, b, { unit: 'cm', explain: `${a + b} - ${a} = ${b} (cm)` }); },
      () => { const a = rnd(3, 20), n = rnd(3, 4); return num(`Đường gấp khúc gồm ${n} đoạn thẳng, mỗi đoạn dài ${a} cm. Đường gấp khúc đó dài bao nhiêu xăng-ti-mét?`, a * n, { unit: 'cm', explain: `${Array(n).fill(a).join(' + ')} = ${a * n} (cm)` }); },
      () => { const a = rnd(20, 50), b = rnd(20, 48); return num(`Con kiến bò từ A đến B dài ${a} cm, rồi bò tiếp từ B đến C dài ${b} cm. Con kiến đã bò bao nhiêu xăng-ti-mét?`, a + b, { unit: 'cm', explain: `${a} + ${b} = ${a + b} (cm)` }); }
    ],
    m16: [
      () => { const h = rnd(1, 10), b = h < 7 ? 'chiều' : 'tối'; return mc(`${h} giờ ${b} còn gọi là mấy giờ?`, `${h + 12} giờ`, [`${h + 10} giờ`, `${h + 11} giờ`, `${h + 13 > 24 ? h + 9 : h + 13} giờ`], { explain: `${h} + 12 = ${h + 12}. ${h} giờ ${b} là ${h + 12} giờ.` }); },
      () => { const h = rnd(1, 11), k = rnd(0, 1); return mc(k ? `Kim dài chỉ số 6, kim ngắn ở giữa số ${h} và số ${h + 1}. Đồng hồ chỉ mấy giờ?` : `Kim dài chỉ số 3, kim ngắn vừa qua số ${h}. Đồng hồ chỉ mấy giờ?`, k ? `${h} giờ 30 phút` : `${h} giờ 15 phút`, k ? [`${h + 1} giờ 30 phút`, `${h} giờ 6 phút`, `${h} giờ 15 phút`] : [`${h} giờ 3 phút`, `${h} giờ 30 phút`, `${h + 1} giờ 15 phút`], { explain: k ? `Kim dài chỉ số 6 là 30 phút, kim ngắn chưa đến số ${h + 1} nên là ${h} giờ 30 phút.` : `Kim dài chỉ số 3 là 15 phút, kim ngắn vừa qua số ${h} nên là ${h} giờ 15 phút.` }); },
      () => { const h = rnd(7, 9), d = rnd(1, 3); return num(`Buổi tham quan bắt đầu lúc ${h} giờ sáng và kéo dài ${d} giờ. Buổi tham quan kết thúc lúc mấy giờ?`, h + d, { unit: 'giờ', explain: `${h} + ${d} = ${h + d} (giờ)` }); }
    ],
    c8: [
      () => { const k = rnd(2, 9), a = rnd(2, 9), [v, d, s] = pick([['quyển vở', 'tặng bạn', 'vở'], ['viên bi', 'cho em', 'bi'], ['cái kẹo', 'chia cho bạn', 'kẹo'], ['quả táo', 'biếu bà', 'táo']]); return num(`An có ${k * a} ${v}. An ${d} 1/${k} số ${s} đó. An đã ${d} bao nhiêu ${v}?`, a, { unit: v, explain: `${k * a} : ${k} = ${a} (${v})` }); },
      () => { const k = rnd(3, 6), a = rnd(2, 9); return num(`Mẹ có ${k * a} quả cam, mẹ biếu bà 1/${k} số cam. Mẹ còn lại bao nhiêu quả cam?`, k * a - a, { unit: 'quả', explain: `Biếu bà: ${k * a} : ${k} = ${a} (quả). Còn lại: ${k * a} - ${a} = ${k * a - a} (quả)` }); },
      () => { const [x, y, n] = pick([[2, 3, 12], [2, 4, 16], [3, 4, 12], [3, 6, 18], [2, 5, 20], [4, 8, 24], [3, 5, 30], [5, 6, 30]]); return mc(`Số nào lớn hơn: 1/${x} của ${n} hay 1/${y} của ${n}?`, `1/${x} của ${n}`, [`1/${y} của ${n}`, 'Hai số bằng nhau'], { explain: `1/${x} của ${n} là ${n / x}, 1/${y} của ${n} là ${n / y}. ${n / x} > ${n / y}.` }); }
    ],
    f9: [
      () => { const a = rnd(3, 30), b = rnd(3, 30); return num(`Một xe chở ${a} tạ gạo và ${b} tạ ngô. Xe đó chở tất cả bao nhiêu ki-lô-gam?`, (a + b) * 100, { unit: 'kg', digits: 5, explain: `${a} + ${b} = ${a + b} (tạ) = ${S((a + b) * 100)} kg` }); },
      () => { const a = rnd(2, 9), b = rnd(1, 9) * 10; return num(`${a} tấn ${b} kg = ? kg`, a * 1000 + b, { digits: 5, explain: `${a} tấn = ${S(a * 1000)} kg. ${S(a * 1000)} + ${b} = ${S(a * 1000 + b)}` }); },
      () => { const a = rnd(3, 6), b = rnd(3, 9); return num(`Con voi nặng ${a} tấn, con bò nặng ${b} tạ. Con voi nặng hơn con bò bao nhiêu tạ?`, a * 10 - b, { unit: 'tạ', explain: `${a} tấn = ${a * 10} tạ. ${a * 10} - ${b} = ${a * 10 - b} (tạ)` }); },
      () => { const a = rnd(2, 9), [u, k] = pick([['tạ', 100], ['yến', 10], ['tấn', 1000]]), x = a * k, y = x + pick([-9, -5, 0, 5, 9]); return mc(`Chọn dấu thích hợp: ${a} ${u} ☐ ${S(y)} kg`, dau(x, y), ['>', '<', '='], Object.assign({ explain: `${a} ${u} = ${S(x)} kg, nên ${a} ${u} ${dau(x, y)} ${S(y)} kg.` }, SANH)); }
    ],
    f15: [
      () => { const L = canh(), i = rnd(0, 3), c = (j) => L[j % 4] + L[(j + 1) % 4]; return mc(`Trong hình chữ nhật ${L}, cạnh ${c(i)} song song với cạnh nào?`, c(i + 2), [c(i + 1), c(i + 3)], { explain: `Trong hình chữ nhật, hai cạnh đối diện song song với nhau: ${c(i)} và ${c(i + 2)}.` }); },
      () => { const L = canh(), i = rnd(0, 3), c = (j) => L[j % 4] + L[(j + 1) % 4]; return mc(`Trong hình vuông ${L}, cặp cạnh nào vuông góc với nhau?`, `${c(i)} và ${c(i + 1)}`, [`${c(i)} và ${c(i + 2)}`, `${c(i + 1)} và ${c(i + 3)}`], { explain: `${c(i)} và ${c(i + 1)} cùng có đầu mút ${L[(i + 1) % 4]} và tạo thành góc vuông.` }); },
      () => { const L = canh(), i = rnd(0, 3), c = (j) => L[j % 4] + L[(j + 1) % 4], k = rnd(0, 1); return num(`Trong hình chữ nhật ${L}, có bao nhiêu cạnh ${k ? 'vuông góc' : 'song song'} với cạnh ${c(i)}?`, k ? 2 : 1, { explain: k ? `Cạnh ${c(i)} vuông góc với ${c(i + 1)} và ${c(i + 3)}.` : `Chỉ có cạnh đối diện ${c(i + 2)} song song với ${c(i)}.` }); }
    ],
    f16: [
      () => { const L = canh(), a = rnd(5, 40), i = rnd(0, 3), c = (j) => L[j % 4] + L[(j + 1) % 4]; return num(`Hình thoi ${L} có cạnh ${c(i)} dài ${a} cm. Cạnh ${c(i + 1)} dài bao nhiêu xăng-ti-mét?`, a, { unit: 'cm', explain: `Hình thoi có bốn cạnh bằng nhau nên ${c(i + 1)} = ${c(i)} = ${a} cm.` }); },
      () => { const L = canh(), a = rnd(12, 40), b = rnd(4, 11), i = rnd(0, 3), c = (j) => L[j % 4] + L[(j + 1) % 4]; return num(`Hình bình hành ${L} có ${c(i)} = ${a} cm, ${c(i + 1)} = ${b} cm. Cạnh ${c(i + 2)} dài bao nhiêu xăng-ti-mét?`, a, { unit: 'cm', explain: `Hai cạnh đối diện của hình bình hành bằng nhau: ${c(i + 2)} = ${c(i)} = ${a} cm.` }); },
      () => { const a = rnd(6, 45); return num(`Một khung tranh hình thoi có chu vi ${a * 4} cm. Mỗi cạnh của khung dài bao nhiêu xăng-ti-mét?`, a, { unit: 'cm', explain: `Hình thoi có bốn cạnh bằng nhau: ${a * 4} : 4 = ${a} (cm)` }); }
    ],
    i2: [
      () => { const [b, k] = pick([[2, 5], [5, 2], [4, 25], [20, 5], [25, 4], [50, 2]]); let a; do a = rnd(1, b - 1); while ([2, 5].some((p) => a % p === 0 && b % p === 0)); const r = `${a * k}/${b * k}`; return mc(`Phân số ${a}/${b} viết thành phân số thập phân là:`, r, [`${a}/${b * k}`, `${a + b * k - b}/${b * k}`, `${a * k + k}/${b * k}`], { explain: `Nhân cả tử số và mẫu số với ${k}: ${a}/${b} = ${r}.` }); },
      () => { const d = rnd(3, 9), k = rnd(2, 5), a = rnd(1, d - 1), c = a * k + pick([-1, 0, 1]); return mc(`Chọn dấu thích hợp: ${a}/${d} ☐ ${c}/${d * k}`, dau(a * k, c), ['>', '<', '='], Object.assign({ explain: `${a}/${d} = ${a * k}/${d * k}. So sánh tử số: ${a * k} ${dau(a * k, c)} ${c}.` }, SANH)); },
      () => { const d = pick([2, 3, 4, 5, 6, 8]), a = rnd(1, d - 1), n = d * rnd(8, 30); if (d % a === 0 && a > 1 || d === 6 && a === 4 || d === 8 && a === 6) return TOAN.i2[2](); return num(`Một trường có ${n} học sinh lớp 5, trong đó ${a}/${d} số học sinh là nữ. Trường đó có bao nhiêu học sinh nữ lớp 5?`, n / d * a, { unit: 'học sinh', explain: `${n} × ${a}/${d} = ${n / d * a} (học sinh)` }); }
    ],
    i9: [
      () => { const a = rnd(2, 9), b = rnd(1, 99) * 10; return num(`${a} ha ${b} m² = ? m²`, a * 10000 + b, { digits: 6, explain: `${a} ha = ${S(a * 10000)} m². ${S(a * 10000)} + ${b} = ${S(a * 10000 + b)}` }); },
      () => { const a = rnd(2, 9), b = rnd(1, 99); return num(`${a} km² ${b} ha = ? ha`, a * 100 + b, { digits: 4, explain: `${a} km² = ${a * 100} ha. ${a * 100} + ${b} = ${a * 100 + b}` }); },
      () => { const x = rnd(3, 12), a = x * 100, b = rnd(2, Math.min(9, x - 1)) * 100; return num(`Khu rừng hình chữ nhật dài ${S(a)} m, rộng ${b} m. Diện tích khu rừng là bao nhiêu héc-ta?`, a * b / 10000, { unit: 'ha', explain: `${S(a)} × ${b} = ${S(a * b)} (m²) = ${a * b / 10000} ha` }); },
      () => { const a = rnd(2, 9), x = a * 100, y = x + pick([-20, -1, 0, 1, 20]); return mc(`Chọn dấu thích hợp: ${a} km² ☐ ${S(y)} ha`, dau(x, y), ['>', '<', '='], Object.assign({ explain: `${a} km² = ${S(x)} ha, nên ${a} km² ${dau(x, y)} ${S(y)} ha.` }, SANH)); },
      () => { const a = rnd(20, 90), b = rnd(5, 18); return num(`Một trang trại rộng ${a + b} ha, trong đó ${b} ha là ao hồ, phần còn lại trồng cây. Diện tích trồng cây là bao nhiêu mét vuông?`, a * 10000, { unit: 'm²', digits: 6, explain: `${a + b} - ${b} = ${a} (ha) = ${S(a * 10000)} m²` }); }
    ]
  };

  /* Thêm đủ số lần để câu mới chiếm khoảng một phần ba đến một nửa số lượt ra của bài */
  const them = (id, fs, ti = 1) => { const t = by[id]; t.gens0 = t.gens0 || t.gens; const k = Math.max(1, Math.round(t.gens.length * ti / fs.length)); for (let i = 0; i < k; i++) t.gens = t.gens.concat(fs); };
  Object.entries(TOAN).forEach(([id, fs]) => them(id, fs, 0.6));
  const cham = (s) => (/[.!?]$/.test(s) ? '' : '.');
  const cau = ([q, a, w, explain], extra) => mc(q, a, w, Object.assign({ explain, noPic: true }, extra));
  const docGen = ([, title, text, qs]) => () => { const [q, a, w] = pick(qs); return cau([q, a, w, `Đọc lại bài “${title}”: ${a}${cham(a)}`], { passage: { title, text } }); };
  const taCau = (d, [q, a, w, cho]) => mc(q, a, w, { noPic: true, passage: { title: d[1], text: d[2], en: true }, explain: `Trong bài có câu: “${cho}”` });
  Object.entries(TV).forEach(([id, xs]) => them(id, [() => cau(pick(xs))]));
  Object.entries(XEP).forEach(([id, xs]) => them(id, [() => { const ps = pick(xs).split('|'), s = ps.join(' '); let parts = shuffle(ps.map((t, i) => ({ t, i }))); for (let k = 0; k < 9 && parts.map((x) => x.t).join(' ') === s; k++) parts = shuffle(parts); return { kind: 'order', q: id === 'b9' ? 'Bấm lần lượt các từ để xếp thành câu đúng:' : 'Bấm lần lượt các từ để sắp xếp thành câu đúng:', parts, answer: s + '.', explain: `Câu đúng: “${s}.”` }; }]));
  Object.entries(CHU).forEach(([id, xs]) => them(id, [() => { const [w, hint] = pick(xs), L = [...w.normalize('NFC')]; let tiles = shuffle(L); for (let k = 0; k < 9 && tiles.join('') === L.join(''); k++) tiles = shuffle(L); return { kind: 'spell', q: `Đố em: ${hint} Xếp các chữ cái thành từ đúng.`, tiles, answer: w, explain: `Từ đúng là “${w}”: ${L.join(' – ')}.` }; }]));
  DOC.forEach((d) => them(d[0], [docGen(d)], 0.15));
  DOC_TA.forEach((d) => them(d[0], [() => taCau(d, pick(d[3]))], 0.15));
  /* Tiếng Anh: ba dạng soạn sẵn trong js/tienganh1.js (t.them): chọn câu theo nghĩa, câu đúng hay sai với tranh, chọn từ viết đúng */
  Object.values(by).forEach((t) => { if (t.them) them(t.id, t.them, 0.3); });
  Object.values(by).forEach((t) => { t.gens1 = t.gens; });

  /* Bài đọc cho đề thi thử 6, 7, 8 (theo khối): Tiếng Việt lấy 3 bài không có trong đề 1-5, Tiếng Anh lớp 3-5 mỗi đề một bài */
  const lop = (id) => ({ b: 1, t: 2, e: 3, h: 4, k: 5, p: 3, q: 4, r: 5 })[id[0]];
  const docDe = (gr, subj) => (subj === 'tv' ? DOC.concat(g.ONTHI_BAI.DOC) : subj === 'ta' ? DOC_TA : []).filter((d) => lop(d[0]) === gr);
  const deDoc = (gr, subj, i, n) => { const d = docDe(gr, subj)[i]; if (!d) return [];
    return shuffle(d[3]).slice(0, n).map((x, k) => Object.assign(subj === 'ta' ? taCau(d, x) : docGen([d[0], d[1], d[2], [x]])(), { topic: d[0], level: 2 }, subj === 'ta' ? {} : { q: `Câu ${k + 1} (đọc hiểu): ${x[0]}` })); };
  g.ONTHI_BAI2 = { TV, XEP, CHU, DOC, DOC_TA, TOAN, deDoc };
})(window);
