/* Bài giảng video: chỉ nhúng trình phát YouTube (youtube-nocookie), không lưu tệp video.
   Video của Khan Academy bản tiếng Việt, giấy phép CC BY-NC-SA (phi thương mại, không quảng cáo).
   Thêm video: chỉ thêm khi đã mở xem đúng nội dung, tiếng Việt, cho phép nhúng. moc = trang bài học trên vi.khanacademy.org. */
(function (g) {
  const K = 'https://vi.khanacademy.org/math/toan-lop-2-viet-nam/x5f4a774274f84418:';
  const TRU = 'Trong video, bạn lấy 1 chục ở số trên nên số chục ở trên bớt đi 1. Ở lớp em nhớ 1 rồi trừ thêm 1 ở hàng chục. Hai cách ra cùng kết quả.';
  const DS = {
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
  const CHUONG = { m6: 'phep-cong-phep-tru-trong-pham-vi-20', m8: 'phep-cong-phep-tru-trong-pham-vi-20', m9: 'phep-cong-phep-tru-co-nho-trong-pham-vi-100', m12: 'phep-cong-phep-tru-co-nho-trong-pham-vi-100', m13: 'phep-cong-phep-tru-co-nho-trong-pham-vi-100', m16: 'ngay-gio-gio-phut-ngay-thang' };
  const co = (t) => Object.prototype.hasOwnProperty.call(DS, t);
  const moc = (t) => `${K}${CHUONG[t]}-toan-lop-2-kntt`;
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
  g.BAIGIANG = { DS, co, soSai, src, mo, dong, dangMo: () => !!box };
})(window);
