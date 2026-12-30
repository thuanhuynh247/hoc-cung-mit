/* Tập đọc cùng Mít (lớp 1-2): bé đọc to, máy nghe ngay trên máy của bé rồi phản hồi nhẹ nhàng.
   - Nhận dạng: tinyasr tiếng Việt (Apache 2.0), tệp ở audio/nghe/v1, chỉ tải khi bé vào tập đọc (khoảng 40 MB, một lần).
   - Riêng tư: bản ghi chỉ nằm trong bộ nhớ của trang, không gửi đi, không lưu; rời màn hình là xoá.
   - Máy có thể nghe nhầm nên không chấm đúng/sai: chỉ nói "Mít chưa nghe rõ".
   - Tốc độ tham chiếu cuối năm học theo Chương trình Ngữ văn 2018 (Thông tư 32/2018/TT-BGDĐT): lớp 1 khoảng 40-60, lớp 2 khoảng 60-70 tiếng/phút. */
(function (g) {
  const TD = { TOC: { 1: [40, 60], 2: [60, 70] }, GOC: 'audio/nghe/v1/', TOI_DA: 180 };

  /* ---------- Phần tính toán (kiểm được bằng tests/kiem-tra.js) ---------- */
  const SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  const docSo = (n) => { if (n < 10) return SO[n]; if (n > 99) return String(n); const c = Math.floor(n / 10), d = n % 10; return (c === 1 ? 'mười' : SO[c] + ' mươi') + (d ? ' ' + (d === 1 && c > 1 ? 'mốt' : d === 5 ? 'lăm' : SO[d]) : ''); };
  TD.tieng = (s) => String(s).normalize('NFC').toLowerCase().replace(/\d+/g, (d) => ' ' + docSo(+d) + ' ').split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  /* Chuẩn hoá một tiếng: bỏ khác biệt vị trí dấu (khoẻ/khỏe) và cách phát âm vùng miền (tr/ch, s/x, r/d/gi/v, hỏi/ngã, n/ng, c/t cuối) */
  const DAU = /[\u0300\u0301\u0303\u0309\u0323]/g;
  TD.amChuan = (t) => {
    const f = t.normalize('NFD'); let d = (f.match(DAU) || [''])[0]; if (d === '\u0303') d = '\u0309';
    let s = f.replace(DAU, '').normalize('NFC').replace(/^qu/, 'kw').replace(/^ngh/, 'ng').replace(/^gh/, 'g').replace(/^k(?!h|w)/, 'c').replace(/^tr/, 'ch').replace(/^s/, 'x').replace(/^(gi(?=[^\s])|gi$|r|d|v)/, (m) => (m === 'gi' && t.length === 2 ? 'di' : 'd')).replace(/^([^aeiouyăâêôơư]*)y$/, '$1i');
    s = s.replace(/ng$/, 'n').replace(/c$/, 't');
    return s + d;
  };
  const khop = (a, b) => a === b || TD.amChuan(a) === TD.amChuan(b);
  /* So khớp hai dãy tiếng; trả về với mỗi tiếng của bài: vị trí tiếng nghe được khớp, hoặc -1 */
  TD.so = (a, b) => {
    const n = a.length, m = b.length, D = Array.from({ length: n + 1 }, (_, i) => { const r = new Uint16Array(m + 1); r[0] = i; return r; });
    for (let j = 0; j <= m; j++) D[0][j] = j;
    const K = (i, j) => (khop(a[i - 1], b[j - 1]) ? 0 : 1);
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j - 1] + K(i, j), D[i - 1][j] + 1, D[i][j - 1] + 1);
    const r = new Array(n).fill(-1); let i = n, j = m;
    while (i && j) { if (D[i][j] === D[i - 1][j - 1] + K(i, j)) { if (!K(i, j)) r[i - 1] = j - 1; i--; j--; } else if (D[i][j] === D[i - 1][j] + 1) i--; else j--; }
    return r;
  };
  /* Rút ngắn quãng lặng: bé lớp 1 hay nghỉ giữa từng tiếng, để nguyên thì máy dễ bỏ sót. x: 16 kHz. giay(t) đổi giờ trên bản gọn về giờ thật */
  TD.gon = (x, giu = 0.04) => {
    const F = 320, n = Math.floor(x.length / F), e = new Float32Array(n);
    for (let i = 0; i < n; i++) { let s = 0; for (let j = i * F; j < (i + 1) * F; j++) s += x[j] * x[j]; e[i] = Math.sqrt(s / F); }
    const so = Float32Array.from(e).sort(), nen = so[Math.floor(n * 0.1)] || 0, dinh = so[Math.floor(n * 0.95)] || 0;
    const ng = Math.min(Math.max(nen * 2.5, dinh * 0.06, 0.0015), dinh * 0.4), on = new Uint8Array(n);
    for (let i = 0; i < n; i++) if (e[i] > ng) for (let k = Math.max(0, i - 3); k <= Math.min(n - 1, i + 4); k++) on[k] = 1;
    const G = Math.round(giu * 50), keep = [];
    for (let i = 0; i < n;) { if (on[i]) { keep.push(i++); continue; } let j = i; while (j < n && !on[j]) j++; for (let k = i; k < Math.min(j, i + G); k++) keep.push(k); i = j; }
    const o = new Float32Array(keep.length * F); keep.forEach((k, q) => o.set(x.subarray(k * F, (k + 1) * F), q * F));
    return { x: o, dinh, giay: (t) => { const q = Math.max(0, Math.min(keep.length - 1, Math.floor(t * 50))); return keep.length ? keep[q] / 50 : t; } };
  };
  const raTieng = (ws, giay) => ws.flatMap((w) => TD.tieng(w.text).map((t) => ({ t, a: giay ? giay(w.start) : w.start, b: giay ? giay(w.end) : w.end })));
  /* luot: một hoặc nhiều lượt nghe cùng bản ghi [{ws, giay}]. Tiếng nào có ít nhất một lượt nghe ra thì tính là nghe rõ */
  TD.cham = (text, luot, lop) => {
    const a = TD.tieng(text), ro = a.map(() => false); let toc = 0, nghe = 0;
    luot.forEach((l, k) => {
      const b = raTieng(l.ws, l.giay), r = TD.so(a, b.map((x) => x.t)), co = r.map((j, i) => (j >= 0 ? i : -1)).filter((i) => i >= 0);
      nghe = Math.max(nghe, b.length);
      co.forEach((i) => { ro[i] = true; });
      if (k === 0 && co.length > 5) { const i0 = co[0], i1 = co[co.length - 1], s = b[r[i1]].b - b[r[i0]].a; if (s > 1) toc = Math.round((i1 - i0 + 1) * 60 / s); }
    });
    const n = ro.filter(Boolean).length, ti = a.length ? n / a.length : 0;
    const muc = ti < 0.4 ? 'chua' : ti < 0.75 ? 'mot-phan' : ti < 0.95 ? 'gan-het' : 'het';
    return { a, ro, n, ti, nghe, muc, toc: ti >= 0.75 && a.length >= 15 ? toc : 0, so: toc && TD.TOC[lop] ? (toc < TD.TOC[lop][0] ? -1 : toc > TD.TOC[lop][1] ? 1 : 0) : 0 };
  };
  /* Tách câu, giữ dấu câu; thơ thì mỗi dòng là một câu */
  TD.cau = (text) => (/\n/.test(text) ? text.split('\n') : text.match(/[^.!?]+[.!?]+[”"]?|[^.!?]+$/g) || [text]).map((s) => s.trim()).filter(Boolean);
  TD.bai = (lop) => {
    const co = (g.BAI_TAP_DOC || {})[lop] || [], cu = ((lop === 1 ? g.TV1 : g.TV) || {}).READINGS || [];
    const them = cu.map((r) => ({ muc: 'doan', ten: r.title, text: r.text }));
    return [...co.filter((b) => b.muc === 'cau'), ...them, ...co.filter((b) => b.muc !== 'cau')].map((b) => Object.assign({ id: slug(b.ten), so: TD.tieng(b.text).length }, b));
  };
  const slug = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const TEN_MUC = { cau: ['Đọc câu', 'Câu ngắn, dành cho bé mới biết đọc.'], doan: ['Đọc đoạn ngắn', ''], bai: ['Đọc bài dài hơn', 'Đọc xong một câu thì nghỉ hơi rồi đọc tiếp.'], tho: ['Đọc thơ', 'Nghỉ hơi ở cuối mỗi dòng thơ.'] };
  g.TAPDOC = TD;
  if (!g.document) return;

  /* ---------- Bộ nghe: tải, nạp, nhận dạng ---------- */
  let wk = null, dem = 0, dangNap = null, sanSang = false; const cho = new Map();
  const goi = (viec, them, ch) => new Promise((ok, loi) => { const id = ++dem; cho.set(id, { ok, loi }); wk.postMessage(Object.assign({ id, viec }, them), ch || []); });
  const dongMay = (e) => { if (wk) wk.terminate(); wk = null; sanSang = false; dangNap = null; cho.forEach((c) => c.loi(e || new Error('dừng'))); cho.clear(); };
  const TEP = ['vi-0.bin', 'vi-1.bin', 'vad.bin'], TONG = 38730929;
  TD.hoTro = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && g.WebAssembly && g.Worker && (g.AudioContext || g.webkitAudioContext) && g.AudioWorkletNode && g.DecompressionStream);
  const daCo = async () => { try { return (await Promise.all(TEP.map((f) => caches.match(TD.GOC + f)))).every(Boolean); } catch (e) { return false; } };
  const giaiNen = (parts) => new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const nap = (bao) => dangNap || (dangNap = (async () => {
    let co = 0;
    const tai = async (f) => { const r = await fetch(TD.GOC + f); if (!r.ok) throw new Error('tải ' + f); const rd = r.body.getReader(), ps = []; for (;;) { const { done, value } = await rd.read(); if (done) return ps; ps.push(value); co += value.length; bao(Math.min(1, co / TONG)); } };
    const lay = (f) => fetch(TD.GOC + f).then((r) => { if (!r.ok) throw new Error('tải ' + f); return r.arrayBuffer(); });
    let wasm = await lay('tinyasr-relaxed.wasm');
    if (!WebAssembly.validate(wasm)) wasm = await lay('tinyasr.wasm');
    if (!WebAssembly.validate(wasm)) throw new Error('máy cũ');
    const [p0, p1, v] = await Promise.all(TEP.map(tai));
    const [model, vad] = await Promise.all([giaiNen([...p0, ...p1]), giaiNen(v)]);
    wk = new Worker('js/nghe-worker.js');
    wk.onmessage = (e) => { const c = cho.get(e.data.id); if (!c) return; cho.delete(e.data.id); if (e.data.loi) c.loi(new Error(e.data.loi)); else c.ok(e.data.kq); };
    wk.onerror = (e) => dongMay(new Error(e.message || 'bộ nghe dừng'));
    await goi('nap', { wasm, model, vad }, [wasm, model, vad]); sanSang = true;
  })().catch((e) => { dongMay(e); throw e; }));

  /* ---------- Micro: lấy mẫu 16 kHz ---------- */
  const PROC = `class P extends AudioWorkletProcessor{constructor(){super();this.r=sampleRate/16000;this.t=0;this.p=0;this.q=0;this.o=[]}
process(i){const c=i[0][0];if(!c)return true;const r=this.r,n=c.length,x=new Float32Array(n);
for(let j=0;j<n;j++){const a=j>0?c[j-1]:this.p,b=c[j],d=j+1<n?c[j+1]:c[j];x[j]=r>=2?(a+b+d)/3:b}
let t=this.t;while(t<n-1){const k=Math.floor(t),f=t-k,a=k<0?this.q:x[k];this.o.push(a+(x[k+1]-a)*f);t+=r}
this.t=t-n;this.p=c[n-1];this.q=x[n-1];
if(this.o.length>=1600){const o=Float32Array.from(this.o);this.o=[];this.port.postMessage(o,[o.buffer])}return true}}
registerProcessor("p",P)`;
  const moMic = async (nhan) => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } });
    const ctx = new (g.AudioContext || g.webkitAudioContext)(), u = URL.createObjectURL(new Blob([PROC], { type: 'text/javascript' }));
    try {
      await ctx.audioWorklet.addModule(u);
      const node = new AudioWorkletNode(ctx, 'p'), im = ctx.createGain(); im.gain.value = 0;
      node.port.onmessage = (e) => nhan(e.data); ctx.createMediaStreamSource(stream).connect(node); node.connect(im); im.connect(ctx.destination);   /* Safari chỉ chạy nút xử lý khi có nối ra loa (đã tắt tiếng) */
      if (ctx.state === 'suspended') await ctx.resume();
    } catch (e) { stream.getTracks().forEach((t) => t.stop()); ctx.close(); throw e; } finally { URL.revokeObjectURL(u); }
    return () => { stream.getTracks().forEach((t) => t.stop()); ctx.close().catch(() => { }); };
  };

  /* ---------- Màn hình ---------- */
  let A = null, T = null, lanThu = 0;   /* A: hàm mượn của app.js; T: bài đang đọc */
  TD.gan = (a) => { A = a; };
  const luuKq = (id) => ((A.me() || {}).doc || {})[id];
  const xoaGhi = () => { if (T && T.dongMic) { T.dongMic(); T.dongMic = null; } if (T) { clearInterval(T.dong); if (T.nghe) { T.nghe.pause(); URL.revokeObjectURL(T.nghe.src); T.nghe = null; } T.ghi = []; } };
  /* Rời màn hình: tắt micro, xoá bản ghi, tắt bộ nghe để trả bộ nhớ */
  TD.dung = () => { lanThu++; if (T || wk || dangNap) { xoaGhi(); T = null; dongMay(); } };
  TD.the = (lop) => {
    if (!TD.TOC[lop]) return '';
    const ds = TD.bai(lop), p = A.me(), xong = ds.filter((b) => ((p.doc || {})[b.id] || {}).tot >= 0.75).length;
    return `<button class="td-the" data-act="tap-doc"><img src="img/ai/mit/tai-nghe.webp" alt="" width="72" height="72" loading="lazy"><span><b>Tập đọc cùng Mít</b><span>Em đọc to, Mít lắng nghe và chỉ chỗ cần đọc lại.</span><small>${xong ? `Đã đọc rõ ${xong}/${ds.length} bài` : `${ds.length} bài đọc lớp ${lop}`}</small></span></button>`;
  };
  TD.trangDs = (lop) => {
    const ds = TD.bai(lop), [a, b] = TD.TOC[lop] || [0, 0];
    return `<button class="back" data-act="subject" data-s="tv">← Về Tiếng Việt</button><h1 class="page-title viet">Tập đọc cùng Mít · Lớp ${lop}</h1>
      <p class="sub">Em chọn một bài rồi đọc thật to. Đọc đúng và rõ trước, nhanh dần sau.</p>
      ${['cau', 'doan', 'bai', 'tho'].map((m) => { const L = ds.filter((x) => x.muc === m); if (!L.length) return ''; return `<section class="topic-group"><h2>${TEN_MUC[m][0]}</h2>${TEN_MUC[m][1] ? `<p class="sub">${TEN_MUC[m][1]}</p>` : ''}<div class="topics">${L.map((x) => { const k = luuKq(x.id); return `<button class="topic" data-act="td-bai" data-t="${x.id}"><span class="t-name">${A.esc(x.ten)}</span><span class="t-sgk">${x.so} tiếng</span><span class="t-stat"><small>${k ? `Đã đọc ${k.n} lần${k.tot >= 0.95 ? ' · Mít nghe rõ cả bài' : ''}` : 'Chưa đọc'}</small></span></button>`; }).join('')}</div></section>`; }).join('')}
      <details class="td-ba-me"><summary>Dành cho ba mẹ</summary>
        <p>Chương trình Ngữ văn 2018 đặt mức cuối năm lớp ${lop}: đọc đúng, rõ ràng, khoảng ${a}–${b} tiếng một phút, biết ngắt hơi ở dấu phẩy, dấu kết thúc câu${lop === 1 ? ', cuối dòng thơ' : ', phân biệt lời nhân vật với lời người kể'}. Giữa năm bé đọc chậm hơn là bình thường.</p>
        <p>Giọng của bé được xử lý ngay trên máy này, không gửi lên mạng và không lưu lại. Mít có thể nghe nhầm, nhất là giọng trẻ nhỏ và giọng vùng miền, nên kết quả chỉ để luyện tập, không phải điểm số.</p></details>`;
  };
  const chuTo = () => { let k = 0; const R = T.kq; return TD.cau(T.b.text).map((c, ci) => { const h = A.esc(c).replace(/[\p{L}\p{N}]+/gu, (w) => { if (/^(quot|amp|lt|gt)$/.test(w)) return w; const n = TD.tieng(w).length, ok = !R || R.ro.slice(k, k + n).every(Boolean); k += n; return ok ? w : `<mark>${w}</mark>`; }); return `<span class="td-cau${T.cau === ci ? ' dang' : ''}">${h}</span>`; }).join(T.b.muc === 'tho' ? '<br>' : ' '); };
  const LOI = {
    het: ['cheer', 'Mít nghe rõ hết rồi, em đọc giỏi lắm!'], 'gan-het': ['happy', 'Em đọc tốt lắm! Mít chỉ chưa nghe rõ vài tiếng thôi.'],
    'mot-phan': ['calm', 'Em đã cố gắng rồi! Mình đọc lại từng câu nhé.'], chua: ['calm', 'Mít chưa nghe rõ. Em ngồi gần máy hơn, chỗ yên tĩnh, rồi đọc to lại nhé.']
  };
  const tocLoi = (R) => { const [a, b] = TD.TOC[T.lop], n = `Em đọc khoảng <b>${R.toc} tiếng một phút</b>. `; return n + (R.so < 0 ? `Đọc chậm mà rõ là tốt. Đến cuối năm lớp ${T.lop}, em sẽ đọc được khoảng ${a}–${b} tiếng.` : R.so > 0 ? 'Em đọc nhanh đấy! Nhớ nghỉ hơi ở dấu phẩy và dấu chấm.' : `Vừa đúng mức cuối năm lớp ${T.lop} (${a}–${b} tiếng).`); };
  const cauYeu = () => { let k = 0; return TD.cau(T.b.text).map((c, i) => { const n = TD.tieng(c).length, ok = T.kq.ro.slice(k, k + n).every(Boolean); k += n; return ok ? null : { c, i }; }).filter(Boolean); };
  const khung = () => {
    if (T.tt === 'hoi') return `<div class="td-bang"><p><b>Lần đầu cần tải bộ nghe của Mít (khoảng 40 MB).</b> Chỉ tải một lần, nên dùng Wi-Fi. Sau đó đọc được cả khi mất mạng.</p><button class="btn" data-act="td-tai">Tải bộ nghe</button></div>`;
    if (T.tt === 'tai') return `<div class="td-bang" role="status"><p>Mít đang chuẩn bị tai nghe…</p><progress id="td-tien" max="1" value="${T.tien || 0}"></progress></div>`;
    if (T.tt === 'doc') return `<div class="td-bang doc"><p role="status"><b>Mít đang nghe.</b> ${T.cau >= 0 ? 'Em đọc câu được tô nhé.' : 'Em đọc to cả bài nhé.'}</p><div class="td-song" aria-hidden="true"><i id="td-muc"></i></div><button class="btn" data-act="td-xong">Em đọc xong rồi</button></div>`;
    if (T.tt === 'nghi') return `<div class="td-bang" role="status"><p>Mít đang nghe lại bài đọc của em…</p><progress></progress></div>`;
    if (T.loi) return `<div class="td-bang"><p role="alert">${A.esc(T.loi)}</p>${T.hetCach ? '' : '<button class="btn" data-act="td-doc">Thử lại</button>'}</div>`;
    const mau = '<button class="ghost" data-act="td-mau">🔊 Nghe đọc mẫu</button>';
    if (!T.kq) return `<div class="td-bang"><p>${T.b.thoai ? 'Bài có lời nhân vật trong ngoặc kép. Em đọc lời nhân vật khác với lời kể nhé.' : 'Em nhìn chữ, đọc to và rõ. Gặp dấu phẩy, dấu chấm thì nghỉ hơi.'}</p><div class="row"><button class="btn" data-act="td-doc">🎤 Bắt đầu đọc</button>${mau}</div></div>`;
    const R = T.kq, [m, l] = LOI[R.muc], yeu = R.muc === 'chua' ? [] : cauYeu();
    return `<div class="td-bang kq"><div class="td-mit">${A.mascot(m, 72)}<div role="status"><p><b>${l}</b></p>${R.toc ? `<p>${tocLoi(R)}</p>` : ''}</div></div>
      ${yeu.length ? `<p class="sub">Tiếng gạch chân là tiếng Mít chưa nghe rõ. Cũng có khi Mít nghe nhầm.</p><ul class="td-lai">${yeu.map(({ c, i }) => `<li><span>${A.esc(c)}</span><span class="row"><button class="ghost small" data-act="td-mau" data-i="${i}">🔊 Nghe mẫu</button><button class="btn small" data-act="td-doc" data-i="${i}">🎤 Đọc lại câu</button></span></li>`).join('')}</ul>` : ''}
      <div class="row"><button class="btn${yeu.length ? ' soft' : ''}" data-act="td-doc">🎤 Đọc lại cả bài</button>${T.nghe ? '<button class="ghost" data-act="td-nghe">Nghe giọng của em</button>' : ''}${mau}</div></div>`;
  };
  TD.trangBai = (lop, id) => { if (!T || T.b.id !== id || T.lop !== lop) TD.mo(lop, id); return `<button class="back" data-act="tap-doc">← Chọn bài khác</button><article class="passage td-bai"><img class="passage-pic" src="img/ai/bai-doc/${T.b.id}.webp" alt="" loading="lazy" onerror="this.remove()"><h1>${A.esc(T.b.ten)}</h1><p id="td-chu">${chuTo()}</p></article><div id="td-khung" class="td-khung">${khung()}</div>`; };
  const ve = () => { const k = document.getElementById('td-khung'), c = document.getElementById('td-chu'); if (!T || !k) return; k.innerHTML = khung(); c.innerHTML = chuTo(); };
  const dat = (x) => { Object.assign(T, x); ve(); };
  TD.mo = (lop, id) => { TD.dung(); const b = TD.bai(lop).find((x) => x.id === id); T = { b, lop, tt: 'cho', ghi: [], cau: -1 }; };

  const wav = (x) => { const b = new DataView(new ArrayBuffer(44 + x.length * 2)), s = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
    s(0, 'RIFF'); b.setUint32(4, 36 + x.length * 2, true); s(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 16000, true); b.setUint32(28, 32000, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); s(36, 'data'); b.setUint32(40, x.length * 2, true);
    for (let i = 0; i < x.length; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true); return new Blob([b], { type: 'audio/wav' }); };
  const LOI_MIC = 'Mít chưa dùng được micro. Ba mẹ bấm cho phép trang này dùng micro trong cài đặt trình duyệt, rồi thử lại.';
  const batDau = async (cau) => {
    if (!TD.hoTro()) return dat({ tt: 'cho', hetCach: true, loi: 'Trình duyệt này chưa nghe được giọng đọc. Ba mẹ cập nhật trình duyệt hoặc điện thoại lên bản mới nhé. Em vẫn nghe đọc mẫu và tự đọc theo được.' });
    A.stopRead(); const my = ++lanThu, t = T, con = () => my === lanThu && T === t;
    if (t.nghe) t.nghe.pause();
    if (!sanSang && !dangNap && !t.dongY && !(await daCo())) { if (con()) dat({ tt: 'hoi', loi: '', cauCho: cau }); return; }
    if (!con()) return;
    if (!sanSang) { dat({ tt: 'tai', loi: '' }); try { await nap((x) => { if (con()) { T.tien = x; const p = document.getElementById('td-tien'); if (p) p.value = x; } }); } catch (e) { console.warn(e); if (con()) dat({ tt: 'cho', loi: 'Mít chưa chuẩn bị xong tai nghe. Em kiểm tra mạng rồi thử lại nhé.' }); return; } }
    if (!con()) return;
    t.ghi = []; let dai = 0, dong;
    try { dong = await moMic((x) => { if (!con() || T.tt !== 'doc') return; T.ghi.push(x); dai += x.length; let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); const el = document.getElementById('td-muc'); if (el) el.style.transform = `scaleX(${Math.min(1, m * 2.5).toFixed(2)})`; if (dai > TD.TOI_DA * 16000) docXong(); }); }
    catch (e) { console.warn(e); if (con()) dat({ tt: 'cho', loi: LOI_MIC }); return; }
    if (!con()) return dong();
    t.dongMic = dong; dat({ tt: 'doc', loi: '', cau, kq: cau >= 0 ? t.kq : null });
  };
  const docXong = async () => {
    const t = T, my = lanThu, con = () => my === lanThu && T === t; if (!t || t.tt !== 'doc') return;
    if (t.dongMic) { t.dongMic(); t.dongMic = null; }
    const n = t.ghi.reduce((s, x) => s + x.length, 0), x = new Float32Array(n); let o = 0; t.ghi.forEach((c) => { x.set(c, o); o += c.length; }); t.ghi = [];
    dat({ tt: 'nghi' });
    try {
      const text = t.cau >= 0 ? TD.cau(t.b.text)[t.cau] : t.b.text, G = TD.gon(x), luot = [];
      if (G.x.length > 4800 && G.dinh > 0.002) {
        luot.push({ ws: await goi('nghe', { pcm: G.x }), giay: G.giay }); if (!con()) return;
        if (TD.cham(text, luot, t.lop).ti < 1) { luot.push({ ws: await goi('nghe', { pcm: x }) }); if (!con()) return; }   /* còn tiếng chưa rõ thì nghe lại bản đầy đủ lần nữa */
      }
      let R = TD.cham(text, luot, t.lop);
      if (t.cau >= 0 && t.kq) {   /* đọc lại một câu: gộp vào kết quả cả bài */
        const dau = TD.cau(t.b.text).slice(0, t.cau).reduce((s, c) => s + TD.tieng(c).length, 0), ro = t.kq.ro.slice(); R.ro.forEach((v, i) => { if (v) ro[dau + i] = true; });
        const ti = ro.filter(Boolean).length / ro.length; R = Object.assign({}, t.kq, { ro, ti, muc: ti < 0.4 ? 'chua' : ti < 0.75 ? 'mot-phan' : ti < 0.95 ? 'gan-het' : 'het' });
      } else if (R.muc !== 'chua') { const p = A.me(), d = p.doc || (p.doc = {}), k = d[t.b.id] || (d[t.b.id] = { n: 0, tot: 0 }); k.n++; if (R.toc) k.toc = R.toc; k.luc = Date.now(); }
      if (R.muc !== 'chua') { const k = ((A.me() || {}).doc || {})[t.b.id]; if (k) { k.tot = Math.max(k.tot, Math.round(R.ti * 100) / 100); A.me().updatedAt = Date.now(); A.save(); } }
      if (t.nghe) URL.revokeObjectURL(t.nghe.src);
      dat({ tt: 'cho', kq: R, cau: -1, nghe: n > 8000 ? new Audio(URL.createObjectURL(wav(x))) : null });
      const el = document.getElementById('td-khung'); if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } catch (e) { console.warn(e); if (con()) { dongMay(); dat({ tt: 'cho', cau: -1, loi: 'Mít nghe chưa kịp. Em thử lại nhé.' }); } }
  };
  TD.bam = (act, b) => {
    if (!T) return;
    if (act === 'td-doc') return batDau(b.dataset.i === undefined ? -1 : +b.dataset.i);
    if (act === 'td-tai') { T.dongY = true; return batDau(T.cauCho === undefined ? -1 : T.cauCho); }
    if (act === 'td-xong') return docXong();
    if (act === 'td-nghe' && T.nghe) { A.stopRead(); T.nghe.currentTime = 0; return T.nghe.play().catch(() => { }); }
    if (act === 'td-mau') { if (T.nghe) T.nghe.pause(); A.stopRead(); const cs = TD.cau(T.b.text), t = T; if (b.dataset.i !== undefined) return A.speak(cs[+b.dataset.i]);
      const my = ++lanThu, tiep = (i) => { if (i < cs.length && T === t && my === lanThu) A.speak(cs[i], i > 0, () => setTimeout(() => tiep(i + 1), 350)); }; return tiep(0); }
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden && T && T.tt === 'doc') { xoaGhi(); lanThu++; dat({ tt: 'cho', cau: -1, loi: 'Mít đã tạm dừng nghe vì em rời màn hình. Em đọc lại nhé.' }); } });
})(typeof window !== 'undefined' ? window : globalThis);
