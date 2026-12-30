/* Bài tập ôn thi học kì 1 bổ sung (2026-12-30) cho những bài còn ít câu: 2 bài đọc mới mỗi lớp, câu Tiếng Việt và dạng Toán hình học.
   Gắn vào t.gens; bản gốc giữ ở t.gens0 để 75 đề thi thử đánh số không đổi nội dung. Câu: [câu hỏi, đáp án, [đáp án nhiễu], giải thích]. */
(function (g) {
  const { mc, num, rnd, pick, shuffle } = g.U;
  const TV = {
    b3: [
      ...[['…ính lúp', 'k', 'c'], ['…on cua', 'c', 'k'], ['…ì lạ', 'k', 'c'], ['…á rô', 'c', 'k'], ['…ế gỗ nhỏ', 'gh', 'g'], ['…à trống', 'g', 'gh'], ['bàn …ế', 'gh', 'g'], ['…ỗ lim', 'g', 'gh'], ['…ỉ hè', 'ngh', 'ng'], ['bắp …ô', 'ng', 'ngh'], ['…e đài', 'ngh', 'ng'], ['…ựa gỗ', 'ng', 'ngh']].map(([w, a, b]) => [`Điền chữ vào ô trống: “${w.replace('…', '☐')}”`, a, [b], `Viết đúng: ${w.replace('…', a)}. Chữ k, gh, ngh chỉ đứng trước i, e, ê.`])
    ],
    b8: [
      ['Đọc câu: “Mẹ đi chợ mua cá và rau.” Mẹ mua gì?', 'Cá và rau', ['Thịt và rau', 'Cá và quả'], 'Câu viết: mua cá và rau.'],
      ['Đọc câu: “Buổi tối, bà kể chuyện cho bé nghe.” Ai kể chuyện?', 'Bà', ['Bé', 'Mẹ'], 'Câu viết: bà kể chuyện.'],
      ['Đọc câu: “Chú mèo nằm ngủ trên ghế.” Chú mèo nằm ở đâu?', 'Trên ghế', ['Dưới ghế', 'Trên giường'], 'Câu viết: nằm ngủ trên ghế.'],
      ['Đọc câu: “Trời mưa, Nam mặc áo mưa đi học.” Trời thế nào?', 'Trời mưa', ['Trời nắng', 'Trời gió'], 'Câu mở đầu bằng: Trời mưa.'],
      ['Đọc câu: “Chị Lan gấp quần áo giúp mẹ.” Chị Lan làm gì?', 'Gấp quần áo', ['Giặt quần áo', 'Quét nhà'], 'Câu viết: gấp quần áo giúp mẹ.'],
      ['Đọc câu: “Sáng chủ nhật, cả nhà về quê.” Cả nhà về quê khi nào?', 'Sáng chủ nhật', ['Tối chủ nhật', 'Sáng thứ hai'], 'Câu viết: Sáng chủ nhật.'],
      ['Đọc câu: “Đàn kiến tha mồi về tổ.” Con gì tha mồi?', 'Đàn kiến', ['Đàn ong', 'Đàn gà'], 'Câu viết: Đàn kiến tha mồi.'],
      ['Đọc câu: “Bạn Hoa tặng cô giáo bông hồng.” Hoa tặng ai?', 'Cô giáo', ['Bạn Hồng', 'Mẹ'], 'Câu viết: tặng cô giáo.'],
      ['Đọc câu: “Bố sửa xe đạp ngoài sân.” Bố sửa gì?', 'Xe đạp', ['Xe máy', 'Cái sân'], 'Câu viết: sửa xe đạp.'],
      ['Đọc câu: “Quả gấc chín có màu đỏ.” Quả gấc chín màu gì?', 'Màu đỏ', ['Màu xanh', 'Màu vàng'], 'Câu viết: có màu đỏ.']
    ],
    t4: [
      ...[['Hôm nay bạn đi học bằng gì', 'h'], ['Con mèo nằm ngủ bên cửa sổ', 'k'], ['Ôi, bông hoa thơm quá', 'c'], ['Vì sao hôm qua cậu nghỉ học', 'h'], ['Bà em trồng rau sau vườn', 'k'], ['A, mẹ đã về rồi', 'c'], ['Bao giờ lớp mình đi tham quan', 'h']].map(([s, k]) => [`Chọn dấu câu cho ô trống: “${s} ☐”`, { h: 'Dấu chấm hỏi', k: 'Dấu chấm', c: 'Dấu chấm than' }[k], ['Dấu chấm hỏi', 'Dấu chấm', 'Dấu chấm than'], { h: 'Đây là câu để hỏi nên dùng dấu chấm hỏi.', k: 'Đây là câu kể nên dùng dấu chấm.', c: 'Câu bộc lộ cảm xúc nên dùng dấu chấm than.' }[k]]),
      ['Câu nào đặt dấu phẩy đúng chỗ?', 'Mẹ mua cam, táo và nho.', ['Mẹ, mua cam táo và nho.', 'Mẹ mua, cam táo và nho.'], 'Dấu phẩy tách các từ chỉ đồ vật cùng loại: cam, táo.'],
      ['Câu nào đặt dấu phẩy đúng chỗ?', 'Bạn Lan ngoan ngoãn, chăm chỉ.', ['Bạn, Lan ngoan ngoãn chăm chỉ.', 'Bạn Lan ngoan, ngoãn chăm chỉ.'], 'Dấu phẩy tách hai từ chỉ đặc điểm: ngoan ngoãn, chăm chỉ.'],
      ['Câu “Em quét nhà rửa bát gấp quần áo.” còn thiếu mấy dấu phẩy?', '2', ['1', '3'], 'Em quét nhà, rửa bát, gấp quần áo.']
    ],
    t5: [
      ...[['…ọn gàng', 'g', 'gh'], ['…i bài', 'gh', 'g'], ['…é thăm', 'gh', 'g'], ['…ây thơ', 'ng', 'ngh'], ['…ề nghiệp', 'ngh', 'ng'], ['lắng …e', 'ngh', 'ng'], ['…ọt ngào', 'ng', 'ngh'], ['…iên nhẫn', 'k', 'c'], ['…ẩn thận', 'c', 'k'], ['…ết bạn', 'k', 'c'], ['…ính trọng', 'k', 'c'], ['…on đường', 'c', 'k']].map(([w, a, b]) => [`Điền chữ thích hợp vào chỗ trống: “${w}”`, a, [b], `Viết đúng: ${w.replace('…', a)}. Chữ k, gh, ngh chỉ đứng trước i, e, ê.`])
    ],
    t8: [
      ['Tên bạn nào được viết hoa đúng?', 'Trần Thu Hà', ['Trần thu Hà', 'trần Thu Hà'], 'Viết hoa chữ cái đầu của mỗi tiếng trong tên người.'],
      ['Tên bạn nào được viết hoa đúng?', 'Đỗ Quang Huy', ['Đỗ quang Huy', 'Đỗ Quang huy'], 'Viết hoa chữ cái đầu của mỗi tiếng trong tên người.'],
      ['Tên bạn nào được viết hoa đúng?', 'Ngô Bảo Ngọc', ['ngô bảo ngọc', 'Ngô bảo ngọc'], 'Viết hoa chữ cái đầu của mỗi tiếng trong tên người.'],
      ['Tên địa danh nào viết hoa đúng?', 'Cần Thơ', ['Cần thơ', 'cần Thơ'], 'Viết hoa chữ cái đầu của mỗi tiếng.'],
      ['Tên địa danh nào viết hoa đúng?', 'Nha Trang', ['Nha trang', 'nha trang'], 'Viết hoa chữ cái đầu của mỗi tiếng.'],
      ['Câu nào viết đúng?', 'Chủ nhật, Minh về quê.', ['chủ nhật, Minh về quê.', 'Chủ nhật, minh về quê.'], 'Viết hoa chữ đầu câu và tên riêng Minh.'],
      ['Câu nào viết đúng?', 'Cô Hoa dạy chúng em hát.', ['Cô hoa dạy chúng em hát.', 'cô Hoa dạy chúng em hát.'], 'Hoa là tên của cô nên viết hoa.'],
      ['Câu nào viết đúng?', 'Em thích đọc truyện.', ['Em thích Đọc truyện.', 'em thích đọc truyện.'], 'Chỉ viết hoa chữ đầu câu, từ “đọc” không phải tên riêng.'],
      ['Câu “bạn lan học lớp 2A.” có mấy chữ cần sửa thành viết hoa?', '2 chữ', ['1 chữ', '3 chữ'], 'Sửa thành: Bạn Lan học lớp 2A.'],
      ['Chữ nào trong câu “Sáng nay, bạn hùng đến sớm.” cần viết hoa?', 'hùng', ['bạn', 'đến'], 'Hùng là tên riêng.']
    ],
    t15: [
      ['Bạn cho em mượn bút. Em nói gì?', 'Cảm ơn bạn nhé!', ['Xin lỗi bạn nhé!', 'Chúc mừng bạn!'], 'Được giúp đỡ thì nói lời cảm ơn.'],
      ['Em làm đổ nước vào vở của bạn. Em nói gì?', 'Mình xin lỗi, để mình lau giúp bạn.', ['Vở của bạn để không đúng chỗ.', 'Cảm ơn bạn.'], 'Làm phiền người khác thì xin lỗi và sửa lỗi.'],
      ['Bạn nói: “Cảm ơn cậu đã giúp tớ!” Em đáp thế nào?', 'Không có gì, tớ rất vui được giúp cậu.', ['Tớ xin lỗi cậu.', 'Cậu phải trả ơn tớ đấy.'], 'Đáp lời cảm ơn một cách vui vẻ, khiêm tốn.'],
      ['Bạn nói: “Xin lỗi, tớ làm rơi bút của cậu.” Em đáp thế nào?', 'Không sao đâu, cậu nhặt giúp tớ nhé.', ['Tớ không chơi với cậu nữa.', 'Chúc mừng cậu!'], 'Đáp lời xin lỗi một cách nhẹ nhàng, thông cảm.'],
      ['Bạn em đạt giải Nhất thi vẽ. Em nói gì?', 'Chúc mừng bạn, bạn vẽ giỏi quá!', ['Mình chia buồn với bạn.', 'Giải ấy có gì đâu.'], 'Bạn có tin vui thì chúc mừng.'],
      ['Em muốn nhờ chị lấy giúp quyển sách. Em nói thế nào cho lễ phép?', 'Chị lấy giúp em quyển sách với ạ!', ['Lấy sách đi!', 'Sao chị không lấy sách cho em?'], 'Lời nhờ cần có từ lễ phép: giúp, ạ.'],
      ['Em gặp bác hàng xóm ở đầu ngõ. Em nói gì?', 'Cháu chào bác ạ!', ['Bác đi đâu đấy?', 'Chào bạn!'], 'Gặp người lớn quen thì chào lễ phép.'],
      ['Em vào lớp muộn. Em nói gì với cô giáo?', 'Em xin lỗi cô, em đến muộn ạ.', ['Em chào bạn!', 'Cô cho em vào nhanh lên!'], 'Đến muộn thì xin lỗi cô.'],
      ['Ông tặng em món quà. Em nói gì?', 'Cháu cảm ơn ông ạ!', ['Cháu xin lỗi ông ạ!', 'Quà bé thế ông?'], 'Được tặng quà thì cảm ơn lễ phép.'],
      ['Trước khi đi ngủ, em nói gì với bố mẹ?', 'Con chúc bố mẹ ngủ ngon ạ!', ['Con chào bố mẹ, con đi học ạ!', 'Con chúc mừng bố mẹ ạ!'], 'Trước khi ngủ thì chúc ngủ ngon.']
    ],
    e2: [
      ...[['Chú Tư là thợ mộc giỏi nhất làng.', 0], ['Đàn chim bay về tổ.', 1], ['Mặt hồ phẳng lặng và trong xanh.', 2], ['Mẹ tôi là y tá.', 0], ['Các bạn nhỏ trồng cây ở sân trường.', 1], ['Chiếc áo len này rất ấm.', 2]].map(([s, k]) => [`Câu “${s}” thuộc kiểu câu nào?`, ['Câu giới thiệu', 'Câu nêu hoạt động', 'Câu nêu đặc điểm'][k], ['Câu giới thiệu', 'Câu nêu hoạt động', 'Câu nêu đặc điểm'], ['Câu có từ “là” để giới thiệu.', 'Câu cho biết ai (con gì) làm gì.', 'Câu cho biết người, vật thế nào.'][k]]),
      ['Trong câu “Các bác nông dân gặt lúa.”, bộ phận nào trả lời câu hỏi Làm gì?', 'gặt lúa', ['Các bác', 'Các bác nông dân'], 'Các bác nông dân làm gì? Gặt lúa.'],
      ['Trong câu “Cánh đồng lúa vàng óng.”, bộ phận nào trả lời câu hỏi Thế nào?', 'vàng óng', ['Cánh đồng', 'Cánh đồng lúa'], 'Cánh đồng lúa thế nào? Vàng óng.'],
      ['Trong câu “Bạn Nga là học sinh lớp 3B.”, bộ phận nào trả lời câu hỏi Ai?', 'Bạn Nga', ['học sinh lớp 3B', 'lớp 3B'], 'Ai là học sinh lớp 3B? Bạn Nga.']
    ],
    e4: [
      ...[['Cậu đã đọc xong truyện chưa ☐', '?'], ['Lớp em có ba mươi học sinh ☐', '.'], ['Chao ôi, cảnh biển đẹp quá ☐', '!'], ['Quyển sách này của ai ☐', '?'], ['Chị em Lan tưới rau mỗi chiều ☐', '.']].map(([s, a]) => [`Chọn dấu câu đặt cuối câu: “${s}”`, a, ['.', '?', '!'], { '?': 'Câu hỏi kết thúc bằng dấu chấm hỏi.', '.': 'Câu kể kết thúc bằng dấu chấm.', '!': 'Câu cảm kết thúc bằng dấu chấm than.' }[a]]),
      ['Chọn dấu câu thích hợp điền vào ô trống: “Cặp của em có đủ đồ dùng ☐ sách, vở, bút, thước.”', ':', ['.', '?', '!'], 'Dấu hai chấm báo hiệu phần liệt kê.'],
      ['Chọn dấu câu thích hợp điền vào ô trống: “Cô giáo hỏi ☐ “Ai xung phong lên bảng?””', ':', ['.', ',', '!'], 'Dấu hai chấm báo hiệu lời nói của nhân vật.'],
      ['Dấu hai chấm trong câu “Nhà em nuôi ba con vật: chó, mèo và gà.” dùng để làm gì?', 'Báo hiệu phần liệt kê', ['Báo hiệu lời nói của nhân vật', 'Kết thúc câu hỏi'], 'Sau dấu hai chấm là các con vật được kể ra.'],
      ['Dấu hai chấm trong câu “Bà bảo: “Cháu ngoan lắm!”” dùng để làm gì?', 'Báo hiệu lời nói của nhân vật', ['Báo hiệu phần liệt kê', 'Kết thúc câu kể'], 'Sau dấu hai chấm là lời của bà.'],
      ['Câu nào dùng dấu hai chấm đúng?', 'Em có ba người bạn thân: Mai, Hùng và Nga.', ['Em có: ba người bạn thân Mai, Hùng và Nga.', 'Em có ba người: bạn thân Mai, Hùng và Nga.'], 'Dấu hai chấm đặt ngay trước phần liệt kê.']
    ],
    e5: [
      ['Trong câu “Hai tai thỏ dài như hai chiếc lá.”, hai tai thỏ được so sánh với gì?', 'hai chiếc lá', ['con thỏ', 'đôi mắt'], 'Sự vật đứng sau từ “như” là hai chiếc lá.'],
      ['Trong câu “Hai tai thỏ dài như hai chiếc lá.”, tai thỏ và chiếc lá giống nhau ở điểm nào?', 'dài', ['xanh', 'tròn'], 'Đặc điểm so sánh là “dài”.'],
      ['Trong câu “Cánh diều cong như lưỡi liềm.”, đặc điểm so sánh là gì?', 'cong', ['cánh diều', 'lưỡi liềm'], 'Cánh diều và lưỡi liềm giống nhau ở nét cong.'],
      ['Chọn từ ngữ để có hình ảnh so sánh hay: “Những giọt sương long lanh như ….”', 'những hạt ngọc', ['những hòn than', 'những cục đất'], 'Hạt ngọc cũng long lanh như giọt sương.'],
      ['Chọn từ ngữ để có hình ảnh so sánh hay: “Tiếng suối trong như ….”', 'tiếng hát', ['tiếng sấm', 'tiếng trống'], 'Tiếng hát trong trẻo giống tiếng suối.'],
      ['Câu nào có hình ảnh so sánh?', 'Tán bàng xoè ra như chiếc ô.', ['Tán bàng xoè rộng, che mát sân trường.', 'Em ngồi chơi dưới tán bàng.'], 'Tán bàng được so sánh với chiếc ô bằng từ “như”.'],
      ['Câu nào có hình ảnh so sánh?', 'Bông tuyết trắng như bông gòn.', ['Tuyết rơi trắng cả mái nhà.', 'Bé thích ngắm tuyết rơi.'], 'Bông tuyết được so sánh với bông gòn.'],
      ['Trong câu “Trăng khuyết tựa con thuyền nhỏ.”, từ nào dùng để so sánh?', 'tựa', ['trăng', 'nhỏ'], '“Tựa” có nghĩa giống như.']
    ],
    e10: [
      ['Tên riêng nào được viết hoa đúng?', 'Quảng Ninh', ['Quảng ninh', 'quảng Ninh'], 'Viết hoa chữ cái đầu của mỗi tiếng.'],
      ['Tên riêng nào được viết hoa đúng?', 'Võ Thị Sáu', ['Võ thị Sáu', 'Võ Thị sáu'], 'Viết hoa chữ cái đầu của mỗi tiếng.'],
      ['Câu nào viết đúng?', 'Dòng sông Hương chảy qua thành phố Huế.', ['Dòng sông hương chảy qua thành phố Huế.', 'Dòng sông Hương chảy qua thành phố huế.'], 'Hương và Huế đều là tên riêng.'],
      ['Câu “nhà bà nội em ở nam định.” cần viết hoa những chữ nào?', 'nhà, nam, định', ['nam, định', 'nhà, bà, nam'], 'Viết đúng: Nhà bà nội em ở Nam Định.'],
      ['Khi viết tin nhắn cho bố mẹ, em cần ghi rõ điều gì?', 'Nhắn cho ai, nhắn việc gì, ai nhắn', ['Chỉ cần ghi tên em', 'Tả ngôi nhà của em'], 'Đủ ba điều đó thì người nhận mới hiểu.'],
      ['Tin nhắn nào đủ ý nhất?', 'Mẹ ơi, con sang nhà bà, 5 giờ con về. Con Lan.', ['Con đi đây.', 'Mẹ ơi, 5 giờ.'], 'Tin nhắn có người nhận, việc cần nhắn và người viết.'],
      ['Thông báo của lớp về buổi tham quan cần có gì?', 'Thời gian, địa điểm, việc cần chuẩn bị', ['Một câu chuyện vui', 'Lời hát của cả lớp'], 'Thông báo phải cho biết khi nào, ở đâu, cần chuẩn bị gì.'],
      ['Thư gửi ông bà nên xưng hô thế nào?', 'Ông bà kính yêu! – cháu', ['Các bạn thân mến! – tớ', 'Ông bà! – mình'], 'Viết cho ông bà cần lễ phép, xưng là cháu.'],
      ['Câu nào nên viết ở phần đầu thư gửi bạn?', 'Lan thân mến!', ['Tạm biệt cậu nhé!', 'Bạn của cậu, Minh'], 'Đầu thư có lời xưng hô với người nhận.'],
      ['Phần chính của bức thư thường viết gì?', 'Hỏi thăm người nhận và kể chuyện của người viết', ['Chữ kí và tên người viết', 'Địa điểm và ngày tháng'], 'Phần chính là hỏi thăm, kể chuyện.']
    ],
    h2: [
      ['Trong câu “Đàn trâu thong thả gặm cỏ.”, từ nào là động từ?', 'gặm', ['đàn trâu', 'thong thả'], '“Gặm” chỉ hoạt động của đàn trâu.'],
      ['Trong câu “Mẹ lo lắng khi em bị sốt.”, từ nào là động từ chỉ trạng thái, cảm xúc?', 'lo lắng', ['mẹ', 'khi'], '“Lo lắng” chỉ trạng thái cảm xúc.'],
      ['Nhóm nào chỉ gồm các động từ?', 'nhảy, hát, suy nghĩ', ['nhảy, cao, bàn', 'hát, bài, đẹp'], 'Nhảy, hát chỉ hoạt động; suy nghĩ chỉ hoạt động của trí óc.'],
      ['Nhóm nào chỉ gồm động từ chỉ trạng thái, cảm xúc?', 'yêu, ghét, buồn', ['chạy, nhảy, bơi', 'xanh, đỏ, vàng'], 'Đây là những trạng thái tình cảm.'],
      ['Điền từ thích hợp: Hôm qua, em … đọc xong quyển truyện.', 'đã', ['sẽ', 'đang'], '“Hôm qua” là việc xong rồi nên dùng “đã”.'],
      ['Điền từ thích hợp: Suỵt, em bé … ngủ!', 'đang', ['sẽ', 'chưa'], 'Việc diễn ra lúc nói nên dùng “đang”.'],
      ['Câu “Gió thổi, lá rơi.” có mấy động từ?', '2', ['1', '3'], 'Hai động từ là thổi, rơi.'],
      ['Trong câu “Em bé cười khanh khách.”, từ nào là động từ?', 'cười', ['em bé', 'khanh khách'], '“Cười” chỉ hoạt động; “khanh khách” là từ gợi tả tiếng cười.']
    ],
    h3: [
      ['Trong câu “Con đường làng quanh co, nhỏ hẹp.”, có mấy tính từ?', '2', ['1', '3'], 'Hai tính từ là quanh co, nhỏ hẹp.'],
      ['Trong câu “Chiếc cặp mới rất bền.”, những từ nào là tính từ?', 'mới, bền', ['cặp, mới', 'rất, bền'], 'Mới, bền chỉ đặc điểm của chiếc cặp.'],
      ['Trong câu “Bạn Nam chạy nhanh.”, từ “nhanh” chỉ đặc điểm của gì?', 'Hoạt động chạy', ['Bạn Nam', 'Đường chạy'], '“Nhanh” cho biết việc chạy như thế nào.'],
      ['Nhóm nào chỉ gồm các tính từ?', 'chua, ngọt, thơm', ['quả, chua, ăn', 'ngọt, bánh, thơm'], 'Các từ đều chỉ đặc điểm về mùi vị.'],
      ['Tính từ nào chỉ kích thước?', 'khổng lồ', ['đỏ tươi', 'thơm phức'], '“Khổng lồ” là rất to.'],
      ['Tính từ nào chỉ màu sắc?', 'tím biếc', ['êm ái', 'cao vút'], '“Tím biếc” là một sắc tím.'],
      ['Từ ngữ nào thể hiện mức độ cao nhất của “trắng”?', 'trắng tinh', ['hơi trắng', 'trăng trắng'], 'Hơi trắng và trăng trắng là trắng ít.'],
      ['Từ nào thể hiện mức độ thấp hơn “đỏ”?', 'đo đỏ', ['đỏ rực', 'đỏ chót'], '“Đo đỏ” là hơi đỏ.']
    ],
    h5: [
      ['Tên cơ quan, tổ chức nào viết đúng?', 'Bệnh viện Nhi Trung ương', ['Bệnh Viện nhi trung ương', 'bệnh viện Nhi trung ương'], 'Các bộ phận: Bệnh viện / Nhi / Trung ương.'],
      ['Tên cơ quan, tổ chức nào viết đúng?', 'Bộ Giáo dục và Đào tạo', ['Bộ giáo dục và đào tạo', 'Bộ Giáo Dục Và Đào Tạo'], 'Các bộ phận: Bộ / Giáo dục / và Đào tạo; “và” không viết hoa.'],
      ['Tên cơ quan, tổ chức nào viết đúng?', 'Nhà xuất bản Kim Đồng', ['Nhà Xuất Bản Kim Đồng', 'nhà xuất bản Kim Đồng'], 'Các bộ phận: Nhà xuất bản / Kim Đồng (tên riêng).'],
      ['Tên cơ quan, tổ chức nào viết đúng?', 'Trường Tiểu học Lê Văn Tám', ['Trường tiểu học Lê Văn Tám', 'Trường Tiểu Học Lê Văn Tám'], 'Các bộ phận: Trường / Tiểu học / Lê Văn Tám.'],
      ['Tên “Trường Tiểu học Nguyễn Du” gồm mấy bộ phận?', '3 bộ phận', ['2 bộ phận', '5 bộ phận'], 'Trường / Tiểu học / Nguyễn Du.'],
      ['Tên “thư viện quốc gia việt nam” viết đúng là:', 'Thư viện Quốc gia Việt Nam', ['Thư Viện Quốc Gia Việt Nam', 'Thư viện quốc gia Việt nam'], 'Các bộ phận: Thư viện / Quốc gia / Việt Nam.'],
      ['Tên riêng nào viết đúng?', 'Phan Đình Phùng', ['Phan đình Phùng', 'Phan Đình phùng'], 'Tên người Việt Nam viết hoa chữ cái đầu của mỗi tiếng.'],
      ['Tên riêng nào viết đúng?', 'Điện Biên', ['Điện biên', 'điện Biên'], 'Tên địa lí Việt Nam viết hoa chữ cái đầu của mỗi tiếng.'],
      ['Chọn cách viết đúng: Mẹ em làm việc ở …', 'Bảo tàng Dân tộc học Việt Nam', ['Bảo Tàng Dân Tộc Học Việt Nam', 'bảo tàng dân tộc học Việt Nam'], 'Các bộ phận: Bảo tàng / Dân tộc học / Việt Nam.'],
      ['Từ “trường” trong câu nào phải viết hoa?', 'Em học ở … Tiểu học Hoà Bình.', ['Sân … em rất rộng.', 'Em yêu mái … của em.'], 'Trong tên riêng Trường Tiểu học Hoà Bình thì “Trường” viết hoa.']
    ],
    h6: [
      ['Câu nào có sử dụng biện pháp nhân hoá?', 'Bác đồng hồ nhắc em dậy sớm.', ['Đồng hồ chỉ sáu giờ sáng.', 'Chiếc đồng hồ hình tròn.'], 'Đồng hồ được gọi là “bác” và biết “nhắc”.'],
      ['Câu nào có sử dụng biện pháp nhân hoá?', 'Nụ hoa mỉm cười chào nắng mới.', ['Nụ hoa nở lúc sáng sớm.', 'Nụ hoa có màu hồng nhạt.'], 'Nụ hoa “mỉm cười chào” như người.'],
      ['Câu nào có sử dụng biện pháp nhân hoá?', 'Trâu ơi, ta bảo trâu này!', ['Con trâu đang gặm cỏ.', 'Trâu là con vật khoẻ.'], 'Trò chuyện với trâu như với người.'],
      ['Trong câu “Trâu ơi, ta bảo trâu này!”, con trâu được nhân hoá bằng cách nào?', 'Trò chuyện với trâu như với người', ['Gọi trâu bằng từ gọi người', 'So sánh trâu với người'], 'Từ “ơi, ta bảo” là lời trò chuyện.'],
      ['Trong câu “Chị mây khoác áo trắng.”, từ ngữ nào cho thấy sự nhân hoá?', 'chị, khoác áo', ['mây, trắng', 'áo, trắng'], '“Chị” là từ gọi người, “khoác áo” là việc của người.'],
      ['Trong câu “Luỹ tre rì rào trò chuyện với gió.”, sự vật nào được nhân hoá?', 'luỹ tre', ['con đường', 'dòng sông'], 'Luỹ tre “trò chuyện” như người.'],
      ['Câu nào KHÔNG có biện pháp nhân hoá?', 'Mưa rơi suốt đêm trên mái nhà.', ['Cô mưa gõ cửa gọi bé dậy.', 'Mưa thì thầm kể chuyện với mái nhà.'], 'Câu này chỉ tả mưa rơi bình thường.'],
      ['Chọn từ để câu có hình ảnh nhân hoá: “Những vì sao … trên bầu trời đêm.”', 'trò chuyện', ['toả sáng', 'nhấp nháy'], '“Trò chuyện” là hoạt động của người.'],
      ['Chọn từ để câu có hình ảnh nhân hoá: “… gà trống gọi cả xóm thức dậy.”', 'Bác', ['Con', 'Một'], '“Bác” là từ dùng để gọi người.'],
      ['Biện pháp nhân hoá có tác dụng gì?', 'Làm cho sự vật sinh động, gần gũi với con người', ['Làm cho câu ngắn hơn', 'Cho biết sự vật nặng hay nhẹ'], 'Nhân hoá giúp vật hiện lên gần gũi như con người.']
    ],
    h7: [
      ['Câu nào dùng dấu gạch ngang để nối các từ ngữ trong một liên danh?', 'Chuyến tàu Hà Nội – Hải Phòng khởi hành lúc 6 giờ.', ['– Con chào mẹ ạ!', '– Lau bảng, quét lớp.'], 'Dấu gạch ngang nối tên hai nơi trong một liên danh.'],
      ['Dấu gạch ngang trong “chuyến bay Hà Nội – Đà Nẵng” dùng để làm gì?', 'Nối các từ ngữ trong một liên danh', ['Đánh dấu lời nói của nhân vật', 'Đánh dấu các ý liệt kê'], 'Dấu gạch ngang nối hai địa danh.'],
      ['Dấu gạch ngang ở đầu dòng “– Mẹ ơi, con đói rồi!” dùng để làm gì?', 'Đánh dấu lời nói của nhân vật', ['Đánh dấu các ý liệt kê', 'Nối các từ ngữ trong một liên danh'], 'Đứng sau dấu gạch ngang là lời của người con.'],
      ['Nội quy lớp viết: “– Đi học đúng giờ. – Giữ vệ sinh lớp.”, mỗi ý một dòng. Dấu gạch ngang dùng để làm gì?', 'Đánh dấu các ý liệt kê', ['Đánh dấu lời nói của nhân vật', 'Nối các từ ngữ trong một liên danh'], 'Mỗi dấu gạch ngang mở đầu một điều của nội quy.'],
      ['Dấu gạch ngang đánh dấu lời nói của nhân vật được đặt ở đâu?', 'Ở đầu dòng', ['Ở cuối dòng', 'Ở giữa hai từ'], 'Lời nói trực tiếp xuống dòng, có dấu gạch ngang ở đầu.'],
      ['Khi viết danh sách đồ dùng cần mang đi cắm trại, mỗi thứ một dòng, em dùng dấu gì ở đầu dòng?', 'Dấu gạch ngang', ['Dấu chấm hỏi', 'Dấu ngoặc kép'], 'Dấu gạch ngang đánh dấu các ý liệt kê.']
    ],
    h9: [
      ['Mở bài trực tiếp là:', 'Giới thiệu ngay câu chuyện hoặc đối tượng sẽ viết', ['Kể một chuyện khác rồi mới dẫn vào', 'Nêu cảm nghĩ ở cuối bài'], 'Trực tiếp nghĩa là vào ngay điều sẽ viết.'],
      ['Câu nào phù hợp làm mở bài trực tiếp cho bài văn kể chuyện?', 'Em xin kể cho các bạn nghe câu chuyện Rùa và Thỏ.', ['Câu chuyện dạy em không được chủ quan.', 'Thỏ chạy một đoạn rồi nằm ngủ dưới gốc cây.'], 'Câu này giới thiệu ngay câu chuyện.'],
      ['Câu nào phù hợp ở phần kết bài của bài văn kể chuyện?', 'Câu chuyện nhắc em luôn chăm chỉ, không chủ quan.', ['Ngày xưa, có một chú thỏ và một chú rùa.', 'Hai bạn rủ nhau chạy thi.'], 'Kết bài nêu cảm nghĩ, bài học.'],
      ['Câu mở đầu của một đoạn văn thường:', 'Nêu ý chính của đoạn', ['Kể chi tiết nhỏ nhất', 'Chào tạm biệt người đọc'], 'Câu đầu giới thiệu ý chính, các câu sau làm rõ ý đó.'],
      ['Khi viết hướng dẫn làm một món đồ chơi, các bước nên:', 'Đánh số hoặc dùng từ đầu tiên, tiếp theo, cuối cùng', ['Viết lẫn lộn cho vui', 'Chỉ viết bước cuối cùng'], 'Các bước phải rõ thứ tự để người đọc làm theo.'],
      ['Khi thuật lại một việc đã làm, từ ngữ nào giúp nối các việc theo thứ tự?', 'đầu tiên, sau đó, cuối cùng', ['đẹp, xấu, to', 'tôi, bạn, chúng ta'], 'Đó là các từ chỉ trình tự.'],
      ['Đoạn văn nêu lí do thích một câu chuyện cần có gì?', 'Tên câu chuyện và điều làm em thích', ['Giá tiền của quyển sách', 'Danh sách các bạn trong lớp'], 'Phải nêu được câu chuyện nào và vì sao thích.'],
      ['Thư gửi bạn ở xa nên có phần nào sau lời xưng hô?', 'Lời hỏi thăm và kể tình hình của em', ['Chữ kí của em', 'Địa điểm và ngày tháng viết thư'], 'Sau lời xưng hô là phần chính của bức thư.'],
      ['Trong bài văn kể chuyện, phần thân bài viết gì?', 'Diễn biến các sự việc của câu chuyện', ['Lời giới thiệu câu chuyện', 'Cảm nghĩ về câu chuyện'], 'Thân bài kể các sự việc theo thứ tự.'],
      ['Viết xong bài văn, em nên làm gì trước khi nộp?', 'Đọc lại để sửa lỗi chính tả, dấu câu, câu chưa rõ', ['Viết thêm cho thật dài', 'Xoá phần kết bài'], 'Đọc lại giúp phát hiện và sửa lỗi.']
    ],
    k2: [
      ['Trong đoạn “Chim sơn ca hót rất hay. Nó đậu trên cành cao.”, đại từ “nó” thay thế cho từ ngữ nào?', 'chim sơn ca', ['cành cao', 'hót rất hay'], '“Nó” thay cho chim sơn ca để khỏi lặp từ.'],
      ['Trong đoạn “Lan chăm đọc sách. Em gái Lan cũng vậy.”, đại từ “vậy” thay thế cho từ ngữ nào?', 'chăm đọc sách', ['Lan', 'em gái'], 'Em gái Lan cũng chăm đọc sách.'],
      ['Trong câu “Bạn tên là gì?”, đại từ nào dùng để hỏi?', 'gì', ['tên', 'là'], '“Gì” là đại từ nghi vấn.'],
      ['Trong câu “Chúng tôi đang tập văn nghệ.”, đại từ xưng hô là:', 'chúng tôi', ['đang tập', 'văn nghệ'], '“Chúng tôi” là từ người nói dùng để tự chỉ mình và những người cùng nhóm.'],
      ['Điền đại từ thích hợp: “Con mèo nhà em rất ngoan. … hay nằm cạnh em.”', 'Nó', ['Tôi', 'Ai'], '“Nó” thay cho con mèo.'],
      ['Điền đại từ thích hợp để hỏi về số lượng: “Lớp bạn có … học sinh?”', 'bao nhiêu', ['ai', 'nào'], 'Hỏi số lượng thì dùng “bao nhiêu”.'],
      ['Điền đại từ thích hợp để hỏi về người: “… là lớp trưởng lớp 5A?”', 'Ai', ['Gì', 'Đâu'], 'Hỏi về người thì dùng “ai”.'],
      ['Nhóm nào chỉ gồm các đại từ xưng hô?', 'tôi, chúng tớ, họ', ['tôi, nhà, đẹp', 'ai, chạy, hoa'], 'Các từ này dùng để chỉ người nói, người được nhắc đến.']
    ],
    k4: [
      ...[['Chân trời ửng hồng.', 'chân', 1], ['Em rửa chân sạch sẽ trước khi đi ngủ.', 'chân', 0], ['Đầu làng có cây đa to.', 'đầu', 1], ['Bà xoa đầu bé.', 'đầu', 0], ['Lưỡi dao rất sắc.', 'lưỡi', 1], ['Cổ chai bị nứt.', 'cổ', 1]].map(([s, w, k]) => [`Trong câu “${s}”, từ “${w}” được dùng với nghĩa gì?`, k ? 'Nghĩa chuyển' : 'Nghĩa gốc', [k ? 'Nghĩa gốc' : 'Nghĩa chuyển'], k ? `Từ “${w}” ở đây không chỉ bộ phận cơ thể nên là nghĩa chuyển.` : `Từ “${w}” chỉ bộ phận cơ thể, đó là nghĩa gốc.`]),
      ['Câu nào dùng từ “ăn” với nghĩa gốc?', 'Cả nhà đang ăn cơm.', ['Tàu vào cảng ăn than.', 'Bạn ấy rất ăn ảnh.'], 'Nghĩa gốc: đưa thức ăn vào miệng, nhai và nuốt.'],
      ['Câu nào dùng từ “chạy” với nghĩa gốc?', 'Bé chạy lon ton trên sân.', ['Đồng hồ chạy rất đúng giờ.', 'Máy đang chạy êm.'], 'Nghĩa gốc: di chuyển nhanh bằng chân.'],
      ['Câu nào dùng từ “ngọt” với nghĩa chuyển?', 'Cô nói giọng rất ngọt.', ['Quả cam này ngọt.', 'Cốc chè ngọt quá.'], '“Giọng ngọt” là giọng dễ nghe, không phải vị.'],
      ['Từ “răng” trong nhóm nào đều mang nghĩa chuyển?', 'răng lược, răng cưa', ['răng sữa, răng hàm', 'đau răng, đánh răng'], 'Răng lược, răng cưa không phải răng trong miệng.']
    ],
    k6: [
      ['Trong câu “Hà Nội – thủ đô của nước ta – rất đẹp.”, dấu gạch ngang dùng để làm gì?', 'Đánh dấu bộ phận chú thích, giải thích', ['Đánh dấu các ý liệt kê', 'Đánh dấu lời nói của nhân vật'], '“Thủ đô của nước ta” giải thích cho Hà Nội.'],
      ['Trong câu “Tuyến đường Hà Nội – Lào Cai dài hơn hai trăm ki-lô-mét.”, dấu gạch ngang dùng để làm gì?', 'Nối các từ ngữ trong một liên danh', ['Đánh dấu bộ phận chú thích, giải thích', 'Đánh dấu lời nói của nhân vật'], 'Dấu gạch ngang nối tên hai nơi.'],
      ['Câu nào dùng dấu gạch ngang để đánh dấu bộ phận chú thích?', 'Bạn Minh – lớp trưởng lớp em – hát rất hay.', ['Chuyến xe Huế – Đà Nẵng sắp chạy.', '– Bạn đi đâu đấy?'], '“Lớp trưởng lớp em” giải thích cho bạn Minh.'],
      ['Trong câu “Ông Sáu – người lái đò ở bến sông – kể chuyện rất hay.”, bộ phận chú thích là:', 'người lái đò ở bến sông', ['Ông Sáu', 'kể chuyện rất hay'], 'Phần nằm giữa hai dấu gạch ngang giải thích cho “Ông Sáu”.'],
      ['Cần đặt hai dấu gạch ngang vào đâu trong câu “Bà Tư hàng xóm nhà em cho em quả mít.”?', 'Bà Tư – hàng xóm nhà em – cho em quả mít.', ['Bà – Tư hàng xóm – nhà em cho em quả mít.', 'Bà Tư hàng xóm nhà em – cho em – quả mít.'], 'Bộ phận chú thích là “hàng xóm nhà em”.'],
      ['Dấu gạch ngang ở đầu dòng “– Cậu cho tớ mượn bút nhé!” dùng để làm gì?', 'Đánh dấu lời nói của nhân vật', ['Đánh dấu bộ phận chú thích, giải thích', 'Nối các từ ngữ trong một liên danh'], 'Sau dấu gạch ngang là lời nói trực tiếp.']
    ],
    k7: [
      ['Trong câu “Mưa rơi trên lá, mưa rơi trên hoa, mưa rơi trên mái nhà.”, từ ngữ nào được lặp lại?', 'mưa rơi trên', ['mái nhà', 'trên hoa'], '“Mưa rơi trên” lặp lại 3 lần.'],
      ['Trong câu “Nhớ sao tiếng trống trường, nhớ sao hàng cây cũ.”, từ ngữ nào được lặp lại?', 'nhớ sao', ['tiếng trống', 'hàng cây'], '“Nhớ sao” lặp lại 2 lần.'],
      ['Trong câu “Nhớ sao tiếng trống trường, nhớ sao hàng cây cũ.”, việc lặp từ có tác dụng gì?', 'Nhấn mạnh nỗi nhớ', ['Nhấn mạnh tiếng ồn', 'Cho biết số lượng cây'], 'Lặp “nhớ sao” để nỗi nhớ rõ và sâu hơn.'],
      ['Trong câu “Xanh núi, xanh sông, xanh cả đồng lúa.”, việc lặp từ “xanh” có tác dụng gì?', 'Nhấn mạnh màu xanh trải khắp nơi', ['Cho biết núi cao hơn sông', 'Kể tên các loại cây'], 'Từ “xanh” lặp lại làm nổi bật màu xanh khắp cảnh vật.'],
      ['Câu nào sử dụng biện pháp điệp từ, điệp ngữ?', 'Tre giữ làng, tre giữ nước, tre giữ mái nhà tranh.', ['Tre mọc thành luỹ quanh làng.', 'Ông em chẻ tre đan rổ.'], '“Tre giữ” được lặp lại có chủ ý.'],
      ['Câu nào mắc lỗi lặp từ, KHÔNG phải điệp từ?', 'Bạn Lan là bạn thân của em, bạn Lan học cùng lớp bạn Lan rất vui.', ['Yêu sao dòng sông, yêu sao cánh đồng.', 'Trời xanh đây là của chúng ta, núi rừng đây là của chúng ta.'], 'Câu này lặp “bạn Lan” thừa, làm câu lủng củng.'],
      ['Trong câu “Ai cũng vui, ai cũng hát, ai cũng cười.”, từ ngữ nào được lặp lại?', 'ai cũng', ['vui', 'hát'], '“Ai cũng” lặp lại 3 lần.'],
      ['Từ ngữ nào điền vào để tạo điệp ngữ: “Em yêu tiếng chim đầu hồi, … hàng cau trước ngõ.”', 'em yêu', ['bà tưới', 'có một'], 'Lặp lại “em yêu” để nhấn mạnh tình yêu quê hương.']
    ],
    k8: [
      ['Chọn cặp kết từ thích hợp: “… trời rét … Nam vẫn dậy sớm tập thể dục.”', 'Tuy … nhưng …', ['Vì … nên …', 'Nếu … thì …'], 'Hai vế trái ngược nhau nên dùng tuy – nhưng.'],
      ['Chọn cặp kết từ thích hợp: “… chăm chỉ luyện tập … Hoa bơi rất giỏi.”', 'Nhờ … nên …', ['Tuy … nhưng …', 'Nếu … thì …'], 'Vế trước là nguyên nhân tốt của vế sau.'],
      ['Chọn cặp kết từ thích hợp: “… ngày mai trời nắng … lớp mình đi cắm trại.”', 'Nếu … thì …', ['Tuy … nhưng …', 'Không những … mà còn …'], 'Vế trước là điều kiện của vế sau.'],
      ['Cặp kết từ “Tuy … nhưng …” biểu thị quan hệ gì?', 'tương phản', ['nguyên nhân – kết quả', 'điều kiện – kết quả'], 'Hai vế có nội dung trái ngược nhau.'],
      ['Chọn kết từ thích hợp: “Em tặng mẹ bó hoa … tấm thiệp tự làm.”', 'và', ['nhưng', 'vì'], '“Và” nối hai thứ được tặng cùng nhau.'],
      ['Chọn kết từ thích hợp: “Bạn muốn uống nước cam … nước chanh?”', 'hay', ['của', 'nên'], '“Hay” dùng khi lựa chọn trong câu hỏi.'],
      ['Chọn kết từ thích hợp: “Cả lớp cố gắng học tập … cô giáo vui lòng.”', 'để', ['nhưng', 'hoặc'], '“Để” nêu mục đích.'],
      ['Trong câu “Mái tóc của bà bạc trắng.”, từ nào là kết từ?', 'của', ['bà', 'bạc'], '“Của” nối “mái tóc” với “bà”.']
    ],
    k9: [
      ['Câu nào phù hợp làm mở bài trực tiếp cho bài văn tả phong cảnh?', 'Cánh đồng quê em rất đẹp vào buổi sớm.', ['Em mong cánh đồng mãi xanh tươi.', 'Phía xa, đàn cò trắng bay lả.'], 'Câu này giới thiệu ngay cảnh sẽ tả.'],
      ['Câu nào phù hợp ở phần kết bài của bài văn tả phong cảnh?', 'Em yêu dòng sông quê và sẽ giữ cho nước luôn sạch.', ['Buổi trưa, mặt sông lấp lánh ánh nắng.', 'Dòng sông quê em nằm bên luỹ tre làng.'], 'Kết bài nêu tình cảm, suy nghĩ về cảnh.'],
      ['Phần thân bài của bài văn tả phong cảnh viết gì?', 'Tả lần lượt các đặc điểm nổi bật của cảnh', ['Giới thiệu tên cảnh', 'Chỉ nêu cảm nghĩ'], 'Thân bài tả cảnh theo trình tự hợp lí.'],
      ['Bài tả biển vào buổi sáng, buổi trưa rồi buổi chiều là tả theo trình tự nào?', 'Trình tự thời gian', ['Trình tự không gian', 'Không theo trình tự nào'], 'Sáng, trưa, chiều là thứ tự thời gian.'],
      ['Bài tả cổng trường, sân trường rồi đến lớp học là tả theo trình tự nào?', 'Trình tự không gian', ['Trình tự thời gian', 'Không theo trình tự nào'], 'Tả từ ngoài vào trong là theo không gian.'],
      ['Báo cáo công việc của tổ KHÔNG cần có phần nào?', 'Lời tả cảnh thiên nhiên', ['Người nhận và người viết báo cáo', 'Kết quả công việc'], 'Báo cáo cần ngắn gọn, đúng việc.'],
      ['Cách nào giúp câu chuyện kể sáng tạo hơn?', 'Thêm lời thoại, chi tiết tả nhân vật', ['Chép lại y nguyên câu chuyện', 'Bỏ hết các nhân vật'], 'Kể sáng tạo có thêm chi tiết mới mà vẫn giữ cốt truyện.'],
      ['Để tả tiếng mưa cho sinh động, em nên dùng từ nào?', 'lộp độp, rào rào', ['xanh, đỏ', 'cao, thấp'], 'Đó là các từ gợi tả âm thanh.'],
      ['Giới thiệu nhân vật Dế Mèn, em cần nêu gì?', 'Hình dáng, tính cách, việc làm của Dế Mèn', ['Số trang của cuốn sách', 'Nơi em mua cuốn sách'], 'Đoạn văn giới thiệu nhân vật tập trung vào đặc điểm nhân vật.']
    ],
    k14: [
      ['Tên nước ngoài nào viết đúng?', 'Lép Tôn-xtôi', ['Lép tôn-xtôi', 'Lép Tôn-Xtôi'], 'Viết hoa chữ cái đầu mỗi bộ phận: Lép / Tôn-xtôi.'],
      ['Tên nước ngoài nào viết đúng?', 'Mát-xcơ-va', ['Mát-Xcơ-Va', 'Mát xcơ va'], 'Một bộ phận nên chỉ viết hoa chữ đầu, các tiếng nối bằng gạch nối.'],
      ['Tên nước ngoài nào viết đúng?', 'Tô-mát Ê-đi-xơn', ['Tô-Mát Ê-Đi-Xơn', 'Tô-mát ê-đi-xơn'], 'Hai bộ phận: Tô-mát / Ê-đi-xơn.'],
      ['Tên nước ngoài nào viết đúng?', 'Lốt Ăng-giơ-lét', ['Lốt ăng-giơ-lét', 'Lốt Ăng giơ lét'], 'Hai bộ phận: Lốt / Ăng-giơ-lét.'],
      ['Tên “Tô-mát Ê-đi-xơn” có mấy bộ phận?', '2 bộ phận', ['1 bộ phận', '5 bộ phận'], 'Tô-mát / Ê-đi-xơn.'],
      ['Tên “Mát-xcơ-va” có mấy bộ phận?', '1 bộ phận', ['2 bộ phận', '3 bộ phận'], 'Các tiếng nối bằng gạch nối thuộc cùng một bộ phận.'],
      ['Tên nào được viết theo âm Hán Việt, viết hoa như tên riêng Việt Nam?', 'Lý Bạch', ['Pa-ri', 'I-ta-li-a'], 'Lý Bạch viết hoa mỗi tiếng, không có gạch nối.'],
      ['Tên nào được viết theo âm Hán Việt, viết hoa như tên riêng Việt Nam?', 'Thái Lan', ['Xin-ga-po', 'Mát-xcơ-va'], 'Thái Lan viết hoa mỗi tiếng, không có gạch nối.'],
      ['Câu nào viết đúng?', 'Chú em đang học ở Pa-ri.', ['Chú em đang học ở pa-ri.', 'Chú em đang học ở Pa-Ri.'], 'Pa-ri có một bộ phận nên chỉ viết hoa chữ P.']
    ]
  };
  /* Bài đọc mới: [mã bài, tên, nội dung, câu hỏi] */
  const DOC = [
    ['b8', 'Vườn của bà', 'Bà có khu vườn nhỏ. Vườn có rau cải, có cây chanh. Sáng nào bà cũng tưới rau. Bé Na nhổ cỏ giúp bà. Bà khen Na ngoan.', [
      ['Vườn của bà có cây gì?', 'Cây chanh', ['Cây cam', 'Cây khế']], ['Bà tưới rau khi nào?', 'Buổi sáng', ['Buổi trưa', 'Buổi tối']], ['Bé Na làm gì giúp bà?', 'Nhổ cỏ', ['Tưới rau', 'Hái chanh']], ['Bà khen Na thế nào?', 'Na ngoan', ['Na khoẻ', 'Na xinh']]]],
    ['b8', 'Đi biển', 'Nghỉ hè, bố mẹ cho Tí đi biển. Biển xanh và rộng. Tí xây nhà bằng cát. Một con cua nhỏ bò qua. Tí thích lắm.', [
      ['Tí đi biển với ai?', 'Bố mẹ', ['Ông bà', 'Cô giáo']], ['Tí xây nhà bằng gì?', 'Bằng cát', ['Bằng gỗ', 'Bằng giấy']], ['Con gì bò qua?', 'Con cua', ['Con cá', 'Con ốc']], ['Biển thế nào?', 'Xanh và rộng', ['Nhỏ và hẹp', 'Đen và tối']]]],
    ['t11', 'Chiếc bút chì của Bi', 'Bi vào lớp Hai. Mẹ mua cho Bi chiếc bút chì màu xanh. Đến lớp, Bi thấy bạn Nam ngồi buồn vì quên bút ở nhà. Bi nghĩ một lát rồi bẻ đôi chiếc bút chì, gọt nhọn cả hai đầu và đưa cho Nam một nửa. Nam cười rất tươi. Hai bạn cùng chăm chú viết bài.', [
      ['Mẹ mua cho Bi thứ gì?', 'Chiếc bút chì màu xanh', ['Chiếc cặp màu xanh', 'Quyển vở mới']], ['Vì sao Nam buồn?', 'Vì quên bút ở nhà', ['Vì bị điểm kém', 'Vì bị ngã']], ['Bi đã làm gì để giúp Nam?', 'Bẻ đôi bút chì cho bạn một nửa', ['Cho bạn cả hộp bút', 'Mách cô giáo']], ['Câu chuyện khuyên em điều gì?', 'Biết chia sẻ với bạn bè', ['Nên mua nhiều bút', 'Không nên cho mượn đồ']], ['Từ nào chỉ đặc điểm?', 'tươi', ['Nam', 'viết']]]],
    ['t12', 'Bữa cơm chiều', 'Chiều nay mẹ về muộn. Hai chị em Hà cùng nấu cơm. Chị Hà vo gạo, cắm nồi cơm điện. Em Hải nhặt rau và lau bàn. Khi mẹ về, mâm cơm đã sẵn sàng. Mẹ ôm hai chị em và nói: “Hai con của mẹ lớn thật rồi!” Bữa cơm hôm ấy ngon hơn mọi ngày.', [
      ['Vì sao hai chị em nấu cơm?', 'Vì mẹ về muộn', ['Vì mẹ bị ốm', 'Vì nhà có khách']], ['Em Hải làm những việc gì?', 'Nhặt rau và lau bàn', ['Vo gạo và nấu cơm', 'Rửa bát và quét nhà']], ['Mẹ đã làm gì khi về nhà?', 'Ôm hai chị em', ['Nấu thêm món ăn', 'Gọi điện cho bố']], ['Bài đọc cho thấy hai chị em thế nào?', 'Biết giúp đỡ mẹ', ['Thích đi chơi', 'Hay cãi nhau']], ['Câu “Em Hải nhặt rau.” thuộc kiểu câu nào?', 'Câu nêu hoạt động', ['Câu giới thiệu', 'Câu nêu đặc điểm']]]],
    ['e12', 'Buổi cắm trại đầu tiên', 'Cuối tuần, lớp 3C đi cắm trại ở bìa rừng. Các bạn trai dựng lều, các bạn gái nhặt lá khô. Lúc đầu, chiếc lều của tổ Một cứ đổ xuống. Cô giáo không làm thay mà chỉ cách buộc dây thật chặt. Thử đến lần thứ ba, chiếc lều đứng vững như một cây nấm lớn. Cả tổ reo hò vang rừng. Tối ấy, ai cũng kể mãi về chiếc lều của mình.', [
      ['Lớp 3C đi cắm trại ở đâu?', 'Ở bìa rừng', ['Ở bãi biển', 'Ở sân trường']], ['Chuyện gì xảy ra với chiếc lều của tổ Một lúc đầu?', 'Lều cứ đổ xuống', ['Lều bị rách', 'Lều bị mất dây']], ['Cô giáo đã giúp tổ Một thế nào?', 'Chỉ cách buộc dây thật chặt', ['Dựng lều thay các bạn', 'Mượn lều khác']], ['Chiếc lều được so sánh với gì?', 'Một cây nấm lớn', ['Một ngôi nhà', 'Một cái ô']], ['Câu chuyện khuyên em điều gì?', 'Kiên trì thì sẽ làm được', ['Không nên đi cắm trại', 'Nên để người lớn làm thay']]]],
    ['e13', 'Chiếc khăn của bà', 'Mùa đông đến, bà ngồi đan khăn bên cửa sổ. Mắt bà đã kém nên mỗi mũi đan đều chậm rãi. Thảo xâu kim giúp bà, rồi ngồi cuộn len. Hai tuần sau, chiếc khăn đỏ hoàn thành. Thảo tưởng bà đan cho mình. Nhưng bà bảo: “Bà tặng bác bảo vệ trường cháu, bác hay đứng ngoài gió lạnh.” Thảo ôm bà, thấy lòng ấm áp lạ thường.', [
      ['Bà đan khăn vào mùa nào?', 'Mùa đông', ['Mùa thu', 'Mùa xuân']], ['Thảo làm gì giúp bà?', 'Xâu kim và cuộn len', ['Đan khăn', 'Mua len']], ['Bà tặng chiếc khăn cho ai?', 'Bác bảo vệ', ['Thảo', 'Cô giáo']], ['Vì sao bà tặng khăn cho bác ấy?', 'Vì bác hay đứng ngoài gió lạnh', ['Vì bác nhờ bà đan', 'Vì hôm ấy là sinh nhật bác']], ['Dấu hai chấm trong bài dùng để làm gì?', 'Báo hiệu lời nói của nhân vật', ['Báo hiệu phần liệt kê', 'Kết thúc câu']]]],
    ['h11', 'Cậu bé và chiếc kính lúp', 'Sinh nhật mười tuổi, Khôi được chú tặng một chiếc kính lúp. Từ hôm ấy, khu vườn nhỏ sau nhà trở thành cả một thế giới. Khôi thấy đàn kiến nối đuôi nhau khiêng một hạt cơm, thấy lớp lông mịn trên cánh bướm. Cậu ghi tất cả vào cuốn sổ, vẽ thêm hình bên cạnh. Có hôm mải quan sát, cậu quên cả giờ ăn trưa. Cuối năm, cuốn sổ của Khôi được trưng bày ở góc khoa học của lớp.', [
      ['Ai tặng Khôi chiếc kính lúp?', 'Chú của Khôi', ['Cô giáo', 'Bố của Khôi']], ['Khôi quan sát ở đâu?', 'Khu vườn sau nhà', ['Công viên', 'Phòng thí nghiệm']], ['Chi tiết nào cho thấy Khôi rất say mê quan sát?', 'Cậu quên cả giờ ăn trưa', ['Cậu được tặng kính lúp', 'Cậu vừa tròn mười tuổi']], ['Cuốn sổ của Khôi được trưng bày ở đâu?', 'Góc khoa học của lớp', ['Thư viện thành phố', 'Phòng khách nhà Khôi']], ['Từ nào trong bài là danh từ riêng?', 'Khôi', ['kính lúp', 'khu vườn']]]],
    ['h12', 'Chiếc đèn từ vỏ chai', 'Xóm của Liên hay mất điện. Mỗi tối, em Tú sợ bóng tối, cứ níu áo chị. Liên nghĩ cách làm một chiếc đèn. Em rửa sạch vỏ chai nhựa, dán giấy màu, rồi đặt bên trong một bóng đèn pin nhỏ. Hai lần đầu đèn không sáng vì lắp ngược pin. Lần thứ ba, ánh sáng nhiều màu hắt lên tường. Tú vỗ tay: “Chị là nhà phát minh của em!” Đêm ấy, bóng tối như cũng mỉm cười.', [
      ['Vì sao Liên muốn làm đèn?', 'Vì em Tú sợ bóng tối khi mất điện', ['Vì cô giáo giao bài', 'Vì muốn đem bán']], ['Chiếc đèn làm từ vật gì?', 'Vỏ chai nhựa', ['Lon sắt', 'Ống tre']], ['Vì sao hai lần đầu đèn không sáng?', 'Vì lắp ngược pin', ['Vì hỏng bóng', 'Vì hết pin']], ['Câu nào trong bài có hình ảnh nhân hoá?', 'Đêm ấy, bóng tối như cũng mỉm cười.', ['Xóm của Liên hay mất điện.', 'Hai lần đầu đèn không sáng.']], ['Qua bài đọc, em thấy Liên là người thế nào?', 'Yêu thương em và kiên trì sáng tạo', ['Nhút nhát và hay khóc', 'Nóng nảy và dễ bỏ cuộc']]]],
    ['k11', 'Khu rừng ngập mặn', 'Quê ngoại của An nằm sát biển. Trước làng là rừng đước, rễ cây cắm xuống bùn như những chiếc nơm khổng lồ. Khi nước rút, cua, cá, cò, vạc kéo về kiếm ăn. Ông ngoại kể ngày trước người ta chặt đước làm than, năm ấy bão về, sóng tràn vào tận sân nhà. Cả làng bèn trồng lại từng cây. Nay rừng đã khép tán. Ông bảo: “Mình giữ rừng, rừng lại giữ làng.” An thấy câu nói ấy thật giản dị mà sâu sắc.', [
      ['Rễ cây đước được so sánh với gì?', 'Những chiếc nơm khổng lồ', ['Những cánh tay', 'Những con cua']], ['Chuyện gì xảy ra sau khi người ta chặt đước?', 'Bão về, sóng tràn vào sân nhà', ['Cua cá kéo về nhiều hơn', 'Làng có thêm ruộng']], ['Cả làng đã làm gì sau đó?', 'Trồng lại từng cây', ['Chuyển đi nơi khác', 'Chặt nốt rừng đước']], ['Câu “Mình giữ rừng, rừng lại giữ làng.” muốn nói gì?', 'Bảo vệ rừng chính là bảo vệ cuộc sống của mình', ['Rừng là của riêng làng', 'Không ai được vào rừng']], ['Từ nào đồng nghĩa với “khổng lồ”?', 'to lớn', ['bé nhỏ', 'xa xôi']]]],
    ['k12', 'Người gảy đàn bầu', 'Tối thứ Bảy, nhà văn hoá xã sáng đèn. Bác Lâm bị khiếm thị từ nhỏ, nhưng ngón tay bác lướt trên cây đàn bầu nhẹ như gió. Tiếng đàn lúc thủ thỉ như lời ru, lúc ngân vang như gọi ai từ xa. Bác kể mình học đàn bằng cách nghe rồi nhớ, sai thì gảy lại, có bản tập đến cả tháng. Phương nghe mà quên cả vỗ tay. Hôm sau, em lấy cây đàn bị bỏ quên trên gác xuống, lau sạch bụi và bắt đầu lại từ bài đầu tiên.', [
      ['Bác Lâm chơi loại đàn nào?', 'Đàn bầu', ['Đàn tranh', 'Đàn nguyệt']], ['Bác Lâm học đàn bằng cách nào?', 'Nghe rồi nhớ, sai thì gảy lại', ['Đọc bản nhạc', 'Xem người khác gảy']], ['Vì sao Phương lấy cây đàn trên gác xuống?', 'Vì được bác Lâm truyền cảm hứng tập đàn', ['Vì muốn bán cây đàn', 'Vì bác Lâm nhờ mượn']], ['Trong câu “Bác Lâm bị khiếm thị từ nhỏ, nhưng ngón tay bác lướt trên cây đàn bầu nhẹ như gió.”, từ nào là kết từ nối hai vế trái ngược?', 'nhưng', ['từ', 'như']], ['Bài đọc ca ngợi điều gì?', 'Sự kiên trì và niềm say mê nghệ thuật', ['Vẻ đẹp của nhà văn hoá', 'Việc dọn dẹp nhà cửa']]]]
  ];
  const cm = (x) => Math.round(x * 100) / 100, so = (x) => String(x).replace('.', ',');
  const LP = ['con xúc xắc', 'khối ru-bích', 'hộp quà có các mặt đều là hình vuông'], HH = ['viên gạch xây nhà', 'hộp sữa', 'bao diêm', 'tủ lạnh', 'hộp phấn dài'], KH = ['quả bóng', 'cái nón lá', 'lon nước ngọt', 'viên bi'];
  const TOAN = {
    a9: [
      () => { const k = rnd(0, 1), a = pick(k ? HH : LP), w = shuffle(KH).slice(0, 2).concat(pick(k ? LP : HH)), n = k ? 'khối hộp chữ nhật' : 'khối lập phương'; return mc(`Đồ vật nào có dạng ${n}?`, a, w, { explain: `Đồ vật có dạng ${n} là ${a}.` }); },
      () => { const n = rnd(5, 10), a = rnd(1, n - 1); return num(`Bé có ${n} khối gồm khối lập phương và khối hộp chữ nhật. Trong đó có ${a} khối lập phương. Bé có mấy khối hộp chữ nhật?`, n - a, { explain: `${n} - ${a} = ${n - a}` }); },
      () => { const a = rnd(2, 9); let b; do b = rnd(1, 9); while (a === b); return mc(`Bạn Nam có ${a} khối lập phương và ${b} khối hộp chữ nhật. Loại khối nào nhiều hơn?`, a > b ? 'khối lập phương' : 'khối hộp chữ nhật', [a > b ? 'khối hộp chữ nhật' : 'khối lập phương', 'bằng nhau'], { explain: `${Math.max(a, b)} > ${Math.min(a, b)}` }); }
    ],
    c9: [
      () => { const r = rnd(2, 30); return num(`Hình tròn có bán kính ${r} cm. Đường kính của hình tròn dài bao nhiêu xăng-ti-mét?`, r * 2, { unit: 'cm', explain: `Đường kính dài gấp 2 lần bán kính: ${r} × 2 = ${r * 2} (cm)` }); },
      () => { const r = rnd(2, 30); return num(`Hình tròn có đường kính ${r * 2} cm. Bán kính của hình tròn dài bao nhiêu xăng-ti-mét?`, r, { unit: 'cm', explain: `Bán kính bằng một nửa đường kính: ${r * 2} : 2 = ${r} (cm)` }); },
      () => { const a = rnd(2, 20); return num(`I là trung điểm của đoạn thẳng CD. Đoạn thẳng CI dài ${a} cm. Đoạn thẳng CD dài bao nhiêu xăng-ti-mét?`, a * 2, { unit: 'cm', explain: `CD dài gấp 2 lần CI: ${a} × 2 = ${a * 2} (cm)` }); },
      () => { const a = rnd(3, 12), b = rnd(0, 1) ? a : a + pick([-2, -1, 1, 2]); return mc(`Điểm M nằm giữa hai điểm A và B. AM = ${a} cm, MB = ${b} cm. M có phải là trung điểm của đoạn thẳng AB không?`, a === b ? 'Có' : 'Không', ['Có', 'Không'], { explain: a === b ? `M nằm giữa A, B và AM = MB = ${a} cm nên M là trung điểm.` : `AM và MB không bằng nhau nên M không phải trung điểm.` }); }
    ],
    c10: [
      () => { const n = rnd(2, 9), [t, k] = pick([['hình tam giác', 3], ['hình vuông', 4], ['hình tứ giác', 4]]); return num(`Mỗi cạnh của hình dùng một que tính. Muốn xếp ${n} ${t} rời nhau thì cần bao nhiêu que tính?`, n * k, { unit: 'que tính', explain: `Mỗi ${t} có ${k} cạnh: ${k} × ${n} = ${n * k} (que tính)` }); },
      () => { const n = rnd(2, 5), [t, k] = pick([['mặt', 6], ['đỉnh', 8]]); return num(`Mỗi khối lập phương có ${k} ${t}. ${n} khối lập phương rời nhau có tất cả bao nhiêu ${t}?`, n * k, { explain: `${k} × ${n} = ${n * k}` }); },
      () => { const b = rnd(2, 9), a = b + rnd(1, 9); return num(`Hình chữ nhật ABCD có cạnh AB dài ${a} cm, cạnh BC dài ${b} cm. Cạnh CD dài bao nhiêu xăng-ti-mét?`, a, { unit: 'cm', explain: `CD và AB là hai cạnh đối diện của hình chữ nhật nên bằng nhau, cùng dài ${a} cm.` }); },
      () => { const [a, w, e] = pick([['12', ['8', '6'], 'Khối hộp chữ nhật có 12 cạnh.'], ['8', ['12', '4'], 'Khối hộp chữ nhật có 8 đỉnh.']]), t = a === '12' ? 'cạnh' : 'đỉnh'; return mc(`Khối hộp chữ nhật có tất cả bao nhiêu ${t}?`, a, w, { explain: e }); }
    ],
    f6: [
      () => { const x = rnd(1, 17) * 5 + pick([0, 90]), k = x < 90 ? 'Góc nhọn' : x === 90 ? 'Góc vuông' : x < 180 ? 'Góc tù' : 'Góc bẹt'; return mc(`Góc đỉnh O có số đo ${x}° là góc gì?`, k, ['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'], { explain: `Góc nhọn bé hơn 90°, góc tù lớn hơn 90° và bé hơn 180°. ${x}° là ${k.toLowerCase()}.` }); },
      () => { const T = pick([90, 180]), x = rnd(2, T / 5 - 2) * 5; return num(`Một góc ${T === 90 ? 'vuông' : 'bẹt'} được chia thành hai góc. Góc thứ nhất có số đo ${x}°. Góc thứ hai có số đo bao nhiêu độ?`, T - x, { unit: 'độ', explain: `Góc ${T === 90 ? 'vuông' : 'bẹt'} bằng ${T}°: ${T} - ${x} = ${T - x} (độ)` }); },
      () => { const k = rnd(0, 1), n = () => rnd(2, 17) * 5, t = () => rnd(19, 35) * 5; const a = k ? t() : n(), w = [k ? n() : t(), 90, 180]; return mc(`Số đo nào là số đo của một góc ${k ? 'tù' : 'nhọn'}?`, a + '°', w.map((x) => x + '°'), { explain: k ? 'Góc tù lớn hơn 90° và bé hơn 180°.' : 'Góc nhọn bé hơn 90°.' }); },
      () => { const [h, k] = pick([[1, 0], [2, 0], [3, 1], [4, 2], [5, 2], [6, 3], [9, 1], [10, 0], [11, 0], [8, 2], [7, 2]]), N = ['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt']; return mc(`Lúc ${h} giờ đúng, kim giờ và kim phút của đồng hồ tạo thành góc gì?`, N[k], N, { explain: `Lúc 3 giờ và 9 giờ hai kim tạo góc vuông, lúc 6 giờ tạo góc bẹt. Lúc ${h} giờ là ${N[k].toLowerCase()}.` }); }
    ],
    i13: [
      () => { const d = rnd(2, 40), c = cm(d * 3.14); return num(`Hình tròn có đường kính ${d} cm. Chu vi hình tròn là bao nhiêu xăng-ti-mét?`, c, { dec: true, digits: 6, unit: 'cm', explain: `${d} × 3,14 = ${so(c)} (cm)` }); },
      () => { const d = rnd(2, 30), c = cm(d * 3.14); return num(`Hình tròn có chu vi ${so(c)} cm. Đường kính của hình tròn dài bao nhiêu xăng-ti-mét?`, d, { dec: true, digits: 5, unit: 'cm', explain: `${so(c)} : 3,14 = ${d} (cm)` }); },
      () => { const r = rnd(2, 20), s = cm(r * r * 3.14), [v] = pick([['Mặt bàn hình tròn'], ['Bồn hoa hình tròn'], ['Tấm thảm hình tròn']]), u = r > 9 ? 'dm' : 'm'; return num(`${v} có bán kính ${r} ${u}. Diện tích của hình đó là bao nhiêu ${u === 'm' ? 'mét vuông' : 'đề-xi-mét vuông'}?`, s, { dec: true, digits: 6, unit: u + '²', explain: `${r} × ${r} × 3,14 = ${so(s)} (${u}²)` }); },
      () => { const r = rnd(2, 9), d = r * 2, s = cm(r * r * 3.14); return num(`Hình tròn có đường kính ${d} cm. Diện tích hình tròn là bao nhiêu xăng-ti-mét vuông?`, s, { dec: true, digits: 6, unit: 'cm²', explain: `Bán kính: ${d} : 2 = ${r} (cm). Diện tích: ${r} × ${r} × 3,14 = ${so(s)} (cm²)` }); }
    ]
  };
  const by = {}; Object.keys(g).forEach((k) => /^(TOAN|TV)\d?$/.test(k) && g[k].topics.forEach((t) => { by[t.id] = t; }));
  /* Thêm đủ số lần để câu mới chiếm khoảng một nửa số lượt ra của bài */
  const them = (id, fs) => { const t = by[id]; t.gens0 = t.gens0 || t.gens; const k = Math.max(1, Math.round(t.gens0.length / fs.length)); for (let i = 0; i < k; i++) t.gens = t.gens.concat(fs); };
  Object.entries(TOAN).forEach(([id, fs]) => them(id, fs));
  const cau = ([q, a, w, explain], extra) => mc(q, a, w, Object.assign({ explain, noPic: true }, extra));
  const docGen = ([, title, text, qs]) => () => { const [q, a, w] = pick(qs); return cau([q, a, w, `Đọc lại bài “${title}”: ${a}${/[.!?]$/.test(a) ? '' : '.'}`], { passage: { title, text } }); };
  new Set(Object.keys(TV).concat(DOC.map((d) => d[0]))).forEach((id) => { const fs = DOC.filter((d) => d[0] === id).map(docGen); if (TV[id]) fs.push(() => cau(pick(TV[id]))); them(id, fs); });
  g.ONTHI_BAI = { TV, DOC, TOAN };
})(window);
