/* Bài giảng video: chỉ nhúng trình phát YouTube (youtube-nocookie), không lưu tệp video.
   Video của Khan Academy bản tiếng Việt, giấy phép CC BY-NC-SA (phi thương mại, không quảng cáo).
   Thêm video: chỉ thêm khi đã mở xem đúng nội dung, tiếng Việt, cho phép nhúng. moc = trang bài học trên vi.khanacademy.org. */
(function (g) {
  const TRU = 'Trong video, bạn lấy 1 chục ở số trên nên số chục ở trên bớt đi 1. Ở lớp em nhớ 1 rồi trừ thêm 1 ở hàng chục. Hai cách ra cùng kết quả.';
  const TRU5 = 'Trong video, khi không trừ được, bạn lấy 1 ở hàng liền trước của số trên. Ở lớp em nhớ 1 rồi trừ thêm 1 ở hàng liền trước. Hai cách ra cùng kết quả.';
  const DS = {
    a1: [
      { id: '-7h0ijAcYjA', ten: 'Đếm các chú sóc', giay: 56 },
      { id: 'cMJRiOl7WJ8', ten: 'Đếm theo thứ tự', giay: 81 }],
    a2: [
      { id: 'Fxj_h4UhjcI', ten: 'So sánh số ngựa', giay: 102 }],
    a3: [
      { id: 'o6a8BOy8zLI', ten: 'So sánh các số trong phạm vi 10', giay: 158 }],
    a4: [
      { id: '-jT54R8z9K0', ten: 'Thêm mấy để được 5', giay: 165 },
      { id: 'SxYxCaXNf1U', ten: 'Thêm mấy để được 10', giay: 110 }],
    a5: [
      { id: 'vkVsOZzTTTE', ten: 'Ghép hình', giay: 142 }],
    a6: [
      { id: 'YRoYQ0sdhzQ', ten: 'Phép cộng là gì', giay: 87 },
      { id: 'FFL5XcxJuSk', ten: 'Bài toán cộng: bông hoa, hạt dẻ', giay: 101 }],
    a7: [
      { id: 'Zmp10R-DDWU', ten: 'Phép trừ là gì', giay: 197 },
      { id: 'Pxr_wQQG-is', ten: 'Bài toán trừ: đàn cá mập', giay: 62 }],
    a8: [
      { id: 'yGUxf0a4iUY', ten: 'Cộng và trừ trong phạm vi 10', giay: 149 },
      { id: 'XayPKOLfRDQ', ten: 'Phép cộng bằng 10', giay: 119 }],
    a10: [
      { id: 'HiYMVMDW1FA', ten: 'Trước, sau, bên cạnh, ở trên', giay: 49 }],
    c4: [
      { id: 'pCZ5YX3szLE', ten: 'Phép nhân là cộng các nhóm bằng nhau', giay: 211 },
      { id: 'HGXLb25n5DI', ten: 'Phép nhân và phép chia liên quan thế nào', giay: 206 }],
    c5: [
      { id: 'ry1N5mEO3_E', ten: 'Bài toán 6 × 7: bãi đỗ xe', giay: 125 }],
    c7: [
      { id: 'JO6PzvfS0i8', ten: 'Tìm số còn thiếu trong phép nhân, phép chia', giay: 318 }],
    c8: [
      { id: 'b8hY5woDmmQ', ten: 'Bài toán một phần mấy', giay: 99 },
      { id: 'ofiicC1MEeg', ten: 'Chia thành các phần bằng nhau', giay: 108 }],
    c11: [
      { id: 'EeFfC0Mn9Fw', ten: 'Tính 32 × 3', giay: 32 },
      { id: 'E1mkxtOrf2I', ten: 'Gấp lên một số lần: bài toán tuổi', giay: 159 }],
    c12: [
      { id: 'JcINdla7Kzw', ten: 'Tính 96 : 4', giay: 161 },
      { id: 'q07AQ1cBLSU', ten: 'Phép chia có dư', giay: 232 }],
    c13: [
      { id: 'rETozOQrwME', ten: 'Bài toán hai bước: chạy bộ', giay: 211 },
      { id: 'M7GgV1KthA4', ten: 'Bài toán hai bước: nhà hát', giay: 85 }],
    c14: [
      { id: 'J_W2dZHLL0I', ten: 'Gam và ki-lô-gam', giay: 75 }],
    c15: [
      { id: 'l8VR-AIrcAM', ten: 'Tính 201 × 4', giay: 187 },
      { id: 'Kx2vhaYG6vk', ten: 'Tính 280 : 5', giay: 95 }],
    c16: [
      { id: 'hWzJz-OFxfU', ten: 'Thứ tự thực hiện phép tính', giay: 225 },
      { id: 'uCLOSDNEXKM', ten: 'Viết biểu thức cho bài toán viên bi', giay: 99 }],
    c17: [
      { id: 'enm8bwd3TrA', ten: '48 gấp 8 lần 6', giay: 112 }],
    f4: [
      { id: '1sti97nwjzw', ten: 'Biểu thức chứa một chữ', giay: 81 },
      { id: 'URDAHKA3viE', ten: 'Biểu thức chứa hai chữ', giay: 82 }],
    f6: [
      { id: 'lOXoNPhNSFc', ten: 'Góc nhọn, góc tù, góc bẹt', giay: 81 }],
    f7: [
      { id: 'l52Bk1Qw6sc', ten: 'Viết số có lớp triệu', giay: 249 }],
    f8: [
      { id: 'NO8sVaU59cw', ten: 'Làm tròn số đến hàng nghìn', giay: 78 }],
    f11: [
      { id: '0sEcqrRQNk4', ten: 'Đổi giờ, phút, giây', giay: 196 },
      { id: 'by3vouiRPbc', ten: 'Chọn đơn vị đo thời gian', giay: 124 }],
    f12: [
      { id: 'OHbfdLiR56o', ten: 'Tính 48 029 + 233 930', giay: 137 }],
    f13: [
      { id: 'kGF36_hiub4', ten: 'Tính chất giao hoán', giay: 78 },
      { id: 'NW69e-EodKU', ten: 'Tính chất kết hợp', giay: 127 }],
    f15: [
      { id: 'VAapPDhJsKs', ten: 'Đường thẳng vuông góc, song song', giay: 62 },
      { id: '-GjXkjvWXmw', ten: 'Vẽ đường thẳng vuông góc, song song', giay: 134 }],
    i2: [
      { id: 'raQXvO6FwTQ', ten: 'Quy đồng mẫu số 1/4 và 5/6', giay: 283 },
      { id: 'xbU6J_i2Hy0', ten: 'So sánh phân số khác mẫu số', giay: 171 }],
    i3: [
      { id: 'WEPGnxJlsWU', ten: 'Cộng hai phân số khác mẫu số', giay: 443 },
      { id: 'RsAMn3LC-4Y', ten: 'Trừ hai phân số khác mẫu số', giay: 300 }],
    i4: [
      { id: 'SciFvB224mg', ten: 'Tách hỗn số', giay: 304 },
      { id: 'KMFBdggT6Xo', ten: 'Đổi hỗn số thành phân số', giay: 197 }],
    i6: [
      { id: 'eHEiyJH_ZTg', ten: 'Hàng của số thập phân', giay: 190 },
      { id: 'mfn_S41jtic', ten: 'Viết phân số thành số thập phân', giay: 168 }],
    i7: [
      { id: '8b_NyDPRl0g', ten: 'So sánh 9,97 và 9,798', giay: 263 },
      { id: '8rRGOqdNZFE', ten: 'Làm tròn số thập phân', giay: 46 }],
    i9: [
      { id: '0XQnJVs_pqk', ten: 'Héc-ta', giay: 131 }],
    i10: [
      { id: 'K94zrIWzsRA', ten: 'Tính 9,087 + 15,31', giay: 115 },
      { id: '4MbHUjWr63c', ten: 'Tính 9,57 − 8,09', giay: 68, luuY: TRU5 }],
    i11: [
      { id: '9UQD7Y8gum0', ten: 'Nhân số thập phân', giay: 173 },
      { id: 'p6jgBn9c028', ten: 'Chia số thập phân cho số tự nhiên', giay: 123 },
      { id: '10MoZF8mJc4', ten: 'Nhân, chia với 10, 100, 1000', giay: 285 }],
    i12: [
      { id: 'ZR2UtthdxZM', ten: 'Diện tích hình tam giác', giay: 67 },
      { id: 'EczqpPiEekA', ten: 'Diện tích hình thang', giay: 409 }],
    i13: [
      { id: 'PHlUoy2MkZU', ten: 'Diện tích hình tròn', giay: 142 },
      { id: '9RHPMM2i2N4', ten: 'Tìm bán kính khi biết chu vi', giay: 240 }],
    m6: [
      { id: 'vIJ3fdUKF4o', ten: 'Tính 7 + 6', giay: 233 },
      { id: '_gbZKMmnJpY', ten: 'Tính 8 + 7 bằng khung 10 ô', giay: 160 }],
    m8: [
      { id: 'sDC73KGoGbo', ten: 'Tính 14 − 6', giay: 153 },
      { id: 'elEmrl3bm7o', ten: 'Tính 13 − 6 bằng khung 10 ô', giay: 56 }],
    m9: [
      { id: 'StJEpQpy6KY', ten: 'Bài toán ít hơn: trận bóng rổ', giay: 131 }],
    m12: [
      { id: '1FRBp0AiTDU', ten: 'Tính 35 + 27', giay: 267 },
      { id: '44CeRgw2BCA', ten: 'Bài toán hàng rào cho hai chú ngựa', giay: 215 }],
    m13: [
      { id: '-g8sUp1W6tY', ten: 'Tính 35 − 8', giay: 210, luuY: TRU },
      { id: 'C2Ngx6O08GY', ten: 'Tính 83 − 25', giay: 203, luuY: TRU }],
    m16: [
      { id: 'Ua4hmgKxLHA', ten: 'Xem giờ trên đồng hồ kim', giay: 181 }]
  };
  /* Trang chương trên Khan: [lớp, mã khoá, chương, các bài] */
  const CHUONG = [
    [1, 'x8ed73bdd10257f08', 'cac-so-tu-0-den-10', 'a1 a2 a3 a4'], [1, 'x8ed73bdd10257f08', 'lam-quen-voi-mot-so-hinh-phang', 'a5'], [1, 'x8ed73bdd10257f08', 'phep-cong-phep-tru-trong-pham-vi-10', 'a6 a7 a8'], [1, 'x8ed73bdd10257f08', 'lam-quen-voi-mot-so-hinh-khoi', 'a10'],
    [2, 'x5f4a774274f84418', 'phep-cong-phep-tru-trong-pham-vi-20', 'm6 m8'], [2, 'x5f4a774274f84418', 'phep-cong-phep-tru-co-nho-trong-pham-vi-100', 'm9 m12 m13'], [2, 'x5f4a774274f84418', 'ngay-gio-gio-phut-ngay-thang', 'm16'],
    [3, 'x597e4925f5a59d3f', 'bang-nhan-bang-chia', 'c4 c5 c7 c8'], [3, 'x597e4925f5a59d3f', 'phep-nhan-phep-chia-trong-pham-vi-100', 'c11 c12 c13 c17'], [3, 'x597e4925f5a59d3f', 'mot-so-don-vi-do-do-dai-khoi-luong-dung-tich-nhiet-do', 'c14'], [3, 'x597e4925f5a59d3f', 'phep-nhan-phep-chia-trong-pham-vi-1-000', 'c15 c16'],
    [4, 'x2ffbd70d5a249b56', 'on-tap-va-bo-sung', 'f4'], [4, 'x2ffbd70d5a249b56', 'goc-va-don-vi-do-goc', 'f6'], [4, 'x2ffbd70d5a249b56', 'so-co-nhieu-chu-so', 'f8'], [4, 'x2ffbd70d5a249b56', 'mot-so-don-vi-do-dai-luong', 'f11'], [4, 'x2ffbd70d5a249b56', 'phep-cong-va-phep-tru', 'f12 f13'], [4, 'x2ffbd70d5a249b56', 'duong-thang-vuong-goc-duong-thang-song-song', 'f15'],
    [5, 'x1ed7d4a303590f8f', 'on-tap-va-bo-sung', 'f7 i2 i3 i4'], [5, 'x1ed7d4a303590f8f', 'so-thap-phan', 'i6 i7'], [5, 'x1ed7d4a303590f8f', 'mot-so-don-vi-do-dien-tich', 'i9'], [5, 'x1ed7d4a303590f8f', 'cac-phep-tinh-voi-so-thap-phan', 'i10 i11'], [5, 'x1ed7d4a303590f8f', 'mot-so-hinh-phang-chu-vi-va-dien-tich', 'i12 i13']];
  const co = (t) => Object.prototype.hasOwnProperty.call(DS, t);
  const moc = (t) => { const c = CHUONG.find((x) => x[3].split(' ').includes(t)); return c ? `https://vi.khanacademy.org/math/toan-lop-${c[0]}-viet-nam/${c[1]}:${c[2]}-toan-lop-${c[0]}-kntt` : ''; };
  const phut = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const src = (v) => `https://www.youtube-nocookie.com/embed/${v.id}?hl=vi&rel=0&playsinline=1&iv_load_policy=3`;
  /* Số câu của bài t chưa đúng ngay lần đầu trong lượt luyện Q (tính cả câu đang thử lại) */
  const soSai = (Q, t) => Q.items.reduce((n, q, i) => n + (q.topic === t && ((Q.first || [])[i] === 0 || (i === Q.i && Q.tried && !Q.answered)) ? 1 : 0), 0);

  let box = null, cu = null;
  const dong = () => { if (!box) return; box.remove(); box = null; g.removeEventListener('online', ve); g.removeEventListener('offline', ve); if (cu && cu.isConnected) cu.focus(); cu = null; };
  let tid = '', ten = '', k = 0;
  function ve() {
    if (!box) return;
    const ds = DS[tid], v = ds[k], mang = g.navigator.onLine !== false;
    box.innerHTML = `<div class="card bg-card" role="dialog" aria-modal="true" aria-label="Bài giảng: ${ten}">
      <div class="bg-top"><h2>${ten}</h2><button class="ghost small" data-bg="dong">✕ Đóng</button></div>
      ${mang ? `<div class="bg-khung"><iframe src="${src(v)}" title="${v.ten}" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`
        : '<div class="bg-khung bg-mat"><p><b>Máy đang mất mạng.</b><br>Video cần có mạng mới xem được. Em cứ làm bài tiếp, lát nữa xem sau nhé.</p></div>'}
      ${ds.length > 1 ? `<div class="bg-ds">${ds.map((x, i) => `<button class="ghost small${i === k ? ' on' : ''}" data-bg="${i}"${i === k ? ' aria-current="true"' : ''}>▶ ${x.ten} <small>${phut(x.giay)}</small></button>`).join('')}</div>` : `<p class="bg-ten"><b>${v.ten}</b> <small>${phut(v.giay)}</small></p>`}
      ${v.luuY ? `<p class="tip">${v.luuY}</p>` : ''}
      <p class="bg-nguon">Nguồn: <a href="${moc(tid)}" target="_blank" rel="noopener">Khan Academy</a>, giấy phép <a href="https://creativecommons.org/licenses/by-nc-sa/3.0/us/" target="_blank" rel="noopener">CC BY-NC-SA</a>. Toàn bộ nội dung của Khan Academy đều miễn phí tại <a href="https://www.khanacademy.org" target="_blank" rel="noopener">www.khanacademy.org</a>. Khan Academy không bảo trợ và không liên kết với Học cùng Mít.</p>
    </div>`;
  }
  const mo = (t, tenBai) => {
    if (!co(t)) return; dong(); cu = document.activeElement; tid = t; ten = String(tenBai).replace(/[&<>"]/g, ''); k = 0;
    box = document.createElement('div'); box.id = 'bai-giang'; box.className = 'overlay';
    box.addEventListener('click', (e) => { const b = e.target.closest('[data-bg]'); if (e.target === box || (b && b.dataset.bg === 'dong')) return dong(); if (b && +b.dataset.bg !== k) { k = +b.dataset.bg; ve(); } });
    document.body.appendChild(box); ve(); g.addEventListener('online', ve); g.addEventListener('offline', ve);
    box.querySelector('[data-bg=dong]').focus();
  };
  g.BAIGIANG = { DS, co, soSai, src, moc, mo, dong, dangMo: () => !!box };
})(window);
