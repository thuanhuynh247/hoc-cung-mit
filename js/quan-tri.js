'use strict';
/* Trang quản trị Học cùng Mít (quan-tri.html): chỉ Gmail có trong bảng hcm_admin (supabase/quan-tri.sql) mới xem được.
   Chỉ hiện số liệu tổng hợp; được gỡ một bé khỏi bảng xếp hạng và soạn/gửi email cho các gia đình (qua Mailtrap). */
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
      <section class="card" id="email"><h2>Email (Mailtrap)</h2><p>Đang tải…</p></section>`;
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

  /* Email qua Mailtrap: cài đặt, quota, gửi thử, bộ soạn email theo nhóm, đợt gửi, nhật ký */
  const NHOM = [['tat_ca', 'Tất cả gia đình đã đăng nhập'], ['nhac', 'Gia đình đã bật nhắc hằng tuần'], ['nghi', 'Gia đình 14 ngày chưa học'],
    ['lop1', 'Gia đình có bé lớp 1'], ['lop2', 'Gia đình có bé lớp 2'], ['lop3', 'Gia đình có bé lớp 3'], ['lop4', 'Gia đình có bé lớp 4'], ['lop5', 'Gia đình có bé lớp 5']];
  async function email() {
    const el = document.getElementById('email'), H = '<h2>Email (Mailtrap)</h2>';
    const { data: s, error } = await sb.rpc('hcm_email_trang_thai');
    if (error || !s || !s.mailtrap || (s.phien_ban || 0) < 2) { el.innerHTML = H + await setupCard(error ? 'Phần email chưa được cài.' : 'Cần cập nhật phần email (bộ soạn mới, sửa lỗi phông chữ).', ['supabase/email-nhac-bai.sql']); return bindSetup(); }
    const q = s.quota || {}, inp = 'style="width:min(460px,100%);padding:8px;border-radius:8px;border:1px solid #cbd5c5"';
    const canThang = Math.round((s.bat || 0) * 4.3) + (s.chao_30 || 0);
    const kq = (r) => r.status_code === 200 ? '✅ Mailtrap đã nhận' : r.status_code ? '⚠️ ' + esc(r.status_code) : '⏳ chưa rõ';
    const dot = (s.dot || []).map((d) => `<tr><td>${esc(new Date(d.tao_luc).toLocaleString('vi-VN'))}</td><td>${esc(d.tieu_de)}</td><td>${esc((NHOM.find((n) => n[0] === d.nhom) || [0, d.nhom])[1])}</td><td>${fmt(d.da_gui)}/${fmt(d.so_nguoi)}</td><td>${d.con ? `<button class="del" data-dot="${d.id}">Dừng (${fmt(d.con)} chưa gửi)</button>` : 'Xong'}</td></tr>`).join('');
    const nk = (s.nhat_ky || []).map((r) => `<tr><td>${esc(new Date(r.luc).toLocaleString('vi-VN'))}</td><td>${esc(r.loai)}</td><td>${esc(r.tieu_de)}</td><td>${kq(r)}<br><small>${esc(r.status_code === 200 ? '' : r.noi_dung)}</small></td></tr>`).join('');
    el.innerHTML = H + `<div class="kpis">
        <div class="card kpi"><b>${s.co_khoa ? '✅' : '⏸️'}</b><small>${s.co_khoa ? 'Đang gửi qua Mailtrap' : 'Chưa gửi (chưa có khóa Mailtrap)'}</small></div>
        <div class="card kpi"><b>${fmt(q.ngay)}/${fmt(q.gioi_han_ngay)}</b><small>email hôm nay (giờ UTC)</small></div>
        <div class="card kpi"><b>${fmt(q.thang)}/${fmt(q.gioi_han_thang)}</b><small>email tháng này</small></div>
        <div class="card kpi"><b>${fmt(s.bat)}</b><small>gia đình bật nhắc tuần · ${fmt(s.tu_choi)} đã tắt mọi email</small></div>
        <div class="card kpi"><b>${fmt(s.da_chao)}</b><small>đã nhận email chào mừng</small></div>
      </div>
      <p class="muted">Email tự động: <b>chào mừng</b> (1 lần khi gia đình đăng nhập) và <b>tóm tắt tuần</b> (tối Chủ nhật 19–21 giờ, gửi bù tối Thứ Hai, Thứ Ba; chỉ gia đình tự bật; nghỉ học hơn 5 tuần thì tự ngừng).
        Ước tính cần khoảng <b>${fmt(canThang)}</b> email/tháng cho email tự động, còn ${fmt(Math.max(0, (q.gioi_han_thang || 0) - canThang))} cho thông báo tự soạn.
        ${s.lich ? '' : '<b class="err">Chưa có lịch gửi, hãy chạy lại lệnh cài đặt email.</b>'}</p>
      <details ${s.co_khoa ? '' : 'open'}><summary><b>Cài đặt Mailtrap</b></summary>
        <p><label>Khóa API Mailtrap (API Token của tên miền gửi)<br><input id="mk" type="password" autocomplete="off" placeholder="${s.co_khoa ? 'Đã lưu. Dán khóa mới nếu muốn đổi' : 'Dán API Token ở đây'}" ${inp}></label> <button id="mks">Lưu khóa</button></p>
        <p><label>Tên và địa chỉ người gửi (đuôi phải là tên miền đã xác minh)<br><input id="ng" value="${esc(s.nguoi_gui)}" ${inp}></label> <button class="ghost" id="ngs">Lưu</button></p>
        <p><label>Giới hạn/ngày <input id="gn" type="number" min="1" value="${esc(q.gioi_han_ngay)}" style="width:90px;padding:6px"></label>
           <label>Giới hạn/tháng <input id="gt" type="number" min="1" value="${esc(q.gioi_han_thang)}" style="width:100px;padding:6px"></label> <button class="ghost" id="ghs">Lưu giới hạn</button>
           <br><small class="muted">Gói miễn phí Mailtrap: 150/ngày, 4.000/tháng. Đặt thấp hơn một chút để không bao giờ bị từ chối. Thông báo tự soạn luôn chừa lại 20 email/ngày cho email tự động.</small></p>
        <p><button id="thu" ${s.co_khoa ? '' : 'disabled'}>Gửi thử 2 mẫu tự động tới ${esc(user.email)}</button></p>
      </details>
      <h2 style="margin-top:18px">Soạn email gửi các gia đình</h2><div id="soan"></div>
      ${dot ? `<h2>Đợt gửi gần đây</h2><table><tr><th>Lúc tạo</th><th>Tiêu đề</th><th>Nhóm</th><th>Đã gửi</th><th></th></tr>${dot}</table>` : ''}
      ${nk ? `<h2>8 email gần nhất</h2><table>${nk}</table><p class="muted"><small>Bấm Làm mới sau vài giây để thấy kết quả. Mailtrap chỉ giữ phản hồi trong vài giờ, quá thời gian đó sẽ hiện “chưa rõ”.</small></p>` : ''}`;
    const $ = (id) => document.getElementById(id);
    const save = async (k, v) => { const r = await sb.rpc('hcm_dat_cau_hinh', { p_k: k, p_v: String(v) }); if (r.error) { alert('Chưa lưu được: ' + r.error.message); return false; } return true; };
    $('mks').onclick = async () => { const v = $('mk').value.trim(); if (v.length < 20 || /\s/.test(v)) return alert('Khóa chưa đúng. Sao chép lại API Token trong Mailtrap (Sending Domains → tên miền → Integration).'); if (await save('mailtrap_key', v)) email(); };
    $('ngs').onclick = async () => { const v = $('ng').value.trim(); if (!/<[^>]+@[^>]+>/.test(v)) return alert('Viết theo mẫu: Học cùng Mít <hello@huynhanhthuan.com>'); if (await save('nguoi_gui', v)) email(); };
    $('ghs').onclick = async () => { if (await save('gioi_han_ngay', +$('gn').value || 140) && await save('gioi_han_thang', +$('gt').value || 3800)) email(); };
    $('thu').onclick = async () => { const r = await sb.rpc('hcm_gui_thu'); alert(r.error ? 'Lỗi: ' + r.error.message : 'Đã gửi. Mở Gmail (xem cả mục Quảng cáo/Spam), rồi bấm Làm mới để xem kết quả.'); };
    if (window.SoanEmail) window.SoanEmail($('soan'), { sb, esc, fmt, NHOM, coKhoa: s.co_khoa, onSent: email });
    else $('soan').innerHTML = '<p class="err">Không tải được bộ soạn email. Tải lại trang.</p>';
    el.querySelectorAll('[data-dot]').forEach((b) => { b.onclick = async () => {
      if (!confirm('Dừng đợt này? Các email chưa gửi sẽ bị huỷ.')) return;
      const r = await sb.rpc('hcm_dot_dung', { p_dot: +b.dataset.dot }); if (r.error) alert(r.error.message); email();
    }; });
  }
  async function rank() {
    const el = document.getElementById('rank');
    const { data, error } = await sb.from('hcm_xep_hang').select('id,ten,con_vat,lop,truong,tinh,mit_tuan,mit_tong').eq('khoi', khoi).order('mit_tong', { ascending: false }).limit(100);
    if (error) { el.innerHTML = `<p class="err">${esc(error.message)}</p>`; return; }
    if (!data.length) { el.innerHTML = '<p class="muted">Chưa có bé nào ở khối này.</p>'; return; }
    el.innerHTML = `<table><tr><th>Tên</th><th>Lớp</th><th>Trường</th><th>Tỉnh</th><th>Điểm chăm tuần</th><th>Tổng</th><th></th></tr>${data.map((r) => `<tr><td>${esc(r.con_vat)} ${esc(r.ten)}</td><td>${esc(r.lop)}</td><td>${esc(r.truong)}</td><td>${esc(r.tinh)}</td><td>${fmt(r.mit_tuan)}</td><td>${fmt(r.mit_tong)}</td><td><button class="del" data-id="${esc(r.id)}" data-ten="${esc(r.ten)}">Gỡ</button></td></tr>`).join('')}</table>`;
    el.querySelectorAll('.del').forEach((b) => { b.onclick = async () => {
      if (!confirm(`Gỡ bé "${b.dataset.ten}" khỏi bảng xếp hạng?`)) return;
      const { error: e2, count } = await sb.from('hcm_xep_hang').delete({ count: 'exact' }).eq('id', b.dataset.id);
      if (e2 || !count) alert('Chưa gỡ được' + (e2 ? ': ' + e2.message : '. Kiểm tra đã chạy supabase/quan-tri.sql chưa.')); rank();
    }; });
  }

  sb.auth.onAuthStateChange(() => { /* sau khi Google chuyển về, phiên đăng nhập mới có */ });
  show().catch((e) => { app.innerHTML = `<p class="err">Lỗi: ${esc(e.message || e)}</p>`; });
})();
