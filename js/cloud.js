/* Học cùng Mít – đăng nhập Gmail của ba mẹ (Supabase) và đồng bộ tiến độ các bé giữa các máy.
   Không bắt buộc: chưa đăng nhập thì mọi thứ vẫn lưu trên máy như cũ. */
(function () {
  const C = window.HCM_CONFIG || {};
  const ok = C.url && C.key && !/DIEN_/.test(C.key) && window.supabase && /^https?:$/.test(location.protocol);
  let sb = null;
  try { sb = ok ? window.supabase.createClient(C.url, C.key, { auth: { persistSession: true, detectSessionInUrl: true, flowType: 'pkce', storageKey: 'hcm-auth' } }) : null; } catch (e) { sb = null; }
  const CONSENT = 'hcm-dong-y-v1';
  const TABLE = 'hcm_tien_do';
  let user = null;
  const subs = [];

  function consentDialog() {
    return new Promise((res) => {
      const d = document.createElement('div');
      d.className = 'overlay';
      d.innerHTML = `<div class="card consent" role="dialog" aria-modal="true" aria-labelledby="cdT">
        <h2 id="cdT">Lưu tiến độ bằng Gmail của ba mẹ</h2>
        <p>Khi đăng nhập, Học cùng Mít lưu trên máy chủ:</p>
        <ul><li>Tên, email và ảnh đại diện từ tài khoản Google của ba mẹ</li><li>Tên gọi ở nhà, con vật đại diện và kết quả làm bài của các bé</li></ul>
        <p>Mục đích duy nhất là để bé học tiếp trên máy khác mà không mất tiến độ. Không bán, không chia sẻ, không quảng cáo. Ba mẹ có thể xoá toàn bộ dữ liệu trong Góc phụ huynh bất cứ lúc nào.</p>
        <p class="note">Chỉ nên dùng tên gọi ở nhà cho bé, không cần họ tên đầy đủ.</p>
        <label class="ck"><input type="checkbox" id="cdP"> Tôi là cha, mẹ hoặc người giám hộ của các bé.</label>
        <label class="ck"><input type="checkbox" id="cdC"> Tôi đã đọc và đồng ý cho Học cùng Mít lưu dữ liệu như trên.</label>
        <div class="row end"><button type="button" class="ghost" id="cdN">Để sau</button><button type="button" class="btn" id="cdY" disabled>Tiếp tục với Google</button></div></div>`;
      document.body.appendChild(d);
      const p = d.querySelector('#cdP'), c = d.querySelector('#cdC'), y = d.querySelector('#cdY');
      const upd = () => { y.disabled = !(p.checked && c.checked); };
      p.onchange = upd; c.onchange = upd;
      const close = (v) => { d.remove(); res(v); };
      d.querySelector('#cdN').onclick = () => close(false);
      y.onclick = () => close(true);
      d.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(false); });
      p.focus();
    });
  }

  async function signIn() {
    if (!sb) return false;
    const agreed = await consentDialog();
    if (!agreed) return false;
    try { localStorage.setItem(CONSENT, new Date().toISOString()); } catch (e) { }
    await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname, queryParams: { prompt: 'select_account' } } });
    return true;
  }
  async function signOut() { if (sb) await sb.auth.signOut(); user = null; subs.forEach((f) => f(null)); }

  const ready = (async () => {
    if (!sb) return null;
    try {
      const { data } = await sb.auth.getSession();
      user = data.session ? data.session.user : null;
      if (/[?&]code=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
    } catch (e) { user = null; }
    sb.auth.onAuthStateChange((_e, s) => { const u = s ? s.user : null; if ((u && u.id) !== (user && user.id)) { user = u; subs.forEach((f) => f(user)); } });
    return user;
  })();

  async function pull() {
    const { data, error } = await sb.from(TABLE).select('du_lieu,updated_at').eq('user_id', user.id).maybeSingle();
    if (error) throw error;
    return data ? data.du_lieu : null;
  }
  async function push(payload) {
    let t = null; try { t = localStorage.getItem(CONSENT); } catch (e) { }
    const row = { user_id: user.id, du_lieu: payload, updated_at: new Date().toISOString() };
    if (t) row.dong_y_luc = t;
    const { error } = await sb.from(TABLE).upsert(row, { onConflict: 'user_id' });
    if (error) throw error;
  }
  async function deleteAll() {
    const { error } = await sb.from(TABLE).delete().eq('user_id', user.id); if (error) throw error;
    await sb.from(RANK).delete().eq('user_id', user.id);
    await sb.rpc('hcm_dat_nhac', { p_bat: false });
  }
  /* Email nhắc bài hằng tuần (supabase/email-nhac-bai.sql). null = máy chủ chưa cài phần email */
  async function remindGet() { const { data, error } = await sb.rpc('hcm_nhac_cua_toi'); return error ? null : !!data; }
  async function remindSet(on) { const { error } = await sb.rpc('hcm_dat_nhac', { p_bat: !!on }); if (error) throw error; return !!on; }
  /* Bảng xếp hạng theo khối: ai cũng xem được, chỉ ba mẹ đã đăng nhập mới đưa bé nhà mình vào */
  const RANK = 'hcm_xep_hang';
  const COLS = 'id,khoi,ten,con_vat,lop,truong,tinh,mit_tuan,mit_tong';
  async function rankTop({ khoi, tuan, truongKey, limit = 30 }) {
    let q = sb.from(RANK).select(COLS).eq('khoi', khoi);
    if (tuan) q = q.eq('tuan', tuan).gt('mit_tuan', 0).order('mit_tuan', { ascending: false });
    else q = q.gt('mit_tong', 0).order('mit_tong', { ascending: false });
    if (truongKey) q = q.eq('truong_key', truongKey);
    const { data, error } = await q.order('updated_at', { ascending: true }).limit(limit);
    if (error) throw error;
    return data || [];
  }
  async function rankSave(rows) { if (!rows.length) return; const { error } = await sb.from(RANK).upsert(rows.map((r) => ({ ...r, user_id: user.id, updated_at: new Date().toISOString() })), { onConflict: 'id' }); if (error) throw error; }
  async function rankRemove(ids) { if (!ids.length) return; const { error } = await sb.from(RANK).delete().in('id', ids).eq('user_id', user.id); if (error) throw error; }

  const meta = (u) => (u && u.user_metadata) || {};
  window.HCMCloud = {
    enabled: !!sb, ready, signIn, signOut, pull, push, deleteAll, rankTop, rankSave, rankRemove, remindGet, remindSet,
    get user() { return user; },
    onChange: (f) => subs.push(f),
    name: (u) => meta(u).full_name || meta(u).name || (u && u.email) || '',
    email: (u) => (u && u.email) || '',
    avatar: (u) => meta(u).avatar_url || meta(u).picture || ''
  };
})();
