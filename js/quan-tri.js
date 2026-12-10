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
  const MAU = {
    '': null,
    thang: ['Bản tin tháng của Học cùng Mít', 'Chào {ten},\n\nTháng này Học cùng Mít có vài điều mới:\n- ...\n- ...\n\n**Gợi ý cho ba mẹ:** mỗi ngày 10–15 phút vào một giờ cố định giúp bé học đều mà không mệt.\n\nCảm ơn ba mẹ đã đồng hành cùng bé.', 'Vào học cùng Mít', ''],
    moi: ['Học cùng Mít vừa có bài mới', 'Chào {ten},\n\nHọc cùng Mít vừa thêm: ...\n\nBa mẹ mở app, chọn môn của bé là thấy ngay.', 'Xem bài mới', ''],
    thi: ['Sắp thi học kỳ: ôn cùng bé 15 phút mỗi ngày', 'Chào {ten},\n\nCòn khoảng hai tuần nữa là các bé thi học kỳ. Trong Học cùng Mít đã có **đề ôn tập** cho từng lớp, bé làm xong biết ngay câu nào cần ôn thêm.\n\nGợi ý: mỗi ngày một đề ngắn, cuối tuần in một phiếu cho bé làm trên giấy.', 'Mở đề ôn tập', ''],
    quay: ['Mít nhớ bé lắm!', 'Chào {ten},\n\nĐã lâu bé chưa ghé Học cùng Mít. Không sao cả, chỉ cần 10 phút để bắt đầu lại.\n\nBa mẹ thử hỏi bé: “Hôm nay con muốn học Toán, Tiếng Việt hay Tiếng Anh?”', 'Học 10 phút cùng Mít', '']
  };
  let draft = { tieu: '', than: '', nut: '', link: '', nhom: 'tat_ca' };
  async function email() {
    const el = document.getElementById('email'), H = '<h2>Email (Mailtrap)</h2>';
    const { data: s, error } = await sb.rpc('hcm_email_trang_thai');
    if (error || !s || !s.mailtrap) { el.innerHTML = H + await setupCard(error ? 'Phần email chưa được cài.' : 'Cần cập nhật phần email để chuyển sang Mailtrap và có bộ soạn email.', ['supabase/email-nhac-bai.sql']); return bindSetup(); }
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
      <h2 style="margin-top:18px">Soạn email gửi các gia đình</h2>
      <p><label>Dùng mẫu <select id="mau"><option value="">(tự viết)</option><option value="thang">Bản tin tháng</option><option value="moi">Thông báo bài mới</option><option value="thi">Nhắc ôn thi học kỳ</option><option value="quay">Mời quay lại học</option></select></label></p>
      <p><label>Gửi tới<br><select id="nhom">${NHOM.map((n) => `<option value="${n[0]}" ${n[0] === draft.nhom ? 'selected' : ''}>${n[1]}</option>`).join('')}</select></label> <span id="so" class="muted"></span></p>
      <p><label>Tiêu đề<br><input id="tieu" maxlength="120" value="${esc(draft.tieu)}" ${inp}></label></p>
      <p><label>Nội dung<br><textarea id="than" rows="9" style="width:100%;padding:8px;border-radius:8px;border:1px solid #cbd5c5;font:inherit">${esc(draft.than)}</textarea></label>
        <br><small class="muted">Để một dòng trống giữa hai đoạn. <b>{ten}</b> tự đổi thành tên ba mẹ. <b>**chữ**</b> để in đậm. Link bắt đầu bằng https:// tự bấm được.</small></p>
      <p><label>Chữ trên nút <input id="nut" value="${esc(draft.nut)}" placeholder="Vào học cùng Mít" style="padding:6px"></label>
         <label>Link của nút <input id="link" value="${esc(draft.link)}" placeholder="để trống = trang chủ" style="width:min(300px,100%);padding:6px"></label></p>
      <p><button class="ghost" id="xem">Xem trước</button> <button class="ghost" id="thu2" ${s.co_khoa ? '' : 'disabled'}>Gửi thử cho tôi</button> <button id="gui" ${s.co_khoa ? '' : 'disabled'}>Gửi cho nhóm…</button> <span id="em-msg" class="muted"></span></p>
      <iframe id="pv" title="Xem trước email" style="display:none;width:100%;height:560px;border:1px solid #e4ebe0;border-radius:12px;background:#fff"></iframe>
      ${dot ? `<h2>Đợt gửi gần đây</h2><table><tr><th>Lúc tạo</th><th>Tiêu đề</th><th>Nhóm</th><th>Đã gửi</th><th></th></tr>${dot}</table>` : ''}
      ${nk ? `<h2>8 email gần nhất</h2><table>${nk}</table><p class="muted"><small>Bấm Làm mới sau vài giây để thấy kết quả. Mailtrap chỉ giữ phản hồi trong vài giờ, quá thời gian đó sẽ hiện “chưa rõ”.</small></p>` : ''}`;
    const $ = (id) => document.getElementById(id), msg = (t) => { $('em-msg').textContent = t; };
    const save = async (k, v) => { const r = await sb.rpc('hcm_dat_cau_hinh', { p_k: k, p_v: String(v) }); if (r.error) { alert('Chưa lưu được: ' + r.error.message); return false; } return true; };
    const read = () => (draft = { tieu: $('tieu').value.trim(), than: $('than').value, nut: $('nut').value.trim(), link: $('link').value.trim(), nhom: $('nhom').value });
    const args = () => ({ p_tieu_de: draft.tieu, p_than: draft.than, p_nut_chu: draft.nut, p_nut_link: draft.link });
    $('mks').onclick = async () => { const v = $('mk').value.trim(); if (v.length < 20 || /\s/.test(v)) return alert('Khóa chưa đúng. Sao chép lại API Token trong Mailtrap (Sending Domains → tên miền → Integration).'); if (await save('mailtrap_key', v)) email(); };
    $('ngs').onclick = async () => { const v = $('ng').value.trim(); if (!/<[^>]+@[^>]+>/.test(v)) return alert('Viết theo mẫu: Học cùng Mít <nhac@hoc.huynhanhthuan.com>'); if (await save('nguoi_gui', v)) email(); };
    $('ghs').onclick = async () => { if (await save('gioi_han_ngay', +$('gn').value || 140) && await save('gioi_han_thang', +$('gt').value || 3800)) email(); };
    $('thu').onclick = async () => { const r = await sb.rpc('hcm_gui_thu'); alert(r.error ? 'Lỗi: ' + r.error.message : 'Đã gửi. Mở Gmail (xem cả mục Quảng cáo/Spam), rồi bấm Làm mới để xem kết quả.'); };
    $('mau').onchange = (e) => { const m = MAU[e.target.value]; if (!m) return; if (($('tieu').value || $('than').value.trim()) && !confirm('Thay nội dung đang soạn bằng mẫu?')) return; [$('tieu').value, $('than').value, $('nut').value, $('link').value] = m; };
    const xem = async () => {
      read(); msg('Đang tạo bản xem trước…');
      const r = await sb.rpc('hcm_soan_xem', Object.assign(args(), { p_nhom: draft.nhom }));
      if (r.error) { msg('Lỗi: ' + r.error.message); return null; }
      const f = $('pv'); f.style.display = 'block'; f.srcdoc = r.data.html;
      $('so').textContent = `${fmt(r.data.so_nguoi)} gia đình`; msg('');
      return r.data;
    };
    $('xem').onclick = xem; $('nhom').onchange = xem;
    $('thu2').onclick = async () => { read(); if (!draft.tieu || !draft.than.trim()) return alert('Cần có tiêu đề và nội dung.'); msg('Đang gửi thử…'); const r = await sb.rpc('hcm_soan_thu', args()); msg(r.error ? 'Lỗi: ' + r.error.message : 'Đã gửi thử tới ' + r.data + '. Kiểm tra Gmail.'); };
    $('gui').onclick = async () => {
      if (!draft.tieu && !$('tieu').value.trim()) return alert('Cần có tiêu đề và nội dung.');
      const d = await xem(); if (!d) return;
      if (!draft.tieu || !draft.than.trim()) return alert('Cần có tiêu đề và nội dung.');
      if (!d.so_nguoi) return alert('Nhóm này chưa có gia đình nào.');
      const moiNgay = Math.max(1, (d.quota.gioi_han_ngay || 140) - 20), ngay = Math.ceil(d.so_nguoi / moiNgay);
      const conThang = (d.quota.gioi_han_thang || 0) - (d.quota.thang || 0);
      if (!confirm(`Gửi “${draft.tieu}” tới ${d.so_nguoi} gia đình (${(NHOM.find((n) => n[0] === draft.nhom) || [])[1]})?\n\nEmail được gửi dần từ 8 giờ đến 22 giờ, tối đa ${moiNgay} email/ngày, dự kiến ${ngay} ngày.` + (d.so_nguoi > conThang ? `\n\nLưu ý: tháng này chỉ còn ${conThang} email, phần còn lại sẽ gửi sang tháng sau.` : '') + '\n\nĐã gửi thử và kiểm tra kỹ chưa?')) return;
      const r = await sb.rpc('hcm_soan_gui', Object.assign(args(), { p_nhom: draft.nhom }));
      if (r.error) return alert('Chưa gửi được: ' + r.error.message);
      draft = { tieu: '', than: '', nut: '', link: '', nhom: draft.nhom };
      alert(`Đã xếp ${r.data.so_nguoi} email vào hàng đợi. Theo dõi ở mục “Đợt gửi gần đây”.`); email();
    };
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
