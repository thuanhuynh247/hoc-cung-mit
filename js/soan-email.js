'use strict';
/* Bộ soạn email theo khối cho trang quản trị (quan-tri.html), kiểu Beehiiv:
   tiêu đề, đoạn văn (in đậm, nghiêng, link), ảnh, nút, danh sách, hộp ghi chú, đường kẻ, khoảng trống.
   Xuất HTML dùng được trong Gmail/Outlook (bảng + style nội tuyến), máy chủ bọc khung thương hiệu và gửi qua Mailtrap.
   Bản nháp tự lưu trên máy (localStorage). */
window.SoanEmail = function (root, o) {
  const { sb, esc, fmt, NHOM, coKhoa, onSent } = o;
  const SITE = 'https://hoc.huynhanhthuan.com', KEY = 'hcm-soan-nhap-v2';
  const F = "font-family:'Be Vietnam Pro',Arial,Helvetica,sans-serif;";
  const ANH = [['', '(chọn ảnh có sẵn)'], ['mit-chao', 'Mít vẫy chào'], ['mit-vui', 'Mít vui'], ['mit-cup', 'Mít cầm cúp'], ['mit-doc-sach', 'Mít đọc sách'], ['mit-dong-vien', 'Mít động viên'],
    ['bia-toan', 'Bìa Toán'], ['bia-tieng-viet', 'Bìa Tiếng Việt'], ['bia-tieng-anh', 'Bìa Tiếng Anh'], ['bia-thu-thach', 'Bìa Thử thách'], ['san-ngay-ngang', 'Sân trường'], ['email-chao-mung', 'Chào mừng gia đình mới'], ['email-nhac-tuan', 'Nhắc học tuần'], ['email-moi-quay-lai', 'Mời quay lại'], ['email-bao-cao-tuan', 'Báo cáo tuần'], ['email-ban-tin-thang', 'Bản tin tháng'], ['email-bai-moi', 'Bài mới'], ['email-on-thi', 'Mùa ôn thi'], ['email-sinh-nhat', 'Chúc mừng sinh nhật']];
  const KHOI = { h: 'Tiêu đề', p: 'Đoạn văn', img: 'Ảnh', btn: 'Nút', list: 'Danh sách', note: 'Hộp ghi chú', hr: 'Đường kẻ', space: 'Khoảng trống' };
  const blank = (t) => ({ h: { t, v: '' }, p: { t, v: '' }, img: { t, src: '', alt: '', link: '', nho: false }, btn: { t, chu: 'Vào học cùng Mít', link: SITE + '/' },
    list: { t, v: '' }, note: { t, v: '' }, hr: { t }, space: { t } })[t];
  const MAU = {
    thang: { tieu: 'Bản tin tháng của Học cùng Mít', pre: 'Những điều mới trong tháng và một gợi ý nhỏ cho ba mẹ', blocks: [
      { t: 'img', src: SITE + '/img/email/email-ban-tin-thang.jpg', alt: 'Bản tin tháng của Học cùng Mít', link: SITE + '/' },
      { t: 'h', v: 'Chào {ten}, tháng này có gì mới?' },
      { t: 'p', v: 'Cảm ơn ba mẹ đã cùng bé học đều trong tháng qua. Dưới đây là vài điều mới trên Học cùng Mít.' },
      { t: 'list', v: 'Điều mới thứ nhất\nĐiều mới thứ hai\nĐiều mới thứ ba' },
      { t: 'note', v: '<b>Gợi ý cho ba mẹ:</b> mỗi ngày 10–15 phút vào một giờ cố định giúp bé học đều mà không mệt.' },
      { t: 'btn', chu: 'Vào học cùng Mít', link: SITE + '/' }] },
    moi: { tieu: 'Học cùng Mít vừa có bài mới', pre: 'Bé mở app là thấy ngay', blocks: [
      { t: 'img', src: SITE + '/img/email/email-bai-moi.jpg', alt: 'Bài mới trên Học cùng Mít', link: SITE + '/' },
      { t: 'h', v: 'Có bài mới cho bé rồi!' },
      { t: 'p', v: 'Chào {ten}, Học cùng Mít vừa thêm: <b>...</b>' },
      { t: 'p', v: 'Ba mẹ mở app, chọn môn của bé là thấy ngay.' },
      { t: 'btn', chu: 'Xem bài mới', link: SITE + '/' }] },
    thi: { tieu: 'Sắp thi học kỳ: ôn cùng bé 15 phút mỗi ngày', pre: 'Đề ôn tập cho từng lớp đã sẵn sàng', blocks: [
      { t: 'img', src: SITE + '/img/email/email-on-thi.jpg', alt: 'Ôn thi học kỳ', link: SITE + '/' },
      { t: 'h', v: 'Còn khoảng hai tuần nữa là thi học kỳ' },
      { t: 'p', v: 'Chào {ten}, trong Học cùng Mít đã có <b>đề ôn tập</b> cho từng lớp. Bé làm xong biết ngay câu nào cần ôn thêm.' },
      { t: 'list', v: 'Mỗi ngày một đề ngắn, khoảng 15 phút\nCuối tuần in một phiếu cho bé làm trên giấy\nKhen bé khi bé cố gắng, không chỉ khi bé được điểm cao' },
      { t: 'btn', chu: 'Mở đề ôn tập', link: SITE + '/' }] },
    quay: { tieu: 'Mít nhớ bé lắm!', pre: 'Chỉ cần 10 phút để bắt đầu lại', blocks: [
      { t: 'img', src: SITE + '/img/email/email-moi-quay-lai.jpg', alt: 'Mít và các bạn mời bé quay lại', link: SITE + '/' },
      { t: 'h', v: 'Lâu rồi bé chưa ghé Học cùng Mít' },
      { t: 'p', v: 'Chào {ten}, không sao cả, chỉ cần <b>10 phút</b> để bắt đầu lại.' },
      { t: 'note', v: 'Ba mẹ thử hỏi bé: “Hôm nay con muốn học Toán, Tiếng Việt hay Tiếng Anh?”. Được tự chọn, bé sẽ hào hứng hơn.' },
      { t: 'btn', chu: 'Học 10 phút cùng Mít', link: SITE + '/' }] }
  };
  let st;
  try { st = JSON.parse(localStorage.getItem(KEY)); } catch (e) { st = null; }
  if (!st || !Array.isArray(st.blocks)) st = { nhom: 'tat_ca', tieu: '', pre: '', blocks: [{ t: 'h', v: '' }, { t: 'p', v: '' }, blank('btn')] };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* đầy bộ nhớ thì thôi */ } };
  const okUrl = (u) => /^https:\/\/[^\s"<>]+$/.test(u || '');

  /* Chỉ giữ b, i, a(href https/mailto), br; còn lại lấy chữ */
  function clean(node) {
    let out = '';
    node.childNodes.forEach((n) => {
      if (n.nodeType === 3) { out += esc(n.textContent); return; }
      if (n.nodeType !== 1) return;
      const tag = n.tagName, inner = clean(n);
      if (tag === 'B' || tag === 'STRONG' || (n.style && +n.style.fontWeight >= 600)) out += inner ? `<b>${inner}</b>` : '';
      else if (tag === 'I' || tag === 'EM') out += inner ? `<i>${inner}</i>` : '';
      else if (tag === 'A') { const h = n.getAttribute('href') || ''; out += /^(https:\/\/|mailto:)[^\s"<>]+$/.test(h) ? `<a href="${esc(h)}">${inner}</a>` : inner; }
      else if (tag === 'BR') out += '<br>';
      else if (tag === 'DIV' || tag === 'P') out += (out && !/<br>$/.test(out) ? '<br>' : '') + inner;
      else out += inner;
    });
    return out;
  }
  const linkStyle = (h) => h.replace(/<a href="([^"]+)">/g, '<a href="$1" style="color:#2e7a4b;font-weight:600;text-decoration:underline">');

  function blockHtml(b) {
    switch (b.t) {
      case 'h': return b.v.trim() ? `<h2 style="${F}font-size:21px;line-height:1.35;font-weight:700;margin:6px 0 12px;color:#1d2a1b">${esc(b.v)}</h2>` : '';
      case 'p': return b.v.trim() ? `<p style="${F}margin:0 0 16px;font-size:16px;line-height:1.65">${linkStyle(b.v)}</p>` : '';
      case 'img': {
        if (!okUrl(b.src)) return '';
        const w = b.nho ? 180 : 544;
        let im = `<img src="${esc(b.src)}" alt="${esc(b.alt)}" width="${w}" style="display:block;width:100%;max-width:${w}px;height:auto;border:0;border-radius:${b.nho ? 0 : 14}px;margin:0 auto">`;
        if (okUrl(b.link)) im = `<a href="${esc(b.link)}">${im}</a>`;
        return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 18px"><tr><td align="center">${im}</td></tr></table>`;
      }
      case 'btn': return b.chu.trim() && okUrl(b.link) ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 20px"><tr><td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#2e7a4b;border-radius:12px"><a href="${esc(b.link)}" style="display:inline-block;padding:14px 28px;${F}font-size:16px;font-weight:700;color:#ffffff;text-decoration:none">${esc(b.chu)}</a></td></tr></table></td></tr></table>` : '';
      case 'list': { const it = b.v.split('\n').map((x) => x.trim()).filter(Boolean); return it.length ? `<ul style="${F}margin:0 0 16px;padding-left:22px;font-size:16px;line-height:1.6">${it.map((x) => `<li style="margin:0 0 6px">${esc(x)}</li>`).join('')}</ul>` : ''; }
      case 'note': return b.v.trim() ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 18px"><tr><td style="background:#fff6dc;border-left:4px solid #f2b705;border-radius:10px;padding:14px 16px;${F}font-size:15px;line-height:1.6;color:#3d3a26">${linkStyle(b.v)}</td></tr></table>` : '';
      case 'hr': return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 20px"><tr><td style="border-top:1px solid #e4ebe0;font-size:0;line-height:0">&nbsp;</td></tr></table>';
      case 'space': return '<div style="height:16px;line-height:16px;font-size:0">&nbsp;</div>';
    }
    return '';
  }
  const body = () => '<!--html-->' + (st.pre.trim() ? '<!--pre-->' + esc(st.pre.trim()) + '<!--/pre-->' : '') + st.blocks.map(blockHtml).join('');
  const hasContent = () => st.blocks.some((b) => blockHtml(b) && b.t !== 'hr' && b.t !== 'space');

  const inp = 'style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #cbd5c5;font:inherit"';
  function editor(b, i) {
    const tools = `<span class="se-tools"><button type="button" class="ghost se-mini" data-mv="-1" title="Lên">↑</button><button type="button" class="ghost se-mini" data-mv="1" title="Xuống">↓</button><button type="button" class="ghost se-mini" data-dup title="Nhân đôi">⧉</button><button type="button" class="del se-mini" data-rm title="Xoá">✕</button></span>`;
    const rt = (v) => `<div class="se-rtbar"><button type="button" class="ghost se-mini" data-cmd="bold"><b>B</b></button><button type="button" class="ghost se-mini" data-cmd="italic"><i>I</i></button><button type="button" class="ghost se-mini" data-cmd="link">🔗 Link</button><button type="button" class="ghost se-mini" data-cmd="unlink">Bỏ link</button></div>
      <div class="se-rt" contenteditable="true" data-k="v">${v}</div>`;
    let f = '';
    if (b.t === 'h') f = `<input data-k="v" value="${esc(b.v)}" placeholder="Ví dụ: Chào {ten}, tháng này có gì mới?" ${inp}>`;
    else if (b.t === 'p' || b.t === 'note') f = rt(b.v);
    else if (b.t === 'list') f = `<textarea data-k="v" rows="3" placeholder="Mỗi dòng một ý" ${inp}>${esc(b.v)}</textarea>`;
    else if (b.t === 'btn') f = `<div class="se-row"><input data-k="chu" value="${esc(b.chu)}" placeholder="Chữ trên nút" ${inp}><input data-k="link" value="${esc(b.link)}" placeholder="https://..." ${inp}></div>`;
    else if (b.t === 'img') f = `<div class="se-row"><select data-pick ${inp}>${ANH.map((a) => `<option value="${a[0]}">${a[1]}</option>`).join('')}</select>
        <label style="white-space:nowrap"><input type="checkbox" data-k="nho" ${b.nho ? 'checked' : ''}> Ảnh nhỏ ở giữa</label></div>
      <input data-k="src" value="${esc(b.src)}" placeholder="Hoặc dán link ảnh https://... (JPG/PNG)" ${inp} style="margin-top:6px">
      <div class="se-row" style="margin-top:6px"><input data-k="alt" value="${esc(b.alt)}" placeholder="Mô tả ảnh (hiện khi ảnh bị chặn)" ${inp}><input data-k="link" value="${esc(b.link)}" placeholder="Bấm vào ảnh mở link (tuỳ chọn)" ${inp}></div>`;
    else f = `<div class="muted"><small>${b.t === 'hr' ? 'Đường kẻ mảnh ngăn hai phần.' : 'Khoảng trống 16px.'}</small></div>`;
    return `<div class="se-block" data-i="${i}"><div class="se-head"><b>${KHOI[b.t]}</b>${tools}</div>${f}</div>`;
  }

  root.innerHTML = `<style>
    .se-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}
    @media(max-width:860px){.se-grid{grid-template-columns:1fr}}
    .se-block{border:1px solid #e4ebe0;border-radius:12px;padding:10px 12px;margin:0 0 10px;background:#fbfcfa}
    .se-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
    .se-mini{padding:3px 8px;font-size:.85rem;margin-left:4px}
    .se-row{display:flex;gap:6px;align-items:center}
    .se-rtbar{margin-bottom:4px}.se-rtbar .se-mini{margin:0 4px 0 0}
    .se-rt{min-height:64px;padding:8px 10px;border:1px solid #cbd5c5;border-radius:8px;background:#fff;line-height:1.6;outline:none}
    .se-rt:focus{border-color:#2e7a4b}.se-rt a{color:#2e7a4b}
    .se-add button{margin:0 6px 6px 0}
    .se-pv{position:sticky;top:12px}
    .se-dev button{padding:5px 12px}.se-dev button.on{background:#2e7a4b;color:#fff}
    #se-frame{width:100%;height:720px;border:1px solid #e4ebe0;border-radius:12px;background:#eef3ea;display:block;margin:0 auto;transition:width .2s}
  </style>
  <div class="se-grid"><div>
    <p><label>Dùng mẫu <select id="se-mau"><option value="">(chọn mẫu)</option><option value="thang">Bản tin tháng</option><option value="moi">Thông báo bài mới</option><option value="thi">Nhắc ôn thi học kỳ</option><option value="quay">Mời quay lại học</option></select></label>
      <button type="button" class="ghost se-mini" id="se-new">Soạn mới</button></p>
    <p><label>Gửi tới<br><select id="se-nhom" ${inp}>${NHOM.map((n) => `<option value="${n[0]}" ${n[0] === st.nhom ? 'selected' : ''}>${n[1]}</option>`).join('')}</select></label> <span id="se-so" class="muted"></span></p>
    <p><label>Tiêu đề email<br><input id="se-tieu" maxlength="120" value="${esc(st.tieu)}" placeholder="Ngắn, rõ, dưới 60 ký tự" ${inp}></label><small class="muted" id="se-dem"></small></p>
    <p><label>Dòng xem trước <small class="muted">(hiện sau tiêu đề trong hộp thư)</small><br><input id="se-pre" maxlength="140" value="${esc(st.pre)}" placeholder="Một câu tóm tắt hấp dẫn" ${inp}></label></p>
    <div id="se-blocks"></div>
    <div class="se-add"><small class="muted">Thêm khối:</small><br>${Object.keys(KHOI).map((k) => `<button type="button" class="ghost se-mini" data-add="${k}">+ ${KHOI[k]}</button>`).join('')}</div>
    <p class="muted"><small><b>{ten}</b> tự đổi thành tên ba mẹ. Bản nháp tự lưu trên máy này.</small></p>
    <p><button type="button" class="ghost" id="se-thu" ${coKhoa ? '' : 'disabled'}>Gửi thử cho tôi</button> <button type="button" id="se-gui" ${coKhoa ? '' : 'disabled'}>Gửi cho nhóm…</button> <span id="se-msg" class="muted"></span></p>
  </div>
  <div class="se-pv"><div class="se-dev"><button type="button" class="ghost on" data-w="100%">💻 Máy tính</button> <button type="button" class="ghost" data-w="390px">📱 Điện thoại</button> <span class="muted" id="se-st"></span></div>
    <iframe id="se-frame" title="Xem trước email"></iframe></div></div>`;
  const $ = (id) => root.querySelector('#' + id), msg = (t) => { $('se-msg').textContent = t; };

  function drawBlocks() {
    const w = $('se-blocks');
    w.innerHTML = st.blocks.map(editor).join('') || '<p class="muted">Chưa có khối nào. Bấm “+ Đoạn văn” để bắt đầu.</p>';
    w.querySelectorAll('.se-block').forEach((el) => {
      const i = +el.dataset.i, b = st.blocks[i];
      el.querySelectorAll('[data-k]').forEach((x) => {
        const k = x.dataset.k, ev = x.type === 'checkbox' ? 'change' : 'input';
        x.addEventListener(ev, () => { b[k] = x.type === 'checkbox' ? x.checked : x.isContentEditable ? clean(x) : x.value; changed(); });
        if (x.isContentEditable) x.addEventListener('paste', (e) => { e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text/plain')); });
      });
      const pk = el.querySelector('[data-pick]');
      if (pk) pk.onchange = () => { if (!pk.value) return; b.src = SITE + '/img/email/' + pk.value + '.jpg'; b.alt = b.alt || pk.selectedOptions[0].text; b.nho = /^mit-/.test(pk.value); drawBlocks(); changed(); };
      el.querySelectorAll('[data-cmd]').forEach((x) => { x.onmousedown = (e) => e.preventDefault(); x.onclick = () => {
        const ed = el.querySelector('.se-rt'); ed.focus();
        if (x.dataset.cmd === 'link') { const u = prompt('Dán link (bắt đầu bằng https://)', 'https://'); if (!u || !okUrl(u)) return; document.execCommand('createLink', false, u); }
        else document.execCommand(x.dataset.cmd);
        b.v = clean(ed); changed();
      }; });
      el.querySelector('[data-rm]').onclick = () => { st.blocks.splice(i, 1); drawBlocks(); changed(); };
      el.querySelector('[data-dup]').onclick = () => { st.blocks.splice(i + 1, 0, JSON.parse(JSON.stringify(b))); drawBlocks(); changed(); };
      el.querySelectorAll('[data-mv]').forEach((x) => { x.onclick = () => { const j = i + +x.dataset.mv; if (j < 0 || j >= st.blocks.length) return; [st.blocks[i], st.blocks[j]] = [st.blocks[j], st.blocks[i]]; drawBlocks(); changed(); }; });
    });
  }

  let tm = null, last = null;
  const args = () => ({ p_tieu_de: st.tieu, p_than: body(), p_nut_chu: '', p_nut_link: '' });
  async function preview() {
    const r = await sb.rpc('hcm_soan_xem', Object.assign(args(), { p_nhom: st.nhom }));
    if (r.error) { $('se-st').textContent = 'Lỗi xem trước: ' + r.error.message; return null; }
    last = r.data;
    const fr = $('se-frame'), y = fr.contentWindow ? fr.contentWindow.scrollY : 0;
    fr.srcdoc = r.data.html; fr.onload = () => { try { fr.contentWindow.scrollTo(0, y); } catch (e) { /* bỏ qua */ } };
    $('se-so').textContent = `${fmt(r.data.so_nguoi)} gia đình`;
    const q = r.data.quota || {}; $('se-st').textContent = `Còn ${fmt(q.con)} email hôm nay`;
    return r.data;
  }
  function changed() {
    save();
    const n = st.tieu.length; $('se-dem').textContent = n ? ` ${n} ký tự${n > 60 ? ' (dài, dễ bị cắt trên điện thoại)' : ''}` : '';
    clearTimeout(tm); tm = setTimeout(preview, 500);
  }

  $('se-tieu').oninput = (e) => { st.tieu = e.target.value; changed(); };
  $('se-pre').oninput = (e) => { st.pre = e.target.value; changed(); };
  $('se-nhom').onchange = (e) => { st.nhom = e.target.value; changed(); };
  root.querySelectorAll('[data-add]').forEach((x) => { x.onclick = () => { st.blocks.push(blank(x.dataset.add)); drawBlocks(); changed(); const all = root.querySelectorAll('.se-block'); if (all.length) all[all.length - 1].scrollIntoView({ block: 'center' }); }; });
  root.querySelectorAll('[data-w]').forEach((x) => { x.onclick = () => { root.querySelectorAll('[data-w]').forEach((y) => y.classList.toggle('on', y === x)); $('se-frame').style.width = x.dataset.w; }; });
  const load = (m) => { st = Object.assign({ nhom: st.nhom }, JSON.parse(JSON.stringify(m))); $('se-tieu').value = st.tieu; $('se-pre').value = st.pre; drawBlocks(); changed(); };
  $('se-mau').onchange = (e) => { const m = MAU[e.target.value]; e.target.value = ''; if (!m) return; if ((st.tieu || hasContent()) && !confirm('Thay nội dung đang soạn bằng mẫu?')) return; load(m); };
  $('se-new').onclick = () => { if ((st.tieu || hasContent()) && !confirm('Xoá bản nháp và soạn mới?')) return; load({ tieu: '', pre: '', blocks: [{ t: 'h', v: '' }, { t: 'p', v: '' }, blank('btn')] }); };
  const ready = () => { if (!st.tieu.trim() || !hasContent()) { alert('Cần có tiêu đề email và ít nhất một khối có nội dung.'); return false; } return true; };
  $('se-thu').onclick = async () => { if (!ready()) return; msg('Đang gửi thử…'); const r = await sb.rpc('hcm_soan_thu', args()); msg(r.error ? 'Lỗi: ' + r.error.message : 'Đã gửi thử tới ' + r.data + '. Kiểm tra Gmail.'); o.refreshLog && setTimeout(o.refreshLog, 4000); };
  $('se-gui').onclick = async () => {
    if (!ready()) return;
    const d = await preview(); if (!d) return;
    if (!d.so_nguoi) return alert('Nhóm này chưa có gia đình nào.');
    const q = d.quota || {}, moiNgay = Math.max(1, (q.gioi_han_ngay || 140) - 20), ngay = Math.ceil(d.so_nguoi / moiNgay), conThang = (q.gioi_han_thang || 0) - (q.thang || 0);
    if (!confirm(`Gửi “${st.tieu}” tới ${d.so_nguoi} gia đình (${(NHOM.find((n) => n[0] === st.nhom) || [])[1]})?\n\nEmail được gửi dần từ 8 giờ đến 22 giờ, tối đa ${moiNgay} email/ngày, dự kiến ${ngay} ngày.`
      + (d.so_nguoi > conThang ? `\n\nLưu ý: tháng này chỉ còn ${conThang} email, phần còn lại sẽ gửi sang tháng sau.` : '') + '\n\nĐã gửi thử và kiểm tra kỹ chưa?')) return;
    const r = await sb.rpc('hcm_soan_gui', Object.assign(args(), { p_nhom: st.nhom }));
    if (r.error) return alert('Chưa gửi được: ' + r.error.message);
    try { localStorage.removeItem(KEY); } catch (e) { /* bỏ qua */ }
    alert(`Đã xếp ${r.data.so_nguoi} email vào hàng đợi. Theo dõi ở mục “Đợt gửi gần đây”.`); onSent && onSent();
  };
  drawBlocks(); changed();
};
