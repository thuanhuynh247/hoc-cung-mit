# Học cùng Mít

Webapp miễn phí giúp học sinh lớp 2 luyện tập và ôn thi **Toán** và **Tiếng Việt học kì 1**, bám theo mục lục SGK Toán 2 và Tiếng Việt 2 tập một (bộ *Kết nối tri thức với cuộc sống*).

## Có gì bên trong
- **Nhiều bạn học trên một máy**: mỗi bé một hồ sơ (tên + con vật), tiến độ, sao và "múi mít" riêng.
- **Luyện theo bài**: 17 chủ đề Toán, 12 chủ đề Tiếng Việt. Mỗi lượt 10 câu từ dễ đến khó, phản hồi ngay kèm lời giải thích.
- **Câu hỏi sinh tự động**: số liệu Toán đổi mỗi lần, nên không bao giờ hết đề.
- **Đề ôn giữa kì và cuối kì 1** cho từng môn, chấm thang 10, xem lại câu sai.
- **Phiếu bài tập in được** (có đáp án ở trang cuối) cho ba mẹ.
- **Góc phụ huynh**: tỉ lệ đúng theo từng bài, gợi ý bài cần ôn, nhắc nghỉ mắt, đọc to câu hỏi, chuyển tiến độ sang máy khác.
- Không quảng cáo, không đăng nhập, không gửi dữ liệu của trẻ đi đâu (lưu trong trình duyệt).

Bài đọc hiểu là văn bản tự soạn theo chủ điểm của sách, không chép nguyên văn SGK.

## Cấu trúc
- `index.html`, `app.css`: giao diện
- `js/toan.js`: ngân hàng sinh đề Toán
- `js/tiengviet.js`: ngân hàng sinh đề Tiếng Việt
- `js/app.js`: màn hình, tiến độ, chấm điểm

Trang tĩnh, không cần build. Đăng bằng Cloudflare Pages (thư mục gốc, không có lệnh build).
