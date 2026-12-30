/* Ôn thi học kì 1: ghi nhớ từng bài (Tiếng Việt soạn ở đây, Toán lấy js/goi-y-toan.js, Tiếng Anh lấy từ và mẫu câu của Unit)
   và bộ sinh số theo hạt giống để đề thi thử đánh số luôn giống nhau trên mọi máy. */
(function (g) {
  const CK = 'k, gh, ngh đứng trước i, e, ê. Trước các chữ còn lại viết c, g, ng.';
  const HD = 'Đọc cả bài một lượt, đọc câu hỏi, rồi tìm lại đúng câu trong bài có câu trả lời. Không chọn theo trí nhớ.';
  const XEP = 'Tìm từ chỉ người hoặc vật đứng đầu câu trước, rồi đến từ chỉ hoạt động, đặc điểm. Xếp xong đọc lại cả câu.';
  const CHU = 'Đọc lời gợi ý, đoán từ, rồi đánh vần từng tiếng để xếp chữ. Nhớ dấu thanh.';
  const NHO = {
    b1: 'Nhìn kĩ chữ và dấu: huyền, sắc, hỏi, ngã, nặng. Đọc to âm lên rồi mới chọn.',
    b2: 'Âm đầu có thể ghi bằng hai, ba chữ: ch, kh, nh, th, ph, tr, ng, ngh, gh, gi, qu.',
    b3: CK,
    b4: 'Đọc chậm phần vần: an kết thúc bằng n, am kết thúc bằng m; ai có i, ao có o, au có u ở cuối.',
    b5: 'Nghe âm cuối: ac có c, at có t, ap có p; anh có nh, ang và ong có ng.',
    b6: 'Vần có hai âm chính đi liền: iê (tiên), uô (chuông), ươ (vườn), oa (hoa), uy (huy). Đọc đủ cả hai âm.',
    b7: 'Gọi tên hình thành tiếng, rồi tìm từ có đúng âm đầu, vần và dấu thanh.',
    b8: 'Đọc hết câu, chú ý ai, làm gì, ở đâu. Câu trả lời nằm ngay trong câu vừa đọc.',
    b9: 'Từ đứng đầu câu viết hoa. Xếp xong đọc lại xem câu có nghĩa không.',
    t1: 'Bảng chữ cái có 29 chữ: a, ă, â, b, c, d, đ, e, ê, g, h, i, k, l, m, n, o, ô, ơ, p, q, r, s, t, u, ư, v, x, y.',
    t2: 'Từ chỉ sự vật: người, đồ vật, con vật, cây cối. Từ chỉ hoạt động: chạy, đọc. Từ chỉ đặc điểm: xanh, cao, chăm chỉ.',
    t3: 'Câu giới thiệu có từ “là”. Câu nêu hoạt động cho biết ai làm gì. Câu nêu đặc điểm cho biết người, vật thế nào.',
    t4: 'Kể thì dùng dấu chấm, hỏi thì dấu chấm hỏi, bộc lộ cảm xúc thì dấu chấm than. Dấu phẩy tách các từ cùng loại đứng liền nhau.',
    t5: CK,
    t6: 'Đọc cả từ để nhớ nghĩa: chăm sóc nhưng tranh vẽ; xa xôi nhưng sa mạc; lá cây nhưng nón lá; dòng sông, rau xanh, giữ gìn.',
    t7: 'Đọc to để nghe rõ vần. Dấu hỏi và dấu ngã phải nhớ theo từ: suy nghĩ, vui vẻ, sạch sẽ, nghỉ ngơi.',
    t8: 'Viết hoa chữ cái đầu câu. Tên người thì viết hoa chữ cái đầu của mỗi tiếng: Nguyễn Minh Anh.',
    t9: 'Xem các từ có cùng nói về một chủ điểm không: trường học, bạn bè, gia đình, đồ chơi. Từ lạc nhóm là từ nói về việc khác.',
    t10: XEP, t11: HD, t12: HD,
    t14: 'Nhớ tên bài, nhân vật chính và việc nhân vật đã làm. Quên bài nào thì mở sách đọc lại bài đó.',
    t15: 'Đáp lời đúng việc, đúng người: được giúp thì cảm ơn, làm phiền thì xin lỗi, bạn có tin vui thì chúc mừng. Với người lớn cần lễ phép.',
    t16: 'Đọc tên cột, tên hàng trước. Dóng từ cột và hàng cần tìm, chỗ gặp nhau là câu trả lời.',
    t13: CHU, t17: 'Gọi tên hình, rồi soát từng chữ của mỗi từ: âm đầu, vần, dấu thanh.',
    e1: 'Từ chỉ sự vật trả lời Ai? Cái gì? Con gì? Từ chỉ hoạt động trả lời Làm gì? Từ chỉ đặc điểm trả lời Thế nào?',
    e2: 'Câu giới thiệu có từ “là”. Câu nêu hoạt động cho biết ai làm gì. Câu nêu đặc điểm cho biết người, vật thế nào.',
    e3: 'Câu kể kết thúc bằng dấu chấm, câu hỏi bằng dấu chấm hỏi, câu cảm và câu khiến thường bằng dấu chấm than. Câu khiến dùng để nhờ, yêu cầu: hãy, đừng, nhé.',
    e4: 'Dấu hai chấm báo hiệu lời nói của nhân vật hoặc phần liệt kê đứng sau. Dấu chấm kết thúc câu kể.',
    e5: 'So sánh là đối chiếu hai sự vật có nét giống nhau, thường dùng từ như, là, tựa, giống như: Trăng tròn như cái đĩa.',
    e6: 'Từ có nghĩa trái ngược: cao – thấp, nhanh – chậm, chăm – lười. Hai từ phải cùng nói về một mặt.',
    e7: 'Xem các từ có cùng một chủ điểm không: nhà trường, thư viện, gia đình, nghề nghiệp. Từ lạc nhóm là từ nói về việc khác.',
    e8: CK + ' Các cặp ch/tr, s/x, l/n, r/d/gi thì nhớ theo nghĩa của cả từ.',
    e9: 'Đọc to để nghe rõ vần. Dấu hỏi và dấu ngã nhớ theo từ: nghĩ ngợi, nghỉ hè, vẽ tranh, vui vẻ.',
    e10: 'Tên người, tên địa lí Việt Nam viết hoa chữ cái đầu mỗi tiếng. Thư, tin nhắn, thông báo cần rõ gửi ai, việc gì, khi nào, ai viết.',
    e11: XEP, e12: HD, e13: HD, e14: CHU,
    h1: 'Danh từ chỉ sự vật: người, vật, hiện tượng, thời gian. Danh từ riêng là tên của một sự vật cụ thể và luôn viết hoa.',
    h2: 'Động từ chỉ hoạt động hoặc trạng thái: chạy, viết, yêu, lo lắng. Thường đi sau đã, đang, sẽ, hãy, đừng.',
    h3: 'Tính từ chỉ đặc điểm của sự vật, hoạt động, trạng thái: đỏ, cao, nhanh. Thường đi với rất, quá, lắm.',
    h4: 'Thử ghép: đi sau “những, các” là danh từ; đi sau “hãy, đang” là động từ; đi sau “rất” thường là tính từ.',
    h5: 'Tên người, tên địa lí Việt Nam: viết hoa chữ cái đầu mỗi tiếng. Tên cơ quan, tổ chức: viết hoa chữ cái đầu của từng bộ phận tạo thành tên.',
    h6: 'Nhân hoá là gọi, tả hoặc trò chuyện với vật, cây cối, con vật như với người: bác gà trống, chị gió thì thầm.',
    h7: 'Dấu gạch ngang đặt ở đầu dòng để đánh dấu lời nói trực tiếp hoặc các ý liệt kê, và để nối các từ ngữ trong một liên danh.',
    h8: 'Từ trong từ điển xếp theo thứ tự bảng chữ cái: so chữ đầu tiên, nếu giống thì so chữ tiếp theo.',
    h9: 'Bài văn có mở bài, thân bài, kết bài. Đoạn văn có một ý chính, chữ đầu đoạn viết lùi vào và viết hoa.',
    h10: XEP, h11: HD, h12: HD, h13: CHU,
    k1: 'Danh từ chỉ sự vật, động từ chỉ hoạt động hoặc trạng thái, tính từ chỉ đặc điểm. Xem từ đó làm việc gì trong câu.',
    k2: 'Đại từ dùng để xưng hô (tôi, chúng ta, nó), để thay thế (vậy, thế, đó) hoặc để hỏi (ai, gì, nào, bao nhiêu).',
    k3: 'Từ đồng nghĩa có nghĩa giống hoặc gần giống nhau. Có từ thay được cho nhau, có từ phải chọn theo sắc thái của câu.',
    k4: 'Từ đa nghĩa có một nghĩa gốc và các nghĩa chuyển, các nghĩa có liên hệ với nhau: chân người (gốc), chân bàn, chân núi (chuyển).',
    k5: 'Tìm từ theo thứ tự chữ cái. Từ có nhiều nghĩa thì đọc hết các nghĩa rồi chọn nghĩa hợp với câu.',
    k6: 'Dấu gạch ngang đánh dấu lời nói trực tiếp, các ý liệt kê, bộ phận chú thích trong câu, và nối các từ ngữ trong một liên danh.',
    k7: 'Điệp từ, điệp ngữ là lặp lại từ ngữ có chủ ý để nhấn mạnh hoặc gợi cảm xúc. Lặp do thiếu từ là lỗi, không phải điệp từ.',
    k8: 'Kết từ nối các từ ngữ hoặc các câu: và, nhưng, hoặc, của, vì, để. Cặp kết từ hay gặp: vì – nên, nếu – thì, tuy – nhưng.',
    k9: 'Tả phong cảnh theo thời gian hoặc theo từng phần của cảnh. Báo cáo cần đủ nơi nhận, nội dung, kết quả và người viết.',
    k10: XEP,
    k14: 'Viết hoa chữ cái đầu mỗi bộ phận của tên; bộ phận có nhiều tiếng thì nối bằng gạch nối: Lép Tôn-xtôi. Tên phiên âm Hán Việt viết như tên Việt Nam: Bắc Kinh.',
    k11: HD, k12: HD, k13: CHU
  };
  /* Chạy fn với Math.random cố định theo khoá, xong trả lại như cũ */
  const seeded = (key, fn) => {
    let h = 2166136261; for (const c of String(key)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    const r0 = Math.random;
    Math.random = () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    try { return fn(); } finally { Math.random = r0; }
  };
  g.ONTHI = { NHO, seeded };
})(window);
