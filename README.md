# Học cùng Mít

Webapp miễn phí giúp học sinh lớp 2 luyện tập và ôn thi **Toán** và **Tiếng Việt học kì 1**, bám theo mục lục SGK Toán 2 và Tiếng Việt 2 tập một (bộ *Kết nối tri thức với cuộc sống*).

## Có gì bên trong
- **Nhiều bạn học trên một máy**: mỗi bé một hồ sơ (tên + con vật), tiến độ, sao và "múi mít" riêng.
- **Luyện theo bài**: 17 chủ đề Toán, 12 chủ đề Tiếng Việt. Mỗi lượt 10 câu từ dễ đến khó, phản hồi ngay kèm lời giải thích.
- **Câu hỏi sinh tự động**: số liệu Toán đổi mỗi lần, nên không bao giờ hết đề.
- **Đề ôn giữa kì và cuối kì 1** cho từng môn, chấm thang 10, xem lại câu sai.
- **Phiếu bài tập in được** (có đáp án ở trang cuối) cho ba mẹ.
- **Góc phụ huynh**: tỉ lệ đúng theo từng bài, gợi ý bài cần ôn, nhắc nghỉ mắt, đọc to câu hỏi, chuyển tiến độ sang máy khác.
- **Đăng nhập Gmail của ba mẹ (không bắt buộc)**: tiến độ các bé đồng bộ giữa nhiều máy. Chưa đăng nhập thì mọi dữ liệu chỉ nằm trong trình duyệt.
- Không quảng cáo. Ba mẹ xoá được dữ liệu trên máy chủ bất cứ lúc nào.

Bài đọc hiểu là văn bản tự soạn theo chủ điểm của sách, không chép nguyên văn SGK.

## Cấu trúc
- `index.html`, `app.css`: giao diện
- `js/toan.js`: ngân hàng sinh đề Toán
- `js/tiengviet.js`: ngân hàng sinh đề Tiếng Việt
- `js/app.js`: màn hình, tiến độ, chấm điểm
- `js/cloud.js`, `js/config.js`: đăng nhập Google qua Supabase, đồng bộ tiến độ
- `supabase/hoc-cung-mit.sql`: tạo bảng `hcm_tien_do` và quyền Row Level Security (chạy một lần trong Supabase SQL Editor)

Trang tĩnh, không cần build. Đăng bằng Cloudflare Pages (thư mục gốc, không có lệnh build).

## Bật đăng nhập trên tên miền mới
1. Supabase > SQL Editor: chạy `supabase/hoc-cung-mit.sql`.
2. Supabase > Authentication > URL Configuration > Redirect URLs: thêm `https://<tên-miền>/**`.
3. Google đã bật sẵn làm nhà cung cấp đăng nhập (dùng chung với Mít Hướng Nghiệp).

## Cài như ứng dụng (PWA)
- `manifest.webmanifest`, `img/app/`: tên, biểu tượng khi cài lên iPhone, iPad, Android, máy tính.
- `sw.js`: lưu sẵn mã nguồn và hình để học khi mất mạng; giọng đọc được lưu dần khi bé nghe. Đăng nhập, đồng bộ luôn đi thẳng lên mạng.
- `js/pwa.js`: đăng ký `sw.js`, nút "Cài đặt" (Chrome, Edge, Android) và hướng dẫn "Thêm vào MH chính" cho iPhone, iPad.
- Sau khi thêm hoặc sửa tệp trong `js/`, `img/`, chạy `node tools/cap-nhat-sw.js` để cập nhật danh sách lưu sẵn (`node tests/kiem-tra.js` sẽ báo nếu quên).

## Thử thách của Mít (bài nâng cao Toán, Tiếng Việt, Tiếng Anh)
- `js/thu-thach.js`: 87 dạng bài nâng cao cho lớp 1-5 (5 dạng có hình: đếm tam giác, cân thăng bằng, đếm hình vuông, đếm hình chữ nhật, diện tích phần tô màu), trong phạm vi học kì 1 (Mức 3 Thông tư 27/2020, không dạy trước).
- Mỗi dạng mở khi bé đạt 2 sao ở bài liên quan (`req`), hoặc ba mẹ bấm "Mở hết thử thách". Mỗi lượt 8 câu, có 3 bậc gợi ý, lời nhắc theo lỗi hay gặp.
- Không tính múi mít, không lên bảng xếp hạng; bé nhận cúp đồng, bạc, vàng theo số sao (lưu ở `profile.cups`).
- Mỗi dạng có hàm `verify` tự giải lại; `node tests/kiem-tra.js` sinh 175 500 câu để kiểm tra.
- `js/thu-thach-tv.js`: 45 dạng Tiếng Việt nâng cao (mã y1a-y5j): chính tả khó, thành ngữ, tục ngữ, từ đồng nghĩa, trái nghĩa, nghĩa gốc/chuyển, kết từ, biện pháp so sánh, nhân hoá và bài đọc tự viết với câu hỏi suy luận. Kho chữ tự soạn, cần giáo viên duyệt (danh sách duyệt ở thư mục dự án `nghien-cuu/duyet-thu-thach-tieng-viet.md`).
- `js/thu-thach-ta.js`: 27 dạng Tiếng Anh nâng cao (mã z1a-z5f), chỉ dùng từ và mẫu câu Unit học kì 1; nạp sau `tienganh1-5.js`.
- Đề theo mức độ (`matrix: true` trong `GRADES[].exams`, mã `mt-*`): 50% mức 1, 30% mức 2, 20% mức 3 lấy từ thử thách; câu mức 3 không tính vào cây mít.
- Phần viết và tự luận (`js/tu-luan.js`, `V.tuluan` trong `app.js`): bài giải Toán, chính tả, đoạn văn, bài văn, viết câu Tiếng Anh. Máy chấm đáp số, chính tả, số câu; tiêu chí khác ba mẹ chọn mức theo bài mẫu. Điểm riêng ở `profile.tl`; bài viết dở chỉ nằm trong `localStorage` (`hcm-tl-*`), không đồng bộ. In được phiếu có dòng kẻ.
- Giọng cho thử thách và tự luận: `node tools/xuat-cau-thu-thach.js <thư mục>` xuất câu còn thiếu, rồi chạy `tao_giong_doc.py`, `tao_giong_anh.py`. Thu xong PHẢI chạy `node tools/gop-giong.js` để gộp tệp lẻ vào gói `audio/v/goi`, `audio/en/goi` (Cloudflare Pages giới hạn 20.000 tệp; ứng dụng chỉ đọc từ gói).
- Bài cúp của Mít: 10 câu mức 3 trộn mọi dạng thử thách của một môn; mở khi đạt từ 2 sao ở một nửa số dạng. Lưu ở `profile.cups['cup-<môn>-<lớp>']`.

## Cây mít: học tinh thông và ôn giãn cách (Toán lớp 1-5, áp dụng cho mọi bài luyện)
- `js/cay-mit.js`: mỗi bài có 5 bậc Hạt → Nảy mầm → Mầm (1 sao) → Ra hoa (2 sao, mở thử thách) → Chín quả (3 sao). Lưu trong `profile.stats[id]`: `lv`, `lvAt`, `due`, `gap`, `peak`; `best` (sao) luôn theo bậc. Hồ sơ cũ tự đổi, giữ nguyên số sao.
- Luyện một bài: đúng hết ngay từ lần đầu (gợi ý bậc 1 không tính) → Ra hoa; sai đúng 1 câu thì có **câu gỡ**; 70-99% → Mầm; dưới 70% thì tụt về Mầm, dưới 50% tụt khỏi Mầm. Số câu mỗi lượt theo lớp: 5, 6, 7, 8, 8; lượt từ 6 câu trộn 1-2 câu bài cũ.
- Chín quả chỉ đạt khi ôn (Ôn cùng Mít, trộn chủ đề, đề ôn) đúng cả 2 câu, cách ngày đạt Ra hoa ít nhất 1 ngày. Lịch ôn: Mầm 2 ngày; Ra hoa 1 → 3 ngày; Chín quả 7 → 14 → 30 → 60 ngày. Ôn sai cả 2 câu thì xuống một bậc, Mầm là sàn.
- **Ôn cùng Mít** (trang chủ): tối đa 3 bài đến hạn × 2 câu. **Kiểm tra đầu vào** (trang Toán, khi chưa học bài nào): mỗi bài 1 câu.
- Gợi ý 3 bậc cho Toán thường: bậc 1 `js/goi-y-toan.js`, bậc 2 làm mẫu che kết quả (đúng có trợ giúp), bậc 3 lời giải (tính chưa đúng, thêm câu tương tự). Lời nhắc lỗi câu điền số: `CAYMIT.loiSai`. Danh sách duyệt: thư mục dự án `hoc-cung-mit-nghien-cuu/duyet/duyet-cay-mit.md`.
- Bài cúp: 5 dạng × 2 câu, chấm từng dạng. Bảng vàng tuần xếp theo **điểm chăm** (phút học + 10 × bài lên bậc), cột `mit_tuan` giữ tên cũ.
- Góc phụ huynh và email tuần: phút học, số bài lên Ra hoa (mục tiêu khoảng 2/tuần), bài đến hạn ôn (`profile.wk`).

## Trang quản trị
- `quan-tri.html` + `js/quan-tri.js`: mở `https://<tên-miền>/quan-tri.html`, đăng nhập bằng Gmail quản trị. Xem số gia đình, số bé theo lớp, lượt học 14 ngày, gỡ bé khỏi bảng xếp hạng. Không hiện email hay dữ liệu riêng của từng gia đình.
- Cài một lần: mở trang, đăng nhập Gmail; trang tự ghép `supabase/quan-tri.sql` + `supabase/email-nhac-bai.sql`, điền sẵn Gmail đang đăng nhập. Bấm Sao chép lệnh cài đặt → Mở Supabase → dán → Run. Thêm admin khác: `insert into public.hcm_admin (email) values ('...');`

## Email chào mừng và nhắc bài hằng tuần
- `supabase/email-nhac-bai.sql`: gửi qua Mailtrap Email API bằng pg_net (chào mừng, nhắc tuần, gửi thử: luồng Transactional; thông báo tự soạn: luồng Bulk). Lịch pg_cron `hcm-nhac-tuan` (tối CN 19:00–21:00 giờ VN, gửi bù T2, T3, 1 email/2 phút) và `hcm-hang-doi` (8:00–22:00, 5 email/5 phút). Mọi email ghi vào `hcm_email_nhat_ky`; hàm `hcm_gui` từ chối khi chạm giới hạn ngày/tháng (mặc định 140/3800, dưới mức miễn phí 150/4.000); hàng đợi luôn chừa 20 email/ngày cho email tự động. Link tắt trong email đặt `tu_choi` = không nhận email nào nữa.
- Email chào mừng: gửi một lần khi tài khoản lưu tiến độ lần đầu (trigger trên `hcm_tien_do`), có link mời bật nhắc.
- Nhắc tuần: chỉ gửi khi ba mẹ tự bật (Góc phụ huynh hoặc link trong email); có link tắt một chạm `nhac-bai.html?t=<mã>&bat=0`; nghỉ học hơn 5 tuần hoặc chưa học sau 4 lần nhắc thì tự thôi gửi.
- Khóa API Mailtrap, người gửi, giới hạn ngày/tháng đặt ở trang quản trị (bảng `hcm_cau_hinh`, người dùng thường không đọc được). Trang quản trị có bộ soạn email theo khối (js/soan-email.js, kiểu Beehiiv: tiêu đề, đoạn văn có đậm/nghiêng/link, ảnh img/email/*.jpg hoặc link, nút, danh sách, hộp ghi chú, đường kẻ; dòng xem trước; xem trước máy tính/điện thoại; nháp lưu localStorage; thân gửi dạng '<!--html-->'). HTML gửi đi đổi ký tự tiếng Việt thành mã số &#...; (hcm_ascii) để không lỗi dấu; phông Be Vietnam Pro, dự phòng Arial. Chọn nhóm (tất cả, đã bật nhắc, 14 ngày chưa học, theo lớp), mẫu có sẵn, xem trước, gửi thử, gửi theo hàng đợi, dừng đợt, nhật ký 8 email gần nhất.
