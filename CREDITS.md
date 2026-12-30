# Nguồn hình ảnh, âm thanh, phông chữ

- **Hình minh hoạ** trong thư mục `img/e/`: bộ [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) của Microsoft, kiểu Flat, giấy phép MIT (xem `img/LICENSE-fluentui-emoji.txt`). Hình được lưu nguyên bản, không chỉnh sửa. Riêng desk, gate, jam, mop, top, yogurt, table, blanket, eraser, pencilcase, cờ các nước flag*.svg, banhchung, glue, sharpener (.svg, môn Tiếng Anh) do dự án tự vẽ.
- **Tiếng Anh lớp 1–5**: chủ đề theo SGK Tiếng Anh 1–5 (Global Success); câu hỏi tự soạn, không dùng tranh hay âm thanh của sách. Giọng đọc tiếng Anh là giọng có sẵn trên máy người dùng (Web Speech API).
- **Âm thanh**: tự tạo bằng Web Audio ngay trong trình duyệt (`js/am.js`), không dùng tệp âm thanh của bên thứ ba.
- **Giọng đọc thu sẵn** trong `audio/v/`: tạo bằng [VieNeu-TTS v3 Turbo](https://github.com/pnnbao97/VieNeu-TTS) của tác giả Phạm Nguyễn Ngọc Bảo (mã nguồn và mô hình giấy phép Apache 2.0), giọng có sẵn “Quỳnh Anh”. Công cụ tạo: `tools/xuat-cau-doc.js` và `tools/tao_giong_doc.py`.
- **Giọng đọc dự phòng** cho câu Toán có số ngẫu nhiên: giọng tiếng Việt có sẵn trên máy người dùng (Web Speech API). Trang không gửi câu hỏi đi đâu.
- **Phông chữ**: Andika (SIL, OFL), Lexend và Nunito (OFL), tải từ Google Fonts.
- **Nhân vật Mít** (quả mít) và các hình Toán (tia số, đồng hồ, lịch, cân, hình học): tự vẽ bằng SVG cho dự án này.

## three.js (sân trường 3D)
- Thư viện three.js r160, giấy phép MIT (© 2010-2023 three.js authors). Tệp js/vendor/three.min.js, giấy phép ở js/vendor/three-LICENSE.txt.
- Mô hình sân trường, nhà, cây, cờ trong js/san-truong.js do dự án tự dựng bằng khối hình học, không dùng mô hình của nơi khác.

## Ảnh minh hoạ AI (img/ai, img/app)
Nền sân trường, nhân vật Mít, bìa môn, ảnh chia sẻ và biểu tượng app do anh Huỳnh Anh Thuận tạo bằng Google Gemini (Antigravity) tháng 12/2026, nén WebP. Thuộc dự án Học cùng Mít.
Từ 2026-12-10: 336 hình từ vựng (img/e/*.webp), 16 ảnh đại diện (img/ai/av), 40 nhãn dán (img/ai/nhan), Mít nhỏ, sân trường 2D và mặt tiền, bầu trời sân 3D cũng do anh Thuận tạo bằng Gemini (Antigravity). 28 hình SVG còn lại trong img/e (vòng màu, mũi tên, cờ, abc/123...) vẫn là Fluent Emoji (MIT) hoặc tự vẽ.
- Giọng Anh-Anh môn Tiếng Anh (audio/en/): Kokoro-82M, giọng bf_emma, giấy phép Apache 2.0 (https://huggingface.co/hexgrad/Kokoro-82M), chạy bằng kokoro-onnx (MIT).

## Bài giảng video (js/bai-giang.js)
Video của [Khan Academy](https://www.khanacademy.org) bản tiếng Việt (kênh YouTube Khan Academy Vietnam), dùng cho Toán lớp 1–5, giấy phép CC BY-NC-SA, nhúng qua trình phát youtube-nocookie, không lưu bản sao. Toàn bộ nội dung của Khan Academy đều miễn phí tại www.khanacademy.org. Khan Academy không bảo trợ và không liên kết với dự án này. Điều kiện: phi thương mại, không quảng cáo, luôn ghi nguồn.

## Nghe giọng đọc (js/tap-doc.js, js/nghe-worker.js, audio/nghe/)
Nhận dạng tiếng Việt chạy ngay trên máy người dùng bằng [tinyasr](https://github.com/dkaraush/tinyasr), bản 29/12/2026, mã và mô hình tiếng Việt giấy phép Apache 2.0 (audio/nghe/v1/LICENSE-tinyasr.txt); mô hình được cắt đôi để vừa giới hạn 25 MiB mỗi tệp của Cloudflare, nội dung giữ nguyên. Phát hiện tiếng nói: Silero VAD (MIT). Đoạn lấy âm thanh từ micro phỏng theo trang demo của tinyasr. Giọng của bé không gửi đi và không lưu lại. Bài đọc tự soạn.
