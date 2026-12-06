'use strict';
/* Trang quản trị Học cùng Mít (quan-tri.html): chỉ Gmail có trong bảng hcm_admin (supabase/quan-tri.sql) mới xem được.
   Chỉ hiện số liệu tổng hợp; việc duy nhất được làm là gỡ một bé khỏi bảng xếp hạng. */
(function () {
  const C = window.HCM_CONFIG || {}, app = document.getElementById('app');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (n) => Number(n || 0).toLocaleString('vi-VN');
  if (!window.supabase || !C.url) { app.innerHTML = '<p class="err">Không tải được thư viện đăng nhập. Kiểm tra mạng rồi tải lại trang.</p>'; return; }
  const sb = window.supabase.createClient(C.url, C.key, { auth: { persistSession: true, detectSessionInUrl: true, flowType: 'pkce', storageKey: 'hcm-auth' } });
  let khoi = 1, user = null;

  const head = () => `<div class="bar"><div><h1>Quản trị Học cùng Mít</h1><div class="muted">${user ? esc(user.email) : 'Chưa đăng nhập'}</div></div>
    <div>${user ? '<button class="ghost" id="reload">Làm mới</button> <button class="ghost" id="out">Đăng xuất</button>' : ''} <a href="./"><button class="ghost">Về trang học</button></a></div></div>`;
  const bind = () => {
    const o = document.getElementById('out'); if (o) o.onclick = async () => { await sb.auth.signOut(); user = null; show(); };
    const r = document.getElementById('reload'); if (r) r.onclick = show;
    const i = document.getElementById('in'); if (i) i.onclick = () => sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname, queryParams: { prompt: 'select_account' } } });
  };

  async function show() {
    const { data } = await sb.auth.getSession(); user = data.session ? data.session.user : null;
    if (!user) { app.innerHTML = head() + '<div class="card"><p>Đăng nhập bằng Gmail quản trị để xem số liệu.</p><button id="in">Đăng nhập với Google</button></div>'; return bind(); }
    const ad = await sb.rpc('hcm_la_admin');
    if (ad.error) { app.innerHTML = head() + `<p class="err">Chưa cài phần quản trị trên Supabase (chạy tệp supabase/quan-tri.sql). Chi tiết: ${esc(ad.error.message)}</p>`; return bind(); }
    if (!ad.data) { app.innerHTML = head() + '<p class="err">Gmail này chưa có quyền quản trị. Thêm Gmail vào bảng hcm_admin trong Supabase, hoặc đăng xuất và chọn Gmail khác.</p>'; return bind(); }
    const st = await sb.rpc('hcm_thong_ke');
    if (st.error) { app.innerHTML = head() + `<p class="err">Lỗi lấy số liệu: ${esc(st.error.message)}</p>`; return bind(); }
    const s = st.data || {}, days = s.luot_14_ngay || [], max = Math.max(1, ...days.map((d) => d.luot));
    const lop = s.be_theo_lop || {}, xh = s.xep_hang_theo_khoi || {};
    app.innerHTML = head() + `<div class="kpis">
        <div class="card kpi"><b>${fmt(s.gia_dinh)}</b><small>gia đình đã đăng nhập (+${fmt(s.gia_dinh_moi7)} trong 7 ngày)</small></div>
        <div class="card kpi"><b>${fmt(s.so_be)}</b><small>hồ sơ bé</small></div>
        <div class="card kpi"><b>${fmt(s.hoat_dong_hom_nay)}</b><small>gia đình học hôm nay (${fmt(s.hoat_dong_7)} trong 7 ngày)</small></div>
        <div class="card kpi"><b>${fmt(days.length ? days[days.length - 1].luot : 0)}</b><small>lượt học hôm nay</small></div>
        <div class="card kpi"><b>${fmt(s.xep_hang)}</b><small>bé trên bảng xếp hạng</small></div>
      </div>
      <section class="card"><h2>Lượt học 14 ngày gần nhất</h2>
        <div class="chart" role="img" aria-label="Biểu đồ lượt học 14 ngày">${days.map((d) => `<div style="height:${d.luot / max * 100}%"><span>${d.luot || ''}</span></div>`).join('')}</div>
        <div class="xlab">${days.map((d) => `<span>${d.ngay.slice(8, 10)}/${d.ngay.slice(5, 7)}</span>`).join('')}</div>
        <p class="muted"><small>Chỉ tính các gia đình đã đăng nhập và đồng bộ. Bé học không đăng nhập thì dữ liệu nằm trên máy, không đếm được.</small></p></section>
      <section class="card"><h2>Hồ sơ bé theo lớp</h2><table><tr><th>Lớp</th>${[1, 2, 3, 4, 5].map((k) => `<th>${k}</th>`).join('')}</tr>
        <tr><td>Số bé</td>${[1, 2, 3, 4, 5].map((k) => `<td>${fmt(lop[k])}</td>`).join('')}</tr><tr><td>Trên bảng xếp hạng</td>${[1, 2, 3, 4, 5].map((k) => `<td>${fmt(xh[k])}</td>`).join('')}</tr></table></section>
      <section class="card"><h2>Kiểm tra bảng xếp hạng</h2>
        <p>Khối <select id="khoi">${[1, 2, 3, 4, 5].map((k) => `<option ${k === khoi ? 'selected' : ''}>${k}</option>`).join('')}</select> <span class="muted">Gỡ bé có tên hoặc tên trường không phù hợp. Ba mẹ bé vẫn có thể bật lại.</span></p>
        <div id="rank">Đang tải…</div></section>`;
    bind();
    document.getElementById('khoi').onchange = (e) => { khoi = +e.target.value; rank(); };
    rank();
  }

  async function rank() {
    const el = document.getElementById('rank');
    const { data, error } = await sb.from('hcm_xep_hang').select('id,ten,con_vat,lop,truong,tinh,mit_tuan,mit_tong').eq('khoi', khoi).order('mit_tong', { ascending: false }).limit(100);
    if (error) { el.innerHTML = `<p class="err">${esc(error.message)}</p>`; return; }
    if (!data.length) { el.innerHTML = '<p class="muted">Chưa có bé nào ở khối này.</p>'; return; }
    el.innerHTML = `<table><tr><th>Tên</th><th>Lớp</th><th>Trường</th><th>Tỉnh</th><th>Múi tuần</th><th>Tổng</th><th></th></tr>${data.map((r) => `<tr><td>${esc(r.con_vat)} ${esc(r.ten)}</td><td>${esc(r.lop)}</td><td>${esc(r.truong)}</td><td>${esc(r.tinh)}</td><td>${fmt(r.mit_tuan)}</td><td>${fmt(r.mit_tong)}</td><td><button class="del" data-id="${esc(r.id)}" data-ten="${esc(r.ten)}">Gỡ</button></td></tr>`).join('')}</table>`;
    el.querySelectorAll('.del').forEach((b) => { b.onclick = async () => {
      if (!confirm(`Gỡ bé "${b.dataset.ten}" khỏi bảng xếp hạng?`)) return;
      const { error: e2, count } = await sb.from('hcm_xep_hang').delete({ count: 'exact' }).eq('id', b.dataset.id);
      if (e2 || !count) alert('Chưa gỡ được' + (e2 ? ': ' + e2.message : '. Kiểm tra đã chạy supabase/quan-tri.sql chưa.')); rank();
    }; });
  }

  sb.auth.onAuthStateChange(() => { /* sau khi Google chuyển về, phiên đăng nhập mới có */ });
  show().catch((e) => { app.innerHTML = `<p class="err">Lỗi: ${esc(e.message || e)}</p>`; });
})();
