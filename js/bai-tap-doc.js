/* Bài tập đọc lớp 1-2 (tự soạn, không chép SGK). Mức: cau (câu ngắn), doan (đoạn ngắn), bai (bài dài hơn), tho.
   Các đoạn đọc hiểu có sẵn (TV1.READINGS, TV.READINGS) được nối thêm ở js/tap-doc.js. */
(function (g) {
  g.BAI_TAP_DOC = {
    1: [
      { muc: 'cau', ten: 'Bé và bà', text: 'Bà có na. Bà cho bé quả na to.' },
      { muc: 'cau', ten: 'Con cò', text: 'Con cò đi ra bờ hồ. Cò mò cá.' },
      { muc: 'cau', ten: 'Mùa hè', text: 'Mùa hè, cả nhà về quê. Bé thả diều.' },
      { muc: 'cau', ten: 'Trời mưa', text: 'Trời mưa to. Bố che ô cho bé. Bé cầm tay bố.' },
      { muc: 'cau', ten: 'Vườn rau', text: 'Mẹ trồng rau cải. Bé tưới nước cho rau. Rau lên xanh tốt.' },
      { muc: 'cau', ten: 'Buổi sáng', text: 'Gà gáy vang xóm. Mặt trời lên cao. Bé dậy tập thể dục.' },
      { muc: 'bai', ten: 'Chú gà trống', text: 'Nhà em nuôi một chú gà trống. Chú có bộ lông màu đỏ tía và cái mào rất đẹp. Sáng nào chú cũng gáy vang để gọi mọi người thức dậy. Em hay rắc thóc cho chú ăn. Chú vừa ăn vừa gọi đàn gà con chạy tới.' },
      { muc: 'bai', ten: 'Cây bàng ở sân trường', text: 'Giữa sân trường em có một cây bàng to. Mùa hè, lá bàng xanh mát che kín cả một góc sân. Giờ ra chơi, chúng em ngồi dưới gốc cây đọc truyện, chơi ô ăn quan. Mùa đông, lá bàng chuyển sang màu đỏ rồi rụng xuống. Em nhặt chiếc lá đẹp nhất ép vào trang vở.' },
      { muc: 'bai', ten: 'Thỏ con đi chợ', text: 'Mẹ nhờ thỏ con đi chợ mua cà rốt. Trên đường đi, thỏ gặp bác rùa đang xách một giỏ nặng. Thỏ xách giúp bác về tận nhà. Đến chợ thì cà rốt đã hết. Thỏ buồn lắm. Bác rùa biết chuyện, mang sang cho thỏ một túi cà rốt tươi. Mẹ khen thỏ con ngoan và tốt bụng.' },
      { muc: 'tho', ten: 'Mưa rơi', text: 'Mưa rơi tí tách\nTrên mái nhà em\nChồi non thức giấc\nMở mắt ra xem.\nMưa cho cây lá\nTắm mát sạch trơn\nMưa cho ruộng lúa\nXanh mượt xanh hơn.' }
    ],
    2: [
      { muc: 'bai', ten: 'Chiếc ô chung', thoai: true, text: 'Tan học, trời bỗng đổ mưa to. Lan mở ô định ra về thì thấy Minh đứng nép bên cửa lớp. Lan hỏi: “Cậu không mang ô à?” Minh lắc đầu: “Sáng nay trời nắng nên tớ quên mất.” Lan cười: “Vậy cậu đi chung với tớ nhé!” Hai bạn cùng che một chiếc ô nhỏ. Mưa làm ướt vai áo Lan, nhưng Lan thấy rất vui. Về đến cổng nhà, Minh nói: “Cảm ơn cậu. Mai tớ sẽ mang ô cho cả hai đứa mình!”' },
      { muc: 'bai', ten: 'Vì sao phải rửa tay?', text: 'Bàn tay chúng ta chạm vào rất nhiều đồ vật mỗi ngày. Trên đồ vật có những con vi khuẩn nhỏ xíu, mắt thường không nhìn thấy được. Khi ta cầm thức ăn, vi khuẩn có thể theo tay vào miệng và làm ta đau bụng. Vì vậy, em cần rửa tay bằng xà phòng trước khi ăn và sau khi đi vệ sinh. Em nhớ rửa cả kẽ ngón tay, rồi lau tay bằng khăn sạch.' },
      { muc: 'bai', ten: 'Buổi sáng ở làng chài', text: 'Mặt trời vừa nhô lên khỏi mặt biển, cả làng chài đã thức dậy. Những chiếc thuyền nối đuôi nhau cập bến. Trên thuyền đầy ắp cá tôm còn tươi rói. Các bác ngư dân da rám nắng, vừa gỡ lưới vừa cười nói vui vẻ. Các cô, các bác đứng chờ trên bờ, tay cầm sẵn thúng và rổ. Lũ trẻ chạy theo sóng, nhặt những vỏ ốc nhiều màu. Gió biển thổi vào mát rượi.' },
      { muc: 'tho', ten: 'Quyển vở mới', text: 'Quyển vở mới thơm tho\nEm mở ra tập viết\nNét chữ tròn và to\nTheo tay em mải miết.\nChữ a đi trước nhé\nChữ b bước theo sau\nCả hàng cùng khe khẽ\nNắm tay đứng bên nhau.\nCô khen vở em đẹp\nMẹ cười, mắt long lanh\nEm cất vở ngay ngắn\nMai lại viết chữ xanh.' }
    ]
  };
})(window);
