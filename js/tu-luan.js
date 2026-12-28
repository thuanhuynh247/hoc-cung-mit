'use strict';
/* Phần viết và tự luận trong đề thi, lớp 1-5, ba môn (Toán, Tiếng Việt, Tiếng Anh), phạm vi học kì 1.
   Máy chỉ tự chấm phần có đáp án chắc chắn (đáp số, chính tả). Bài giải, đoạn văn: bé đối chiếu bài mẫu, ba mẹ chấm theo bảng tiêu chí.
   Đề và bài mẫu do nhóm tự viết, không chép sách. CẦN GIÁO VIÊN DUYỆT trước khi coi là bản chính thức.
   Một phần việc: { kind, de, tieu: [[tiêu chí, điểm, 'may' nếu máy tự chấm]], … }
   kind: 'toan' (dap, unit, giai: [[lời giải, phép tính]], dapso) · 'ct' (sents, nghe-viết) · 'chep' (sents, nhìn-chép) · 'tu' (words, nghe-viết từ) · 'viet' (goiy, min, max, mau; en: true nếu Tiếng Anh) */
(function (g) {
  const { rnd, pick, shuffle, pics } = g.U;
  const fmt = (x) => { const [a, b] = String(Math.round(x * 1000) / 1000).split('.'); return (a.length > 3 ? a.replace(/\B(?=(\d{3})+$)/g, ' ') : a) + (b ? ',' + b : ''); };

  /* ============================== TOÁN ============================== */
  const giai = (de, dap, unit, steps, visual) => ({ kind: 'toan', de, dap, unit, giai: steps, dapso: `${fmt(dap)} ${unit}`, visual,
    tieu: [['Đáp số đúng', 1, 'may'], ['Phép tính đúng', 1], ['Câu lời giải trả lời đúng câu hỏi', 1], ['Có tên đơn vị và ghi đáp số', 0.5]] });
  const phep = (de, dap, unit, pt, visual) => ({ kind: 'toan', phep: true, de, dap, unit, giai: [['', pt]], dapso: `${dap} ${unit}`, visual, tieu: [['Kết quả đúng', 1, 'may'], ['Viết đúng phép tính', 1]] });
  const TOAN = {
    1: [
      () => { const a = rnd(2, 5), b = rnd(1, 9 - a > 5 ? 5 : 9 - a); return phep(`Trong rổ có ${a} quả táo và ${b} quả cam. Hỏi trong rổ có tất cả bao nhiêu quả?`, a + b, 'quả', `${a} + ${b} = ${a + b}`, pics('apple', a) + pics('orange', b)); },
      () => { const a = rnd(3, 6), b = rnd(1, 10 - a > 4 ? 4 : 10 - a); return phep(`Trên cành có ${a} con chim, thêm ${b} con chim bay đến. Hỏi trên cành có tất cả bao nhiêu con chim?`, a + b, 'con chim', `${a} + ${b} = ${a + b}`, pics('bird', a) + pics('bird', b)); },
      () => { const a = rnd(5, 10), b = rnd(1, a - 1); return phep(`Bé có ${a} quả bóng bay, ${b} quả bóng bị bay mất. Hỏi bé còn lại bao nhiêu quả bóng bay?`, a - b, 'quả bóng', `${a} − ${b} = ${a - b}`, pics('balloon', a)); },
      () => { const a = rnd(5, 10), b = rnd(1, a - 1); return phep(`Trong hộp có ${a} cái kẹo, bé cho bạn ${b} cái kẹo. Hỏi trong hộp còn lại bao nhiêu cái kẹo?`, a - b, 'cái kẹo', `${a} − ${b} = ${a - b}`, pics('candy', a)); }
    ],
    2: [
      () => { const a = rnd(35, 60), b = rnd(8, 29); return giai(`Bao gạo cân nặng ${a} kg. Bao ngô nhẹ hơn bao gạo ${b} kg. Hỏi bao ngô cân nặng bao nhiêu ki-lô-gam?`, a - b, 'kg', [['Bao ngô cân nặng số ki-lô-gam là', `${a} − ${b} = ${a - b} (kg)`]]); },
      () => { const a = rnd(26, 48), b = rnd(15, 45); return giai(`Buổi sáng cửa hàng bán được ${a} l nước mắm, buổi chiều bán được ${b} l nước mắm. Hỏi cả hai buổi cửa hàng bán được bao nhiêu lít nước mắm?`, a + b, 'l', [['Cả hai buổi cửa hàng bán được số lít nước mắm là', `${a} + ${b} = ${a + b} (l)`]]); },
      () => { const a = rnd(41, 90), b = rnd(12, 38); return giai(`Trong bến có ${a} xe khách, sau đó có ${b} xe rời bến. Hỏi trong bến còn lại bao nhiêu xe khách?`, a - b, 'xe khách', [['Trong bến còn lại số xe khách là', `${a} − ${b} = ${a - b} (xe)`]]); },
      () => { const b = rnd(17, 45), d = rnd(6, 28); return giai(`Khối lớp Hai trồng được ${b + d} cây hoa hồng và ${b} cây hoa cúc. Hỏi số cây hoa hồng nhiều hơn số cây hoa cúc bao nhiêu cây?`, d, 'cây', [['Số cây hoa hồng nhiều hơn số cây hoa cúc là', `${b + d} − ${b} = ${d} (cây)`]]); },
      () => { const a = rnd(24, 48), b = rnd(13, 39); return giai(`Đường gấp khúc ABC có đoạn thẳng AB dài ${a} cm, đoạn thẳng BC dài ${b} cm. Tính độ dài đường gấp khúc ABC.`, a + b, 'cm', [['Độ dài đường gấp khúc ABC là', `${a} + ${b} = ${a + b} (cm)`]]); },
      () => { const a = rnd(18, 45), b = rnd(7, 29); return giai(`Mai gấp được ${a} con hạc giấy. Nam gấp được nhiều hơn Mai ${b} con. Hỏi Nam gấp được bao nhiêu con hạc giấy?`, a + b, 'con hạc giấy', [['Nam gấp được số con hạc giấy là', `${a} + ${b} = ${a + b} (con)`]]); }
    ],
    3: [
      () => { const a = rnd(25, 90), k = rnd(2, 5); return giai(`Buổi sáng cửa hàng bán được ${a} kg gạo, buổi chiều bán được gấp ${k} lần buổi sáng. Hỏi cả hai buổi cửa hàng bán được bao nhiêu ki-lô-gam gạo?`, a + a * k, 'kg gạo', [['Buổi chiều cửa hàng bán được số ki-lô-gam gạo là', `${a} × ${k} = ${a * k} (kg)`], ['Cả hai buổi cửa hàng bán được số ki-lô-gam gạo là', `${a} + ${a * k} = ${a + a * k} (kg)`]]); },
      () => { const k = rnd(3, 8), c = rnd(12, 45), b = rnd(15, 60), a = k * c + b; return giai(`Thư viện có ${a} quyển truyện, đã cho mượn ${b} quyển. Số truyện còn lại xếp đều vào ${k} ngăn. Hỏi mỗi ngăn có bao nhiêu quyển truyện?`, c, 'quyển truyện', [['Số quyển truyện còn lại là', `${a} − ${b} = ${a - b} (quyển)`], ['Mỗi ngăn có số quyển truyện là', `${a - b} : ${k} = ${c} (quyển)`]]); },
      () => { const n = rnd(12, 35), k = rnd(4, 8), b = rnd(3, 25); return giai(`Cô giáo có ${n} hộp bút màu, mỗi hộp có ${k} chiếc và thêm ${b} chiếc bút màu để rời. Hỏi cô giáo có tất cả bao nhiêu chiếc bút màu?`, n * k + b, 'chiếc bút màu', [[`Số bút màu trong ${n} hộp là`, `${k} × ${n} = ${n * k} (chiếc)`], ['Cô giáo có tất cả số chiếc bút màu là', `${n * k} + ${b} = ${n * k + b} (chiếc)`]]); },
      () => { const k = rnd(4, 8), t = rnd(6, 12), d = rnd(1, k - 1), n = k * t + d; return giai(`Một đoàn khách có ${n} người muốn sang sông. Mỗi thuyền chở được nhiều nhất ${k} người. Hỏi cần ít nhất bao nhiêu thuyền để chở hết đoàn khách trong một lượt?`, t + 1, 'thuyền', [['Ta có', `${n} : ${k} = ${t} (dư ${d})`], [`Có ${t} thuyền chở đủ ${k} người, còn ${d} người cần thêm 1 thuyền. Số thuyền cần ít nhất là`, `${t} + 1 = ${t + 1} (thuyền)`]]); },
      () => { const k = rnd(3, 7), c = rnd(15, 60), a = c * k; return giai(`Đàn gà nhà bác Hoa có ${a} con. Đàn vịt có số con bằng số gà giảm đi ${k} lần. Hỏi số gà nhiều hơn số vịt bao nhiêu con?`, a - c, 'con', [['Đàn vịt có số con là', `${a} : ${k} = ${c} (con)`], ['Số gà nhiều hơn số vịt là', `${a} − ${c} = ${a - c} (con)`]]); }
    ],
    4: [
      () => { const b = rnd(120, 460), d = rnd(24, 180), t = b + b + d; return giai(`Hai khu vườn thu hoạch được tất cả ${fmt(t)} kg nhãn. Khu vườn thứ nhất thu hoạch được nhiều hơn khu vườn thứ hai ${d} kg. Hỏi khu vườn thứ nhất thu hoạch được bao nhiêu ki-lô-gam nhãn?`, b + d, 'kg nhãn', [['Hai lần số ki-lô-gam nhãn của khu vườn thứ nhất là', `${fmt(t)} + ${d} = ${fmt(t + d)} (kg)`], ['Khu vườn thứ nhất thu hoạch được số ki-lô-gam nhãn là', `${fmt(t + d)} : 2 = ${fmt(b + d)} (kg)`]]); },
      () => { const n = rnd(3, 6), gi = rnd(6, 15) * 1000, m = pick([7, 8, 9]); return giai(`Mua ${n} quyển vở như nhau hết ${fmt(n * gi)} đồng. Hỏi mua ${m} quyển vở như thế hết bao nhiêu tiền?`, m * gi, 'đồng', [['Mua một quyển vở hết số tiền là', `${fmt(n * gi)} : ${n} = ${fmt(gi)} (đồng)`], [`Mua ${m} quyển vở hết số tiền là`, `${fmt(gi)} × ${m} = ${fmt(m * gi)} (đồng)`]]); },
      () => { const r = rnd(5, 9), d = rnd(6, 24), a = r + d; return giai(`Một mảnh đất hình chữ nhật có chiều rộng ${r} m, chiều dài hơn chiều rộng ${d} m. Tính diện tích mảnh đất đó.`, a * r, 'm²', [['Chiều dài mảnh đất là', `${r} + ${d} = ${a} (m)`], ['Diện tích mảnh đất là', `${a} × ${r} = ${a * r} (m²)`]]); },
      () => { const a = rnd(3, 8), b = rnd(1, 9), x = rnd(12, a * 10 - 5), t = a * 10 + b; return giai(`Một xe tải chở ${a} tấn ${b} tạ gạo. Người ta đã dỡ xuống ${x} tạ gạo. Hỏi trên xe còn lại bao nhiêu tạ gạo?`, t - x, 'tạ gạo', [['Đổi', `${a} tấn ${b} tạ = ${t} tạ`], ['Trên xe còn lại số tạ gạo là', `${t} − ${x} = ${t - x} (tạ)`]]); },
      () => { const a = rnd(120, 480) * 100, b = rnd(15, 80) * 100; return giai(`Tháng Mười, một nhà máy sản xuất được ${fmt(a)} chiếc khẩu trang. Tháng Mười một, nhà máy sản xuất được nhiều hơn tháng Mười ${fmt(b)} chiếc. Hỏi cả hai tháng nhà máy sản xuất được bao nhiêu chiếc khẩu trang?`, 2 * a + b, 'chiếc khẩu trang', [['Tháng Mười một nhà máy sản xuất được số chiếc khẩu trang là', `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)} (chiếc)`], ['Cả hai tháng nhà máy sản xuất được số chiếc khẩu trang là', `${fmt(a)} + ${fmt(a + b)} = ${fmt(2 * a + b)} (chiếc)`]]); }
    ],
    5: [
      () => { const [x, y] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]), u = rnd(6, 28); return giai(`Khối Bốn và khối Năm quyên góp được tất cả ${(x + y) * u} quyển sách. Số sách của khối Bốn bằng ${x}/${y} số sách của khối Năm. Hỏi khối Bốn quyên góp được bao nhiêu quyển sách?`, x * u, 'quyển sách', [['Tổng số phần bằng nhau là', `${x} + ${y} = ${x + y} (phần)`], ['Giá trị một phần là', `${(x + y) * u} : ${x + y} = ${u} (quyển)`], ['Khối Bốn quyên góp được số quyển sách là', `${u} × ${x} = ${x * u} (quyển)`]]); },
      () => { const h = rnd(3, 9) * 10, b = rnd(35, 60), a = b + rnd(4, 15) * 2, s = (a + b) * h / 2, k = pick([6, 7, 5]) / 10; return giai(`Một thửa ruộng hình thang có đáy lớn ${a} m, đáy bé ${b} m, chiều cao ${h} m. Trung bình mỗi mét vuông thu được ${fmt(k)} kg thóc. Hỏi cả thửa ruộng thu được bao nhiêu ki-lô-gam thóc?`, s * k, 'kg thóc', [['Diện tích thửa ruộng là', `(${a} + ${b}) × ${h} : 2 = ${fmt(s)} (m²)`], ['Cả thửa ruộng thu được số ki-lô-gam thóc là', `${fmt(s)} × ${fmt(k)} = ${fmt(s * k)} (kg)`]]); },
      () => { const a = rnd(250, 480) / 10, n = rnd(3, 6), x = rnd(105, 350) / 100; return giai(`Một thùng có ${fmt(a)} l dầu. Người ta lấy ra ${n} lần, mỗi lần ${fmt(x)} l dầu. Hỏi trong thùng còn lại bao nhiêu lít dầu?`, Math.round((a - n * x) * 100) / 100, 'l dầu', [['Số lít dầu lấy ra là', `${fmt(x)} × ${n} = ${fmt(x * n)} (l)`], ['Trong thùng còn lại số lít dầu là', `${fmt(a)} − ${fmt(x * n)} = ${fmt(a - n * x)} (l)`]]); },
      () => { const d = pick([5, 6, 7, 8]) / 10, n = pick([50, 100, 200, 300]); return giai(`Bánh xe đạp có đường kính ${fmt(d)} m. Hỏi khi bánh xe lăn ${n} vòng trên mặt đất thì xe đi được bao nhiêu mét?`, Math.round(d * 3.14 * n * 1000) / 1000, 'm', [['Chu vi bánh xe là', `${fmt(d)} × 3,14 = ${fmt(d * 3.14)} (m)`], ['Xe đi được số mét là', `${fmt(d * 3.14)} × ${n} = ${fmt(d * 3.14 * n)} (m)`]]); },
      () => { const m = rnd(12, 35) / 10, gi = pick([20, 30, 40, 60]) * 1000, t = Math.round(m * gi), dua = Math.ceil((t + 1) / 100000) * 100000; return giai(`Mẹ mua ${fmt(m)} kg cam, giá mỗi ki-lô-gam cam là ${fmt(gi)} đồng. Mẹ đưa cô bán hàng ${fmt(dua)} đồng. Hỏi cô bán hàng phải trả lại mẹ bao nhiêu tiền?`, dua - t, 'đồng', [['Số tiền mua cam là', `${fmt(gi)} × ${fmt(m)} = ${fmt(t)} (đồng)`], ['Cô bán hàng phải trả lại mẹ số tiền là', `${fmt(dua)} − ${fmt(t)} = ${fmt(dua - t)} (đồng)`]]); },
      () => { const a = rnd(12, 40) * 2, h = rnd(9, 25), s = a * h / 2; return giai(`Một mảnh đất hình tam giác có cạnh đáy ${a} m, chiều cao ứng với cạnh đáy đó là ${h} m. Người ta dùng 1/4 diện tích để trồng hoa, phần còn lại trồng rau. Tính diện tích đất trồng rau.`, s * 0.75, 'm²', [['Diện tích mảnh đất là', `${a} × ${h} : 2 = ${s} (m²)`], ['Diện tích đất trồng hoa là', `${s} : 4 = ${fmt(s / 4)} (m²)`], ['Diện tích đất trồng rau là', `${s} − ${fmt(s / 4)} = ${fmt(s * 0.75)} (m²)`]]); }
    ]
  };

  /* ============================== TIẾNG VIỆT ============================== */
  const CT_TIEU = [['Viết đúng chính tả', 4, 'may'], ['Trình bày sạch, rõ ràng', 1]];
  const TU1 = [['bờ hồ', 'cá rô', 'quả lê', 'nhà bà'], ['con gà', 'lá đa', 'xe đạp', 'mùa thu'], ['chia quà', 'cây tre', 'bữa trưa', 'ngôi nhà'], ['bông hoa', 'chăm chỉ', 'mặt trời', 'dòng sông']];
  const CHEP1 = [['Bé Hà giúp mẹ nhặt rau.', 'Mẹ khen bé ngoan.'], ['Đàn cá bơi lội tung tăng.', 'Mặt hồ xanh trong.'], ['Buổi sáng, gà trống gáy vang.', 'Cả nhà thức dậy.'], ['Mùa thu, trời trong xanh.', 'Bé tung tăng đến trường.']];
  /* Chính tả nghe-viết: mỗi mục là một câu ngắn để đọc từng câu */
  const CT = {
    2: [
      ['Chiếc ô của bà', ['Trời đang nắng bỗng đổ mưa rào.', 'Bà đứng đợi Minh ở cổng trường.', 'Bà che ô nghiêng hẳn về phía cháu.', 'Minh nắm tay bà thật chặt.', 'Hai bà cháu cười vui suốt quãng đường về nhà.']],
      ['Giờ ra chơi', ['Trống vừa điểm, sân trường rộn rã tiếng cười.', 'Nhóm bạn gái chơi nhảy dây dưới gốc bàng.', 'Mấy bạn trai đá cầu rất khéo.', 'Bạn Lan ngồi đọc sách trên ghế đá.', 'Ai cũng thấy vui vẻ.']],
      ['Cây bút chì', ['Em có một cây bút chì màu xanh.', 'Thân bút tròn, dài hơn gang tay.', 'Mỗi ngày, bút cùng em tập vẽ.', 'Em gọt bút thật nhẹ tay.', 'Học xong, em cất bút vào hộp.']]
    ],
    3: [
      ['Phiên chợ quê', ['Chợ quê họp từ lúc trời còn tờ mờ sáng.', 'Người bán rau, người bán cá ngồi thành hai dãy dài.', 'Tiếng gọi nhau, tiếng cười nói rộn cả một góc làng.', 'Bà nội mua cho em một chiếc bánh đa giòn rụm.', 'Khi nắng lên cao, chợ thưa dần rồi tan.']],
      ['Con đường đến lớp', ['Con đường đến lớp của em chạy dọc bờ sông.', 'Hai bên đường, hoa cúc dại nở vàng rực.', 'Sáng nào em cũng gặp bác đưa thư đạp xe qua.', 'Bác mỉm cười, bấm chuông kính coong chào em.', 'Con đường nhỏ ấy đã trở thành người bạn thân thiết.']],
      ['Ngày chủ nhật', ['Chủ nhật, cả nhà em cùng dọn dẹp nhà cửa.', 'Bố trèo lên thang lau chiếc quạt trần.', 'Mẹ giặt chăn màn rồi phơi ngoài sân.', 'Em xếp lại giá sách và quét nhà.', 'Trưa đến, căn nhà sạch sẽ, thơm mùi nắng.']]
    ]
  };
  const DOAN = (n) => [['Viết đúng yêu cầu của đề', 2], [n, 1, 'may'], ['Các câu nối tiếp nhau hợp lí, không lặp ý', 1], ['Dùng từ đúng, có câu hay, có cảm xúc', 1], ['Đúng chính tả, viết hoa đầu câu, có dấu cuối câu', 1]];
  const BAI = [['Đúng kiểu bài, đủ mở bài, thân bài, kết bài', 3], ['Nội dung cụ thể, đúng trọng tâm của đề', 3], ['Viết đủ dài theo yêu cầu', 1, 'may'], ['Dùng từ hay, có hình ảnh hoặc cảm xúc riêng', 1.5], ['Đúng chính tả, ngữ pháp, trình bày rõ đoạn', 1.5]];
  const doan = (de, min, max, goiy, mau) => ({ kind: 'viet', de, min, max, goiy, mau, tieu: DOAN(`Viết đủ từ ${min} đến ${max} câu`) });
  const bai = (de, min, goiy, mau) => ({ kind: 'viet', bai: true, de, min, max: 0, goiy, mau, tieu: BAI });
  const DOANS = {
    1: [
      doan('Viết 1 đến 2 câu về mẹ của em.', 1, 2, ['Mẹ em tên là gì, làm gì?', 'Mẹ yêu em thế nào?'], 'Mẹ em rất hiền. Em yêu mẹ.'),
      doan('Viết 1 đến 2 câu về con vật em thích.', 1, 2, ['Đó là con gì?', 'Con vật ấy thế nào?'], 'Em thích con mèo. Mèo bắt chuột rất giỏi.'),
      doan('Viết 1 đến 2 câu về lớp học của em.', 1, 2, ['Lớp em có gì?', 'Em thích gì ở lớp?'], 'Lớp em có nhiều bạn vui. Em thích học vẽ.')
    ],
    2: [
      doan('Viết 3 đến 4 câu giới thiệu một đồ dùng học tập của em.', 3, 4, ['Đồ dùng ấy tên là gì, ai mua cho em?', 'Nó có màu gì, hình dáng thế nào?', 'Nó giúp em làm việc gì?', 'Em giữ gìn nó ra sao?'], 'Em có một chiếc thước kẻ mẹ mua cho đầu năm học. Thước dài hai mươi xăng-ti-mét, màu xanh trong suốt. Nhờ có thước, em kẻ những đường thẳng thật đẹp. Dùng xong, em luôn cất thước vào hộp bút.'),
      doan('Viết 3 đến 4 câu kể về một việc em đã làm cùng người thân.', 3, 4, ['Em làm việc gì, cùng ai, khi nào?', 'Em và người thân làm như thế nào?', 'Em cảm thấy thế nào khi làm việc đó?'], 'Sáng chủ nhật, em cùng bà tưới rau ở vườn sau nhà. Bà múc nước, còn em cầm chiếc bình nhỏ tưới từng luống. Những lá rau ướt nước xanh mướt. Em rất vui vì đã giúp được bà.'),
      doan('Viết 3 đến 4 câu tả một đồ chơi em yêu thích.', 3, 4, ['Đồ chơi ấy là gì?', 'Nó có đặc điểm gì nổi bật?', 'Em thường chơi vào lúc nào, chơi thế nào?', 'Tình cảm của em với đồ chơi ấy?'], 'Em có một chú gấu bông màu nâu tên là Mật. Chú gấu có đôi mắt tròn đen và cái bụng rất êm. Tối nào em cũng ôm chú khi nghe mẹ kể chuyện. Em coi Mật như người bạn nhỏ của mình.')
    ],
    3: [
      doan('Viết đoạn văn 5 đến 7 câu nêu tình cảm, cảm xúc của em về một người thân trong gia đình.', 5, 7, ['Người thân của em là ai?', 'Người ấy có điểm gì làm em nhớ nhất?', 'Người ấy đã làm gì cho em?', 'Em cảm thấy thế nào khi ở bên người ấy?', 'Em muốn làm gì để người ấy vui?'], 'Người em yêu quý nhất là ông ngoại. Ông có mái tóc bạc trắng và giọng nói rất ấm. Chiều nào ông cũng đón em ở cổng trường bằng chiếc xe đạp cũ. Trên đường về, ông kể cho em nghe chuyện ngày xưa ông đi học. Có hôm trời mưa, ông nhường áo mưa cho em còn mình thì ướt hết vai. Em thương ông lắm. Em sẽ học thật chăm để ông vui.'),
      doan('Viết đoạn văn 5 đến 7 câu tả ngôi nhà của em.', 5, 7, ['Nhà em ở đâu?', 'Nhìn từ ngoài, ngôi nhà thế nào?', 'Bên trong có những gì?', 'Em thích nhất chỗ nào, vì sao?', 'Tình cảm của em với ngôi nhà?'], 'Nhà em nằm cuối một con ngõ nhỏ yên tĩnh. Tường nhà sơn màu vàng nhạt, cửa sổ màu xanh lá. Trước hiên, mẹ treo mấy giỏ hoa mười giờ nở rực rỡ. Trong nhà có phòng khách, bếp và hai phòng ngủ. Em thích nhất góc học tập cạnh cửa sổ vì ở đó có nhiều ánh sáng. Tối đến, cả nhà quây quần ăn cơm thật ấm cúng. Đi đâu xa em cũng mong được về nhà.'),
      doan('Viết đoạn văn 5 đến 7 câu kể lại một hoạt động em đã tham gia cùng các bạn ở trường.', 5, 7, ['Hoạt động đó là gì, diễn ra khi nào, ở đâu?', 'Lúc đầu mọi người làm gì?', 'Tiếp theo em và các bạn làm gì?', 'Kết quả ra sao?', 'Em cảm thấy thế nào?'], 'Thứ Sáu tuần trước, lớp em cùng trồng hoa ở vườn trường. Đầu tiên, cô giáo chia lớp thành bốn tổ. Các bạn trai xới đất, các bạn gái đặt cây con xuống hố. Sau đó, em và Mai xách nước tưới cho từng cây. Chỉ một buổi chiều, vườn trường đã có thêm hai luống hoa cúc. Tay ai cũng lấm đất nhưng mặt ai cũng tươi cười. Em mong hoa mau nở để khoe với các em lớp Một.')
    ],
    4: [
      bai('Viết bài văn thuật lại một việc tốt em đã làm hoặc một hoạt động có ích em đã tham gia.', 10, ['Mở bài: giới thiệu việc đó là gì, diễn ra khi nào, ở đâu.', 'Thân bài: kể lần lượt từng việc theo thứ tự thời gian (đầu tiên, tiếp theo, sau đó, cuối cùng).', 'Thân bài: nêu một chi tiết em nhớ nhất, lời nói hoặc nét mặt của mọi người.', 'Kết bài: kết quả và cảm nghĩ của em.'], 'Chủ nhật vừa qua, khu phố em tổ chức buổi thu gom rác ở bờ hồ. Em và bố đăng kí tham gia từ sớm.\nĐúng bảy giờ, mọi người có mặt đông đủ. Đầu tiên, bác tổ trưởng phát găng tay và bao đựng rác cho từng nhóm. Nhóm em phụ trách đoạn đường quanh gốc đa. Tiếp theo, các cô chú quét lá khô, còn chúng em nhặt vỏ chai và túi ni lông. Có một chiếc túi mắc trong bụi cây, em phải nhờ bố giữ cành mới lấy ra được. Sau đó, chúng em phân loại rác: chai nhựa để riêng, rác khác để riêng. Cuối cùng, xe thu gom đến chở tất cả đi.\nĐến gần trưa, bờ hồ đã sạch bong. Bác tổ trưởng xoa đầu khen chúng em chăm chỉ. Em tuy mệt nhưng rất vui, và em tự hứa sẽ không bao giờ vứt rác bừa bãi.'),
      bai('Viết bài văn kể lại một câu chuyện em đã đọc hoặc đã nghe về lòng trung thực hoặc lòng nhân hậu.', 10, ['Mở bài: giới thiệu tên câu chuyện, em biết chuyện từ đâu.', 'Thân bài: kể sự việc mở đầu, sự việc chính, sự việc kết thúc theo đúng thứ tự.', 'Thân bài: có lời nói, hành động của nhân vật.', 'Kết bài: điều em học được từ câu chuyện.'], 'Bà em hay kể chuyện cổ tích, trong đó em nhớ nhất chuyện về chàng tiều phu và chiếc rìu.\nNgày xưa có một chàng tiều phu nghèo, sống bằng nghề đốn củi. Một hôm, chàng lỡ tay làm rơi chiếc rìu sắt xuống sông. Chàng ngồi bên bờ, buồn bã không biết làm sao. Bỗng một ông cụ tóc bạc hiện lên và hứa sẽ giúp. Lần đầu, ông cụ vớt lên một chiếc rìu bằng vàng. Chàng lắc đầu: “Thưa cụ, đây không phải rìu của cháu.” Lần thứ hai, ông cụ đưa ra chiếc rìu bằng bạc, chàng vẫn không nhận. Đến lần thứ ba, thấy chiếc rìu sắt cũ, chàng mừng rỡ cảm ơn ông cụ. Thấy chàng thật thà, ông cụ tặng luôn cả hai chiếc rìu quý.\nCâu chuyện giúp em hiểu rằng người trung thực luôn được mọi người tin yêu. Em sẽ nói thật ngay cả khi mình mắc lỗi.'),
      bai('Viết bài văn miêu tả một con vật mà em yêu thích.', 10, ['Mở bài: giới thiệu con vật (của nhà em hoặc em được thấy ở đâu).', 'Thân bài: tả bao quát hình dáng, rồi tả bộ phận nổi bật (đầu, mắt, lông, chân, đuôi).', 'Thân bài: tả hoạt động, thói quen, có dùng so sánh hoặc nhân hóa.', 'Kết bài: tình cảm của em và cách em chăm sóc con vật.'], 'Nhà em có một chú chó tên là Vện, đã ở với gia đình em được hai năm.\nVện to bằng chiếc ghế nhỏ, khoác bộ lông vàng pha đen như những vệt nắng dưới bóng cây. Đầu chú tròn, hai tai lúc nào cũng vểnh lên nghe ngóng. Đôi mắt nâu long lanh như biết nói. Bốn chân chú chắc khỏe, chạy nhanh như gió. Mỗi khi em đi học về, Vện lao ra cổng, đuôi ngoáy tít mừng rỡ. Ban ngày chú thích nằm dưới hiên sưởi nắng. Ban đêm chú lại là người gác cổng cần mẫn, có tiếng động lạ là sủa vang. Có lần em bị ốm, Vện nằm im bên giường suốt buổi, không chịu đi chơi.\nEm coi Vện như một người bạn thân. Ngày nào em cũng cho chú ăn và chải lông cho chú thật mượt.')
    ],
    5: [
      bai('Viết bài văn tả một cảnh đẹp thiên nhiên ở quê hương hoặc nơi em đã đến.', 12, ['Mở bài: giới thiệu cảnh đẹp, em đến đó khi nào.', 'Thân bài: tả bao quát từ xa, rồi tả chi tiết theo trình tự không gian hoặc thời gian.', 'Thân bài: dùng nhiều giác quan (màu sắc, âm thanh, mùi hương), có so sánh, nhân hóa.', 'Kết bài: cảm nghĩ của em về cảnh đẹp ấy.'], 'Mỗi lần về quê ngoại, em lại chạy ngay ra dòng sông nhỏ chảy qua cuối làng.\nNhìn từ trên đê, dòng sông như một dải lụa mềm vắt qua cánh đồng xanh. Sáng sớm, sương còn giăng mờ mặt nước, chỉ nghe tiếng mái chèo khua nhè nhẹ của bác chài. Khi mặt trời lên, sương tan dần, nước sông lấp lánh như dát bạc. Hai bên bờ, những bụi tre già nghiêng mình soi bóng. Gió thổi, lá tre xào xạc như đang kể chuyện ngày xưa. Trưa hè, nước sông trong và mát rượi, mùi bùn non quyện với mùi lúa chín thật dễ chịu. Chiều xuống, cả khúc sông nhuộm màu cam của hoàng hôn. Đàn trâu thong thả lội qua chỗ nông, lũ trẻ í ới gọi nhau về. Xa xa, khói bếp bay lên từ những mái nhà.\nDòng sông đã giữ giúp em bao kỉ niệm tuổi thơ. Dù đi đâu, em vẫn nhớ tiếng mái chèo khua trong sương sớm quê mình.'),
      bai('Viết bài văn kể lại một câu chuyện em thích với những chi tiết sáng tạo (thêm lời thoại, tả thêm cảnh vật hoặc thay đổi cách kết thúc).', 12, ['Mở bài: giới thiệu câu chuyện hoặc để nhân vật tự giới thiệu.', 'Thân bài: kể đúng các sự việc chính theo thứ tự.', 'Thân bài: thêm ít nhất hai chi tiết sáng tạo (lời thoại, suy nghĩ của nhân vật, cảnh vật).', 'Kết bài: nêu kết thúc và điều em rút ra.'], 'Tôi là Rùa, người từng thắng cuộc chạy đua với bạn Thỏ. Hôm nay tôi sẽ kể lại chuyện đó.\nSáng ấy, sương còn đọng trên lá cỏ, tôi tập chạy bên bờ suối. Thỏ đi qua, cười lớn: “Chậm như cậu mà cũng tập chạy à?” Tôi hơi buồn nhưng vẫn đáp: “Vậy chúng mình thi thử nhé!” Bác Gấu làm trọng tài, phất chiếc lá sen làm hiệu. Thỏ vút đi như một mũi tên, còn tôi bước từng bước chắc chắn. Mồ hôi chảy ròng ròng, tôi tự nhủ: “Đừng dừng lại, chỉ cần bước tiếp.” Đến gốc sồi, tôi thấy Thỏ đang ngủ ngon lành. Khi Thỏ choàng tỉnh, tôi đã ở ngay trước vạch đích. Cả khu rừng reo hò vang dội. Thỏ chạy đến, tai cụp xuống: “Tớ xin lỗi vì đã coi thường cậu.” Tôi mỉm cười và rủ bạn cùng ra suối uống nước.\nTừ hôm đó, chúng tôi trở thành đôi bạn thân, sáng nào cũng tập chạy cùng nhau. Tôi hiểu rằng kiên trì thì việc khó cũng làm được, còn Thỏ học được cách tôn trọng người khác.'),
      doan('Viết đoạn văn 7 đến 10 câu giới thiệu một nhân vật em yêu thích trong một cuốn sách hoặc một bộ phim hoạt hình.', 7, 10, ['Câu mở đầu: nhân vật là ai, ở trong cuốn sách hoặc bộ phim nào?', 'Ngoại hình của nhân vật có gì đặc biệt?', 'Tính cách của nhân vật thể hiện qua hành động nào?', 'Em nhớ nhất việc làm nào của nhân vật?', 'Câu kết: vì sao em thích, em học được gì?'], 'Nhân vật em yêu thích nhất là Dế Mèn trong truyện “Dế Mèn phiêu lưu kí” của nhà văn Tô Hoài. Dế Mèn là một chàng dế thanh niên cường tráng với đôi càng mẫm bóng. Lúc đầu, Mèn khá kiêu căng và hay bắt nạt người yếu hơn. Trò đùa dại dột của Mèn đã khiến Dế Choắt phải chết oan. Từ đó, Mèn ân hận và quyết tâm thay đổi. Trên đường đi, Mèn đã bênh vực chị Nhà Trò trước bọn nhện hung dữ. Em nhớ mãi hình ảnh Mèn xòe cả hai càng ra để bảo vệ chị. Em thích Dế Mèn vì cậu biết nhận lỗi và dám làm việc nghĩa. Nhờ Mèn, em hiểu rằng ai cũng có thể trở nên tốt hơn.')
    ]
  };

  /* ============================== TIẾNG ANH ============================== */
  const TU_EN = ['ball', 'book', 'cake', 'cat', 'bag', 'hat', 'dog', 'duck', 'fish', 'milk', 'pen', 'red', 'girl', 'goat', 'hand', 'head'];
  const EN_CT = {
    2: [['I like the popcorn.', 'Is she flying a kite?', 'Let’s look at the sea.'], ['The pizza is yummy.', 'I can see a rainbow.', 'Is there a fox?'], ['Pass me the jam, please.', 'I can see a river.', 'They like the pasta.']],
    3: [['Hello. I’m Nam.', 'This is my friend, Lucy.', 'I have a red pencil.'], ['My name is Mai.', 'Is this our classroom?', 'I like swimming.'], ['These are my eyes.', 'It’s a blue school bag.', 'I play chess at break time.']],
    4: [['I get up at half past six.', 'I can ride a bike.', 'My favourite subject is music.'], ['I’m from Viet Nam.', 'My birthday is in May.', 'We have English on Mondays.'], ['Our school has a big playground.', 'She can play the piano.', 'I was at the beach last summer.']],
    5: [['I’m in Class 5A.', 'I live in that tall building.', 'I would like to be a teacher.'], ['My pen friend is from Japan.', 'I often read books in my free time.', 'The library is on the second floor.'], ['We went to the zoo last week.', 'I like playing football with my friends.', 'He is clever and friendly.']]
  };
  const EN_TIEU = (n) => [['Viết đúng yêu cầu của đề', 2], [n, 1, 'may'], ['Câu đúng ngữ pháp (I am, I like, I can…)', 1.5], ['Đúng chính tả, viết hoa đầu câu và tên riêng, có dấu chấm', 1.5]];
  const en = (de, min, max, goiy, mau) => ({ kind: 'viet', en: true, de, min, max, goiy, mau, tieu: EN_TIEU(max > min ? `Viết đủ từ ${min} đến ${max} câu` : `Viết đủ ${min} câu`) });
  const EN = {
    1: [
      en('Chọn 2 từ rồi viết 2 câu theo mẫu “I have a …”: ball, book, cup, pen.', 2, 2, ['I have a ...'], 'I have a ball. I have a pen.'),
      en('Chọn 2 từ rồi viết 2 câu theo mẫu “It’s a …”: cat, dog, duck, goat.', 2, 2, ['It’s a ...'], 'It’s a cat. It’s a goat.')
    ],
    2: [
      en('Chọn 2 từ rồi viết 2 câu theo mẫu “I can see a …”: river, rainbow, road, kite.', 2, 2, ['I can see a ...'], 'I can see a rainbow. I can see a river.'),
      en('Chọn 2 từ rồi viết 2 câu theo mẫu “I like the …”: pizza, pasta, popcorn, juice.', 2, 2, ['I like the ...'], 'I like the pizza. I like the juice.')
    ],
    3: [
      en('Viết 3 đến 4 câu Tiếng Anh giới thiệu bản thân em.', 3, 4, ['What’s your name? (My name is ...)', 'How old are you? (I’m ... years old.)', 'What’s your hobby? (It’s ... / I like ...)', 'What’s your school’s name?'], 'Hello. My name is Minh. I’m eight years old. I like swimming.'),
      en('Viết 3 đến 4 câu Tiếng Anh về đồ dùng học tập của em.', 3, 4, ['Do you have a pen? (I have a ...)', 'What colour is it? (It’s ...)', 'What colour are they? (They’re ...)'], 'I have a school bag. It’s blue. I have two pens. They’re black.'),
      en('Viết 3 đến 4 câu Tiếng Anh về bạn của em.', 3, 4, ['Who is your friend? (This is my friend, ...)', 'How old is he/she?', 'What do you do at break time?'], 'This is my friend, Lan. She’s eight years old. We play chess at break time.')
    ],
    4: [
      en('Viết 4 đến 5 câu Tiếng Anh về một ngày của em.', 4, 5, ['What time do you get up?', 'What time do you go to school?', 'What do you do after school?', 'What time do you go to bed?'], 'My name is Nam. I get up at half past six. I go to school at seven o’clock. After school, I play football. I go to bed at nine o’clock.'),
      en('Viết 4 đến 5 câu Tiếng Anh về trường và môn học em thích.', 4, 5, ['Where’s your school?', 'What does your school have?', 'What’s your favourite subject?', 'Why do you like it?'], 'My school is in the town. It has a big playground and a computer room. My favourite subject is art. I like art because I want to be a painter. I love my school.'),
      en('Viết 4 đến 5 câu Tiếng Anh về em: em đến từ đâu, sinh nhật khi nào, em biết làm gì.', 4, 5, ['Where are you from?', 'When’s your birthday?', 'What can you do?', 'What can’t you do?'], 'I’m Hoa. I’m from Viet Nam. My birthday is in June. I can swim and draw. I can’t play the guitar.')
    ],
    5: [
      en('Viết 5 đến 6 câu Tiếng Anh giới thiệu bản thân và nơi em ở.', 5, 6, ['What’s your name? What class are you in?', 'Where do you live?', 'What’s your address?', 'What do you like doing in your free time?', 'What would you like to be in the future?'], 'My name is Linh. I’m in Class 5B. I live in a small house in the countryside. In my free time, I like reading books. I often go for a walk with my mother. I’d like to be a doctor because I want to help people.'),
      en('Viết 5 đến 6 câu Tiếng Anh về một người bạn nước ngoài (có thể tưởng tượng).', 5, 6, ['What’s his/her name?', 'What nationality is he/she?', 'What’s he/she like?', 'What does he/she do in his/her free time?', 'Why do you like him/her?'], 'I have a new friend. Her name is Emma. She’s Australian. She’s helpful and clever. In her free time, she likes watering the flowers. I like her because she’s very friendly.'),
      en('Viết 5 đến 6 câu Tiếng Anh kể về một chuyến đi của trường em.', 5, 6, ['Where did you go?', 'When did you go?', 'How did you get there?', 'What did you do there?', 'Did you like the trip?'], 'Last month, my class went on a school trip. We went to Hoan Kiem Lake. We went there by bus. We walked around the lake and took some photos. We had lunch together. I liked the trip very much.')
    ]
  };

  /* ============================== RA ĐỀ ============================== */
  const MON = { toan: 'Toán', tv: 'Tiếng Việt', ta: 'Tiếng Anh' };
  const PHUT = { toan: [15, 20, 25, 30, 30], tv: [20, 30, 35, 40, 40], ta: [15, 15, 20, 20, 25] };
  const ct = (title, sents) => ({ kind: 'ct', de: 'Nghe Mít đọc từng câu rồi viết lại cho đúng.', title, sents, tieu: CT_TIEU });
  const enCt = (sents) => ({ kind: 'ct', en: true, de: 'Nghe rồi viết lại câu Tiếng Anh cho đúng.', title: '', sents, tieu: [['Viết đúng các câu đã nghe', 4, 'may']] });
  const make = (gr, subj) => {
    let tasks;
    if (subj === 'toan') tasks = shuffle(TOAN[gr]).slice(0, 3).map((f) => f());
    else if (subj === 'tv') tasks = gr === 1 ? [{ kind: 'chep', de: 'Nhìn và chép lại cho đúng.', title: '', sents: pick(CHEP1), tieu: [['Chép đúng, đủ câu', 3, 'may'], ['Chữ viết rõ ràng, thẳng hàng', 1]] }, { kind: 'tu', de: 'Nghe Mít đọc rồi viết lại từng từ.', sents: pick(TU1), tieu: [['Viết đúng các từ đã nghe', 4, 'may']] }, { ...pick(DOANS[1]), tieu: [['Viết đúng ý, thành câu', 1.5], ['Viết hoa đầu câu, có dấu chấm', 0.5]] }]
      : gr <= 3 ? [ct(...pick(CT[gr])), pick(DOANS[gr])] : [pick(DOANS[gr])];
    else tasks = gr === 1 ? [{ kind: 'tu', en: true, de: 'Nghe rồi viết lại từng từ Tiếng Anh.', sents: shuffle(TU_EN).slice(0, 4), tieu: [['Viết đúng các từ đã nghe', 4, 'may']] }, pick(EN[1])]
      : [enCt(pick(EN_CT[gr])), pick(EN[gr])];
    return { gr, subj, name: `Phần viết và tự luận · ${MON[subj]} ${gr}`, phut: PHUT[subj][gr - 1], tasks: JSON.parse(JSON.stringify(tasks)) };
  };

  /* ============================== CHẤM PHẦN CÓ ĐÁP ÁN ============================== */
  const nfc = (s) => String(s || '').normalize('NFC').replace(/[’‘`´]/g, '\'').replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
  const toks = (s) => nfc(s).match(/[^\s.,!?;:"()–-]+|[.,!?;:]/g) || [];
  /* Số bé viết: nhận "1 250", "1.250", "3,5"; bỏ tên đơn vị viết kèm */
  const numOf = (s) => { const m = nfc(s).match(/\d[\d .,]*/); if (!m) return []; const t = m[0].trim().replace(/[.,]$/, '').replace(/ /g, ''); const out = [Number(t.replace(',', '.'))]; if (/^\d{1,3}([.,]\d{3})+$/.test(t)) out.push(Number(t.replace(/[.,]/g, ''))); return out.filter((x) => !isNaN(x)); };
  const dapDung = (t, s) => numOf(s).some((x) => Math.abs(x - t.dap) < 1e-6);
  /* So chính tả theo từ (dãy con chung dài nhất): trả về từng từ của bài gốc kèm đúng/sai và số từ viết thừa */
  const soCT = (goc, bai) => {
    const a = toks(goc), b = toks(bai), n = a.length, m = b.length, D = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = a[i] === b[j] ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
    const out = []; let i = 0, j = 0, thua = 0, gap = 0, buf = 0;
    const xa = () => { thua += Math.max(0, gap - buf); gap = 0; buf = 0; };
    while (i < n || j < m) {
      if (i < n && j < m && a[i] === b[j]) { xa(); out.push({ w: a[i], ok: true }); i++; j++; }
      else if (j >= m || (i < n && D[i + 1][j] >= D[i][j + 1])) { out.push({ w: a[i], ok: false }); buf++; i++; }
      else { gap++; j++; }
    }
    xa();
    const sai = out.filter((x) => !x.ok).length;
    return { tu: out, sai, thua, loi: sai + thua, tong: n };
  };
  /* Đếm câu: kết thúc bằng . ! ? … hoặc xuống dòng */
  const cau = (s) => nfc(String(s || '').replace(/\n+/g, ' ¶ ')).split(/(?<=[.!?…]["”]?)\s+|¶/).map((x) => x.trim()).filter((x) => /[\p{L}\d]/u.test(x));
  const soiViet = (t, s) => {
    const c = cau(s), nhac = [];
    if (!c.length) return { n: 0, chu: 0, du: false, nhac: [] };
    const thuong = c.filter((x) => { const m = x.match(/\p{L}/u); return m && m[0] !== m[0].toUpperCase(); }).length;
    if (thuong) nhac.push(`${thuong} câu chưa viết hoa chữ đầu câu.`);
    if (!/[.!?…]["”']?$/.test(nfc(s))) nhac.push('Câu cuối chưa có dấu kết thúc câu.');
    if (c.length < t.min) nhac.push(`Mới có ${c.length} câu, đề cần ít nhất ${t.min} câu.`);
    if (t.max && c.length > t.max) nhac.push(`Có ${c.length} câu, nhiều hơn ${t.max} câu đề yêu cầu.`);
    if (t.en && /(^|[\s"])i(?=[\s'])/.test(nfc(s))) nhac.push('Từ “I” (tôi) luôn viết hoa.');
    const dau = c.map((x) => (toks(x)[0] || '').toLowerCase()); const lap = dau.find((w, k) => k > 1 && dau[k - 1] === w && dau[k - 2] === w);
    if (lap && !t.en) nhac.push(`Ba câu liền nhau cùng mở đầu bằng “${lap}”. Em thử đổi cách mở đầu một câu nhé.`);
    return { n: c.length, chu: toks(s).filter((w) => /[\p{L}\d]/u.test(w)).length, du: c.length >= t.min && (!t.max || c.length <= t.max + 2), nhac };
  };
  const deCT = (t) => (t.kind === 'tu' ? t.sents : [t.sents.join(' ')]);
  /* Điểm máy chấm (0..điểm tối đa của tiêu chí 'may'). bai: chuỗi, hoặc mảng chuỗi với kind 'tu' */
  const mayCham = (t, bai, dap) => {
    const d = (t.tieu.find((x) => x[2] === 'may') || [0, 0])[1];
    if (t.kind === 'toan') return dapDung(t, dap) ? d : 0;
    if (t.kind === 'viet') return soiViet(t, bai).du ? d : 0;
    if (t.kind === 'tu') return d * t.sents.filter((w, i) => nfc((bai || [])[i]).toLowerCase() === nfc(w).toLowerCase()).length / t.sents.length;
    /* Mỗi lỗi trừ 0,25 (Tiếng Anh 0,5); bỏ sót hoặc sai quá một phần tư bài thì không được hơn tỉ lệ từ viết đúng */
    const r = soCT(deCT(t)[0], bai), tru = d - 0.25 * r.loi * (t.en ? 2 : 1), tile = d * (r.tong - r.sai) / r.tong;
    return Math.max(0, r.loi > r.tong / 4 ? Math.min(tru, tile) : tru);
  };

  /* Câu cần thu giọng */
  const lines = () => {
    const out = [], v = (t) => out.push({ t }), e = (t) => out.push({ t, en: true });
    Object.values(CT).flat().forEach(([ti, s]) => { v(ti); s.forEach(v); }); TU1.flat().forEach(v); CHEP1.flat().forEach(v);
    Object.values(DOANS).flat().forEach((d) => v(d.de)); Object.values(EN_CT).flat(2).forEach(e);
    Object.values(EN).flat().forEach((d) => e(d.mau));
    TU_EN.forEach(e);
    /* Đề Toán có số thay đổi: thu theo mảnh chữ, số ghép từ bộ số đã có */
    Object.values(TOAN).flat().forEach((f) => { for (let k = 0; k < 40; k++) out.push({ t: f().de, ghep: true }); });
    return out;
  };
  g.TULUAN = { make, lines, dapDung, soCT, soiViet, mayCham, deCT, nfc, toks, TOAN, DOANS, EN, EN_CT, CT, TU1, CHEP1 };
})(window);
