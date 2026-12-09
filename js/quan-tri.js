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
    if (ad.error || !ad.data) { app.innerHTML = head() + await setupCard(ad.error ? 'Trang quản trị chưa được cài trên Supabase.' : 'Gmail này chưa có quyền quản trị.', ['supabase/quan-tri.sql', 'supabase/email-nhac-bai.sql']); bind(); return bindSetup(); }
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
        <div id="rank">Đang tải…</div></section>
      <section class="card" id="email"><h2>Email chào mừng và nhắc bài</h2><p>Đang tải…</p></section>`;
    bind();
    email();
    document.getElementById('khoi').onchange = (e) => { khoi = +e.target.value; rank(); };
    rank();
  }

  /* Cài đặt một lần: trang tự ghép tệp SQL, điền sẵn Gmail đang đăng nhập; anh chỉ cần Sao chép → dán vào Supabase → Run */
  const REF = (String(C.url).match(/https:\/\/([a-z0-9]+)\.supabase\.co/) || [])[1] || '';
  let setupSql = '';
  async function setupCard(why, files) {
    try {
      const parts = await Promise.all(files.map((f) => fetch(f + '?v=' + Date.now()).then((r) => { if (!r.ok) throw new Error(f); return r.text(); })));
      setupSql = parts.join('\n\n').replace(/GMAIL_ADMIN@gmail\.com/g, user.email.replace(/'/g, ''));
    } catch (e) { setupSql = ''; }
    return `<section class="card setup"><h2>${esc(why)} Làm một lần, khoảng 2 phút:</h2>
      <ol>
        <li>Bấm <b>Sao chép lệnh cài đặt</b>. Lệnh đã điền sẵn Gmail <b>${esc(user.email)}</b> làm quản trị.</li>
        <li>Bấm <b>Mở Supabase</b> (mở tab mới, đăng nhập Supabase nếu được hỏi).</li>
        <li>Bấm vào ô soạn thảo lớn, nhấn <b>Ctrl + V</b> (máy Mac: Cmd + V) để dán, rồi bấm nút xanh <b>Run</b> ở góc dưới bên phải.
          Nếu Supabase hỏi “destructive operation”, bấm <b>Run this query</b>. Thấy chữ <b>Success</b> là xong.</li>
        <li>Quay lại đây, bấm <b>Kiểm tra lại</b>.</li>
      </ol>
      ${setupSql ? '' : '<p class="err">Không tải được tệp lệnh. Tải lại trang rồi thử lại.</p>'}
      <p><button id="copy" ${setupSql ? '' : 'disabled'}>Sao chép lệnh cài đặt</button>
        <a href="https://supabase.com/dashboard/project/${REF}/sql/new" target="_blank" rel="noopener"><button class="ghost" type="button">Mở Supabase</button></a>
        <button class="ghost" id="again">Kiểm tra lại</button> <span id="copied" class="muted"></span></p>
      <details><summary class="muted">Xem lệnh sẽ chạy</summary><textarea id="sql" rows="10" readonly style="width:100%;font:12px monospace">${esc(setupSql)}</textarea></details>
      <p class="muted"><small>Lệnh chỉ tạo bảng và hàm mới, không xoá dữ liệu của các gia đình. Chạy lại nhiều lần cũng không sao. Chỉ người có tài khoản Supabase của dự án mới chạy được, nên người khác vào trang này cũng không tự thành quản trị được.</small></p></section>`;
  }
  function bindSetup() {
    const c = document.getElementById('copy');
    if (c) c.onclick = async () => {
      const ok = await navigator.clipboard.writeText(setupSql).then(() => true, () => false);
      if (!ok) { const t = document.getElementById('sql'); t.closest('details').open = true; t.select(); document.execCommand('copy'); }
      document.getElementById('copied').textContent = 'Đã sao chép. Giờ bấm Mở Supabase.';
    };
    const a = document.getElementById('again'); if (a) a.onclick = show;
  }

  /* Email: khóa Resend, người gửi, gửi thử, trạng thái gửi gần nhất */
  async function email() {
    const el = document.getElementById('email');
    const { data: s, error } = await sb.rpc('hcm_email_trang_thai');
    if (error) { el.innerHTML = '<h2>Email chào mừng và nhắc bài</h2>' + await setupCard('Phần email chưa được cài.', ['supabase/email-nhac-bai.sql']); return bindSetup(); }
    const ph = (s.phan_hoi || []).map((r) => `<tr><td>${esc(new Date(r.created).toLocaleString('vi-VN'))}</td><td>${r.status_code === 200 ? '✅ Đã gửi' : '⚠️ ' + esc(r.status_code || 'lỗi')}</td><td><small>${esc(r.status_code === 200 ? '' : r.noi_dung)}</small></td></tr>`).join('');
    el.innerHTML = `<h2>Email chào mừng và nhắc bài</h2>
      <div class="kpis">
        <div class="card kpi"><b>${s.co_khoa ? '✅' : '⏸️'}</b><small>${s.co_khoa ? 'Đang gửi email' : 'Chưa gửi (chưa có khóa Resend)'}</small></div>
        <div class="card kpi"><b>${fmt(s.da_chao)}</b><small>gia đình đã nhận email chào mừng</small></div>
        <div class="card kpi"><b>${fmt(s.bat)}</b><small>gia đình bật nhắc hằng tuần</small></div>
        <div class="card kpi"><b>${fmt(s.gui_7)}</b><small>email nhắc đã gửi 7 ngày qua</small></div>
      </div>
      <p class="muted">Lịch nhắc: tối Chủ nhật 19:00–21:00, tối Thứ Hai gửi bù; mỗi gia đình tối đa 1 email/tuần; nghỉ học hơn 5 tuần thì tự ngừng. ${s.lich ? '' : '<b class="err">Chưa có lịch gửi, hãy chạy lại lệnh cài đặt email.</b>'}</p>
      <p><label>Khóa API Resend<br><input id="rk" type="password" placeholder="${s.co_khoa ? 'Đã lưu. Dán khóa mới nếu muốn đổi' : 're_...'}" style="width:min(420px,100%);padding:8px;border-radius:8px;border:1px solid #cbd5c5"></label> <button id="rks">Lưu khóa</button></p>
      <p><label>Tên và địa chỉ người gửi<br><input id="ng" value="${esc(s.nguoi_gui)}" style="width:min(420px,100%);padding:8px;border-radius:8px;border:1px solid #cbd5c5"></label> <button class="ghost" id="ngs">Lưu</button></p>
      <p><button id="thu" ${s.co_khoa ? '' : 'disabled'}>Gửi thử 2 mẫu email tới ${esc(user.email)}</button> <span id="em-msg" class="muted"></span></p>
      ${ph ? `<h2>5 lần gửi gần nhất</h2><table>${ph}</table><p class="muted"><small>Bấm Làm mới sau vài giây để thấy kết quả lần gửi mới.</small></p>` : ''}`;
    const msg = (t) => { document.getElementById('em-msg').textContent = t; };
    const save = async (k, v, done) => { const r = await sb.rpc('hcm_dat_cau_hinh', { p_k: k, p_v: v }); if (r.error) alert('Chưa lưu được: ' + r.error.message); else { done && done(); email(); } };
    document.getElementById('rks').onclick = () => { const v = document.getElementById('rk').value.trim(); if (!/^re_/.test(v)) return alert('Khóa Resend bắt đầu bằng re_'); save('resend_key', v); };
    document.getElementById('ngs').onclick = () => { const v = document.getElementById('ng').value.trim(); if (!/<[^>]+@[^>]+>/.test(v)) return alert('Viết theo mẫu: Học cùng Mít <nhac@hoc.huynhanhthuan.com>'); save('nguoi_gui', v); };
    document.getElementById('thu').onclick = async () => { msg('Đang gửi…'); const r = await sb.rpc('hcm_gui_thu'); msg(r.error ? 'Lỗi: ' + r.error.message : 'Đã gửi. Mở Gmail (xem cả mục Quảng cáo/Spam), rồi bấm Làm mới để xem kết quả.'); };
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
