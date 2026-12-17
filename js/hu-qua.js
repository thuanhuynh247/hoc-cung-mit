/* Hũ quà: phần thưởng trải nghiệm do gia đình hứa, bé tự chia "múi quà" vào hũ.
   Múi quà KHÔNG tính theo số câu đúng mà theo bậc cây mít: mỗi bài lần đầu lên Ra hoa (+1), lần đầu lên Chín quả (+1),
   xong một lượt Ôn cùng Mít (+1, tối đa 1 lần/ngày). Múi ghi theo môn (toan, tv, ta) để hũ có thể gợi ý môn.
   Lưu trong profile.qua = { free: {toan, tv, ta}, got: {topicId: bậc cao nhất đã thưởng}, rev: 'YYYY-MM-DD', jars: [...] }.
   Hũ: { id, ten, ic, can, co, mon ('' = mọi môn), tt: 'cho' (bé đề xuất, chờ ba mẹ) | 'mo' | 'day' (đầy, chờ trao) | 'trao', tao: 'be'|'bame', t, tDay, tTrao }.
   Tối đa MAX_OPEN hũ chưa trao (chờ duyệt + đang mở + đầy). */
(function () {
  'use strict';
  const MAX_OPEN = 3, MIN = 2, MAX = 12;
  const MON = { toan: 'Toán', tv: 'Tiếng Việt', ta: 'Tiếng Anh' };
  /* Gợi ý sẵn: trải nghiệm cùng gia đình, hũ nhỏ (khoảng 1-2 tuần học đều) */
  const GOI_Y = [
    { ic: '📖', ten: 'Ba mẹ đọc truyện trước khi ngủ', can: 3 },
    { ic: '🎲', ten: 'Cả nhà chơi cờ, đố vui một buổi tối', can: 3 },
    { ic: '🍲', ten: 'Em được chọn món ăn tối', can: 3 },
    { ic: '🎨', ten: 'Vẽ tranh hoặc làm đồ thủ công cùng ba mẹ', can: 4 },
    { ic: '🍳', ten: 'Vào bếp nấu một món cùng mẹ', can: 4 },
    { ic: '🚲', ten: 'Đạp xe, đi dạo buổi chiều cùng ba', can: 4 },
    { ic: '⚽', ten: 'Đá bóng, đánh cầu lông với ba mẹ', can: 4 },
    { ic: '🎬', ten: 'Tối xem phim cả nhà, em chọn phim', can: 5 },
    { ic: '🏞️', ten: 'Đi công viên cuối tuần', can: 5 },
    { ic: '📚', ten: 'Đi nhà sách, em chọn một cuốn truyện', can: 6 },
    { ic: '🏊', ten: 'Đi bơi cùng ba mẹ', can: 6 },
    { ic: '🦒', ten: 'Đi Nhà thiếu nhi hoặc thảo cầm viên', can: 8 },
    { ic: '🧺', ten: 'Đi dã ngoại cả nhà', can: 8 },
    { ic: '👵', ten: 'Về thăm ông bà, em kể chuyện học cho ông bà nghe', can: 6 }
  ];
  const ICONS = ['📖', '🎲', '🍲', '🎨', '🍳', '🚲', '⚽', '🎬', '🏞️', '📚', '🏊', '🦒', '🧺', '👵', '🎤', '🧩', '🌱', '🏕️', '🎡', '🍦'];
  const clampCan = (n) => Math.min(MAX, Math.max(MIN, Math.round(+n || 0) || 4));
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const data = (p) => { const q = p.qua = p.qua || {}; q.free = q.free || {}; q.got = q.got || {}; q.jars = q.jars || []; return q; };
  const freeOf = (p, mon) => { const f = data(p).free; return mon ? (f[mon] || 0) : Object.values(f).reduce((a, b) => a + (b || 0), 0); };
  const active = (p) => data(p).jars.filter((j) => j.tt !== 'trao');
  const canNew = (p) => active(p).length < MAX_OPEN;
  const add = (p, mon, n = 1) => { const f = data(p).free; f[mon] = (f[mon] || 0) + n; };

  /* Gọi sau mỗi lượt học. ups: [{id, from, to}] từ cây mít; monOf(id) -> 'toan'|'tv'|'ta'.
     Trả về danh sách múi vừa nhận [{mon, why}] để màn kết quả báo cho bé. */
  const earn = (p, ups, monOf, review, now = Date.now()) => {
    const q = data(p), got = [];
    (ups || []).forEach((u) => { if (u.to < 3 || u.to <= u.from) return; const had = q.got[u.id] || 2; if (u.to <= had) return;
      const mon = monOf(u.id); if (!MON[mon]) return;
      for (let lv = had + 1; lv <= u.to; lv++) { add(p, mon); got.push({ mon, why: lv === 3 ? 'ra-hoa' : 'chin-qua', id: u.id }); }
      q.got[u.id] = u.to; });
    if (review && review.length) { const d = ymd(new Date(now)), mon = monOf(review[0]);
      if (q.rev !== d && MON[mon]) { q.rev = d; add(p, mon); got.push({ mon, why: 'on', id: review[0] }); } }
    return got;
  };

  const mk = (o, tt, tao, now) => ({ id: 'h' + now.toString(36) + Math.random().toString(36).slice(2, 5), ten: String(o.ten || '').trim().slice(0, 60), ic: ICONS.includes(o.ic) ? o.ic : '🎁', can: clampCan(o.can), co: 0, mon: MON[o.mon] ? o.mon : '', tt, tao, t: now });
  /* Ba mẹ tạo: mở ngay. Bé đề xuất: chờ ba mẹ đồng ý. */
  const create = (p, o, byKid, now = Date.now()) => { if (!canNew(p) || !String(o.ten || '').trim()) return null;
    const j = mk(o, byKid ? 'cho' : 'mo', byKid ? 'be' : 'bame', now); data(p).jars.push(j); return j; };
  const find = (p, id) => data(p).jars.find((j) => j.id === id);
  const approve = (p, id, can) => { const j = find(p, id); if (!j || j.tt !== 'cho') return null; if (can) j.can = clampCan(can); j.tt = 'mo'; return j; };
  const setCan = (p, id, can) => { const j = find(p, id); if (!j || j.tt === 'trao') return null; j.can = Math.max(clampCan(can), j.co); if (j.tt === 'day' && j.co < j.can) j.tt = 'mo'; else if (j.tt === 'mo' && j.co >= j.can) j.tt = 'day'; return j; };
  /* Xoá hũ chưa trao: trả múi đã bỏ vào về ô chưa chia (theo môn của hũ, không có thì môn có nhiều múi nhất đã dùng) */
  const remove = (p, id) => { const q = data(p), j = find(p, id); if (!j || j.tt === 'trao') return false;
    (j.from || []).forEach((m) => add(p, m)); if (!j.from && j.co) add(p, j.mon || 'toan', j.co);
    q.jars = q.jars.filter((x) => x !== j); return true; };
  /* Bé bỏ 1 múi vào hũ. Hũ có môn chỉ nhận múi môn đó. Trả về 'full' khi vừa đầy, 'ok', hoặc lý do không bỏ được. */
  const put = (p, id, now = Date.now()) => { const j = find(p, id); if (!j) return 'khong-co'; if (j.tt !== 'mo') return j.tt;
    const f = data(p).free; let mon = j.mon;
    if (mon) { if (!(f[mon] > 0)) return 'het'; } else { mon = Object.keys(f).filter((k) => f[k] > 0).sort((a, b) => f[b] - f[a])[0]; if (!mon) return 'het'; }
    f[mon]--; j.co++; (j.from = j.from || []).push(mon);
    if (j.co >= j.can) { j.tt = 'day'; j.tDay = now; return 'full'; } return 'ok'; };
  const give = (p, id, now = Date.now()) => { const q = data(p), j = find(p, id); if (!j || j.tt !== 'day') return null; j.tt = 'trao'; j.tTrao = now; delete j.from;
    const done = q.jars.filter((x) => x.tt === 'trao'); if (done.length > 12) q.jars = q.jars.filter((x) => x.tt !== 'trao' || done.indexOf(x) >= done.length - 12); return j; };

  window.HUQUA = { MAX_OPEN, MIN, MAX, MON, GOI_Y, ICONS, data, freeOf, active, canNew, earn, create, approve, setCan, remove, put, give, find };
})();
