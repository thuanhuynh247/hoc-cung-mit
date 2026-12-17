/* Cây mít: cấp độ thành thạo của từng bài (kỹ năng) và lịch ôn giãn dần.
   Theo báo cáo "Học Toán kiểu Khan lớp 1 đến 5" (phương pháp học tinh thông, tự thiết kế, không chép Khan Academy).
   Mỗi bài lưu trong profile.stats[id]: lv (0-4), lvAt (ms, lúc đạt bậc), due (ngày ôn kế 'YYYY-MM-DD'), gap (khoảng ôn, ngày), peak (bậc cao nhất từng đạt).
   best (0-3 sao) luôn = sao của bậc hiện tại, để mọi chỗ cũ dùng sao vẫn chạy.
   0 Hạt (chưa học) · 1 Nảy mầm (đã thử) · 2 Mầm (1 sao, làm quen) · 3 Ra hoa (2 sao, thành thạo) · 4 Chín quả (3 sao, tinh thông) */
(function () {
  'use strict';
  const LV = [
    { ten: 'Hạt', y: 'chưa học', ic: '🌰' },
    { ten: 'Nảy mầm', y: 'đã thử', ic: '🌱' },
    { ten: 'Mầm', y: 'làm quen', ic: '🌿' },
    { ten: 'Ra hoa', y: 'thành thạo', ic: '🌼' },
    { ten: 'Chín quả', y: 'tinh thông', ic: '🍈' }
  ];
  const GAP4 = [7, 14, 30, 60];
  const DAY = 86400000;
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const plus = (now, n) => { const d = new Date(now); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return ymd(d); };
  /* số ngày lịch đã qua kể từ mốc t (0 = cùng ngày) */
  const daysSince = (t, now) => { if (!t) return 99; const a = new Date(t), b = new Date(now); a.setHours(12, 0, 0, 0); b.setHours(12, 0, 0, 0); return Math.round((b - a) / DAY); };
  const starsOf = (lv) => Math.max(0, (lv || 0) - 1);
  const sched = (s, gap, now) => { s.gap = gap; s.due = gap ? plus(now, gap) : null; };

  const setLv = (s, lv, now) => {
    s.lv = lv; s.lvAt = now; s.peak = Math.max(s.peak || 0, lv); s.best = starsOf(lv);
    sched(s, lv === 2 ? 2 : lv === 3 ? 1 : lv === 4 ? GAP4[0] : 0, now);
  };

  /* Hồ sơ cũ chỉ có sao: đổi sang bậc, giữ nguyên số sao để bé không bị tụt */
  const migrate = (s, now) => {
    if (!s || s.lv !== undefined) return s;
    const b = s.best || 0, lv = b >= 3 ? 4 : b === 2 ? 3 : b === 1 ? 2 : (s.runs || s.n) ? 1 : 0;
    s.lv = lv; s.peak = lv; s.best = starsOf(lv); s.lvAt = now - DAY;
    sched(s, lv === 4 ? 3 : lv === 3 ? 1 : lv === 2 ? 2 : 0, now);
    return s;
  };

  /* Một lượt luyện riêng một bài. k = số câu đúng ngay (không thử lại, không xem lời giải), h = số câu đúng nhờ gợi ý bậc 2, n = số câu.
     perfect = đúng hết (hoặc sai đúng 1 câu rồi làm đúng câu gỡ). Trả về bậc cũ và mới. */
  const practice = (s, k, h, n, perfect, now) => {
    const from = s.lv || 0, g = n ? (k + h) / n : 0;
    let to;
    if (perfect) to = Math.max(from, 3);
    else if (g >= 0.7) to = from <= 1 ? 2 : from;
    else if (from >= 3) to = 2;
    else if (from === 2) to = g < 0.5 ? 1 : 2;
    else to = 1;
    if (to !== from) setLv(s, to, now);
    return { from, to };
  };

  /* Bài trộn, đề ôn, Ôn cùng Mít: r = số câu đúng ngay của bài này, n = số câu của bài này */
  const mixed = (s, r, n, now) => {
    const from = s.lv || 0;
    if (!n) return { from, to: from };
    let to = from;
    const all = r === n, none = r === 0;
    if (from <= 1) { if (all) to = 2; else if (from === 0) to = 1; }
    else if (from === 2) { if (all) sched(s, 3, now); else if (none && n >= 2) sched(s, 1, now); }
    else if (from === 3) {
      if (all && n >= 2 && daysSince(s.lvAt, now) >= 1) to = 4;
      else if (all) sched(s, 3, now);
      else if (none && n >= 2) to = 2;
      else sched(s, 1, now);
    } else if (from === 4) {
      if (all) sched(s, GAP4[Math.min(GAP4.length - 1, GAP4.indexOf(s.gap) + 1)] || GAP4[1], now);
      else if (none && n >= 2) to = 3;
      else sched(s, 3, now);
    }
    if (to !== from) setLv(s, to, now);
    return { from, to };
  };

  const isDue = (s, now) => !!(s && (s.lv || 0) >= 2 && s.due && s.due <= ymd(new Date(now)));
  /* Các bài đến hạn ôn, quá hạn lâu nhất trước */
  const dueList = (stats, ids, now) => ids.filter((id) => isDue(stats[id], now)).sort((a, b) => (stats[a].due < stats[b].due ? -1 : stats[a].due > stats[b].due ? 1 : 0));

  /* Số câu mỗi lượt luyện theo lớp (báo cáo: 5, 6, 7, 8, 8) */
  const PER_RUN = { 1: 5, 2: 6, 3: 7, 4: 8, 5: 8 };

  /* ---------- Lời nhắc lỗi chung cho câu Toán điền số (giai đoạn 4, soạn sẵn, có danh sách duyệt) ---------- */
  const nums = (t) => (String(t).replace(/(\d)\s(?=\d{3}\b)/g, '$1').match(/\d+(?:,\d+)?/g) || []).map((x) => +x.replace(',', '.'));
  const near = (a, b) => Math.abs(a - b) < 1e-9;
  const LOI = {
    cong: 'Em vừa làm phép cộng. Đọc lại đề xem cần cộng hay trừ, nhân hay chia nhé.',
    tru: 'Em vừa làm phép trừ. Đọc lại đề xem cần cộng hay trừ nhé.',
    nhan: 'Em vừa làm phép nhân. Đọc lại đề xem cần nhân hay chia, cộng hay trừ nhé.',
    chia: 'Em vừa làm phép chia. Đọc lại đề xem cần chia hay nhân nhé.',
    nguoc: 'Các chữ số đúng rồi nhưng bị viết ngược thứ tự. Em viết lại từ hàng lớn đến hàng bé nhé.',
    phay: 'Các chữ số đúng nhưng dấu phẩy đặt sai chỗ. Em đếm lại số chữ số ở phần thập phân nhé.',
    khong: 'Kết quả bị thừa hoặc thiếu chữ số 0 (lệch 10, 100 hoặc 1 000 lần). Em kiểm tra lại cách đổi đơn vị hoặc nhân, chia với 10, 100 nhé.',
    nho10: 'Kết quả lệch đúng 10. Em xem lại phần nhớ (hoặc mượn) sang hàng chục nhé.',
    nho100: 'Kết quả lệch đúng 100. Em xem lại phần nhớ (hoặc mượn) sang hàng trăm nhé.',
    lech1: 'Chỉ lệch 1 thôi, gần đúng rồi. Em đếm hoặc tính lại thật cẩn thận nhé.'
  };
  const loiSai = (q, given) => {
    if (!q || q.kind !== 'num' || given === undefined || given === null || given === '') return null;
    const g = +String(given).replace(/\s/g, '').replace(',', '.'), a = +q.answer;
    if (!Number.isFinite(g) || !Number.isFinite(a) || near(g, a)) return null;
    const xs = nums(q.q).slice(0, 6);
    for (let i = 0; i < xs.length; i++) for (let j = 0; j < xs.length; j++) {
      if (i === j) continue; const x = xs[i], y = xs[j];
      if (i < j && near(g, x + y) && !near(a, x + y)) return LOI.cong;
      if (x > y && near(g, x - y) && !near(a, x - y)) return LOI.tru;
      if (i < j && near(g, x * y) && !near(a, x * y) && x > 1 && y > 1) return LOI.nhan;
      if (y > 1 && near(g, x / y) && !near(a, x / y)) return LOI.chia;
    }
    const sg = String(given).replace(/\s/g, ''), sa = String(a).replace('.', ',');
    if (sg.length > 1 && sg.split('').reverse().join('') === sa) return LOI.nguoc;
    if (sg.replace(',', '') === sa.replace(',', '') && sg !== sa) return LOI.phay;
    for (const r of [10, 100, 1000]) if (a && (near(g, a * r) || near(g * r, a))) return LOI.khong;
    const d = Math.abs(g - a);
    if (near(d, 100) && a >= 100) return LOI.nho100;
    if (near(d, 10) && a >= 10) return LOI.nho10;
    if (near(d, 1)) return LOI.lech1;
    return null;
  };

  window.CAYMIT = { LV, GAP4, PER_RUN, ymd, plus, daysSince, starsOf, setLv, migrate, practice, mixed, isDue, dueList, loiSai, LOI };
})();
