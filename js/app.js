/* Học cùng Mít – giao diện và tiến độ. Toàn bộ dữ liệu lưu trên máy (localStorage), không gửi đi đâu. */
(function () {
  const { shuffle, pick, esc, img, eSrc } = window.U;
  /* Mỗi khối lớp có bộ chủ đề và đề ôn riêng. Thêm lớp mới: thêm tệp chủ đề và một mục ở đây. */
  const mkSubj = (toan, tv, ta) => Object.assign({ toan: { name: 'Toán', topics: toan.topics, color: 'math' }, tv: { name: 'Tiếng Việt', topics: tv.topics, color: 'viet' } }, ta ? { ta: { name: 'Tiếng Anh', topics: ta.topics, color: 'eng', book: 'Tiếng Anh {n} (Global Success)' } } : {});
  const idsOf = (ts) => ts.map((t) => t.id);
  const GRADES = [
    { id: 1, name: 'Lớp 1', subjects: mkSubj(window.TOAN1, window.TV1, window.TA1), tvMod: window.TV1, readN: 3, readTopics: [],
      exams: [
        { id: 'l1-gk-toan', subj: 'toan', name: 'Đề ôn giữa học kì 1 · Toán', topics: ['a1', 'a2', 'a3', 'a4', 'a5'], n: 10, minutes: 30 },
        { id: 'l1-ck-toan', subj: 'toan', name: 'Đề ôn cuối học kì 1 · Toán', topics: idsOf(window.TOAN1.topics), n: 12, minutes: 35 },
        { id: 'l1-gk-tv', subj: 'tv', name: 'Đề ôn giữa học kì 1 · Tiếng Việt', topics: ['b1', 'b2', 'b3', 'b7', 'b8', 'b9'], n: 10, minutes: 30, reading: ['giua'] },
        { id: 'l1-ck-tv', subj: 'tv', name: 'Đề ôn cuối học kì 1 · Tiếng Việt', topics: idsOf(window.TV1.topics), n: 12, minutes: 35, reading: true },
        { id: 'l1-ck-ta', subj: 'ta', name: 'Đề ôn cuối học kì 1 · Tiếng Anh', topics: idsOf(window.TA1.topics.slice(0, 8)), n: 12, minutes: 25 },
        { id: 'l1-hk2-ta', subj: 'ta', name: 'Đề ôn cuối học kì 2 · Tiếng Anh', topics: idsOf(window.TA1.topics.slice(8)), n: 12, minutes: 25 }
      ] },
    { id: 2, name: 'Lớp 2', subjects: mkSubj(window.TOAN, window.TV, window.TA2), tvMod: window.TV, readN: 4, readTopics: ['t11', 't12'],
      exams: [
        { id: 'gk-toan', subj: 'toan', name: 'Đề ôn giữa học kì 1 · Toán', topics: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11'], n: 10, minutes: 35 },
        { id: 'ck-toan', subj: 'toan', name: 'Đề ôn cuối học kì 1 · Toán', topics: idsOf(window.TOAN.topics), n: 15, minutes: 40 },
        { id: 'gk-tv', subj: 'tv', name: 'Đề ôn giữa học kì 1 · Tiếng Việt', topics: ['t1', 't2', 't3', 't5', 't6', 't8', 't9', 't11', 't13'], n: 12, minutes: 35, reading: ['Em lớn lên từng ngày', 'Đi học vui sao'] },
        { id: 'ck-tv', subj: 'tv', name: 'Đề ôn cuối học kì 1 · Tiếng Việt', topics: idsOf(window.TV.topics), n: 16, minutes: 40, reading: true },
        { id: 'ck-ta', subj: 'ta', name: 'Đề ôn cuối học kì 1 · Tiếng Anh', topics: idsOf(window.TA2.topics.slice(0, 8)), n: 14, minutes: 30 },
        { id: 'hk2-ta', subj: 'ta', name: 'Đề ôn cuối học kì 2 · Tiếng Anh', topics: idsOf(window.TA2.topics.slice(8)), n: 14, minutes: 30 }
      ] },
    { id: 3, name: 'Lớp 3', subjects: mkSubj(window.TOAN3, window.TV3, window.TA3), tvMod: window.TV3, readN: 4, readTopics: ['e12', 'e13'],
      exams: [
        { id: 'l3-gk-toan', subj: 'toan', name: 'Đề ôn giữa học kì 1 · Toán', topics: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10'], n: 12, minutes: 40 },
        { id: 'l3-ck-toan', subj: 'toan', name: 'Đề ôn cuối học kì 1 · Toán', topics: idsOf(window.TOAN3.topics), n: 16, minutes: 40 },
        { id: 'l3-gk-tv', subj: 'tv', name: 'Đề ôn giữa học kì 1 · Tiếng Việt', topics: ['e1', 'e2', 'e3', 'e4', 'e7', 'e8', 'e9', 'e10', 'e11', 'e12'], n: 14, minutes: 40, reading: [window.TV3.CHU[0], window.TV3.CHU[1]] },
        { id: 'l3-ck-tv', subj: 'tv', name: 'Đề ôn cuối học kì 1 · Tiếng Việt', topics: idsOf(window.TV3.topics), n: 18, minutes: 40, reading: true },
        { id: 'l3-ck-ta', subj: 'ta', name: 'Đề ôn cuối học kì 1 · Tiếng Anh', topics: idsOf(window.TA3.topics.slice(0, 10)), n: 16, minutes: 35 },
        { id: 'l3-hk2-ta', subj: 'ta', name: 'Đề ôn cuối học kì 2 · Tiếng Anh', topics: idsOf(window.TA3.topics.slice(10)), n: 16, minutes: 35 }
      ] },
    { id: 4, name: 'Lớp 4', subjects: mkSubj(window.TOAN4, window.TV4, window.TA4), tvMod: window.TV4, readN: 5, readTopics: ['h11', 'h12'],
      exams: [
        { id: 'l4-gk-toan', subj: 'toan', name: 'Đề ôn giữa học kì 1 · Toán', topics: ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8'], n: 14, minutes: 40 },
        { id: 'l4-ck-toan', subj: 'toan', name: 'Đề ôn cuối học kì 1 · Toán', topics: idsOf(window.TOAN4.topics), n: 18, minutes: 40 },
        { id: 'l4-gk-tv', subj: 'tv', name: 'Đề ôn giữa học kì 1 · Tiếng Việt', topics: ['h1', 'h2', 'h5', 'h8', 'h9', 'h10', 'h11'], n: 15, minutes: 40, reading: [window.TV4.CHU[0], window.TV4.CHU[1]] },
        { id: 'l4-ck-tv', subj: 'tv', name: 'Đề ôn cuối học kì 1 · Tiếng Việt', topics: idsOf(window.TV4.topics), n: 20, minutes: 40, reading: true },
        { id: 'l4-ck-ta', subj: 'ta', name: 'Đề ôn cuối học kì 1 · Tiếng Anh', topics: idsOf(window.TA4.topics.slice(0, 10)), n: 18, minutes: 35 },
        { id: 'l4-hk2-ta', subj: 'ta', name: 'Đề ôn cuối học kì 2 · Tiếng Anh', topics: idsOf(window.TA4.topics.slice(10)), n: 18, minutes: 35 }
      ] },
    { id: 5, name: 'Lớp 5', subjects: mkSubj(window.TOAN5, window.TV5, window.TA5), tvMod: window.TV5, readN: 5, readTopics: ['k11', 'k12'],
      exams: [
        { id: 'l5-gk-toan', subj: 'toan', name: 'Đề ôn giữa học kì 1 · Toán', topics: ['i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7', 'i8', 'i9'], n: 14, minutes: 40 },
        { id: 'l5-ck-toan', subj: 'toan', name: 'Đề ôn cuối học kì 1 · Toán', topics: idsOf(window.TOAN5.topics), n: 18, minutes: 40 },
        { id: 'l5-gk-tv', subj: 'tv', name: 'Đề ôn giữa học kì 1 · Tiếng Việt', topics: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k9', 'k10', 'k11'], n: 15, minutes: 40, reading: [window.TV5.CHU[0], window.TV5.CHU[1]] },
        { id: 'l5-ck-tv', subj: 'tv', name: 'Đề ôn cuối học kì 1 · Tiếng Việt', topics: idsOf(window.TV5.topics), n: 20, minutes: 40, reading: true },
        { id: 'l5-ck-ta', subj: 'ta', name: 'Đề ôn cuối học kì 1 · Tiếng Anh', topics: idsOf(window.TA5.topics.slice(0, 10)), n: 20, minutes: 40 },
        { id: 'l5-hk2-ta', subj: 'ta', name: 'Đề ôn cuối học kì 2 · Tiếng Anh', topics: idsOf(window.TA5.topics.slice(10)), n: 20, minutes: 40 }
      ] }
  ];
  /* Đề thêm (2026-12-28): giữa học kì 1 môn Tiếng Anh, và đề theo mức độ cho cả ba môn.
     Đề theo mức độ bám ma trận Thông tư 27: 50% mức 1 (nhận biết), 30% mức 2 (thông hiểu), 20% mức 3 (vận dụng, lấy từ Thử thách của Mít). */
  const EXAM_N = { 1: 10, 2: 15, 3: 15, 4: 20, 5: 20 }, EXAM_MIN = { 1: 30, 2: 35, 3: 40, 4: 40, 5: 40 };
  GRADES.forEach((gr) => {
    const pre = gr.id === 2 ? '' : `l${gr.id}-`, half = gr.id < 3 ? 4 : 5, S1 = gr.subjects;
    gr.exams.push({ id: `${pre}gk-ta`, subj: 'ta', name: 'Đề ôn giữa học kì 1 · Tiếng Anh', topics: idsOf(S1.ta.topics.slice(0, half)), n: gr.id < 3 ? 10 : 14, minutes: gr.id < 3 ? 25 : 30 });
    [['toan', S1.toan.topics], ['tv', S1.tv.topics], ['ta', S1.ta.topics.slice(0, half * 2)]].forEach(([k, ts]) => gr.exams.push({ id: `${pre}mt-${k}`, subj: k, name: `Đề cuối học kì 1 theo mức độ · ${S1[k].name}`, topics: idsOf(ts), n: EXAM_N[gr.id], minutes: EXAM_MIN[gr.id], matrix: true, reading: k === 'tv' ? true : undefined }));
    const rank = (e) => ['toan', 'tv', 'ta'].indexOf(e.subj) * 10 + ['gk', 'ck', 'mt', 'hk2'].findIndex((x) => e.id.replace(/^l\d-/, '').startsWith(x));
    gr.exams.sort((a, b) => rank(a) - rank(b));
    /* Đề thi thử đánh số: 8 đề mỗi môn, nội dung cố định nên làm lại hay in ra vẫn đúng đề đó. Đề 1-2 nhẹ, 3-4 đúng ma trận 50/30/20, đề 5 khó hơn.
       Đề 6-8 (2027-01-01, hàm deMoi): kho câu mới, bài đọc riêng, ba đề không trùng câu, chia phần A và B, bản in có phần tự luận. */
    gr.hk1 = { toan: S1.toan.topics, tv: S1.tv.topics, ta: S1.ta.topics.slice(0, half * 2) };
    gr.mocks = Object.keys(gr.hk1).flatMap((k) => [1, 2, 3, 4, 5, 6, 7, 8].map((de) => ({ id: `${pre}ts-${k}-${de}`, de, subj: k, name: `Đề thi thử số ${de} · ${S1[k].name}`, topics: idsOf(gr.hk1[k]), n: EXAM_N[gr.id], minutes: EXAM_MIN[gr.id], matrix: true, reading: k === 'tv' ? true : undefined })));
  });
  /* Số có phần thập phân (lớp 5): dùng dấu phẩy, tách lớp phần nguyên bằng dấu cách. */
  const fmtN = (v) => { const [a, b] = String(v).split(/[.,]/); return a.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (b !== undefined ? ',' + b : ''); };
  const ansN = (q) => (q.dec ? fmtN(q.answer) : q.answer) + (q.unit ? ' ' + q.unit : '');
  const numOk = (q, s) => q.dec ? Math.abs(parseFloat(String(s).replace(',', '.')) - q.answer) < 1e-9 : parseInt(s, 10) === q.answer;
  const addKey = (q, s, k) => { s = s || ''; if (k === ',') return q.dec && s && !s.includes(',') ? s + ',' : s; return s.replace(',', '').length >= (q.digits || 3) ? s : s + k; };
  const READY = GRADES.filter((x) => !x.soon);
  /* Thử thách của Mít (bài nâng cao: Toán ở js/thu-thach.js, Tiếng Việt ở js/thu-thach-tv.js, Tiếng Anh ở js/thu-thach-ta.js): mở khi đạt 2 sao ở bài liên quan, không tính múi mít, không lên bảng xếp hạng */
  READY.forEach((gr) => { const of = (src, subj) => ((window[src] || {})[gr.id] || []).map((t) => Object.assign({}, t, { subj, grade: gr.id })); gr.challenge = of('THUTHACH', 'toan').concat(of('THUTHACH_TV', 'tv'), of('THUTHACH_TA', 'ta')); });
  const CHALL = READY.flatMap((gr) => gr.challenge);
  const gradeOf = (p) => READY.find((x) => x.id === ((p && p.grade) || 2)) || READY.find((x) => x.id === 2);
  const topicsOf = (gr) => Object.keys(gr.subjects).flatMap((k) => gr.subjects[k].topics.map((t) => ({ ...t, subj: k, grade: gr.id })));
  const EVERY = READY.flatMap(topicsOf);
  const topicById = (id) => EVERY.find((t) => t.id === id) || CHALL.find((t) => t.id === id);
  /* Khối lớp của bé đang học quyết định môn, chủ đề và đề ôn hiển thị */
  let G = READY[1], SUBJECTS = G.subjects, EXAMS = G.exams, ALL_TOPICS = topicsOf(G);
  const useGrade = () => { G = gradeOf(me()); SUBJECTS = G.subjects; EXAMS = G.exams; ALL_TOPICS = topicsOf(G); };
  const AVATARS = ['🐰', '🐱', '🐶', '🐻', '🐼', '🦊', '🐯', '🐸', '🐵', '🐧', '🦄', '🐢', '🐬', '🦉', '🐥', '🐨', '🐘', '🦒', '🦁', '🐿️', '🦔', '🦦', '🐃', '🦜', '🐳', '🦌', '🦘', '🦓', '🦛', '🦀', '🐙', '🐝', '🐞', '🦚', '🐈', '🐕', '🐷', '🐮', '🐐', '🐓', '🐭', '🐌', '🦕'];
  /* Hình con vật vẽ sẵn (Fluent Emoji, MIT) để mọi máy hiển thị giống nhau; hồ sơ vẫn lưu ký tự emoji như cũ */
  const AV_IMG = { '🐰': 'rabbit', '🐱': 'cat', '🐶': 'dog', '🐻': 'bear', '🐼': 'panda', '🦊': 'fox', '🐯': 'tiger', '🐸': 'frog', '🐵': 'monkey', '🐧': 'penguin', '🦄': 'unicorn', '🐢': 'turtle', '🐬': 'dolphin', '🦉': 'owl', '🐥': 'chick', '🐨': 'koala', '🐘': 'elephant', '🦒': 'giraffe', '🦁': 'lion', '🐿️': 'squirrel', '🦔': 'hedgehog', '🦦': 'otter', '🐃': 'buffalo', '🦜': 'parrot', '🐳': 'whale', '🦌': 'deer', '🦘': 'kangaroo', '🦓': 'zebra', '🦛': 'hippo', '🦀': 'crab', '🐙': 'octopus', '🐝': 'bee', '🐞': 'ladybug', '🦚': 'peacock', '🐈': 'cat2', '🐕': 'dog2', '🐷': 'pig', '🐮': 'cow', '🐐': 'goat', '🐓': 'rooster', '🐭': 'mouse', '🐌': 'snail', '🦕': 'dinosaur' };
  const avPath = (n) => `img/ai/av/${n}.webp`;
  const avImg = (a) => (AV_IMG[a] ? `<img class="av-img" src="${avPath(AV_IMG[a])}" alt="" width="64" height="64" loading="lazy" draggable="false">` : esc(a || ''));
  const stImg = (k, alt = '') => `<img class="sticker-img" src="img/ai/nhan/${k}.webp" alt="${esc(alt)}" width="64" height="64" loading="lazy" draggable="false">`;
  /* Nhãn dán: bé nhận một nhãn sau mỗi lượt làm tốt (thưởng theo cả bài, không thưởng từng cú bấm) */
  const STICKERS = ['apple', 'mango', 'watermelon', 'pineapple', 'strawberry', 'grapes', 'banana', 'coconut', 'cherries', 'peach', 'ball', 'kite', 'teddy', 'balloon', 'gift', 'cupcake', 'lollipop', 'candy', 'butterfly', 'bee', 'duck', 'fish', 'buffalo', 'lotus', 'sunflower', 'tulip', 'rainbow', 'sun', 'moon', 'star', 'party', 'trophy', 'medal', 'bicycle', 'boat', 'bus', 'school', 'books', 'crayon', 'owl', 'lantern', 'carplantern', 'mooncake', 'banhchung', 'lixi', 'apricot', 'nonla', 'dragonfly', 'spintop', 'pho', 'banhmi', 'sugarcane', 'dragonfruit', 'rambutan', 'lychee', 'puppet', 'paperboat', 'peachblossom', 'kumquat', 'firework', 'dragonboat', 'kite2', 'drum', 'bookbag', 'xmas', 'snowman', 'icecream', 'sandcastle', 'shell', 'watermelon2', 'rainboot', 'umbrella2', 'leaf', 'acorn', 'sun2'];

  /* ---------- Lưu trữ ---------- */
  const KEY = 'hoc-cung-mit.v1';
  const blank = () => ({ profiles: [], deleted: [], current: null, settings: { eyeMin: 20, autoRead: false, sound: true, dayMin: 0, effects: true } });
  let DB = blank();
  try { const raw = localStorage.getItem(KEY); if (raw) DB = Object.assign(blank(), JSON.parse(raw)); } catch (e) { /* trình duyệt chặn lưu trữ */ }
  /* Cây mít: bậc thành thạo từng bài (js/cay-mit.js). Hồ sơ cũ chỉ có sao thì đổi sang bậc, giữ nguyên số sao */
  const CM = window.CAYMIT, HQ = window.HUQUA;
  const monOf = (id) => (topicById(id) || {}).subj;
  const migrateAll = () => { const now = Date.now(); DB.profiles.forEach((p) => Object.values(p.stats || {}).forEach((s) => CM.migrate(s, now))); };
  migrateAll();
  const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { } };
  const save = () => { saveLocal(); scheduleSync(); };

  /* ---------- Đồng bộ tài khoản ba mẹ ---------- */
  const Cloud = window.HCMCloud || { enabled: false, user: null };
  let syncTimer = null, syncState = '', remind = null;
  const payload = () => ({ v: 1, profiles: DB.profiles, deleted: DB.deleted || [] });
  const stamp = (p) => (p.updatedAt || p.created || 0);
  const merge = (remote) => {
    if (!remote) return;
    const del = new Set([...(DB.deleted || []), ...(remote.deleted || [])]);
    const map = new Map();
    [...(remote.profiles || []), ...DB.profiles].forEach((p) => { if (!p || del.has(p.id)) return; const cur = map.get(p.id); if (!cur || stamp(p) > stamp(cur)) map.set(p.id, p); });
    DB.profiles = [...map.values()].sort((a, b) => (a.created || 0) - (b.created || 0));
    DB.deleted = [...del].slice(-200);
    if (DB.current && !DB.profiles.some((p) => p.id === DB.current)) DB.current = null;
    migrateAll();
  };
  const refreshAcct = () => { const el = document.getElementById('sync-state'); if (el) el.textContent = syncState; };
  const scheduleSync = () => {
    if (!Cloud.enabled || !Cloud.user) return;
    clearTimeout(syncTimer); syncState = 'Đang lưu…'; refreshAcct();
    syncTimer = setTimeout(async () => {
      try { await Cloud.push(payload()); syncState = 'Đã lưu vào tài khoản.'; } catch (e) { syncState = 'Chưa lưu được lên tài khoản (mất mạng?). Tiến độ vẫn giữ trên máy này.'; }
      refreshAcct();
    }, 1200);
  };
  const syncNow = async () => {
    if (!Cloud.user) return;
    try {
      syncState = 'Đang tải tiến độ từ tài khoản…'; refreshAcct();
      merge(await Cloud.pull()); saveLocal();
      await Cloud.push(payload());
      syncState = 'Đã đồng bộ với tài khoản.'; rankSync(); Cloud.remindGet().then((v) => { if (v !== remind) { remind = v; if (S.view === 'parent') render(); } });
    } catch (e) { console.warn(e); syncState = 'Chưa đồng bộ được. Kiểm tra mạng rồi tải lại trang.'; }
    if (['profiles', 'home', 'parent'].includes(S.view)) render(); else refreshAcct();
  };
  const me = () => DB.profiles.find((p) => p.id === DB.current);
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const streak = (p) => { let n = 0; const d = new Date(); for (;;) { const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; if (p.days && p.days[k]) { n++; d.setDate(d.getDate() - 1); } else break; } return n; };
  const topicStat = (p, id) => (p.stats && p.stats[id]) || { n: 0, c: 0, best: 0, runs: 0 };
  const CM_IMG = ['hat', 'nay-mam', 'mam', 'ra-hoa', 'chin-qua'];
  const lvIc = (lv) => `<img class="lv-ico" src="img/ai/cm/${CM_IMG[lv || 0]}.webp" width="22" height="22" alt="${CM.LV[lv || 0].ic}">`;
  const lvTag = (lv) => `<span class="lv lv${lv || 0}" title="${CM.LV[lv || 0].y}">${lvIc(lv)} ${CM.LV[lv || 0].ten}</span>`;
  /* Tuần này (từ thứ Hai): các bài lên bậc, số phút học; lưu tóm tắt vào profile.wk để email tuần đọc */
  const weekUps = (p) => { const t0 = mondayOf().getTime(), m = new Map(); (p.lvLog || []).filter((x) => x.t >= t0 && x.to > x.from).forEach((x) => m.set(x.id, Math.max(m.get(x.id) || 0, x.to))); return m; };
  const weekMin = (p) => { const k0 = ymd(mondayOf()); return Math.floor(Object.entries(p.secs || {}).filter(([k]) => k >= k0).reduce((a, [, v]) => a + (+v || 0), 0) / 60); };
  const dueIds = (p) => CM.dueList(p.stats || {}, topicsOf(gradeOf(p)).map((t) => t.id), Date.now());
  const wkSummary = (p) => { const up = [...weekUps(p).entries()], hoa = up.filter(([, lv]) => lv >= 3);
    return { tuan: ymd(mondayOf()), phut: weekMin(p), len: hoa.length, ten: hoa.slice(0, 3).map(([id]) => (topicById(id) || {}).name || id), moi: up.length, on: dueIds(p).length }; };
  /* ---------- Bảng xếp hạng theo khối ---------- */
  const TINH = ['An Giang', 'Bắc Ninh', 'Cà Mau', 'Cao Bằng', 'Cần Thơ', 'Đà Nẵng', 'Đắk Lắk', 'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Nội', 'Hà Tĩnh', 'Hải Phòng', 'TP. Hồ Chí Minh', 'Huế', 'Hưng Yên', 'Khánh Hòa', 'Lai Châu', 'Lâm Đồng', 'Lạng Sơn', 'Lào Cai', 'Nghệ An', 'Ninh Bình', 'Phú Thọ', 'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị', 'Sơn La', 'Tây Ninh', 'Thái Nguyên', 'Thanh Hóa', 'Tuyên Quang', 'Vĩnh Long'];
  const fold = (x) => (x || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();
  const schoolKey = (p) => { const k = fold(p.school).replace(/\b(truong|tieu hoc|th|ptcs|thcs|pt|lien cap)\b/g, '').replace(/[^a-z0-9]/g, ''); return k ? (k + '@' + fold(p.province).replace(/[^a-z0-9]/g, '')).slice(0, 80) : ''; };
  const mondayOf = (d = new Date()) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  /* Múi mít trong tuần (từ thứ Hai), tính lại từ lịch sử làm bài nên không cần lưu thêm */
  /* Bảng tuần xếp theo điểm chăm (nỗ lực), không theo điểm cao: mỗi phút học 1 điểm, mỗi bài lên bậc cây mít 10 điểm. Cột mit_tuan giữ tên cũ */
  const weekMit = (p) => weekMin(p) + 10 * weekUps(p).size;
  const rankRow = (p) => ({ id: p.id, khoi: (p.grade || 2), ten: (p.name || '').slice(0, 16), con_vat: (p.avatar || '').slice(0, 8), lop: (p.cls || '').slice(0, 8), truong: (p.school || '').slice(0, 60), truong_key: schoolKey(p), tinh: (p.province || '').slice(0, 30), tuan: ymd(mondayOf()), mit_tuan: Math.min(5000, weekMit(p)), mit_tong: Math.min(1000000, p.mit || 0) });
  let rankTimer = null;
  const rankSync = (removeIds = []) => {
    if (!Cloud.enabled || !Cloud.user || !Cloud.rankSave) return;
    clearTimeout(rankTimer);
    rankTimer = setTimeout(async () => {
      try {
        const off = DB.profiles.filter((p) => !p.rank).map((p) => p.id).concat(removeIds);
        await Cloud.rankRemove([...new Set(off)]);
        await Cloud.rankSave(DB.profiles.filter((p) => p.rank && p.name).map(rankRow));
      } catch (e) { console.warn('xep hang', e); }
    }, 800);
  };
  const starsFor = (score, total) => { const r = score / total; return r >= 0.9 ? 3 : r >= 0.7 ? 2 : r >= 0.5 ? 1 : 0; };

  /* ---------- Âm thanh, giọng đọc ---------- */
  const sfx = (name) => { if (!window.AM) return; window.AM.on = DB.settings.sound !== false; window.AM.play(name); };
  const fxOn = () => DB.settings.effects !== false && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const canSpeak = 'speechSynthesis' in window;
  /* Chọn giọng tiếng Việt tốt nhất trên máy. Nhiều điện thoại Android liệt kê tiếng Việt nhưng thật ra đọc bằng giọng tiếng Anh,
     nên chỉ đọc khi tìm được giọng có mã ngôn ngữ vi. */
  let viVoice = null, voicesLoaded = false;
  const loadVoices = () => {
    if (!canSpeak) return;
    const vs = speechSynthesis.getVoices(); if (!vs.length) return;
    voicesLoaded = true;
    const vi = vs.filter((v) => /^vi([-_]|$)/i.test(v.lang.replace('_', '-')));
    const score = (v) => (/natural|online|neural|hoaimy|namminh|linh|google/i.test(v.name) ? 2 : 0) + (v.localService ? 0 : 1);
    viVoice = vi.sort((a, b) => score(b) - score(a))[0] || null;
  };
  if (canSpeak) { loadVoices(); try { speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch (e) { speechSynthesis.onvoiceschanged = loadVoices; } }
  const toast = (html, ms = 5000) => {
    let t = document.getElementById('toast'); if (t) t.remove();
    t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); t.innerHTML = html;
    document.body.appendChild(t); setTimeout(() => t.remove(), ms);
  };
  const NO_VOICE = 'Máy này chưa có giọng đọc tiếng Việt. Ba mẹ xem cách cài trong <b>Góc phụ huynh</b> nhé.';
  const GI = window.GIONG || { play: () => false, stop: () => { }, has: () => false, LOI: {} };
  const L = GI.LOI;
  /* Lời Mít nói (khen, động viên): chỉ phát tệp thu sẵn, không dùng giọng máy để tránh giọng lạ */
  const say = (line, delay = 0) => { if (DB.settings.sound === false || DB.settings.voiceFb === false) return; setTimeout(() => GI.play(line), delay); };
  /* Đọc câu text: ưu tiên giọng thu sẵn (cả câu hoặc ghép mảnh), thiếu thì dùng giọng máy; đọc xong gọi done (nếu có) */
  const speak = (text, quiet, done) => {
    machSeq++;
    if (canSpeak) speechSynthesis.cancel();
    if (GI.play(text, done)) return;
    if (!canSpeak) { if (!quiet) toast(NO_VOICE); return; }
    if (!viVoice) loadVoices();
    if (!viVoice) { if (!quiet && voicesLoaded) toast(NO_VOICE); if (voicesLoaded) return; }
    try {
      GI.stop();
      const u = new SpeechSynthesisUtterance(text.replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/°/g, ' độ').replace(/m²/g, 'mét vuông').replace(/☐/g, 'ô trống').replace(/−/g, ' trừ ').replace(/\+/g, ' cộng ').replace(/×/g, ' nhân ').replace(/…/g, ' chấm chấm ').replace(/\bcm\b/g, 'xăng-ti-mét').replace(/\bdm\b/g, 'đề-xi-mét').replace(/\bkg\b/g, 'ki-lô-gam').replace(/(\d) l\b/g, '$1 lít'));
      u.lang = 'vi-VN'; u.rate = 0.85;
      if (viVoice) u.voice = viVoice;
      if (done) { const my = ++machSeq; u.onend = () => { if (my === machSeq) done(); }; }
      speechSynthesis.speak(u);
    } catch (e) { }
  };
  let readSeq = 0, machSeq = 0;
  /* Đọc câu hỏi rồi lần lượt từng đáp án chữ/số (bé lớp 1 chưa đọc thạo); đáp án đang đọc được tô sáng */
  const optText = (o) => (o === null || o === undefined || (o && o.html)) ? '' : String(o);
  const markOpt = (i) => document.querySelectorAll('.opt').forEach((b) => b.classList.toggle('reading', +b.dataset.i === i));
  /* Câu đọc hiểu trong đề có thêm “Câu 1 (đọc hiểu):” ở đầu, bỏ đi khi đọc để dùng đúng giọng đã thu */
  const docCau = (q) => q.q.replace(/^Câu \d+ \(đọc hiểu\): /, '');
  const readAll = (quiet) => {
    const Q = S.quiz, q = Q && Q.items[Q.i]; if (!q) return;
    const opts = q.kind === 'mc' && !Q.answered && !(GI.noOpts && GI.noOpts(q.q)) ? q.options.map(optText) : [];
    const my = ++readSeq, at = Q.i, alive = () => my === readSeq && S.quiz === Q && Q.i === at;
    const next = (k) => {
      while (k < opts.length && !opts[k]) k++;
      if (!alive() || k >= opts.length) { if (alive()) markOpt(-1); return; }
      markOpt(k);
      const then = () => { if (alive()) setTimeout(() => next(k + 1), 300); };
      if (Q.subj === 'ta' && GI.isEn && GI.isEn(opts[k]) && !GI.can(opts[k])) speakEn(opts[k], false, then); else speak(opts[k], true, then);
    };
    markOpt(-1);
    speak(docCau(q), quiet, opts.some(Boolean) ? () => { if (alive()) setTimeout(() => next(0), 400); } : null);
  };
  const stopRead = () => { readSeq++; machSeq++; GI.stop(); if (canSpeak) try { speechSynthesis.cancel(); } catch (e) { } markOpt(-1); };

  /* Giọng tiếng Anh của trình duyệt cho môn Tiếng Anh (không tạo tệp âm thanh). Máy không có giọng thì hiện chữ để bé đọc. */
  let enVoice = null;
  const pickEn = () => { if (!canSpeak) return null; const vs = speechSynthesis.getVoices().filter((v) => /^en[-_]/i.test(v.lang)); return vs.find((v) => /en[-_](US|GB)/i.test(v.lang) && /female|samantha|google|zira|aria|jenny|libby|sonia/i.test(v.name)) || vs.find((v) => /en[-_](US|GB)/i.test(v.lang)) || vs[0] || null; };
  const speakEn = (text, slow, done) => {
    if (text && GI.playEn && GI.playEn(text, slow, done)) { if (canSpeak) speechSynthesis.cancel(); return; }
    if (!text || !canSpeak) return;
    if (!enVoice) enVoice = pickEn();
    try { GI.stop(); speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = enVoice ? enVoice.lang : 'en-US'; if (enVoice) u.voice = enVoice; u.rate = slow ? 0.55 : 0.8; if (done) { const my = ++machSeq; u.onend = () => { if (my === machSeq) done(); }; } speechSynthesis.speak(u); } catch (e) { }
  };
  const enBtn = (q, shown) => `<div class="en-listen">${canSpeak || (GI.hasEn && GI.hasEn(q.en)) ? `<button class="btn en-play" data-act="speak-en" aria-label="Nghe tiếng Anh">🔊 Nghe</button><button class="ghost small" data-act="speak-en" data-slow="1" aria-label="Nghe chậm">🐢 Nghe chậm</button>` : ''}${shown || !(canSpeak || (GI.hasEn && GI.hasEn(q.en))) || !q.listen ? `<span class="en-text" lang="en">${esc(q.en)}</span>` : ''}</div>`;

  /* Pháo giấy cuối bài: vẽ trên canvas, khoảng 2 giây, chạm là tắt, không chạy khi máy bật "giảm chuyển động" */
  const confetti = () => {
    if (!fxOn()) return;
    const c = document.createElement('canvas'); c.className = 'confetti'; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    const W = c.width = innerWidth * (devicePixelRatio || 1), H = c.height = innerHeight * (devicePixelRatio || 1), x = c.getContext('2d');
    const cols = ['#e8a521', '#2e7a4b', '#2e6fb8', '#b0532c', '#c9d86a', '#f19a8c'];
    const P = Array.from({ length: 110 }, () => ({ x: W * (0.2 + Math.random() * 0.6), y: H * 0.35, vx: (Math.random() - 0.5) * W * 0.018, vy: -H * (0.012 + Math.random() * 0.016), s: (6 + Math.random() * 7) * (devicePixelRatio || 1), r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: pick(cols), round: Math.random() < 0.3 }));
    const t0 = performance.now(); let stop = false;
    const end = () => { stop = true; c.remove(); };
    c.addEventListener('pointerdown', end);
    const step = (t) => {
      if (stop) return;
      const k = (t - t0) / 2200; if (k > 1) return end();
      x.clearRect(0, 0, W, H); x.globalAlpha = k > 0.75 ? (1 - k) * 4 : 1;
      P.forEach((p) => { p.vy += H * 0.0006; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; if (p.round) { x.beginPath(); x.arc(0, 0, p.s / 2, 0, 7); x.fill(); } else x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); });
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* ---------- Sinh lượt học ---------- */
  const levelAt = (i, n) => (i < n * 0.3 ? 1 : i < n * 0.7 ? 2 : 3);
  const clampLv = (x) => Math.max(1, Math.min(3, x));
  /* Độ khó tự điều chỉnh cho thử thách (giai đoạn 3):
     - giữa các lượt: cups[id].lv = 1 (dễ hơn), 2 (vừa), 3 (khó hơn); lượt đạt >= 75% thì tăng, dưới 50% thì giảm.
     - trong một lượt: sai sau khi thử lại thì câu kế tiếp hạ một mức; đúng ngay 3 câu liền thì câu kế tiếp nâng một mức. */
  const chAdapt = (Q) => {
    if (Q.mode !== 'challenge' || Q.cupId || Q.i + 1 >= Q.items.length) return;
    const ok = Q.results[Q.i], d = !ok ? -1 : Q.streak >= 3 ? 1 : 0;
    if (!d) return;
    const nx = Q.items[Q.i + 1], lv = clampLv((nx.level || 2) + d);
    if (lv === nx.level) return;
    const q = makeQuestion(Q.topicIds, lv, new Set(Q.items.map((x) => x.q + JSON.stringify(x.options || x.answer) + (x.visual || '').length)));
    if (q) Q.items[Q.i + 1] = q;
  };
  /* Hình minh hoạ tự động cho câu Toán/Tiếng Việt chưa có hình: hình các sự vật trong đề, bỏ những từ có trong đáp án và phương án để không lộ đáp án */
  /* Nền trang chủ theo mùa, lễ (giờ máy của bé) */
  const season = (d = new Date()) => { const md = (d.getMonth() + 1) * 100 + d.getDate();
    if (md >= 115 && md <= 228) return 'tet'; if (md >= 501 && md <= 531) return 'mua-mua'; if (md >= 601 && md <= 820) return 'he';
    if (md >= 821 && md <= 915) return 'khai-giang'; if (md >= 916 && md <= 1015) return 'trung-thu'; if (md >= 1016 && md <= 1104) return 'mua-mua';
    if (md >= 1105 && md <= 1125) return '20-11'; return ''; };
  const passSlug = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const TA_IDS = new Set(READY.flatMap((g) => (g.subjects.ta ? g.subjects.ta.topics.map((t) => t.id) : [])));
  const autoPics = (q, t) => {
    if (q.visual || q.noPic || t.subj === 'ta' || TA_IDS.has(t.id) || q.kind === 'order' || q.kind === 'spell') return q;
    const opt = (q.options || []).map((o) => (typeof o === 'string' ? o : o.t || '')).join(' ') + ' ' + (typeof q.answer === 'string' ? q.answer : '');
    const ns = window.U.picWords(q.q, opt);
    if (ns.length) q.visual = `<div class="pic-sum">${ns.slice(0, 3).map((n) => img(n, '', 'pic big')).join('')}</div>`;
    return q;
  };
  /* Gợi ý 3 bậc cho bài luyện Toán thường: 1 nhắc ý (js/goi-y-toan.js, không trừ gì), 2 làm mẫu và che kết quả (đúng có trợ giúp),
     3 lời giải (tính là chưa đúng, sau đó Mít cho một câu tương tự để gỡ) */
  const maskAns = (q) => { const t = q.explain || ''; if (!t) return null;
    const cands = q.kind === 'num' ? [fmtN(q.answer), String(q.answer).replace('.', ',')] : q.kind === 'mc' && typeof q.options[q.answer] === 'string' ? [q.options[q.answer]] : [];
    for (const a of cands) { const i = t.lastIndexOf(a); if (a && i >= 0 && !(/\d/.test(t[i - 1] || '') || /\d/.test(t[i + a.length] || ''))) return t.slice(0, i) + '?' + t.slice(i + a.length); }
    const parts = t.split(/;\s|\.\s/); return parts.length > 1 ? parts[0] + '…' : null; };
  const addHints = (q, t) => {
    if (q.hints || t.subj !== 'toan' || !q.explain || !(window.GOIY_TOAN || {})[t.id]) return q;
    const m = maskAns(q);
    q.hints = [esc(window.GOIY_TOAN[t.id]), ...(m && m !== q.explain ? [`Làm mẫu: ${esc(m)}`] : []), `Lời giải: ${esc(q.explain)}`]; q.autoHint = true;
    return q;
  };
  /* Đang dựng đề đánh số thì chỉ dùng kho câu của đợt ra đề đó ('gens0' cho đề 1-5, 'gens1' cho đề 6-8), để thêm bài tập mới không làm đổi đề */
  let deSo = '';
  const makeQuestion = (topicIds, lv, seen) => {
    for (let k = 0; k < 12; k++) {
      const t = topicById(pick(topicIds));
      const q = addHints(autoPics(pick((deSo && t[deSo]) || t.gens)(lv), t), t);
      const sig = q.q + JSON.stringify(q.options || q.answer) + (q.visual || '').length;
      if (!seen.has(sig) || k === 11) { seen.add(sig); q.topic = t.id; q.level = lv; return q; }
    }
  };
  /* Đề Tiếng Việt: mở đầu bằng một bài đọc và 4 câu hỏi về bài đó, giống phần Đọc hiểu của đề kiểm tra thật */
  const readingBlock = (chus, de) => {
    const pool = G.tvMod.READINGS.filter((r) => !chus || chus.includes(r.chu));
    const r = de ? window.ONTHI.seeded('doc-' + G.id, () => shuffle(pool))[(de - 1) % pool.length] : pick(pool);
    return shuffle(r.qs).slice(0, G.readN).map(([q, a, w], i) => Object.assign(window.U.mc(`Câu ${i + 1} (đọc hiểu): ${q}`, a, w, { passage: { title: r.title, text: r.text }, explain: `Đọc lại bài “${r.title}”: ${a}${/[.!?]$/.test(a) ? '' : '.'}` }), { topic: r.topic || (r.chu === 'Em lớn lên từng ngày' || r.chu === 'Đi học vui sao' ? 't11' : 't12'), level: 2 }));
  };
  /* Đề theo mức độ: mức 1 và 2 từ bài học, mức 3 từ các dạng Thử thách của môn (mỗi câu một dạng) */
  const matrixSet = (topicIds, n, subj, reading, de) => {
    const [pe, ph] = de && de < 3 ? [0.6, 0.1] : de === 5 ? [0.4, 0.3] : [0.5, 0.2];
    const hard = Math.round(n * ph), easy = Math.round(n * pe), head = reading ? readingBlock(reading === true ? null : reading, de) : [];
    const ids = reading ? topicIds.filter((id) => !G.readTopics.includes(id)) : topicIds, mid = Math.max(0, n - hard - easy - head.length), seen = new Set();
    /* Câu mức 1 và mức 2 lấy nối tiếp từ một lượt xáo bài, để đề phủ được nhiều bài nhất */
    let queue = [];
    const take = (list) => { if (!queue.length) queue = shuffle(list); return queue.pop(); };
    const run = (k, lv, muc) => Array.from({ length: k }, () => Object.assign(makeQuestion([take(ids)], lv, seen), { muc }));
    const ch = idsOf(G.challenge.filter((t) => t.subj === subj && !(de && t.moi))), off = de ? [0, 0, 2, 4, 8, 12][de] : 0;
    const chs = de ? window.ONTHI.seeded(`kho-${G.id}-${subj}`, () => shuffle(ch)) : shuffle(ch);
    return head.map((q) => Object.assign(q, { muc: 2 })).concat(run(easy, 1, 1), run(mid, 2, 2), Array.from({ length: hard }, (_, i) => Object.assign(makeQuestion([chs[(off + i) % chs.length]], 2, seen), { muc: 3 })));
  };
  /* Đề 6, 7, 8: dựng cả ba một lượt để không trùng câu và ba đề cộng lại phủ nhiều bài nhất. Mỗi đề: bài đọc hiểu (Tiếng Việt; Tiếng Anh lớp 3-5), phần A chọn đáp án, phần B điền và xếp */
  const deMoi = (topicIds, n, subj, de) => {
    const seen = new Set(), ids = subj === 'tv' ? topicIds.filter((id) => !G.readTopics.includes(id)) : topicIds, kho = G.challenge.filter((t) => t.subj === subj && (!t.dot || t.dot <= 2));
    const moi = shuffle(idsOf(kho.filter((t) => t.moi))), cu = shuffle(idsOf(kho.filter((t) => !t.moi))); let queue = [], k = 0;
    const take = () => { if (!queue.length) queue = shuffle(ids); return queue.pop(); };
    /* So theo lời câu hỏi, đáp án và hình, không tính thứ tự phương án; dạng nào hết câu mới thì chuyển sang dạng kế tiếp */
    const daCo = new Set(), khoa = (q) => [q.q.replace(/^Câu \d+ \(đọc hiểu\): /, ''), q.kind === 'mc' ? JSON.stringify(q.options[q.answer]) : q.answer, q.visual || '', q.en || ''].join('|');
    const cauMoi = (chon, lv) => { let q; for (let t = 0; t < 15; t++) { q = makeQuestion([chon(t)], lv, seen); if (!daCo.has(khoa(q))) break; } daCo.add(khoa(q)); return q; };
    const heads = [0, 1, 2].map((i) => window.ONTHI_BAI2.deDoc(G.id, subj, i, subj === 'ta' ? 4 : G.readN)); heads.flat().forEach((q) => daCo.add(khoa(q)));
    return [0, 1, 2].map((i) => {
      const [pe, ph] = i === 2 ? [0.4, 0.3] : [0.5, 0.2], hard = Math.round(n * ph), easy = Math.round(n * pe);
      const head = heads[i], run = (m, lv) => Array.from({ length: m }, () => { const id = take(); return Object.assign(cauMoi((t) => (t < 9 ? id : pick(ids)), lv), { muc: lv }); });
      const qs = run(easy, 1).concat(run(Math.max(0, n - hard - easy - head.length), 2), Array.from({ length: hard }, (_, j) => Object.assign(cauMoi((t) => (!t && !j && moi[i]) || cu[k++ % cu.length], 2), { muc: 3 })));
      const phan = (xs, p) => xs.map((q) => Object.assign(q, { phan: p }));
      return phan(head.map((q) => Object.assign(q, { muc: 2 })).concat(qs.filter((q) => q.kind === 'mc')), 'A').concat(phan(qs.filter((q) => q.kind !== 'mc'), 'B'));
    })[de - 6];
  };
  const makeSet = (topicIds, n, opt = {}) => {
    if (opt.de) { deSo = opt.de > 5 ? 'gens1' : 'gens0'; try { return opt.de > 5 ? window.ONTHI.seeded(`bo2-${G.id}-${opt.subj}`, () => deMoi(topicIds, n, opt.subj, opt.de)) : window.ONTHI.seeded(`de-${G.id}-${opt.subj}-${opt.de}`, () => matrixSet(topicIds, n, opt.subj, opt.reading, opt.de)); } finally { deSo = ''; } }
    if (opt.matrix) return matrixSet(topicIds, n, opt.subj, opt.reading);
    if (opt.reading) {
      const head = readingBlock(opt.reading === true ? null : opt.reading);
      return head.concat(makeSet(topicIds.filter((id) => !G.readTopics.includes(id)), n - head.length));
    }
    const seen = new Set();
    let order = [];
    while (order.length < n) order = order.concat(shuffle(topicIds));
    order = order.slice(0, n);
    return order.map((id, i) => makeQuestion([id], opt.level || clampLv(levelAt(i, n) + (opt.shift || 0)), seen));
  };

  /* ---------- Trạng thái màn hình ---------- */
  let S = { view: DB.current && me() ? 'home' : 'profiles' };
  const app = document.getElementById('app');
  /* Bài giảng video (js/bai-giang.js) */
  const BG = window.BAIGIANG;
  const bgBtn = (t, cls, chu) => `<button class="${cls}" data-act="bai-giang" data-t="${t.id}">▶ ${chu || 'Xem bài giảng'}</button>`;
  const bgQuiz = (Q, q) => { const t = Q.mode === 'practice' && !Q.place && BG.co(q.topic) && topicById(q.topic); if (!t) return '';
    return BG.soSai(Q, q.topic) >= 2 ? `<div class="tip bg-moi"><b>Bài này hơi khó nhỉ?</b> Em xem bài giảng ngắn rồi làm tiếp nhé, bài đang làm vẫn giữ nguyên. ${bgBtn(t, 'btn small')}</div>` : `<div class="bg-nut">${bgBtn(t, 'ghost small')}</div>`; };
  const bgKq = (R) => { if (R.mode !== 'practice' || R.place) return ''; const ids = [...new Set(R.items.map((q) => q.topic))].filter((id) => BG.co(id) && BG.soSai({ items: R.items, first: R.first, i: -1 }, id) >= 2);
    return ids.length ? `<div class="tip bg-moi"><b>Xem lại bài giảng rồi làm lượt mới nhé:</b> ${ids.map((id) => bgBtn(topicById(id), 'btn small', esc(topicById(id).name))).join(' ')}</div>` : ''; };
  const TD = window.TAPDOC;
  const go = (view, extra = {}) => { BG.dong(); TD.dung(); if (canSpeak) speechSynthesis.cancel(); GI.stop(); S = Object.assign({ view }, extra); render(); window.scrollTo(0, 0); };

  /* ---------- Nhân vật Mít (quả mít) ---------- */
  /* Bốn nét mặt: happy (vui), cheer (reo mừng), think (đang nghĩ, động viên thử lại), calm (bình tĩnh, khi chưa đúng) */
  const MOUTH = {
    happy: '<path d="M25 42 Q32 49 39 42" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/>',
    cheer: '<path d="M24 41 Q32 53 40 41 Z" fill="var(--ink)"/><path d="M28 46 Q32 49 36 46" fill="#f27c6b"/>',
    think: '<path d="M27 45 Q31 43 37 44" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/>',
    calm: '<path d="M27 44 Q32 47 37 44" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/>'
  };
  const EYES = {
    cheer: '<path d="M21 35 Q25 30 29 35" fill="none" stroke="var(--ink)" stroke-width="2.8" stroke-linecap="round"/><path d="M35 35 Q39 30 43 35" fill="none" stroke="var(--ink)" stroke-width="2.8" stroke-linecap="round"/>',
    think: '<circle cx="25" cy="34" r="3" fill="var(--ink)"/><circle cx="40" cy="32" r="3" fill="var(--ink)"/><circle cx="26" cy="33" r="1" fill="#fff"/><circle cx="41" cy="31" r="1" fill="#fff"/><path d="M36 26 L44 24" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>'
  };
  const MIT_PIC = { happy: 'mit-chao', cheer: 'mit-vui', calm: 'mit-dong-vien', think: 'mit-dong-vien', cup: 'mit-cup', read: 'mit-doc-sach' };
  /* Huy hiệu thành tích: 6 đồng, 6 bạc, 6 vàng (img/ai/huy) */
  const BADGES = [
    ['sao', 'Ngôi sao đầu tiên', 'Học xong lượt đầu tiên', (x) => x.runs >= 1],
    ['sach', 'Chăm học', 'Học đủ 10 lượt', (x) => x.runs >= 10],
    ['but', 'Bài đầu tiên 3 sao', 'Đạt 3 sao ở một bài', (x) => x.star3 >= 1],
    ['sen', 'Lần đầu thi thử', 'Làm xong một đề ôn', (x) => x.exams >= 1],
    ['tre', 'Nhà sưu tập nhỏ', 'Có 10 nhãn dán', (x) => x.st >= 10],
    ['dieu', 'Diều bay cao', 'Nhận cúp ở 3 thử thách', (x) => x.cups >= 3],
    ['ban-tinh', 'Vững vàng', 'Đạt 3 sao ở 5 bài', (x) => x.star3 >= 5],
    ['tia-chop', 'Tia chớp', 'Đúng hết cả 10 câu trong một lượt', (x) => x.perfect >= 1],
    ['lua', 'Ngọn lửa chăm chỉ', 'Học 3 ngày liền', (x) => x.streak >= 3],
    ['long-den', 'Đèn ông sao', 'Đề ôn đạt từ 8 điểm', (x) => x.bestMark >= 8],
    ['trau', 'Trâu vàng siêng năng', 'Có 500 múi mít', (x) => x.mit >= 500],
    ['non-la', 'Bộ sưu tập lớn', 'Có 30 nhãn dán', (x) => x.st >= 30],
    ['vuong-mien', 'Vua thử thách', 'Đạt 2 sao ở Bài cúp của Mít', (x) => x.cupBig >= 2],
    ['ten-lua', 'Tên lửa', 'Học đủ 50 lượt', (x) => x.runs >= 50],
    ['trai-tim', 'Trái tim bền bỉ', 'Học 7 ngày liền', (x) => x.streak >= 7],
    ['phuong', 'Hoa phượng đỏ', 'Đề ôn đạt 10 điểm', (x) => x.bestMark >= 10],
    ['dia-cau', 'Nhà thám hiểm', 'Nhận cúp vàng ở 10 thử thách', (x) => x.gold >= 10],
    ['not-nhac', 'Bản nhạc chăm học', 'Học trong 20 ngày khác nhau', (x) => x.days >= 20],
    ['hb-thu-thach-ta', 'Nhà thám hiểm tiếng Anh', 'Nhận cúp ở một thử thách Tiếng Anh', (x) => x.taCup >= 1],
    ['hb-tu-luan', 'Cây bút nhỏ', 'Làm xong một bài Phần viết', (x) => x.tl >= 1],
    ['hb-nghe-viet', 'Tai thính, tay chăm', 'Làm xong 5 bài Phần viết', (x) => x.tl >= 5],
    ['hb-hu-qua', 'Hũ quà đầu tiên', 'Được ba mẹ trao quà từ Hũ quà', (x) => x.jar >= 1],
    ['hb-ca-nha', 'Cả nhà cùng vui', 'Được trao quà từ Hũ quà 3 lần', (x) => x.jar >= 3],
    ['hb-chin-qua', 'Mít chín vàng', 'Có 5 bài lên Chín quả', (x) => x.chin >= 5],
    ['hb-on-7-ngay', 'Lửa bền bỉ', 'Học 14 ngày liền', (x) => x.streak >= 14],
    ['hb-diem-muoi', 'Ngôi sao điểm 10', 'Ba lần làm đề ôn đạt 10 điểm', (x) => x.ten >= 3],
    ['hb-doc-nhieu', 'Mọt sách chăm chỉ', 'Học đủ 100 lượt', (x) => x.runs >= 100]];
  const BADGE = Object.fromEntries(BADGES.map((b) => [b[0], b]));
  const badgeImg = (id, off = false) => `<img class="badge${off ? ' off' : ''}" src="img/ai/huy/${id}.webp" width="80" height="80" alt="" loading="lazy">`;
  const isFinalExam = (id) => /(^|-)(ck|hk2|mt|ts)-/.test(id || '');
  const badgeFacts = (p) => { const h = p.history || [], cups = p.cups || {}, st = Object.values(p.stats || {});
    const learn = h.filter((x) => !x.ch && !x.exam), ex = h.filter((x) => x.exam), ck = Object.entries(cups).filter(([k]) => !k.startsWith('cup-')).map(([, v]) => v);
    const ds = Object.keys(p.days || {}).sort(); let streak = 0, run = 0, prev = 0;
    for (const d of ds) { const t = Date.parse(d + 'T00:00:00Z') / 864e5; run = t - prev === 1 ? run + 1 : 1; prev = t; streak = Math.max(streak, run); }
    return { runs: learn.length, star3: st.filter((s) => s.best >= 3).length, exams: ex.length, bestMark: Math.max(0, ...ex.map((x) => x.mark || 0)), perfect: learn.filter((x) => x.total >= 10 && x.score === x.total).length,
      st: (p.stickers || []).length, cups: ck.filter((c) => c.best >= 1).length, gold: ck.filter((c) => c.best >= 3).length, cupBig: Math.max(0, ...Object.entries(cups).filter(([k]) => k.startsWith('cup-')).map(([, v]) => v.best || 0)), mit: p.mit || 0, days: ds.length, streak }; };
  const badgeMore = (p) => ({ taCup: Object.entries(p.cups || {}).filter(([k, v]) => /^z/.test(k) && v.best >= 1).length, tl: (p.tl || []).length,
    jar: ((p.qua && p.qua.jars) || []).filter((j) => j.tt === 'trao').length, chin: Object.values(p.stats || {}).filter((s) => s.lv >= 4).length,
    ten: (p.history || []).filter((x) => x.exam && x.mark >= 10).length });
  const earnedBadges = (p) => { const f = Object.assign(badgeFacts(p), badgeMore(p)); return BADGES.filter((b) => b[3](f)).map((b) => b[0]); };
  const badgeBox = (p) => { const own = new Set([...(p.badges || []), ...earnedBadges(p)]), certs = p.certs || [];
    return `<section class="block badges" id="huy-hieu"><h2>Tủ huy hiệu <small>${own.size}/${BADGES.length}</small></h2><p class="sub">Huy hiệu đồng, bạc, vàng. Hàng mờ là huy hiệu em chưa có, đọc dòng nhỏ để biết cách nhận.</p>
      ${own.size ? '' : `<div class="empty">${mascot('trong', 96)}<p>Tủ còn trống. Học xong lượt đầu tiên là em có huy hiệu Ngôi sao!</p></div>`}
      <div class="badge-grid">${BADGES.map(([id, n, d]) => `<figure class="${own.has(id) ? 'on' : ''}">${badgeImg(id, !own.has(id))}<figcaption><b>${esc(n)}</b><small>${esc(d)}</small></figcaption></figure>`).join('')}</div>
      ${certs.length ? `<h3>Giấy khen của em</h3><div class="cert-list">${certs.map((c, i) => ({ c, i })).reverse().map(({ c, i }) => `<button class="ghost small" data-act="cert" data-i="${i}">📜 ${esc(c.title)} · ${c.mark} điểm</button>`).join('')}</div>` : ''}</section>`; };
  /* Bản đồ thử thách: 10 chặng, đi hết là mở Bài cúp */
  const MAP_STOPS = [[30, 87], [51, 80], [68, 77], [82, 72], [79, 64], [28, 49], [46, 42], [29, 35], [50, 31], [68, 27], [50, 20], [50, 11]];
  const chMap = (p) => { const k = Math.min(10, Math.floor(cupDone(p) / Math.max(1, cupNeed()) * 10)), c = (p.cups || {})[cupId()] || {}, pos = c.best >= 2 ? 11 : k;
    return `<div class="ch-map"><div class="map-box"><img src="img/ai/ban-do.webp" width="540" height="960" alt="Bản đồ thử thách" loading="lazy">
      ${MAP_STOPS.slice(1, 11).map(([x, y], i) => `<span class="stop${i < k ? ' done' : ''}" style="left:${x}%;top:${y}%">${i < k ? '⭐' : i + 1}</span>`).join('')}
      <img class="map-mit" src="img/ai/mit/chay.webp" width="64" height="64" alt="Mít" style="left:${MAP_STOPS[pos][0]}%;top:${MAP_STOPS[pos][1]}%"></div>
      <p class="sub">${pos === 11 ? '🏆 Em đã lên tới đỉnh đồi: đạt 2 sao Bài cúp của Mít!' : k >= 10 ? 'Em đã đi hết 10 chặng, Bài cúp của Mít đã mở! Đạt 2 sao để lên đỉnh đồi nhận cúp.' : `Chặng ${k}/10. Mỗi khi đạt 2 sao ở thêm một dạng thử thách, Mít tiến thêm trên đường. Đi hết 10 chặng là mở Bài cúp.`}</p></div>`; };
  /* Mít nhiều tư thế (img/ai/mit) và các bạn cùng lớp (img/ai/ban) */
  const POSES = new Set(['vay-chao', 'nhay', 'doc-sach', 'chi-tay', 'cup', 'but-chi', 'om-vo', 'ngon-cai', 'suy-nghi', 'ngac-nhien', 'ngu-gat', 'vo-tay', 'bang-trang', 'kinh-lup', 'tai-nghe', 'chay', 'gio-tay', 'viet', 'tam-biet', 'cay-non', 'mua', 'dem-ngon', 'dap-tay', 'gau-bong', 'trong', 'mat-mang', 'hoan-thanh', 'nghi-mat', 'mit-tet', 'mit-trung-thu', 'mit-khai-giang', 'mit-20-11', 'mit-noel', 'mit-he', 'mit-mua', 'mit-ngu']);
  const seedPick = (arr, n) => arr[Math.abs(n | 0) % arr.length];
  const CHEER = ['vo-tay', 'nhay', 'dap-tay', 'mua', 'ngon-cai'];
  const FRIENDS = [['ti', 'Tí'], ['na', 'Na'], ['bin', 'Bin'], ['su', 'Su']];
  const FRIEND_SAY = ['Giỏi quá!', 'Cố lên nữa nhé!', 'Tuyệt vời!', 'Mình cùng học tiếp nha!', 'Hoan hô!'];
  const FR_HAPPY = { ti: ['ti', 'ti-nhay'], na: ['na', 'na-vo-tay'], bin: ['bin', 'bin-cup'], su: ['su', 'su-dap-tay'] };
  const FR_SOFT = { ti: 'ti-nghi', na: 'na-doc', bin: 'bin-ngon-cai', su: 'su-co-vu' };
  const SOFT_SAY = ['Không sao đâu, mình làm lại nhé!', 'Sai là để học thêm mà!', 'Lượt sau em sẽ làm tốt hơn!', 'Cố lên, tụi mình ở đây nè!'];
  const friendsCheer = (n, soft = false) => { const a = seedPick(FRIENDS, n), b = FRIENDS[(FRIENDS.indexOf(a) + 1 + (n % 3)) % 4];
    const pic = ([k], j) => (soft ? FR_SOFT[k] : FR_HAPPY[k][(n + j) % 2]);
    return `<div class="friends-cheer">${[a, b].map((f, j) => `<img src="img/ai/ban/${pic(f, j)}.webp" width="88" height="88" alt="" loading="lazy">`).join('')}<p><b>${a[1]} và ${b[1]}</b> ${soft ? 'động viên' : 'cổ vũ'} em: “${seedPick(soft ? SOFT_SAY : FRIEND_SAY, n)}”</p></div>`; };
  const mascot = (mood = 'happy', size = 64, svg = false) => { if (mood === 'sad') mood = 'calm';
    if (!svg && size >= 48 && POSES.has(mood)) return `<img class="mascot mit-pic m-pose" src="img/ai/mit/${mood}.webp" width="${size}" height="${size}" alt="" aria-hidden="true" decoding="async">`;
    if (!svg && size < 48) return `<img class="mascot mit-face" src="img/ai/mit-mat.webp" width="${size}" height="${size}" alt="" aria-hidden="true">`;
    if (!svg && size >= 48) return `<img class="mascot mit-pic m-${mood}" src="img/ai/${MIT_PIC[mood] || MIT_PIC.happy}.webp" width="${size}" height="${size}" alt="" aria-hidden="true" decoding="async">`;
    if (mood === 'cup' || mood === 'read') mood = 'happy'; return `<svg class="mascot m-${mood}" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 4 C36 2 42 3 44 6 C39 6 35 8 33 11 Z" fill="var(--leaf)"/>
    <ellipse cx="32" cy="36" rx="22" ry="25" fill="var(--fruit)" stroke="var(--fruit-edge)" stroke-width="2"/>
    ${[[20, 22], [32, 18], [44, 22], [16, 36], [48, 36], [22, 50], [42, 50], [32, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="var(--fruit-edge)" opacity=".7"/>`).join('')}
    ${EYES[mood] || '<circle cx="25" cy="34" r="3" fill="var(--ink)"/><circle cx="39" cy="34" r="3" fill="var(--ink)"/><circle cx="26" cy="33" r="1" fill="#fff"/><circle cx="40" cy="33" r="1" fill="#fff"/>'}
    ${MOUTH[mood] || MOUTH.happy}
    <circle cx="19" cy="41" r="3" fill="var(--blush)" opacity=".6"/><circle cx="45" cy="41" r="3" fill="var(--blush)" opacity=".6"/>
    ${mood === 'cheer' ? '<path d="M8 20 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 Z" fill="var(--warm)"/><path d="M54 14 l1.5 -4 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 Z" fill="var(--warm)"/>' : ''}
    ${mood === 'think' ? '<circle cx="54" cy="12" r="2" fill="var(--muted)"/><circle cx="58" cy="6" r="3" fill="var(--muted)"/>' : ''}</svg>`; };
  const muiMit = (n) => `<span class="mui" title="Múi mít">${mitIcon()}<b>${n}</b></span>`;
  const mitIcon = () => `<img class="mit-ico" src="img/ai/bai/mui-mit.webp" width="20" height="20" alt="" aria-hidden="true">`;
  const stars = (n, max = 3) => `<span class="stars" aria-label="${n} trên ${max} sao">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'on' : ''}">★</i>`).join('')}</span>`;

  const header = () => {
    const p = me();
    return `<header class="top"><button class="brand" data-act="home" aria-label="Về trang chủ">${mascot('happy', 34)}<span>Học cùng Mít</span></button>
      <nav>${p ? `<button class="chip" data-act="profiles" title="Đổi bạn học"><span class="av">${avImg(p.avatar)}</span>${esc(p.name)}</button><button class="chip grade" data-act="grade-open" title="Đổi lớp">${gradeOf(p).name}</button>${muiMit(p.mit || 0)}` : ''}<button class="ghost" data-act="parent">Góc phụ huynh</button></nav></header>`;
  };

  /* Cài như ứng dụng (PWA). Xem js/pwa.js */
  const shareIco = '<svg class="ico-share" width="16" height="18" viewBox="0 0 16 18" aria-label="nút Chia sẻ"><path d="M8 1v11M4 5l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 8H2v9h12V8h-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  const iosSteps = () => `<ol class="steps"><li>Mở trang này bằng <b>Safari</b>.</li><li>Bấm nút Chia sẻ ${shareIco} (iPhone: thanh dưới cùng; iPad: góc trên bên phải).</li><li>Kéo xuống, chọn <b>“Thêm vào MH chính”</b>, rồi bấm <b>Thêm</b>.</li></ol>`;
  const installBox = (where) => {
    const P = window.PWA; if (!P) return '';
    if (where === 'profiles') {
      if (P.standalone() || P.hidden() || !(P.canPrompt() || P.isIOS)) return '';
      return `<section class="card install"><div class="install-head"><img src="img/app/icon-192.png" alt="" width="48" height="48"><div><b>Cài Học cùng Mít như ứng dụng</b><p class="note">Có biểu tượng riêng trên màn hình, mở toàn màn hình, học được cả khi mất mạng.</p></div></div>
        ${P.canPrompt() ? '' : iosSteps()}<div class="row">${P.canPrompt() ? '<button class="btn" data-act="pwa-install">Cài đặt</button>' : ''}<button class="ghost" data-act="pwa-hide">Để sau</button></div></section>`;
    }
    let body;
    if (P.standalone()) body = '<p>Máy này đang mở Học cùng Mít như một ứng dụng. Bé học được cả khi mất mạng (phần đăng nhập và bảng xếp hạng cần có mạng).</p>';
    else if (P.canPrompt()) body = '<p>Cài lên máy để có biểu tượng riêng, mở toàn màn hình và học được khi mất mạng.</p><div class="row"><button class="btn" data-act="pwa-install">Cài đặt</button></div>';
    else if (P.isIOS) body = '<p>Trên iPhone, iPad:</p>' + iosSteps();
    else if (P.isMacSafari) body = '<p>Trên máy Mac dùng Safari: vào menu <b>Tệp</b> (File), chọn <b>Thêm vào Dock</b>.</p>';
    else body = '<p>Mở trang này bằng <b>Chrome</b> hoặc <b>Edge</b>, bấm biểu tượng cài đặt ở cuối thanh địa chỉ (hoặc menu ⋮, chọn “Cài đặt ứng dụng” / “Thêm vào màn hình chính”). Trên iPhone, iPad hãy mở bằng Safari.</p>';
    return `<section class="card install"><h2>Cài như ứng dụng</h2>${body}</section>`;
  };
  const acctBox = (where) => {
    if (!Cloud.enabled) return where === 'parent' ? `<section class="card"><h2>Tài khoản ba mẹ</h2><p class="note">Đăng nhập Gmail chỉ hoạt động trên trang chính thức của Học cùng Mít. Ở đây tiến độ được lưu trên máy này.</p></section>` : '';
    const u = Cloud.user;
    if (!u) return `<section class="acct ${where === 'parent' ? 'card' : ''}">${where === 'parent' ? '<h2>Tài khoản ba mẹ</h2>' : ''}<button class="gbtn" data-act="signin">${G_ICON}Ba mẹ đăng nhập Gmail để lưu tiến độ</button><p class="note">Không bắt buộc. Đăng nhập để các bé học tiếp trên điện thoại, máy tính khác mà không mất múi mít.</p></section>`;
    const av = Cloud.avatar(u);
    return `<section class="acct ${where === 'parent' ? 'card' : ''}">${where === 'parent' ? '<h2>Tài khoản ba mẹ</h2>' : ''}<div class="acct-row">${av ? `<img src="${esc(av)}" alt="" referrerpolicy="no-referrer">` : ''}<div><b>${esc(Cloud.name(u))}</b><br><small id="sync-state">${esc(syncState || 'Tiến độ các bé được lưu vào tài khoản này.')}</small></div><button class="ghost small" data-act="signout">Đăng xuất</button></div>
      ${where === 'parent' && remind !== null ? `<div class="row"><label class="ck"><input type="checkbox" data-act="remind" ${remind ? 'checked' : ''}> Gửi email nhắc nhẹ mỗi tối Chủ nhật tới ${esc(Cloud.email(u))}: tóm tắt tuần học của các bé và một gợi ý nhỏ cho ba mẹ</label></div><p class="note">Tối đa 1 email mỗi tuần, không quảng cáo. Tắt bất cứ lúc nào ở đây hoặc bằng link trong email.</p>` : ''}
      ${where === 'parent' ? (S.confirmCloud ? `<div class="row"><span class="err">Xoá toàn bộ dữ liệu của các bé trên máy chủ? Dữ liệu trên máy này vẫn giữ.</span><button class="btn danger" data-act="cloud-del-yes">Xoá trên máy chủ</button><button class="ghost" data-act="cloud-del-no">Không xoá</button></div>` : `<div class="row"><button class="ghost small" data-act="cloud-del-ask">Xoá dữ liệu trên máy chủ</button></div>`) : ''}</section>`;
  };
  const G_ICON = '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

  /* ---------- Các màn hình ---------- */
  const V = {};
  /* Lớp, trường, tỉnh của bé: không bắt buộc, dùng để lọc bảng xếp hạng "cùng trường" */
  const schoolFields = (p, id) => {
    const a = id ? `data-act="kid-field" data-id="${id}"` : '';
    return `<div class="school-fields">
      <label><span>Lớp</span><input ${a} data-f="cls" name="cls" maxlength="8" placeholder="Ví dụ: 1A" value="${esc(p.cls || '')}" autocomplete="off"></label>
      <label class="wide"><span>Trường</span><input ${a} data-f="school" name="school" maxlength="60" placeholder="Ví dụ: Tiểu học Lê Lợi" value="${esc(p.school || '')}" autocomplete="off"></label>
      <label class="wide"><span>Tỉnh, thành phố</span><select ${a} data-f="province" name="province"><option value="">Chọn tỉnh, thành phố</option>${TINH.map((t) => `<option ${p.province === t ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>`;
  };
  /* Chọn khối lớp: lớp chưa có nội dung hiện mờ, ghi "sắp có" */
  const gradeBtns = (cur, act) => GRADES.map((x) => x.soon
    ? `<button type="button" class="grade-btn soon" disabled><b>${x.name}</b><small>sắp có</small></button>`
    : `<button type="button" class="grade-btn ${cur === x.id ? 'on' : ''}" data-act="${act}" data-g="${x.id}" aria-pressed="${cur === x.id}"><b>${x.name}</b><small>Học kì 1</small></button>`).join('');
  const gradePicker = (p) => `<section class="card grade-pick"><h2>${esc(p.name)} đang học lớp mấy?</h2><p class="sub">Đổi lớp không làm mất kết quả đã học. Múi mít và nhãn dán vẫn giữ nguyên.</p><div class="grade-row">${gradeBtns(gradeOf(p).id, 'set-grade')}</div><div class="row"><button class="ghost" data-act="grade-close">Đóng</button></div></section>`;

  V.profiles = () => `${header()}<main class="wrap">
    <section class="hello">${mascot('vay-chao', 96)}<div><h1>Ai đang học đây?</h1><p>Chọn tên của em. Mỗi bạn có tiến độ và múi mít riêng.</p></div></section>
    <div class="profile-grid">
      ${DB.profiles.map((p, i) => `<button class="profile" data-act="pick" data-id="${p.id}"><span class="big-av">${avImg(p.avatar)}</span><b>${esc(p.name)}</b><small>${gradeOf(p).name} · ${muiMit(p.mit || 0)} · ${streak(p)} ngày liên tiếp</small><kbd>${i + 1}</kbd></button>`).join('')}
      <button class="profile add" data-act="new-profile"><span class="big-av">＋</span><b>Thêm bạn mới</b><small>Dành cho anh chị em, bạn bè</small></button>
    </div>
    ${S.adding ? `<form class="card add-form" id="add-form"><h2>Bạn mới</h2>
      <label for="pname">Tên gọi ở nhà</label><input id="pname" maxlength="16" required placeholder="Ví dụ: Mít" autocomplete="off">
      <span class="lbl">Bé học lớp mấy?</span><div class="grade-row">${GRADES.map((x) => `<label class="grade-btn ${x.soon ? 'soon' : ''}"><input type="radio" name="gr" value="${x.id}" ${x.id === 2 ? 'checked' : ''} ${x.soon ? 'disabled' : ''}><b>${x.name}</b><small>${x.soon ? 'sắp có' : 'Học kì 1'}</small></label>`).join('')}</div>
      <span class="lbl">Lớp và trường <small class="muted">(không bắt buộc)</small></span>${schoolFields({}, null)}
      <span class="lbl">Chọn con vật</span><div class="av-pick">${AVATARS.map((a, i) => `<label><input type="radio" name="av" value="${a}" ${i === 0 ? 'checked' : ''}><span>${avImg(a)}</span></label>`).join('')}</div>
      <div class="row"><button class="btn" type="submit">Vào học</button><button class="ghost" type="button" data-act="cancel-add">Thôi</button></div>
      <p class="note">Chỉ lưu trên máy này. Ba mẹ đăng nhập Gmail thì mới lưu vào tài khoản; tên bé chỉ hiện trên bảng xếp hạng khi ba mẹ bật trong Góc phụ huynh.</p></form>` : ''}
    <p class="note center">Lần đầu dùng? Bấm “Thêm bạn mới”, gõ tên của bé và chọn một con vật.</p>
    ${installBox('profiles')}
    ${acctBox('profiles')}
  </main>`;


  /* Sân trường: trang chủ dạng bản đồ nhỏ. Bé bấm vào một ngôi nhà, con vật của bé đi tới cửa rồi vào.
     Vẽ bằng SVG ngay trong trang (nhẹ, chạy tốt trên điện thoại yếu), không cần mạng khi đã tải trang. */
  const YARD = {
    toan: { x: 14, door: [74, 156], label: 'LỚP TOÁN', pic: 'nha-toan', roof: '#2e6fb8', wall: '#e3edf9', icon: 'ruler' },
    tv: { x: 140, door: [200, 156], label: 'LỚP TIẾNG VIỆT', pic: 'nha-tieng-viet', roof: '#b0532c', wall: '#fbeadf', icon: 'book' },
    ta: { x: 140, door: [200, 156], label: 'LỚP TIẾNG ANH', pic: 'nha-tieng-anh', roof: '#1f8a70', wall: '#e2f5ee', icon: 'speaker' },
    exam: { x: 266, door: [326, 156], label: 'PHÒNG THI', pic: 'phong-thi', roof: '#6b4fa3', wall: '#ede7f6', icon: 'trophy' },
    lib: { door: [62, 272], label: 'PHIẾU BÀI TẬP', pic: 'nha-phieu', icon: 'notebook' },
    rank: { door: [159, 284] },
    gift: { door: [338, 272], label: 'TỦ NHÃN DÁN', pic: 'tu-nhan-dan', icon: 'gift' }
  };
  const yardHome = [200, 268];
  const yard = (p) => {
    const sub = (k) => { const t = SUBJECTS[k].topics; return `${t.filter((x) => topicStat(p, x.id).best >= 2).length}/${t.length} bài vững`; };
    const bestExam = Math.max(-1, ...(p.history || []).filter((h) => h.exam && examById(h.exam)).map((h) => h.mark));
    const meta = { toan: sub('toan'), tv: sub('tv'), ta: SUBJECTS.ta ? sub('ta') : '', exam: bestExam >= 0 ? `cao nhất ${bestExam} điểm` : `${EXAMS.length + G.mocks.length} đề ôn`, lib: 'in ra giấy', gift: `${(p.stickers || []).length} nhãn` };
    yardMeta = meta;
    const big = (k) => {
      const b = YARD[k], x = b.x, cx = x + 60;
      return `<g class="yb" data-act="yard-go" data-to="${k}" role="button" tabindex="0" aria-label="${b.label.toLowerCase()}, ${meta[k]}">
        <image href="img/ai/${b.pic}.webp" x="${x - 4}" y="36" width="128" height="122" preserveAspectRatio="xMidYMax meet"/>
        <rect x="${x + 2}" y="160" width="116" height="30" rx="8" fill="#fffdf7" stroke="${b.roof}" stroke-width="2"/>
        <text x="${cx}" y="173" text-anchor="middle" class="ys" fill="${b.roof}">${b.label}</text>
        <text x="${cx}" y="185" text-anchor="middle" class="ym">${esc(meta[k])}</text></g>`;
    };
    const small = (k, x, col) => {
      const b = YARD[k], cx = x + 46;
      return `<g class="yb" data-act="yard-go" data-to="${k}" role="button" tabindex="0" aria-label="${b.label.toLowerCase()}, ${meta[k]}">
        <image href="img/ai/${b.pic}.webp" x="${x - 6}" y="196" width="104" height="76" preserveAspectRatio="xMidYMax meet"/>
        <text x="${cx}" y="284" text-anchor="middle" class="ys" fill="${col}">${b.label}</text>
        <text x="${cx}" y="296" text-anchor="middle" class="ym">${esc(meta[k])}</text></g>`;
    };
    /* Lớp có Tiếng Anh: 4 nhà, thu nhỏ còn 82% để vừa sân */
    const row4 = () => {
      const keys = ['toan', 'tv'].concat(SUBJECTS.ta ? ['ta'] : [], ['exam']);
      if (keys.length === 3) { keys.forEach((k) => { yardDoor[k] = YARD[k].door; }); return keys.map((k) => big(k)).join(''); }
      const sc = 0.82, ty = 190 * (1 - sc);
      return keys.map((k, i) => { const X = 2 + i * 99, b = YARD[k]; yardDoor[k] = [X + 60 * sc, ty + 156 * sc]; return `<g transform="translate(${X - b.x * sc} ${ty}) scale(${sc})">${big(k)}</g>`; }).join('');
    };
    const av = AV_IMG[p.avatar];
    return `<section class="yard" id="yard-host" aria-label="Sân trường. Bấm vào một ngôi nhà để vào.">
      <svg viewBox="0 0 400 304" class="yard-svg">
        <image href="img/ai/${yardBg()}.webp" x="0" y="0" width="400" height="304" preserveAspectRatio="xMidYMid slice"/>
        <path d="M0 196 Q200 176 400 196 L400 304 L0 304 Z" fill="#e9d8ab" opacity=".55"/>
        ${row4()}
        <g class="yb" data-act="yard-go" data-to="rank" role="button" tabindex="0" aria-label="bảng vàng ${G.name.toLowerCase()}">
          <image href="img/ai/bang-vang.webp" x="122" y="194" width="74" height="68" preserveAspectRatio="xMidYMax meet"/>
          <text x="159" y="274" text-anchor="middle" class="ys" fill="#a16207">BẢNG VÀNG</text></g>
        ${small('lib', 16, '#2e7a4b')}${small('gift', 292, '#c2410c')}
        <g class="ymit" transform="translate(228 228)" aria-hidden="true"><image href="img/ai/mit-san.webp" x="-5" y="-10" width="44" height="44"/></g>
        <g aria-hidden="true"><path d="M246 228 l-4 -12 h-40 a5 5 0 0 1 -5 -5 v-11 a5 5 0 0 1 5 -5 h56 a5 5 0 0 1 5 5 v11 a5 5 0 0 1 -5 5 h-6 Z" fill="#fff" stroke="#c9b98a"/><text x="230" y="208.5" text-anchor="middle" class="ym" fill="#333">Vào lớp nào?</text></g>
        <g id="yard-me" class="yme" style="transform: translate(${yardHome[0]}px, ${yardHome[1]}px)" aria-hidden="true"><ellipse cx="0" cy="0" rx="16" ry="4" fill="#00000026"/>${av ? `<image href="${avPath(av)}" x="-20" y="-40" width="40" height="40"/>` : `<text y="-8" text-anchor="middle" font-size="32">${esc(p.avatar || '')}</text>`}</g>
      </svg>
      <p class="note center yard-tip">Bấm vào một ngôi nhà để vào học.${can3d() ? ' <button class="link" data-act="yard-3d">Xem sân trường 3D</button>' : ''}</p></section>`;
  };
  /* Bảng vàng: xếp hạng múi mít theo khối, tuần này (tính từ thứ Hai) hoặc từ trước đến nay */
  const openRank = () => { go('rank', { rank: { tab: 'tuan', scope: 'khoi', rows: null } }); loadRank(); };
  const loadRank = async () => {
    const R = S.rank, p = me(); if (!R || !p) return;
    R.rows = null; R.err = ''; if (S.view === 'rank') render();
    if (!Cloud.enabled || !Cloud.rankTop) { R.err = 'Bảng vàng chỉ có trên trang chính thức hoc.huynhanhthuan.com.'; return S.view === 'rank' && render(); }
    const want = `${R.tab}|${R.scope}`; R.want = want;
    try {
      const rows = await Cloud.rankTop({ khoi: gradeOf(p).id, tuan: R.tab === 'tuan' ? ymd(mondayOf()) : null, truongKey: R.scope === 'truong' ? schoolKey(p) : '' });
      if (S.rank !== R || R.want !== want) return;
      R.rows = rows;
    } catch (e) { console.warn(e); if (S.rank !== R) return; R.err = 'Chưa tải được bảng vàng. Kiểm tra mạng rồi thử lại nhé.'; }
    if (S.view === 'rank') render();
  };
  V.rank = () => {
    const p = me(), R = S.rank || { tab: 'tuan', scope: 'khoi' }, mine = new Set(DB.profiles.map((x) => x.id));
    const seg = (act, v, label, on) => `<button class="${on ? 'on' : ''}" data-act="${act}" data-v="${v}" aria-pressed="${on}">${label}</button>`;
    const medal = (i) => (i < 3 ? `<span class="medal m${i + 1}">${i + 1}</span>` : `<span class="medal">${i + 1}</span>`);
    let body;
    if (R.err) body = `<p class="note">${esc(R.err)}</p>`;
    else if (!R.rows) body = '<p class="note">Đang tải…</p>';
    else if (!R.rows.length) body = `<p class="note">${R.scope === 'truong' ? 'Trường em chưa có bạn nào trên bảng vàng.' : 'Chưa có bạn nào trên bảng vàng.'} ${R.tab === 'tuan' ? 'Tuần mới bắt đầu từ thứ Hai, em học để là người đầu tiên nhé!' : ''}</p>`;
    else body = `<ol class="rank-list">${R.rows.map((r, i) => `<li class="${mine.has(r.id) ? 'me' : ''}">${medal(i)}<span class="av">${avImg(r.con_vat)}</span><span class="who"><b>${esc(r.ten)}</b><small>${esc([r.lop && 'Lớp ' + r.lop, r.truong, r.tinh].filter(Boolean).join(' · ') || ' ')}</small></span><span class="pts">${R.tab === 'tuan' ? '💪' : mitIcon()}<b>${R.tab === 'tuan' ? r.mit_tuan : r.mit_tong}</b></span></li>`).join('')}</ol>`;
    const hint = !p.rank ? `<p class="tip">Tên ${esc(p.name)} chưa có trên bảng vàng. Ba mẹ bật ô <b>“Cho bé có tên trên bảng xếp hạng”</b> trong Góc phụ huynh (cần đăng nhập Gmail).</p>` : '';
    return `${header()}<main class="wrap narrow"><button class="back" data-act="home">← Về sân trường</button>
      <img class="gd-pic" src="img/ai/gd/bang-vang.webp" alt="" decoding="async"><h1 class="page-title">Bảng vàng · ${gradeOf(p).name}</h1>
      <p class="sub">${R.tab === 'tuan' ? 'Tuần này xếp theo <b>điểm chăm</b>: mỗi phút học 1 điểm, mỗi bài lên bậc cây mít 10 điểm. Bạn nào học đều cũng lên được bảng. Bảng tuần bắt đầu lại mỗi thứ Hai.' : 'Từ trước đến nay xếp theo múi mít: mỗi câu đúng 1 múi, đúng cả bài thêm 5 múi.'}</p>
      <div class="seg">${seg('rank-tab', 'tuan', 'Tuần này', R.tab === 'tuan')}${seg('rank-tab', 'tong', 'Từ trước đến nay', R.tab === 'tong')}</div>
      <div class="seg">${seg('rank-scope', 'khoi', 'Cả khối', R.scope === 'khoi')}${schoolKey(p) ? seg('rank-scope', 'truong', 'Trường của em', R.scope === 'truong') : ''}</div>
      ${hint}${body}
      <p class="note">Bảng vàng chỉ để vui và khích lệ. Học đều mỗi ngày quan trọng hơn đứng thứ mấy.</p></main>`;
  };
  /* Sân trường 3D (js/san-truong.js + three.js tải khi cần). Máy không hỗ trợ, tắt hiệu ứng hoặc ba mẹ chọn bản 2D thì giữ sân 2D ở trên. */
  let yardMeta = {}, yardDoor = {}, threeP = null, friendsCache = {};
  const can3d = () => !!window.SanTruong && window.SanTruong.supported() && fxOn();
  const use3d = () => can3d() && DB.settings.yard3d !== false;
  const loadThree = () => threeP || (threeP = new Promise((res, rej) => { if (window.THREE) return res(); const sc = document.createElement('script'); sc.src = 'js/vendor/three.min.js'; sc.onload = () => res(); sc.onerror = () => { threeP = null; rej(new Error('three')); }; document.head.appendChild(sc); }));
  const cssVar = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || '#888';
  const mitSrc = () => 'img/ai/mit-san.webp';
  const avSrc = (a) => (AV_IMG[a] ? avPath(AV_IMG[a]) : eSrc('smile'));
  const loadFriends = (khoi) => {
    if (friendsCache[khoi] || !Cloud.enabled || !Cloud.rankTop) return;
    friendsCache[khoi] = [];
    Cloud.rankTop({ khoi, tuan: ymd(mondayOf()), limit: 3 }).then((rows) => { friendsCache[khoi] = rows; if (S.view === 'home' && rows.length) mount3d(); }, () => { });
  };
  const mount3d = () => {
    const host = document.getElementById('yard-host'), p = me(); if (!host || !p || !use3d()) return;
    loadThree().then(() => {
      if (S.view !== 'home' || !host.isConnected) return;
      const m = yardMeta, todayN = (p.days && p.days[today()]) || 0;
      const weak = ALL_TOPICS.map((t) => ({ t, s: topicStat(p, t.id) })).filter((x) => x.s.n >= 5 && x.s.c / x.s.n < 0.7).sort((a, b) => a.s.c / a.s.n - b.s.c / b.s.n)[0];
      const done = (k) => SUBJECTS[k].topics.every((t) => topicStat(p, t.id).best >= 2);
      const lines = [`Chào ${p.name}! Bấm vào một ngôi nhà để vào học nhé.`, todayN >= 3 ? 'Hôm nay em học chăm quá!' : `Hôm nay mình học đủ 3 lượt nha (${todayN}/3).`, weak ? `Ôn lại bài “${weak.t.name}” nhé!` : 'Thử đề ôn ở Phòng thi xem sao!', 'Bảng vàng ở cạnh cột cờ đó!'];
      const friends = (friendsCache[G.id] || []).map((f) => ({ ten: f.ten, avatarSrc: avSrc(f.con_vat) }));
      const ok = window.SanTruong.mount(host, {
        name: p.name, avatarSrc: avSrc(p.avatar), mitSrc: mitSrc(), trophySrc: eSrc('trophy'), mitLines: lines, friends,
        buildings: {
          toan: { label: 'Lớp Toán', sub: m.toan, icon: eSrc('ruler'), star: done('toan') },
          tv: { label: 'Lớp Tiếng Việt', sub: m.tv, icon: eSrc('book'), star: done('tv') },
          ...(SUBJECTS.ta ? { ta: { label: 'Lớp Tiếng Anh', sub: m.ta, icon: eSrc('speaker'), star: done('ta') } } : {}),
          exam: { label: 'Phòng thi', sub: m.exam, icon: eSrc('trophy') },
          lib: { label: 'Phiếu bài tập', sub: m.lib, icon: eSrc('notebook') },
          gift: { label: 'Tủ nhãn dán', sub: m.gift, icon: eSrc('gift') },
          rank: { label: 'Bảng vàng', sub: G.name }
        },
        onEnter: (k) => yardAction(k),
        onSound: (n) => sfx(n),
        onSimple: () => { DB.settings.yard3d = false; save(); window.SanTruong.pause(); render(); }
      });
      if (!ok) host.classList.remove('has3d');
    }, () => { });
    loadFriends(G.id);
  };
  let yardBusy = false;
  const yardAction = (to) => {
    if (SUBJECTS[to]) return go('subject', { s: to });
    if (to === 'rank') return openRank();
    if (to === 'lib') return go('worksheet', { ws: { subj: 'toan', picked: [], n: 10 } });
    if (to === 'exam') return go('onthi', { s: 'toan' });
    const el = document.getElementById('stickers');
    if (el) { el.scrollIntoView({ behavior: fxOn() ? 'smooth' : 'auto', block: 'start' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1400); }
  };
  const yardGo = (to) => {
    if (yardBusy || !YARD[to]) return;
    const me_ = document.getElementById('yard-me');
    if (!me_ || !fxOn()) return yardAction(to);
    yardBusy = true; sfx('tap');
    const [x, y] = yardDoor[to] || YARD[to].door;
    me_.classList.add('walk'); me_.style.transform = `translate(${x}px, ${y}px)`;
    setTimeout(() => { yardBusy = false; me_.classList.remove('walk'); yardAction(to); if (to === 'exam' || to === 'gift') me_.style.transform = `translate(${yardHome[0]}px, ${yardHome[1]}px)`; }, 650);
  };

  /* Ôn cùng Mít: mỗi ngày tối đa 3 bài đến hạn, mỗi bài 2 câu (6 câu, khoảng 5 phút). Không có bài đến hạn thì ẩn */
  const reviewCard = (p) => { const due = dueIds(p); if (!due.length) return '';
    return `<section class="tip review-card"><b>🔔 Ôn cùng Mít:</b> hôm nay có <b>${due.length}</b> bài đến hạn ôn (${due.slice(0, 3).map((id) => esc((topicById(id) || {}).name || id)).join(', ')}${due.length > 3 ? '…' : ''}). Làm ${Math.min(3, due.length) * 2} câu, khoảng 5 phút, để bài không bị quên. <button class="btn" data-act="review">Ôn ngay</button></section>`; };

  /* ---------- Hũ quà: phần thưởng trải nghiệm cùng gia đình (js/hu-qua.js) ---------- */
  const HQ_IMG = { '📖': 'hq-doc-truyen', '🎲': 'hq-co-do-vui', '🍲': 'hq-chon-mon', '🎨': 'hq-ve-tranh', '🍳': 'hq-nau-an', '🚲': 'hq-dap-xe', '⚽': 'hq-da-bong', '🎬': 'hq-xem-phim', '🏞️': 'hq-cong-vien', '📚': 'hq-nha-sach', '🏊': 'hq-di-boi', '🦒': 'hq-thao-cam-vien', '🧺': 'hq-da-ngoai', '👵': 'hq-tham-ong-ba' };
  const qIc = (ic, n = 28) => (HQ_IMG[ic] ? `<img class="q-ic" src="img/ai/hq/${HQ_IMG[ic]}.webp" width="${n}" height="${n}" alt="${ic}" loading="lazy">` : ic);
  const jarFill = (j) => `<span class="jar-fill" style="--f:${Math.min(100, Math.round(j.co / j.can * 100))}%"><span class="jar-ic">${qIc(j.ic, 34)}</span></span>`;
  const jarMon = (j) => j.mon ? `<small class="jar-mon">Múi môn ${HQ.MON[j.mon]}</small>` : '';
  const freeLine = (p) => { const f = HQ.data(p).free; return Object.keys(HQ.MON).filter((k) => f[k] > 0).map((k) => `${HQ.MON[k]} <b>${f[k]}</b>`).join(' · '); };
  const quaCard = (p) => { const n = HQ.freeOf(p), act = HQ.active(p), full = act.filter((j) => j.tt === 'day').length;
    if (!act.length && !n) return `<section class="tip jar-card"><img class="jar-pic" src="img/ai/hq/hu-day.webp" width="64" height="64" alt="" loading="lazy"><b>🎁 Hũ quà:</b> em cùng ba mẹ chọn một điều muốn làm cùng nhau (đi công viên, đọc truyện…). Bài nào lên Ra hoa 🌼 hay Chín quả 🍈 là em có múi quà để bỏ vào hũ. <button class="btn soft" data-act="qua">Xem hũ quà</button></section>`;
    return `<section class="tip jar-card"><div class="jar-mini">${act.map(jarFill).join('')}</div><div><b>🎁 Hũ quà:</b> ${n ? `em có <b>${n}</b> múi quà chưa chia.` : 'chưa có múi mới.'}${full ? ` <b>${full}</b> hũ đã đầy, chờ ba mẹ trao quà!` : ''} <button class="btn ${n ? '' : 'soft'}" data-act="qua">${n ? 'Chia múi vào hũ' : 'Xem hũ quà'}</button></div></section>`; };
  const jarTile = (p, j, parent) => { const pct = Math.min(100, Math.round(j.co / j.can * 100));
    const kidBtn = j.tt === 'mo' ? `<button class="btn" data-act="qua-put" data-j="${j.id}" ${HQ.freeOf(p, j.mon) ? '' : 'disabled'}>Bỏ 1 múi vào</button>` : j.tt === 'cho' ? '<small>Chờ ba mẹ đồng ý trong Góc phụ huynh</small>' : j.tt === 'day' ? '<small><b>Hũ đầy rồi!</b> Nhắc ba mẹ thực hiện lời hứa nhé.</small>' : '';
    const parBtn = j.tt === 'cho' ? `<button class="btn small" data-act="qua-ok" data-id="${p.id}" data-j="${j.id}">Đồng ý</button><button class="ghost small" data-act="qua-del" data-id="${p.id}" data-j="${j.id}">Không đồng ý</button>`
      : j.tt === 'day' ? `<button class="btn small" data-act="qua-give" data-id="${p.id}" data-j="${j.id}">Đã trao quà</button>` : `<button class="ghost small" data-act="qua-del" data-id="${p.id}" data-j="${j.id}">Xoá hũ</button>`;
    return `<div class="jar ${j.tt}">${jarFill(j)}<div class="jar-body"><b>${esc(j.ten)}</b>${jarMon(j)}<div class="jar-bar"><span style="width:${pct}%"></span></div><small>${j.co}/${j.can} múi${j.tao === 'be' ? ' · em đề xuất' : ''}</small>
      ${parent ? `<div class="row">${j.tt !== 'trao' ? `<label class="small">Số múi <select data-act="qua-can" data-id="${p.id}" data-j="${j.id}">${Array.from({ length: HQ.MAX - HQ.MIN + 1 }, (_, i) => i + HQ.MIN).map((v) => `<option ${v === j.can ? 'selected' : ''} ${v < j.co ? 'disabled' : ''}>${v}</option>`).join('')}</select></label>` : ''}${parBtn}</div>` : `<div class="row">${kidBtn}</div>`}</div></div>`; };
  const quaForm = (p, byKid) => { const F = S.quaFill && S.quaFill.kid === p.id ? HQ.GOI_Y[S.quaFill.i] : null;
    if (!HQ.canNew(p)) return `<p class="note">Đang có ${HQ.MAX_OPEN} hũ chưa trao. Trao quà hoặc xoá bớt một hũ rồi tạo hũ mới nhé (giữ ít hũ để bé tập trung).</p>`;
    return `<form class="jar-form" id="qua-form" data-id="${p.id}" data-by="${byKid ? 'be' : 'bame'}"><p class="note">${byKid ? 'Em chọn một điều muốn làm cùng ba mẹ. Ba mẹ đồng ý thì hũ mới mở.' : 'Gợi ý trải nghiệm cùng bé (bấm để điền sẵn):'}</p>
      <div class="jar-sug">${HQ.GOI_Y.map((g, i) => `<button type="button" class="chip" data-act="qua-fill" data-id="${p.id}" data-i="${i}">${qIc(g.ic, 24)} ${esc(g.ten)} <small>${g.can}</small></button>`).join('')}</div>
      <div class="row"><select name="ic" aria-label="Hình của hũ">${HQ.ICONS.map((c) => `<option ${F && F.ic === c ? 'selected' : ''}>${c}</option>`).join('')}</select><input name="ten" maxlength="60" placeholder="${byKid ? 'Hoặc em tự viết điều em muốn' : 'Tên hũ, ví dụ: Đi công viên cuối tuần'}" value="${F ? esc(F.ten) : ''}" aria-label="Tên hũ"></div>
      <div class="row"><label>Cần <select name="can">${Array.from({ length: HQ.MAX - HQ.MIN + 1 }, (_, i) => i + HQ.MIN).map((v) => `<option ${v === (F ? F.can : 4) ? 'selected' : ''}>${v}</option>`).join('')}</select> múi</label>
        <label>Nhận múi <select name="mon"><option value="">mọi môn</option>${Object.entries(HQ.MON).map(([k, v]) => `<option value="${k}">môn ${v}</option>`).join('')}</select></label>
        <button class="btn" type="submit">${byKid ? 'Gửi ba mẹ' : 'Tạo hũ'}</button></div></form>`; };
  V.qua = () => { const p = me(), act = HQ.active(p), done = HQ.data(p).jars.filter((j) => j.tt === 'trao').slice(-4).reverse(), n = HQ.freeOf(p);
    return `${header()}<main class="wrap narrow"><button class="back" data-act="home">← Về trang chủ</button><h1 class="page-title">🎁 Hũ quà của ${esc(p.name)}</h1>
      <section class="card jar-free">${mascot(n ? 'chi-tay' : 'suy-nghi', 72)}<div><p class="big"><img class="q-ic" src="img/ai/hq/mui-qua.webp" width="32" height="32" alt=""> Múi quà chưa chia: <b>${n}</b></p>${n ? `<p>${freeLine(p)}</p>` : ''}<p class="note">Mỗi bài lần đầu lên Ra hoa 🌼 được 1 múi, lên Chín quả 🍈 thêm 1 múi, ôn xong Ôn cùng Mít được 1 múi (mỗi ngày một lần). Em tự chọn bỏ múi vào hũ nào.</p></div></section>
      <section class="jars">${act.map((j) => jarTile(p, j, false)).join('') || '<p class="note">Em chưa có hũ nào. Cùng ba mẹ tạo một hũ nhé!</p>'}</section>
      <section class="card"><h2>Em muốn một hũ mới</h2>${S.quaNew ? quaForm(p, true) : HQ.canNew(p) ? '<button class="btn soft" data-act="qua-new">Tạo hũ cùng ba mẹ</button>' : quaForm(p, true)}</section>
      ${done.length ? `<section class="block"><h2>Quà đã nhận</h2>${done.map((j) => `<p class="h">${qIc(j.ic, 26)} ${esc(j.ten)} <small>· ${new Date(j.tTrao).toLocaleDateString('vi-VN')}</small></p>`).join('')}</section>` : ''}</main>`; };
  const quaParent = (p) => { const act = HQ.active(p), wait = act.filter((j) => j.tt === 'cho').length, done = HQ.data(p).jars.filter((j) => j.tt === 'trao').slice(-3).reverse();
    return `<div class="kid-jars"><h3>🎁 Hũ quà${wait ? ` <small class="due">${wait} hũ bé đề xuất chờ ba mẹ</small>` : ''}</h3><p class="note">Múi quà chưa chia: <b>${HQ.freeOf(p)}</b>. Bé nhận múi khi bài lên Ra hoa, Chín quả hoặc ôn xong, không theo số câu đúng. Nên chọn trải nghiệm cùng bé hơn đồ vật, hũ nhỏ (3–8 múi, khoảng 1–2 tuần học đều), tối đa ${HQ.MAX_OPEN} hũ cùng lúc.</p>
      <div class="jars">${act.map((j) => jarTile(p, j, true)).join('')}</div>
      ${S.quaAdd === p.id ? quaForm(p, false) : HQ.canNew(p) ? `<button class="ghost small" data-act="qua-add" data-id="${p.id}">+ Tạo hũ quà cho ${esc(p.name)}</button>` : ''}
      ${done.length ? `<p class="note">Đã trao: ${done.map((j) => `${qIc(j.ic, 22)} ${esc(j.ten)}`).join(' · ')}</p>` : ''}</div>`; };
  const startReview = () => { const p = me(), ids = dueIds(p).slice(0, 3); if (!ids.length) return go('home');
    const lv = Math.min(3, Math.max(2, ...ids.map((id) => (topicStat(p, id).lv || 2) - 1)));
    return startQuiz(ids, 'Ôn cùng Mít', 'practice', { n: ids.length * 2, level: lv, review: true }); };
  const yardBg = (d = new Date()) => { const md = (d.getMonth() + 1) * 100 + d.getDate(), k = md >= 1215 ? 'noel' : { tet: 'tet', 'trung-thu': 'trung-thu', 'mua-mua': 'mua', he: 'he', 'khai-giang': 'khai-giang', '20-11': '20-11' }[season(d)]; return k ? 'san2d-' + k : 'san2d-nen'; };
  const CHAO = { noel: 'Giáng sinh vui vẻ!', he: 'Chào hè rực rỡ!', tet: 'Chúc mừng năm mới!', 'trung-thu': 'Vui Tết Trung thu!', '20-11': 'Mừng ngày Nhà giáo Việt Nam 20/11', 'khai-giang': 'Chào năm học mới!' };
  const homePose = (d = new Date()) => { const h = d.getHours(), md = (d.getMonth() + 1) * 100 + d.getDate(), s = season(d);
    if (h >= 21 || h < 5) return 'mit-ngu'; if (md >= 1215) return 'mit-noel';
    if (s) return 'mit-' + (s === 'mua-mua' ? 'mua' : s); return seedPick(['vay-chao', 'chi-tay', 'gio-tay', 'chay', 'om-vo', 'but-chi', 'kinh-lup'], d.getDay()); };
  const homeBanner = (p, d = new Date()) => { const s = (d.getMonth() + 1) * 100 + d.getDate() >= 1215 ? 'noel' : season(d), h = d.getHours();
    if (CHAO[s]) return `<div class="chao"><img src="img/ai/chao/${s}.webp" alt="" decoding="async" onerror="this.parentNode.remove()"><b>${CHAO[s]}</b></div>`;
    const k = h >= 20 || h < 5 ? 'chuc-ngu-ngon' : !(p.history || []).length ? 'ngay-dau-tien' : [0, 6].includes(d.getDay()) ? 'on-tap-cuoi-tuan' : '';
    return k ? `<img class="gd-pic home-pic" src="img/ai/gd/${k}.webp" alt="" decoding="async" onerror="this.remove()">` : ''; };
  /* ---------- Ôn thi học kì 1: khu đầu trang chủ và trang ôn từng môn ---------- */
  const examById = (id) => EXAMS.find((x) => x.id === id) || G.mocks.find((x) => x.id === id);
  /* Mùa thi (tháng 12 và tháng 1) thì khu ôn thi đứng đầu trang chủ, ngoài mùa thi thì xuống dưới sân trường */
  const otSeason = (d = new Date()) => [11, 0].includes(d.getMonth());
  const bestMark = (p, id) => { const h = (p.history || []).filter((x) => x.exam === id); return h.length ? Math.max(...h.map((x) => x.mark)) : null; };
  const otDone = (p, ts) => ts.filter((t) => (topicStat(p, t.id).lv || 0) >= 2).length;
  /* Bài cần ôn trước: chưa lên Mầm, rồi đến hạn ôn, rồi tỉ lệ đúng thấp */
  const otWeak = (p, ts) => { const now = Date.now(), key = (t) => { const s = topicStat(p, t.id); return ((s.lv || 0) < 2 ? 0 : CM.isDue(s, now) ? 1 : 2) + (s.n ? s.c / s.n : 0.5) * 0.9; };
    return shuffle(ts).map((t) => [key(t), t]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); };
  const otChu = (c) => String(c).replace(/^Học kì 1 · /, '');
  const startOt = (subj, chu) => { const p = me(), ts = G.hk1[subj].filter((t) => !chu || t.chu === chu), ids = idsOf(otWeak(p, ts).slice(0, G.id === 1 ? 4 : 5));
    return startQuiz(ids, `Ôn thi · ${SUBJECTS[subj].name}${chu ? ' · ' + otChu(chu) : ''}`, 'practice', { subj, n: Math.max(6, ids.length * 2), ot: chu || '*' }); };
  /* Đề nên làm tiếp: đề chưa làm đầu tiên; làm hết rồi thì đề điểm thấp nhất */
  const nextMock = (p, subj, skip) => { const ms = G.mocks.filter((m) => m.subj === subj && m.id !== skip); return ms.find((m) => bestMark(p, m.id) === null) || ms.slice().sort((a, b) => bestMark(p, a.id) - bestMark(p, b.id))[0]; };
  const startExam = (ex) => startQuiz(ex.topics, ex.name, 'exam', { examId: ex.id, n: ex.n, minutes: ex.minutes, subj: ex.subj, reading: ex.reading, matrix: ex.matrix, de: ex.de });
  const otBar = (a, b) => `<span class="ot-bar" aria-hidden="true"><i style="width:${Math.round(a / b * 100)}%"></i></span>`;
  const deIco = (id) => `<img class="t-ico" src="img/ai/bai/de-${id.replace(/^l\d-/, '').replace(/^(mt|ts)-/, 'ck-').replace(/-\d$/, '').replace('gk-ta', 'ck-ta')}.webp" width="56" height="56" alt="" loading="lazy" decoding="async" onerror="this.remove()">`;
  const otHome = (p) => `<section class="ot-home" id="exams"><h2>Ôn thi học kì 1 · ${G.name}</h2>
      <div class="ot-list">${Object.keys(G.hk1).map((k) => { const ts = G.hk1[k], d = otDone(p, ts), m = nextMock(p, k);
        return `<div class="ot-sub ${SUBJECTS[k].color}">${deIco('ck-' + k)}<button class="ot-name" data-act="onthi" data-s="${k}"><b>${SUBJECTS[k].name}</b><small>Đã nắm ${d}/${ts.length} bài</small>${otBar(d, ts.length)}</button>
          <div class="ot-act"><button class="btn small" data-act="ot-on" data-s="${k}">Ôn tập</button><button class="ghost small" data-act="exam" data-e="${m.id}">Thi thử đề ${m.de}</button></div></div>`; }).join('')}</div>
      <button class="link" data-act="onthi" data-s="toan">Xem tất cả bài ôn và đề thi</button></section>`;
  /* Điều cần nhớ của một bài */
  const otNho = (t) => { const u = t.unit;
    if (u && u.words) { const c = (u.qa || [])[0]; return `${u.words.map(([w, vi]) => `<b lang="en">${esc(w)}</b> ${esc(vi)}`).join(' · ')}${c ? `<br><span lang="en">${esc(c.q)} – ${esc(c.a)}</span>` : ''}`; }
    return esc((window.GOIY_TOAN || {})[t.id] || window.ONTHI.NHO[t.id] || ''); };
  V.onthi = () => {
    const p = me(), s = G.hk1[S.s] ? S.s : 'toan', sub = SUBJECTS[s], ts = G.hk1[s], d = otDone(p, ts), chus = [...new Set(ts.map((t) => t.chu))];
    const other = EXAMS.filter((e) => e.subj === s);
    return `${header()}<main class="wrap ot"><button class="back" data-act="home">← Về trang chủ</button><h1 class="page-title ${sub.color}">Ôn thi học kì 1 · ${sub.name} ${G.id}</h1>
      <div class="seg">${Object.keys(G.hk1).map((k) => `<button class="${k === s ? 'on' : ''}" aria-pressed="${k === s}" data-act="onthi" data-s="${k}">${SUBJECTS[k].name}</button>`).join('')}</div>
      <section class="card ot-now"><p><b>Đã nắm ${d}/${ts.length} bài của học kì 1.</b> ${d === ts.length ? 'Em làm đề thi thử để quen tốc độ nhé.' : 'Bấm nút dưới đây, Mít chọn những bài em chưa vững để ôn trước.'}</p>${otBar(d, ts.length)}<button class="btn" data-act="ot-on" data-s="${s}">Ôn chỗ em chưa vững</button></section>
      <section class="block"><h2>Ôn theo từng phần</h2><p class="sub">Đọc phần cần nhớ, rồi luyện trộn các bài của phần đó. Sai được thử lại và có lời giải.</p>
        ${chus.map((c) => { const xs = ts.filter((t) => t.chu === c); return `<div class="ot-chu ${sub.color}"><div class="ot-head"><b>${esc(otChu(c))}</b><small>Đã nắm ${otDone(p, xs)}/${xs.length} bài</small></div><button class="btn small" data-act="ot-on" data-s="${s}" data-c="${esc(c)}">Luyện phần này</button>
          <details><summary>Cần nhớ</summary><ul>${xs.map((t) => `<li>${lvIc(topicStat(p, t.id).lv)}<div><button class="link" data-act="start" data-t="${t.id}">${esc(t.name)}</button><p>${otNho(t)}</p></div></li>`).join('')}</ul></details></div>`; }).join('')}</section>
      <section class="block"><h2>Đề thi thử cuối học kì 1</h2><p class="sub">Mỗi đề ${EXAM_N[G.id]} câu, gợi ý ${EXAM_MIN[G.id]} phút, chấm thang 10. Đề 1 và 2 nhẹ hơn, đề 5 và đề 8 khó nhất. Ba đề mới 6, 7, 8 khi in ra có thêm phần tự luận.</p>
        <div class="exam-grid">${G.mocks.filter((m) => m.subj === s).map((m) => { const b = bestMark(p, m.id); return `<div class="ot-de ${sub.color}"><b>Đề số ${m.de}${m.de > 5 ? ' <span class="ot-moi">Mới</span>' : ''}</b><small>${b === null ? 'Chưa làm' : `Cao nhất ${soVN(b)} điểm`}</small><div class="row"><button class="btn small" data-act="exam" data-e="${m.id}">${b === null ? 'Làm bài' : 'Làm lại'}</button><button class="ghost small" data-act="in-de" data-e="${m.id}">In đề</button></div></div>`; }).join('')}</div></section>
      <section class="block"><h2>Phần viết và tự luận</h2><p class="sub">Có bài mẫu và bảng chấm điểm cho ba mẹ.</p><div class="exam-grid">${tlCard(p, s)}</div></section>
      <section class="block"><h2>Đề trộn ngẫu nhiên</h2><p class="sub">Mỗi lần làm là một đề khác.</p>
        <div class="exam-grid">${other.map((e) => { const b = bestMark(p, e.id); return `<button class="exam ${sub.color}" data-act="exam" data-e="${e.id}">${deIco(e.id)}<b>${e.name}</b><small>${e.n} câu · gợi ý ${e.minutes} phút${b !== null ? ` · cao nhất ${soVN(b)} điểm` : ''}</small></button>`; }).join('')}</div></section></main>`;
  };
  V.home = () => {
    const p = me();
    const todayN = (p.days && p.days[today()]) || 0;
    const weak = ALL_TOPICS.map((t) => ({ t, s: topicStat(p, t.id) })).filter((x) => x.s.n >= 5 && x.s.c / x.s.n < 0.7).sort((a, b) => a.s.c / a.s.n - b.s.c / b.s.n).slice(0, 2);
    return `${header()}<main class="wrap">${otSeason() ? otHome(p) : ''}${homeBanner(p)}
      <section class="hello">${mascot(homePose(), 96)}<div><h1>Chào ${esc(p.name)}! Hôm nay mình học gì nào?</h1>
        <p>Hôm nay em đã học <b>${todayN}</b> lượt${todayN >= 3 ? ', giỏi quá!' : `. Cố gắng đủ <b>3 lượt</b> nhé.`} ${streak(p) > 1 ? `Em đã học <b>${streak(p)} ngày liền</b>.` : ''}</p>
        <div class="goal" aria-label="Mục tiêu hôm nay">${[0, 1, 2].map((i) => `<span class="${i < todayN ? 'on' : ''}">${mitIcon()}</span>`).join('')}</div></div></section>
      ${goldCard(p)}
      ${S.gradePick ? gradePicker(p) : ''}
      ${S.limitMsg || overLimit() ? `<section class="tip limit"><b>Hôm nay em đã học đủ ${DB.settings.dayMin} phút rồi.</b> Mình nghỉ ngơi, chơi với gia đình, mai học tiếp nhé! (Ba mẹ đổi thời gian trong Góc phụ huynh.)</section>` : ''}
      ${reviewCard(p)}
      ${quaCard(p)}
      ${weak.length ? `<section class="tip"><b>Mít gợi ý ôn lại:</b> ${weak.map((w) => `<button class="link" data-act="start" data-t="${w.t.id}">${esc(w.t.name)}</button>`).join(' · ')}</section>` : ''}
      ${yard(p)}
      ${otSeason() ? '' : otHome(p)}
      <section class="block stickers" id="stickers"><h2>Bộ sưu tập nhãn dán <small>${(p.stickers || []).length}/${STICKERS.length}</small></h2><p class="sub">Mỗi lượt đúng từ 7/10 câu trở lên, em nhận một nhãn dán mới.</p>
        <div class="sticker-grid">${(p.stickers || []).map((k) => `<span class="st on">${stImg(k)}</span>`).join('')}${'<span class="st"></span>'.repeat(Math.min(6, STICKERS.length - (p.stickers || []).length))}</div></section>
      ${badgeBox(p)}
      <section class="block"><h2>Phiếu bài tập</h2><p class="sub">Ba mẹ tạo phiếu theo bài, in ra cho bé làm trên giấy. Có đáp án ở trang cuối.</p><button class="btn soft" data-act="worksheet">Tạo phiếu bài tập</button></section>
    </main>`;
  };

  /* Tập đọc có máy nghe giọng bé, lớp 1-2 (js/tap-doc.js) */
  TD.gan({ me, save, esc, mascot, speak: (t, q, d) => speak(t, q, d), stopRead: () => stopRead() });
  V.tapdoc = () => `${header()}<main class="wrap">${S.bai ? TD.trangBai(G.id, S.bai) : TD.trangDs(G.id)}</main>`;

  V.subject = () => {
    const p = me(), sub = SUBJECTS[S.s];
    const groups = [];
    sub.topics.forEach((t) => { let g = groups.find((x) => x.chu === t.chu); if (!g) groups.push(g = { chu: t.chu, items: [] }); g.items.push(t); });
    return `${header()}<main class="wrap"><button class="back" data-act="home">← Về trang chủ</button>
      <img class="subj-cover" src="img/ai/${{ math: 'bia-toan', viet: 'bia-tieng-viet', eng: 'bia-tieng-anh' }[sub.color] || 'bia-toan'}.webp" width="720" height="540" alt="" decoding="async"><h1 class="page-title ${sub.color}">${sub.name} ${G.id} · ${sub.book ? 'Cả năm' : 'Học kì 1'}</h1><p class="sub">${sub.book ? `Theo chủ đề Unit 1–${sub.topics.length} sách ${sub.book.replace('{n}', G.id)}, học kì 1 và học kì 2. Bấm 🔊 Nghe để nghe từ tiếng Anh.` : `Theo mục lục sách giáo khoa ${sub.name} ${G.id}, tập một (Kết nối tri thức với cuộc sống).`} Mỗi lượt ${perRun()} câu, từ dễ đến khó. Làm đúng hết ngay từ lần đầu là bài <b>Ra hoa</b> 🌼; hôm sau ôn lại vẫn đúng thì bài <b>Chín quả</b> 🍈.</p>${chList().length ? '<button class="ghost small ch-jump" data-act="goto-ch">🏆 Đến Thử thách của Mít (bài nâng cao)</button>' : ''}
      ${S.s === 'tv' ? TD.the(G.id) : ''}
      ${groups.map((g) => `<section class="topic-group"><img class="chu-pic" src="img/ai/chu-diem/${passSlug(g.chu)}.webp" alt="" loading="lazy" decoding="async" onerror="this.remove()"><h2>${esc(g.chu)}</h2><div class="topics">${g.items.map((t) => { const st = topicStat(p, t.id); return `<button class="topic" data-act="start" data-t="${t.id}"><img class="t-ico" src="img/ai/bai/${t.id}.webp" width="56" height="56" alt="" loading="lazy" decoding="async" onerror="this.remove()"><span class="t-name">${esc(t.name)}</span><span class="t-sgk">${esc(t.sgk)}</span><span class="t-stat">${stars(st.best)}${lvTag(st.lv)}${CM.isDue(st, Date.now()) ? '<small class="due">🔔 Đến hạn ôn</small>' : ''}${st.n ? `<small>${Math.round(st.c / st.n * 100)}% đúng · ${st.runs} lượt</small>` : '<small>Chưa học</small>'}</span></button>`; }).join('')}</div>${g.items.some((t) => BG.co(t.id)) ? `<div class="bg-hang"><b>Bài giảng video:</b> ${g.items.filter((t) => BG.co(t.id)).map((t) => bgBtn(t, 'ghost small', esc(t.name))).join(' ')}</div>` : ''}</section>`).join('')}
      ${S.s === 'toan' && !sub.topics.some((t) => topicStat(p, t.id).n) ? `<section class="tip"><b>🧭 Kiểm tra đầu vào:</b> ${sub.topics.length} câu, mỗi bài một câu, để Mít biết em đã vững bài nào. Không chấm điểm, không sao nếu sai. <button class="btn" data-act="place" data-s="${S.s}">Làm bài kiểm tra đầu vào</button></section>` : ''}
      <div class="row"><button class="btn" data-act="mix" data-s="${S.s}">Trộn tất cả chủ đề</button></div>
      ${chList().length ? challengeBox(p) : ''}
    </main>`;
  };
  const chList = () => G.challenge.filter((t) => t.subj === S.s);
  const chOpen = (p, t) => p.chOpen || t.req.some((r) => (topicStat(p, r).peak || 0) >= 3 || topicStat(p, r).best >= 2);
  /* Bài cúp của Mít: 10 câu khó nhất (mức 3) trộn từ mọi dạng thử thách của môn; mở khi đạt từ 2 sao ở một nửa số dạng */
  const cupId = () => `cup-${S.s}-${G.id}`;
  const cupNeed = () => Math.ceil(chList().length / 2);
  const cupDone = (p) => chList().filter((t) => ((p.cups || {})[t.id] || {}).best >= 2).length;
  /* Bài cúp chấm theo từng dạng: 5 dạng, mỗi dạng 2 câu mức 3. Đúng cả 2 thì cúp dạng đó lên một bậc, sai cả 2 thì xuống một bậc (giữ ít nhất cúp đồng) */
  const startCup = () => { const p = me(), all = chList(), open = shuffle(all.filter((t) => chOpen(p, t))), rest = shuffle(all.filter((t) => !chOpen(p, t)));
    const ids = open.concat(rest).slice(0, 5).map((t) => t.id);
    return startQuiz(ids, `Bài cúp của Mít · ${G.subjects[S.s].name} ${G.id}`, 'challenge', { subj: S.s, n: ids.length * 2, level: 3, cupId: cupId() }); };
  const cupOpen = (p) => p.chOpen || cupDone(p) >= cupNeed();
  const cupCard = (p) => { const c = (p.cups || {})[cupId()] || { best: 0, runs: 0 };
    return cupOpen(p) ? `<button class="topic challenge cup" data-act="start-cup"><span class="t-name">👑 Bài cúp của Mít</span><span class="t-sgk">10 câu khó: 5 dạng, mỗi dạng 2 câu. Đúng cả 2 câu thì cúp dạng đó lên một bậc</span><span class="t-stat">${stars(c.best)}<small>${c.runs ? c.runs + ' lượt' : 'Chưa thử'}</small></span></button>`
      : `<button class="topic challenge cup locked" disabled><span class="t-name">🔒 👑 Bài cúp của Mít</span><span class="t-sgk">Đạt từ 2 sao ở ${cupNeed()} dạng thử thách để mở (em đang có ${cupDone(p)})</span></button>`; };
  const chIco = (t) => (/^z/.test(t.id) ? 'ta-' + passSlug(t.name) : t.id);
  const challengeBox = (p) => {
    const cups = p.cups || {}, locked = chList().filter((t) => !chOpen(p, t)).length + (cupOpen(p) ? 0 : 1);
    return `<section class="topic-group challenge-group" id="thu-thach"><img class="ch-cover" src="img/ai/bia-thu-thach.webp" width="720" height="540" alt="" loading="lazy" decoding="async"><h2>🏆 Thử thách của Mít</h2>${chMap(p)}
      <p class="note">Bài khó hơn một chút, cần suy nghĩ nhiều bước. Mỗi lượt 8 câu, có nút Gợi ý từng bước. Thử thách không tính múi mít và không lên bảng xếp hạng: em nhận cúp theo số sao. Làm vững một nửa số dạng thì mở được Bài cúp của Mít.</p>
      <div class="topics">${chList().map((t) => { const c = cups[t.id] || { best: 0, runs: 0 }; const open = chOpen(p, t);
        return open ? `<button class="topic challenge" data-act="start-ch" data-t="${t.id}"><img class="t-ico" src="img/ai/bai/${chIco(t)}.webp" width="56" height="56" alt="" loading="lazy" decoding="async" onerror="this.remove()"><span class="t-name">${esc(t.name)}</span><span class="t-stat">${stars(c.best)}<small>${c.runs ? c.runs + ' lượt' : 'Chưa thử'}</small></span></button>`
          : `<button class="topic challenge locked" disabled><img class="t-ico" src="img/ai/bai/${chIco(t)}.webp" width="56" height="56" alt="" loading="lazy" decoding="async" onerror="this.remove()"><span class="t-name">🔒 ${esc(t.name)}</span><span class="t-sgk">Đạt 2 sao bài “${esc(t.req.map((r) => (topicById(r) || {}).name).filter(Boolean).join('” hoặc “'))}” để mở</span></button>`; }).join('')}${cupCard(p)}</div>
      ${locked ? '<div class="row"><button class="ghost small" data-act="ch-open-all">Mở hết thử thách (cho bé đã học vững)</button></div>' : ''}</section>`;
  };

  const renderVisual = (q) => {
    let h = '';
    if (q.passage) h += `<article class="passage"><img class="passage-pic" src="img/ai/bai-doc/${passSlug(q.passage.title)}.webp" alt="" loading="lazy" onerror="this.remove()"><h3>${esc(q.passage.title)}</h3><p${q.passage.en ? ' lang="en"' : ''}>${esc(q.passage.text)}</p><button class="ghost small" data-act="read-passage">Nghe đọc bài</button></article>`;
    if (q.visual) h += `<div class="visual">${q.visual}</div>`;
    return h;
  };

  V.quiz = () => {
    const Q = S.quiz, q = Q.items[Q.i], exam = Q.mode === 'exam';
    const answered = Q.answered;
    const dots = Q.items.map((x, i) => `<i class="${i === Q.i ? 'cur' : ''} ${Q.results[i] === true ? 'ok' : Q.results[i] === false ? (exam ? 'done' : 'bad') : ''}"></i>`).join('');
    let body = '';
    if (q.kind === 'mc') {
      body = `<div class="options ${q.options.some((o) => o && o.html) ? 'pics' : ''} ${q.options.length === 2 || q.options.length === 3 ? 'few' : ''}">${q.options.map((o, i) => {
        let cls = '';
        if (answered && !exam) { if (i === q.answer) cls = 'right'; else if (i === Q.choice) cls = 'wrong'; }
        else if (answered && exam && i === Q.choice) cls = 'picked';
        const tried = !answered && (Q.wrongPicks || []).includes(i);
        if (tried) cls = 'tried';
        else if (!answered && i === Q.choice) cls = 'sel';
        return `<button class="opt ${cls}" data-act="choose" data-i="${i}" ${!answered && !tried ? `aria-pressed="${i === Q.choice}"` : ''} ${answered || tried ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${o && o.html ? o.html : esc(o)}</span></button>`;
      }).join('')}</div>${answered ? '' : `<div class="row end next-row"><button class="btn" data-act="submit-mc" ${Q.choice == null ? 'disabled' : ''}>${exam ? 'Chốt đáp án' : 'Kiểm tra ✓'}</button></div>`}`;
    } else if (q.kind === 'num') {
      const val = Q.input || '';
      body = `<div class="num-wrap"><div class="num-display ${answered && !exam ? (Q.results[Q.i] ? 'right' : 'wrong') : ''}" aria-live="polite">${val ? fmtN(val) : '<span class="ph">?</span>'}${q.unit ? `<span class="unit">${q.unit}</span>` : ''}</div>
        ${answered ? '' : `<div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<button data-act="key" data-k="${d}">${d}</button>`).join('')}${q.dec ? `<button data-act="key" data-k="," aria-label="Dấu phẩy">,</button><button data-act="key" data-k="0">0</button><button data-act="key" data-k="del" aria-label="Xoá">⌫</button><button class="ok wide" data-act="submit-num" ${val === '' ? 'disabled' : ''}>${exam ? 'Chốt' : 'Kiểm tra'}</button>` : `<button data-act="key" data-k="del" aria-label="Xoá">⌫</button><button data-act="key" data-k="0">0</button><button class="ok" data-act="submit-num" ${val === '' ? 'disabled' : ''}>${exam ? 'Chốt' : 'Kiểm tra'}</button>`}</div>`}</div>`;
    } else if (q.kind === 'order') {
      const picked = Q.order || [];
      body = `<div class="order"><div class="sentence ${answered && !exam ? (Q.results[Q.i] ? 'right' : 'wrong') : ''}">${picked.length ? picked.map((pi, k) => `<button class="w on" data-act="unpick" data-k="${k}" ${answered ? 'disabled' : ''}>${esc(q.parts[pi].t)}</button>`).join('') : '<span class="ph">Bấm các từ bên dưới…</span>'}</div>
        <div class="bank">${q.parts.map((p, i) => picked.includes(i) ? '' : `<button class="w" data-act="pickw" data-i="${i}" ${answered ? 'disabled' : ''}>${esc(p.t)}</button>`).join('')}</div>
        ${answered ? '' : `<button class="btn" data-act="submit-order" ${picked.length < q.parts.length ? 'disabled' : ''}>${exam ? 'Chốt đáp án' : 'Kiểm tra ✓'}</button>`}</div>`;
    } else if (q.kind === 'spell') {
      const picked = Q.order || [];
      body = `<div class="order spell"><div class="sentence slots ${answered && !exam ? (Q.results[Q.i] ? 'right' : 'wrong') : ''}">${q.tiles.map((_, k) => picked[k] !== undefined ? `<button class="w tile on" data-act="unpick" data-k="${k}" ${answered ? 'disabled' : ''}>${esc(q.tiles[picked[k]])}</button>` : '<span class="slot"></span>').join('')}</div>
        <div class="bank">${q.tiles.map((t, i) => picked.includes(i) ? '<span class="tile gone"></span>' : `<button class="w tile" data-act="pickw" data-i="${i}" ${answered ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div>
        ${answered ? '' : `<div class="row center"><button class="ghost small" data-act="spell-hint" ${Q.hinted ? 'disabled' : ''}>Gợi ý chữ đầu</button><button class="btn" data-act="submit-order" ${picked.length < q.tiles.length ? 'disabled' : ''}>${exam ? 'Chốt đáp án' : 'Kiểm tra ✓'}</button></div>`}</div>`;
    }
    let fb = '';
    if (answered && !exam) {
      const ok = Q.results[Q.i];
      const right = q.kind === 'mc' ? (q.options[q.answer] && q.options[q.answer].html ? 'hình được tô xanh' : q.options[q.answer]) : q.kind === 'num' ? ansN(q) : q.answer;
      const praise = Q.praise || L.praise[0];
      fb = `<div class="feedback ${ok ? 'good' : 'bad'}" role="status">${mascot(ok ? seedPick(CHEER, Q.i) : 'calm', 64)}<div><b>${ok ? praise : L.wrong}</b> ${ok ? '' : `${Q.loiEnd ? `<span class="loi">🤔 ${esc(Q.loiEnd)}</span> ` : ''}Đáp án đúng: <b>${esc(right)}</b>${/[.!?]$/.test(right) ? ' ' : '. '}`}${q.kind === 'order' ? '' : esc(q.explain || '')}</div></div>`;
    } else if (Q.tried && !answered && !exam) {
      fb = `<div class="feedback retry" role="status">${mascot('suy-nghi', 64)}<div><b>${L.retry}</b>${Q.trap ? ' ' + esc(Q.trap) : Q.loi ? (Q.loiOpen ? ' 🤔 ' + esc(Q.loi) : ' <button class="ghost small why-btn" data-act="why">🤔 Vì sao chưa đúng?</button>') : q.kind === 'num' ? ' Em có thể đếm hoặc tính lại từng bước.' : ''}</div></div>`;
    }
    const last = Q.i === Q.items.length - 1;
    return `${header()}<main class="wrap quiz">
      <div class="quiz-top"><button class="back" data-act="quit">← Thoát</button><span class="qtitle">${esc(Q.title)}</span><span class="count">Câu ${Q.i + 1}/${Q.items.length}${exam ? '' : ` · Đúng ${Q.results.filter((x) => x === true).length}`}</span></div>
      <div class="dots">${dots}</div>
      ${exam && Q.deadline ? `<div class="timer" id="timer"></div>` : ''}
      <section class="qcard">${q.bonus ? '<span class="q-tag">🌼 Câu gỡ: làm đúng câu này là bài vẫn Ra hoa</span>' : q.sim ? '<span class="q-tag">🔂 Câu tương tự: em thử tự làm nhé</span>' : q.old ? '<span class="q-tag">🔁 Ôn bài cũ</span>' : ''}${renderVisual(q)}
        <div class="qline"><h2 class="q">${esc(q.q)}</h2>${canSpeak || GI.can(docCau(q)) ? `<button class="speak ${GI.can(docCau(q)) ? 'rec' : ''}" data-act="speak" aria-label="Đọc câu hỏi và đáp án">🔊</button>` : ''}</div>
        ${q.en && (!q.enAfter || answered) ? enBtn(q, answered) : q.enAfter && answered ? enBtn({ en: q.enAfter }, true) : ''}${body}${q.hints && !exam && !answered ? `<div class="hints">${q.hints.slice(0, Q.hintN || 0).map((h, i) => `<div class="hint-box"><b>Gợi ý ${i + 1}:</b> ${h}</div>`).join('')}${(Q.hintN || 0) < q.hints.length ? `<button class="ghost small" data-act="hint">💡 Gợi ý ${(Q.hintN || 0) + 1}/${q.hints.length}</button>` : ''}</div>` : ''}${fb}${bgQuiz(Q, q)}
        ${answered ? `<div class="row end next-row"><button class="btn" data-act="next" id="next-btn">${last ? (exam ? 'Nộp bài' : 'Xem kết quả') : 'Câu tiếp theo →'}</button></div>` : ''}
        <p class="hint">${q.kind === 'mc' ? `Chọn một đáp án (đổi ý thì bấm đáp án khác), rồi bấm ${exam ? 'Chốt đáp án' : 'Kiểm tra'}.` : q.kind === 'num' ? (q.dec ? `Bấm số; số thập phân thì bấm dấu phẩy (,) giữa phần nguyên và phần thập phân, rồi bấm ${exam ? 'Chốt' : 'Kiểm tra'}.` : `Bấm số trên bàn phím số, rồi bấm ${exam ? 'Chốt' : 'Kiểm tra'} (hoặc Enter).`) : q.kind === 'spell' ? 'Bấm lần lượt các chữ cái; bấm lại chữ ở trên để bỏ.' : 'Bấm từ để xếp câu; bấm lại từ ở trên để bỏ.'}</p>
      </section></main>`;
  };

  /* Kết quả: bài nào lên, xuống bậc cây mít */
  const CUPN = ['chưa có cúp', 'cúp đồng', 'cúp bạc', 'cúp vàng'];
  const lvBox = (R) => {
    const F = R.firstK, ups = R.ups || [];
    let h = '';
    if ((R.cupSkills || []).length) h += `<p><b>Bài cúp chấm từng dạng</b> (mỗi dạng 2 câu):</p><ul class="cup-skills">${R.cupSkills.map((c) => `<li>${c.to > c.from ? '⬆️' : c.to < c.from ? '⬇️' : '•'} ${esc((topicById(c.id) || {}).name || c.id)}: đúng ${c.r}/${c.n}${c.to !== c.from ? ` → ${CUPN[c.to]}` : ''}</li>`).join('')}</ul>`;
    if (F) h += `<p class="first-k">Đúng ngay từ lần đầu: <b>${F.k}/${F.n}</b> câu${F.bonus ? (F.perfect ? ' · câu gỡ đúng rồi 👏' : ' · câu gỡ chưa đúng') : ''}.${F.perfect ? '' : F.k === F.n - 1 && !F.bonus ? '' : ' Đúng hết ngay từ lần đầu thì bài sẽ Ra hoa 🌼.'}</p>`;
    if (ups.length && !R.place) h += `<ul class="lv-moves">${ups.map((u) => { const t = topicById(u.id) || { name: u.id }, up = u.to > u.from;
      return `<li class="${up ? 'up' : 'down'}">${lvTag(u.to)} <b>${esc(t.name)}</b>: ${up ? (u.to === 4 ? 'chín quả rồi, em nhớ bài rất chắc!' : u.to === 3 ? 'ra hoa rồi! Ngày mai Mít hỏi lại xem em còn nhớ không nhé.' : 'đã lên bậc ' + CM.LV[u.to].ten + '.') : `về bậc ${CM.LV[u.to].ten}. Không sao, luyện thêm một lượt là lên lại.`}</li>`; }).join('')}</ul>`;
    if (F && R.mainId && (F.k / Math.max(1, F.n) < 0.5 || ups.some((u) => u.id === R.mainId && u.to < u.from))) {
      const t = topicById(R.mainId), sub = t && G.subjects[t.subj], i = sub ? sub.topics.findIndex((x) => x.id === R.mainId) : -1, pre = i > 0 ? sub.topics[i - 1] : null;
      if (pre && (topicStat(me(), pre.id).lv || 0) < 4) h += `<p>💡 Bài này cần nền từ bài trước. Em ôn lại <button class="link" data-act="start" data-t="${pre.id}">${esc(pre.name)}</button> rồi quay lại nhé.</p>`; }
    if (R.place) h += `<p>Mít đã ghi nhận: <b>${ups.filter((u) => u.to >= 2).length}</b> bài em đã làm quen (Mầm 🌿), <b>${ups.filter((u) => u.to === 1).length}</b> bài cần học thêm (Nảy mầm 🌱). Giờ em luyện từng bài để chúng Ra hoa nhé.</p>`;
    if (R.review) { const ids = [...new Set(R.items.map((q) => q.topic))]; h += `<p>Em đã ôn xong ${ids.length} bài. ${ups.some((u) => u.to > u.from) ? '' : 'Mít hẹn em ôn lại các bài này sau vài ngày nữa.'} ${ids.some((id) => (topicStat(me(), id).lv || 0) === 2) ? 'Bài đang Mầm 🌿 muốn Ra hoa thì em luyện một lượt đúng hết nhé.' : ''}</p>`; }
    return h ? `<div class="lv-box">${h}</div>` : '';
  };
  /* Sau đề thi: các bài có câu sai, bấm để ôn ngay. Câu nâng cao thì dẫn về bài nền của dạng đó */
  const otFix = (R) => { const m = new Map(); R.items.forEach((q, i) => { if (R.results[i] === true) return; let t = topicById(q.topic); if (t && t.req) t = topicById(t.req[0]); if (t && G.subjects[t.subj]) m.set(t.id, (m.get(t.id) || 0) + 1); });
    const xs = [...m].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([id]) => topicById(id));
    return xs.length ? `<div class="tip"><b>Bài nên ôn lại trước khi thi:</b> ${xs.map((t) => `<button class="link" data-act="start" data-t="${t.id}">${esc(t.name)}</button>`).join(' · ')}</div>` : ''; };
  V.result = () => {
    const R = S.result, exam = R.mode === 'exam';
    const wrong = R.items.map((q, i) => ({ q, ok: R.results[i], given: R.given[i] })).filter((x) => !x.ok);
    const showAns = (q) => q.kind === 'mc' ? (q.options[q.answer].html ? `<span class="mini">${q.options[q.answer].html}</span>` : esc(q.options[q.answer])) : q.kind === 'num' ? ansN(q) : esc(q.answer);
    return `${header()}<main class="wrap"><section class="result card">${mascot(R.score / R.total >= 0.9 ? (R.score === R.total ? 'nhay' : 'cup') : R.score / R.total >= 0.7 ? seedPick(CHEER, R.score + R.total) : R.score / R.total >= 0.5 ? 'ngon-cai' : 'calm', 110)}
      <h1>${exam ? `${R.mark} điểm` : R.score === R.total ? 'Tuyệt đối!' : R.score / R.total >= 0.7 ? 'Làm tốt lắm!' : 'Cố lên nhé!'}</h1>
      <p class="big">Em làm đúng <b>${R.score}/${R.total}</b> câu${exam ? '' : ` · ${stars(starsFor(R.score, R.total))}`}</p>
      ${R.mode === 'challenge' ? `<p>${starsFor(R.score, R.total) ? `Em nhận được cúp ${['', 'đồng', 'bạc', 'vàng'][starsFor(R.score, R.total)]} 🏆 cho thử thách này.` : 'Thử thách khó mà, em xem lại lời giải rồi thử lượt mới nhé.'}${R.lvMove > 0 ? ' Lượt sau Mít ra đề khó hơn một chút nhé 💪' : R.lvMove < 0 ? ' Lượt sau Mít ra đề nhẹ hơn để em lấy đà nhé 🌱' : ''}</p>` : `<p>Em nhận được ${muiMit(R.earned)} múi mít.</p>`}
      ${exam && R.items.some((q) => q.muc) ? `<div class="lv-box"><p><b>Kết quả theo mức độ</b></p><ul>${[1, 2, 3].map((m) => { const ix = R.items.map((q, i) => i).filter((i) => R.items[i].muc === m); return `<li>${['', 'Mức 1, nhận biết', 'Mức 2, hiểu bài', 'Mức 3, nâng cao'][m]}: đúng <b>${ix.filter((i) => R.results[i] === true).length}/${ix.length}</b> câu</li>`; }).join('')}</ul></div>` : ''}
      ${lvBox(R)}
      ${bgKq(R)}
      ${exam ? otFix(R) : ''}
      ${(R.qua || []).length ? `<div class="tip qua-got"><b>🎁 Em nhận ${R.qua.length} múi quà</b> (${R.qua.map((x) => ({ 'ra-hoa': 'bài Ra hoa', 'chin-qua': 'bài Chín quả', on: 'ôn xong' })[x.why]).join(', ')}). <button class="btn small" data-act="qua">Chia vào hũ</button></div>` : ''}
      ${R.mode === 'challenge' && starsFor(R.score, R.total) ? `<img class="cup-pic" src="img/ai/huy/${['', 'cup-dong', 'cup-bac', 'cup-vang'][starsFor(R.score, R.total)]}.webp" width="120" height="120" alt="">` : ''}
      ${(R.badges || []).length ? `<div class="new-badges"><h3>Huy hiệu mới!</h3><div class="badge-row">${R.badges.slice(0, 4).map((id) => { const b = BADGE[id]; return `<figure>${badgeImg(id)}<figcaption><b>${esc(b[1])}</b><small>${esc(b[2])}</small></figcaption></figure>`; }).join('')}</div>${R.badges.length > 4 ? `<p><small>và ${R.badges.length - 4} huy hiệu khác trong tủ huy hiệu.</small></p>` : ''}</div>` : ''}
      ${R.cert !== undefined ? `<div class="cert-offer"><img src="img/ai/huy/phuong.webp" width="64" height="64" alt=""><p><b>Em được Mít trao giấy khen!</b><br><small>Đạt ${R.mark} điểm đề ôn cuối kì. Ba mẹ có thể in ra để khen em.</small></p><button class="btn" data-act="cert" data-i="${R.cert}">Xem giấy khen</button></div>` : ''}
      ${friendsCheer(R.score * 7 + R.total, R.score / R.total < 0.7)}
      ${R.sticker ? `<div class="new-sticker">${stImg(R.sticker, 'Nhãn dán mới')}<p><b>Em nhận được một nhãn dán mới!</b><br><small>Xem bộ sưu tập ở trang chủ.</small></p></div>` : ''}
      ${exam && /(^|-)(ck|mt|ts)-/.test(R.again.extra.examId || '') ? `<div class="tip"><b>✍️ Còn phần viết và tự luận.</b> Đề thi thật ở trường có cả phần này. <button class="btn small" data-act="tl-mo" data-s="${R.subj}">Làm phần tự luận</button></div>` : ''}
      <div class="row center"><button class="btn" data-act="again">${exam ? 'Làm đề khác' : 'Làm lượt mới'}</button><button class="ghost" data-act="${exam || R.again.extra.ot ? 'onthi' : R.subj ? 'subject' : 'home'}" data-s="${R.subj || ''}">${exam || R.again.extra.ot ? 'Về trang ôn thi' : 'Chọn bài khác'}</button></div></section>
      ${wrong.length ? `<section class="block"><h2>Xem lại câu sai</h2><ol class="review">${wrong.map((w) => `<li><div class="rq">${esc(w.q.q)}</div>${w.q.passage ? `<div class="rp">Bài đọc: ${esc(w.q.passage.title)}</div>` : ''}${w.q.visual ? `<div class="visual small">${w.q.visual}</div>` : ''}<div>Em chọn: <span class="bad-t">${w.given === undefined || w.given === null ? '(bỏ trống)' : esc(w.given)}</span> · Đáp án: <span class="good-t">${showAns(w.q)}</span></div><div class="rx">${esc(w.q.explain || '')}</div></li>`).join('')}</ol></section>` : ''}
    </main>`;
  };

  V.cert = () => { const p = me(), c = (p.certs || [])[S.i]; if (!c) return V.home();
    const d = new Date(c.t), rank = c.mark >= 10 ? 'Xuất sắc' : c.mark >= 9 ? 'Giỏi' : 'Tốt';
    return `${header()}<main class="wrap"><div class="row noprint"><button class="back" data-act="home">← Về trang chủ</button><button class="btn" data-act="print">🖨️ In giấy khen</button></div>
      <section class="cert"><img src="img/ai/giay-khen${/kì 2|kỳ 2|hk2/i.test(c.title || '') ? '-hk2' : ''}.webp" width="1152" height="864" alt=""><div class="cert-text">
        <div class="cert-h">GIẤY KHEN</div><div class="cert-by">Học cùng Mít khen tặng em</div>
        <div class="cert-name">${esc(p.name)}</div><div class="cert-cls">${esc(c.grade || G.name)}${p.cls ? ' · ' + esc(p.cls) : ''}${p.school ? ' · ' + esc(p.school) : ''}</div>
        <div class="cert-why">Đã đạt <b>${c.mark} điểm</b> (loại ${rank}) trong<br>${esc(c.title)}</div>
        <div class="cert-date">Ngày ${d.getDate()} tháng ${d.getMonth() + 1} năm ${d.getFullYear()}</div></div></section>
      <p class="sub noprint">Mẹo: khi in, chọn khổ giấy A4 nằm ngang, bật “In hình nền”.</p></main>`; };
  /* ---------- Phần viết và tự luận (js/tu-luan.js) ----------
     S.tl = đề đang làm: { gr, subj, name, phut, tasks, bai, dap, giay, xem, diem, mark }. Bài đang viết dở được giữ trên máy theo từng bé, lớp, môn. */
  const TL = window.TULUAN;
  const tlKey = (gr, subj) => `hcm-tl-${(me() || {}).id}-${gr}-${subj}`;
  const tlGiu = () => { const t = S.tl; if (t && !t.mark && t.mark !== 0) try { localStorage.setItem(tlKey(t.gr, t.subj), JSON.stringify(t)); } catch (e) { } };
  const tlBo = (t) => { try { localStorage.removeItem(tlKey(t.gr, t.subj)); } catch (e) { } };
  const tlMoi = (subj) => { const t = TL.make(G.id, subj); return Object.assign(t, { bai: t.tasks.map((x) => (x.kind === 'tu' ? x.sents.map(() => '') : '')), dap: t.tasks.map(() => ''), diem: t.tasks.map((x) => x.tieu.map(() => null)), giay: false, xem: false }); };
  const tlMo = (subj, moi) => {
    if (overLimit()) return go('home', { limitMsg: true });
    let t = null; if (!moi) try { t = JSON.parse(localStorage.getItem(tlKey(G.id, subj)) || 'null'); } catch (e) { }
    return go('tuluan', { tl: t && t.tasks && t.gr === G.id ? t : tlMoi(subj) });
  };
  const VD = [['Tiếng Anh giới thiệu bản thân em', 'en-gioi-thieu'], ['Tiếng Anh về đồ dùng', 'en-do-dung'], ['Tiếng Anh về bạn của em', 'en-ban'], ['một ngày của em', 'en-mot-ngay'], ['trường và môn học', 'en-truong'], ['em đến từ đâu', 'en-ve-em'], ['bản thân và nơi em ở', 'en-noi-o'], ['bạn nước ngoài', 'en-ban-nuoc-ngoai'], ['chuyến đi', 'en-chuyen-di'],
    ['về mẹ của em', 'viet-me'], ['con vật em thích', 'viet-con-vat'], ['lớp học của em', 'viet-lop-hoc'], ['đồ dùng học tập', 'viet-do-dung'], ['cùng người thân', 'viet-viec-nguoi-than'], ['đồ chơi', 'viet-do-choi'], ['người thân trong gia đình', 'viet-nguoi-than'], ['ngôi nhà', 'viet-nha'], ['cùng các bạn ở trường', 'viet-hoat-dong-truong'],
    ['việc tốt', 'viet-viec-tot'], ['trung thực', 'viet-trung-thuc'], ['miêu tả một con vật', 'viet-ta-con-vat'], ['cảnh đẹp', 'viet-canh-dep'], ['chi tiết sáng tạo', 'viet-ke-chuyen-sang-tao'], ['nhân vật em yêu thích', 'viet-nhan-vat']];
  const vdImg = (de) => { const r = VD.find(([k]) => String(de).includes(k)); return r ? r[1] : ''; };
  const tlBest = (p, subj) => { const h = (p.tl || []).filter((x) => x.g === G.id && x.s === subj); return h.length ? Math.max(...h.map((x) => x.m)) : null; };
  const tlCard = (p, k) => { const best = tlBest(p, k); return `<button class="exam ${SUBJECTS[k].color}" data-act="tl-mo" data-s="${k}"><img class="t-ico" src="img/ai/bai/de-ck-${k}.webp" width="56" height="56" alt="" loading="lazy" decoding="async" onerror="this.remove()"><b>Tự luận · ${SUBJECTS[k].name}</b><small>${{ toan: 'Trình bày bài giải', tv: G.id === 1 ? 'Chép câu, nghe viết từ, viết câu' : G.id <= 3 ? 'Chính tả và viết đoạn văn' : 'Viết đoạn văn, bài văn', ta: G.id === 1 ? 'Nghe viết từ, viết câu' : 'Nghe viết và viết đoạn ngắn' }[k]}</small><small>${best === null ? 'Chưa làm' : 'Điểm cao nhất: ' + best}</small></button>`; };
  /* Điểm một tiêu chí: máy chấm (khi bé gõ trên máy), hoặc mức người lớn chọn 0 / 0,5 / 1 */
  const tlMay = (t, k, j) => !t.giay && t.tasks[k].tieu[j][2] === 'may';
  const tlDiem = (t, k, j) => (tlMay(t, k, j) ? TL.mayCham(t.tasks[k], t.bai[k], t.dap[k]) : (t.diem[k][j] || 0) * t.tasks[k].tieu[j][1]);
  const tlThieu = (t) => t.tasks.reduce((n, x, k) => n + x.tieu.filter((_, j) => !tlMay(t, k, j) && t.diem[k][j] === null).length, 0);
  const tlTong = (t) => { let d = 0, m = 0; t.tasks.forEach((x, k) => x.tieu.forEach((c, j) => { d += tlDiem(t, k, j); m += c[1]; })); return Math.round(d / m * 20) / 2; };
  const soVN = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
  const doanVan = (x) => String(x).split(/\n+/).filter((y) => y.trim()).map((y) => `<p>${esc(y)}</p>`).join('');
  const WRITE = 'autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"';
  const tlNghe = (x, k) => `<div class="tl-nghe">${x.sents.map((_, i) => `<button class="chip" data-act="tl-nghe" data-k="${k}" data-i="${i}">🔊 ${x.kind === 'tu' ? 'Từ' : 'Câu'} ${i + 1}</button>`).join('')}${x.en ? `<button class="chip" data-act="tl-cham">🐢 ${S.tl.cham ? 'Đang đọc chậm' : 'Đọc chậm'}</button>` : ''}</div>`;
  const tlLam = (t, x, k) => {
    const area = (rows, ph) => `<textarea class="tl-bai" data-tl="${k}" rows="${rows}" ${WRITE} lang="${x.en ? 'en' : 'vi'}" placeholder="${ph}" aria-label="Bài làm phần ${k + 1}">${esc(t.bai[k])}</textarea>`;
    const vk = x.kind === 'viet' && vdImg(x.de), ki = { ct: 'nghe-viet', tu: 'nghe-viet', chep: 'nhin-chep', viet: x.bai || x.max > 4 ? 'viet-doan' : 'viet-cau' }[x.kind];
    let h = `<p class="tl-de">${ki ? `<img class="tl-ki" src="img/ai/bai/${ki}.webp" width="40" height="40" alt="" loading="lazy">` : ''}${esc(x.de)} <button class="link" data-act="tl-doc" data-k="${k}">🔊 Đọc đề</button></p>${vk ? `<img class="tl-pic" src="img/ai/de-viet/${vk}.webp" alt="Tranh gợi ý" loading="lazy" onerror="this.remove()">` : ''}`;
    if (x.visual) h += `<div class="visual">${x.visual}</div>`;
    if (x.kind === 'chep') h += `<div class="tl-chep">${x.sents.map((y) => `<p>${esc(y)}</p>`).join('')}</div>`;
    if (x.kind === 'ct' || x.kind === 'tu') h += tlNghe(x, k);
    if (x.goiy) h += `<details class="tl-goiy"><summary>💡 Gợi ý cho em</summary><ul>${x.goiy.map((y) => `<li${x.en ? ' lang="en"' : ''}>${esc(y)}</li>`).join('')}</ul></details>`;
    if (t.giay) return h;
    if (x.kind === 'tu') return h + `<div class="tl-tu">${x.sents.map((_, i) => `<label>${i + 1}. <input data-tl="${k}" data-i="${i}" value="${esc(t.bai[k][i])}" ${WRITE}></label>`).join('')}</div>`;
    if (x.kind === 'toan') return h + (x.phep ? `<div class="tl-dap"><label>Phép tính: <input data-tl="${k}" value="${esc(t.bai[k])}" ${WRITE} placeholder="Em viết phép tính"></label></div>` : area(5, 'Bài giải: viết câu lời giải rồi viết phép tính ở dòng dưới')) + `<div class="tl-dap"><label>${x.phep ? 'Kết quả' : 'Đáp số'}: <input class="so" data-tl-dap="${k}" inputmode="decimal" value="${esc(t.dap[k])}" ${WRITE}></label> ${esc(x.unit)}</div>`;
    return h + area(x.bai ? 14 : x.kind === 'viet' ? 6 : 4, x.kind === 'viet' ? 'Em viết ở đây' : 'Em viết lại ở đây') + (x.kind === 'viet' ? `<p class="note tl-dem" data-dem="${k}">${tlDem(x, t.bai[k])}</p>` : '');
  };
  const tlDem = (x, bai) => { const r = TL.soiViet(x, bai); return `${r.n} câu · ${r.chu} ${x.en ? 'từ' : 'chữ'} <small>(đề cần ${x.max > x.min ? `${x.min} đến ${x.max}` : x.max ? x.min : `ít nhất ${x.min}`} câu)</small>`; };
  const tlXem = (t, x, k) => {
    let h = `<p class="tl-de">${esc(x.de)}</p>`;
    if (x.visual) h += `<div class="visual">${x.visual}</div>`;
    if (!t.giay && x.kind === 'tu') h += `<ul class="tl-soat">${x.sents.map((w, i) => { const ok = TL.nfc(t.bai[k][i]).toLowerCase() === TL.nfc(w).toLowerCase(); return `<li>${ok ? '✅' : '❌'} <b>${esc(w)}</b>${ok ? '' : ` <span class="bad-t">${esc(t.bai[k][i] || '(bỏ trống)')}</span>`}</li>`; }).join('')}</ul>`;
    else if (!t.giay && (x.kind === 'ct' || x.kind === 'chep')) { const r = TL.soCT(TL.deCT(x)[0], t.bai[k]);
      h += `<h4>Bài của em</h4><div class="tl-cua">${doanVan(t.bai[k]) || '<p class="note">(chưa viết)</p>'}</div><h4>Bài đúng ${r.loi ? `<small>${[r.sai ? `${r.sai} chỗ tô đỏ em viết sai hoặc thiếu` : '', r.thua ? `em viết thừa ${r.thua} từ` : ''].filter(Boolean).join(', ')}</small>` : '<small>em viết đúng hết!</small>'}</h4><p class="tl-mau">${r.tu.map((y, i) => `${i && !/^[.,!?;:]$/.test(y.w) ? ' ' : ''}${y.ok ? esc(y.w) : `<mark>${esc(y.w)}</mark>`}`).join('')}</p>`; }
    else if (!t.giay) h += `<h4>Bài của em</h4><div class="tl-cua">${doanVan(t.bai[k]) || '<p class="note">(chưa viết)</p>'}${x.kind === 'toan' ? `<p>${x.phep ? 'Kết quả' : 'Đáp số'}: <b>${esc(t.dap[k] || '…')}</b> ${/\p{L}/u.test(t.dap[k]) ? '' : esc(x.unit)} ${TL.dapDung(x, t.dap[k]) ? '✅' : '❌'}</p>` : ''}</div>`;
    if (x.kind === 'viet' && !t.giay) { const r = TL.soiViet(x, t.bai[k]); h += `<p class="note">${r.n} câu · ${r.chu} ${x.en ? 'từ' : 'chữ'}${r.nhac.length ? '' : r.n ? ' · Mít không thấy lỗi viết hoa hay dấu câu.' : ''}</p>${r.nhac.length ? `<ul class="tl-nhac">${r.nhac.map((y) => `<li>${esc(y)}</li>`).join('')}</ul>` : ''}`; }
    if (t.giay && x.sents) h += `<h4>Bài đúng</h4><p class="tl-mau">${x.kind === 'tu' ? x.sents.map(esc).join(' · ') : esc(x.sents.join(' '))}</p>`;
    if (x.kind === 'toan') h += `<h4>${x.phep ? 'Phép tính đúng' : 'Bài giải mẫu'}</h4><div class="tl-mau giai">${x.giai.map(([l, p]) => `${l ? `<p>${esc(l)}:</p>` : ''}<p class="pt">${esc(p)}</p>`).join('')}<p class="ds">${x.phep ? 'Kết quả' : 'Đáp số'}: ${esc(x.dapso)}</p></div>`;
    if (x.mau) h += `<details class="tl-goiy"><summary>📖 Xem bài mẫu</summary><div class="tl-mau">${doanVan(x.mau)}</div>${x.en ? `<button class="chip" data-act="tl-mau" data-k="${k}">🔊 Nghe bài mẫu</button>` : ''}<p class="note">Bài mẫu để tham khảo cách viết, em không cần viết giống.</p></details>`;
    h += `<h4>Chấm điểm</h4><ul class="tl-tieu">${x.tieu.map((c, j) => `<li><span>${esc(c[0])} <small>(${soVN(c[1])} điểm)</small></span>${tlMay(t, k, j) ? `<b class="tl-may">Mít chấm: ${soVN(tlDiem(t, k, j))}</b>` : `<span class="seg">${[[0, 'Chưa'], [0.5, 'Gần được'], [1, 'Tốt']].map(([v, n]) => `<button class="${t.diem[k][j] === v ? 'on' : ''}" aria-pressed="${t.diem[k][j] === v}" data-act="tl-cham-diem" data-k="${k}" data-j="${j}" data-v="${v}" ${t.mark !== undefined ? 'disabled' : ''}>${n}</button>`).join('')}</span>`}</li>`).join('')}</ul>`;
    return h;
  };
  V.tuluan = () => {
    const t = S.tl, thieu = t.xem ? tlThieu(t) : 0;
    if (S.tlIn) return tlSheet(t);
    return `${header()}<main class="wrap tl"><button class="back" data-act="home">← Về trang chủ</button><h1 class="page-title ${SUBJECTS[t.subj].color}">${esc(t.name)}</h1>
      ${t.mark !== undefined ? `<section class="result card">${mascot(t.mark >= 7 ? 'cheer' : 'calm', 100)}<h1>${soVN(t.mark)} điểm</h1><p>${t.mark >= 9 ? 'Bài viết rất tốt!' : t.mark >= 7 ? 'Em làm tốt lắm!' : 'Em xem lại bài mẫu rồi thử đề mới nhé.'} Điểm phần viết được ghi riêng, không cộng vào điểm trắc nghiệm.</p><div class="row center"><button class="btn" data-act="tl-moi">Làm đề khác</button><button class="ghost" data-act="home">Về trang chủ</button></div></section>`
        : t.xem ? '<p class="sub">Ba mẹ cùng em so với bài mẫu rồi chọn mức cho từng tiêu chí. Phần có đáp án thì Mít đã chấm sẵn.</p>'
          : `<p class="sub">Khoảng ${t.phut} phút, em cứ làm từ từ. Bài viết dở được giữ trên máy này.</p>
      <div class="row"><span class="seg"><button class="${t.giay ? '' : 'on'}" data-act="tl-giay" data-v="0">⌨️ Gõ trên máy</button><button class="${t.giay ? 'on' : ''}" data-act="tl-giay" data-v="1">✏️ Viết ra giấy</button></span><button class="ghost small" data-act="tl-in">🖨️ In đề</button><button class="ghost small" data-act="tl-moi">Đổi đề khác</button></div>`}
      ${t.tasks.map((x, k) => `<section class="card tl-phan"><h2>${t.tasks.length > 1 ? `Bài ${k + 1}` : 'Đề bài'}${x.title && t.xem ? ` · ${esc(x.title)}` : ''}</h2>${t.xem ? tlXem(t, x, k) : tlLam(t, x, k)}</section>`).join('')}
      ${t.mark !== undefined ? '' : t.xem ? `<div class="row center"><button class="btn" data-act="tl-luu" ${thieu ? 'disabled' : ''}>Lưu điểm</button>${thieu ? `<span class="note">Còn ${thieu} tiêu chí chưa chọn mức.</span>` : ''}<button class="ghost" data-act="tl-sua">← Sửa bài</button></div>`
        : `<div class="row center"><button class="btn" data-act="tl-nop">${t.giay ? 'Em viết xong, xem bài mẫu' : 'Nộp bài'}</button></div>`}
    </main>`;
  };
  /* Bản in: đề và dòng kẻ để viết tay; trang cuối là đáp án, bài mẫu, bảng chấm. Chính tả in ở trang cuối để ba mẹ đọc cho bé viết */
  const tlInDe = (t) => {
    const ke = (n) => `<div class="ke">${'<i></i>'.repeat(n)}</div>`, dong = (x) => (x.kind === 'toan' ? (x.phep ? 2 : 6) : x.kind === 'viet' ? (x.bai ? 26 : x.max <= 2 ? 3 : Math.min(16, x.max * 2)) : x.kind === 'tu' ? 2 : 2 + Math.ceil(x.sents.join(' ').length / 45));
    return t.tasks.map((x) => `<li class="pq"><div class="q">${esc(x.kind === 'ct' || x.kind === 'tu' ? 'Nghe đọc và viết lại.' : x.de)}</div>${x.visual ? `<div class="visual">${x.visual}</div>` : ''}${x.kind === 'chep' ? `<p>${esc(x.sents.join(' '))}</p>` : ''}${x.goiy ? `<ul class="tl-gy">${x.goiy.map((y) => `<li>${esc(y)}</li>`).join('')}</ul>` : ''}${ke(dong(x))}</li>`).join('');
  };
  const tlInDap = (t) => t.tasks.map((x) => `<li>${x.sents && x.kind !== 'chep' ? `<b>Đọc cho bé viết:</b> ${esc(x.sents.join(x.kind === 'tu' ? ', ' : ' '))}` : ''}${x.kind === 'toan' ? x.giai.map(([l, p]) => `${l ? esc(l) + ': ' : ''}${esc(p)}`).join('<br>') + `<br><b>Đáp số: ${esc(x.dapso)}</b>` : ''}${x.mau ? `<b>Bài mẫu:</b> ${doanVan(x.mau)}` : ''}${x.tieu.map((c) => `<div>☐ ${esc(c[0])} (${soVN(c[1])} điểm)</div>`).join('')}</li>`).join('');
  /* Phần tự luận của đề 6, 7, 8: cố định theo đề, ba đề không trùng bài nếu kho còn đủ */
  const tlDeMoi = (subj, de) => window.ONTHI.seeded(`tl2-${G.id}-${subj}`, () => { const co = new Set(); let t; for (let i = 6; i <= de; i++) { for (let k = 0; k < 30; k++) { t = TL.make(G.id, subj); if (!t.tasks.some((x) => co.has(tlKhoa(x)))) break; } t.tasks.forEach((x) => co.add(tlKhoa(x))); } return t; });
  const tlKhoa = (x) => (x.sents ? x.sents.join() : x.de.replace(/\d+/g, '#'));
  const tlSheet = (t) => {
    return `<div class="noprint">${header()}</div><main class="wrap sheet-wrap"><div class="noprint row"><button class="back" data-act="tl-in-dong">← Quay lại bài</button><button class="btn" data-act="print">In phiếu</button></div>
      <article class="sheet tl-sheet"><header class="sheet-head"><div><b>${esc(t.name.toUpperCase())}</b><br><span>Thời gian: khoảng ${t.phut} phút</span></div><div class="fields">Họ và tên: ……………………………<br>Lớp: ${t.gr}…… &nbsp; Ngày: ……/……/……</div></header>
      <ol class="sheet-q">${tlInDe(t)}</ol>
      <section class="answers"><h3>Dành cho ba mẹ</h3><ol>${tlInDap(t)}</ol><p>Cộng điểm các ô, chia cho ${soVN(t.tasks.reduce((a, x) => a + x.tieu.reduce((b, c) => b + c[1], 0), 0))} rồi nhân 10 để ra điểm thang 10.</p></section></article></main>`;
  };

  V.worksheet = () => {
    const W = S.ws || { subj: 'toan', picked: [], n: 10 };
    const sub = SUBJECTS[W.subj];
    if (W.sheet) {
      const qs = W.sheet;
      const g1 = G.id === 1;
      const fmtQ = (q, i) => {
        let body = '';
        if (q.kind === 'mc') body = `<ol class="abcd">${q.options.map((o) => `<li>${o && o.html ? `<span class="mini">${o.html}</span>` : esc(o)}</li>`).join('')}</ol>`;
        else if (q.kind === 'num') body = g1 ? `<div class="blank">Trả lời: <span class="ans-box"></span>${q.unit ? ' ' + q.unit : ''}</div>` : `<div class="blank">Trả lời: ……………${q.unit ? ' ' + q.unit : ''}</div>`;
        else if (q.kind === 'spell') body = `<div class="order-print">${q.tiles.map((t) => `<span>${esc(t)}</span>`).join(' / ')}</div><div class="blank">→ ${'＿ '.repeat(q.tiles.length)}</div>`;
        else body = `<div class="order-print">${q.parts.map((p) => `<span>${esc(p.t)}</span>`).join(' / ')}</div><div class="blank">→ ……………………………………………………</div>`;
        const dauPhan = q.phan && (!i || qs[i - 1].phan !== q.phan) ? `<h3 class="de-phan">${q.phan === 'A' ? 'Phần A. Khoanh vào chữ cái trước đáp án đúng' : W.subj === 'toan' ? 'Phần B. Viết đáp số' : 'Phần B. Xếp và viết lại cho đúng'}</h3>` : '';
        return `${dauPhan ? `</ol>${dauPhan}<ol class="sheet-q" start="${i + 1}">` : ''}<li class="pq">${q.passage && !(i && qs[i - 1].passage && qs[i - 1].passage.title === q.passage.title) ? `<div class="passage print"><b>${esc(q.passage.title)}</b><p>${esc(q.passage.text)}</p></div>` : ''}<div class="q">${esc(q.pq || q.q)}</div>${q.visual ? `<div class="visual">${q.visual}</div>` : ''}${body}${g1 ? '<span class="q-star" aria-hidden="true">☆</span>' : ''}</li>`;
      };
      const ans = (q) => q.kind === 'mc' ? 'ABCD'[q.answer] + (q.options[q.answer].html ? '' : ` (${esc(q.options[q.answer])})`) : q.kind === 'num' ? ansN(q) : esc(q.answer);
      return `<div class="noprint">${header()}</div><main class="wrap sheet-wrap"><div class="noprint row"><button class="back" data-act="ws-back">← ${W.fixed ? 'Về trang ôn thi' : 'Chọn lại'}</button><button class="btn" data-act="print">In phiếu</button>${W.fixed ? '' : '<button class="ghost" data-act="ws-new">Tạo phiếu khác cùng bài</button>'}</div>
        <p class="noprint note" id="print-note"></p>
        <article class="sheet${g1 ? ' g1' : ''}"><header class="sheet-head">${g1 ? `<div class="sheet-mit"><img src="img/ai/mit-in.webp" width="64" height="64" alt=""></div>` : ''}<div><b>${W.fixed ? 'ÔN THI HỌC KÌ 1 MÔN' : 'PHIẾU BÀI TẬP'} ${sub.name.toUpperCase()} ${G.id}</b><br><span>${esc(W.title)}</span></div><div class="fields">Họ và tên: ……………………………<br>Lớp: ${G.id}…… &nbsp; Ngày: ……/……/……</div></header>
        ${g1 ? '<p class="sheet-tip">Làm xong câu nào, em tô màu ngôi sao ☆ của câu đó nhé. Cố lên, Mít tin em làm được!</p>' : ''}
        <ol class="sheet-q">${qs.map(fmtQ).join('')}</ol>${W.tl ? `<h3 class="de-phan">Phần C. ${W.subj === 'toan' ? 'Giải toán, trình bày đầy đủ' : 'Viết'}</h3><ol class="sheet-q tl-sheet" start="${qs.length + 1}">${tlInDe(W.tl)}</ol>` : ''}<div class="sheet-stamp"><span>Ba mẹ khen em:</span><img src="img/ai/phieu/${seedPick(['dau-sao', 'dau-mit', 'dau-tim', 'dau-cup', 'dau-ngon-cai', 'dau-mat-troi', 'dau-hoa', 'dau-ong', 'dau-cau-vong'], Math.floor(Date.now() / 864e5))}.webp" width="84" height="84" alt=""></div>
        ${g1 ? '<p class="sheet-end">Em đã tô được ……… ngôi sao. Ba mẹ khen: ……………………………</p>' : ''}
        <section class="answers"><h3>Đáp án (dành cho ba mẹ)</h3><ol>${qs.map((q) => `<li>${ans(q)}</li>`).join('')}</ol>${W.tl ? `<h3>Đáp án và gợi ý chấm phần C</h3><ol class="dap-c" start="${qs.length + 1}">${tlInDap(W.tl)}</ol><p>Phần A và B: lấy số câu đúng nhân 10 rồi chia cho ${qs.length}. Phần C chấm riêng theo các ô ở trên.</p>` : ''}</section></article></main>`;
    }
    return `${header()}<main class="wrap"><button class="back" data-act="home">← Về trang chủ</button><img class="gd-pic" src="img/ai/gd/phieu-in.webp" alt="" decoding="async"><h1 class="page-title">Tạo phiếu bài tập</h1>
      <p class="sub">Chọn môn và các bài muốn luyện. Mỗi lần bấm “Tạo phiếu” là một phiếu mới với số liệu khác.</p>
      <div class="seg">${Object.keys(SUBJECTS).map((k) => `<button class="${W.subj === k ? 'on' : ''}" data-act="ws-subj" data-s="${k}">${SUBJECTS[k].name}</button>`).join('')}</div>
      <div class="checks">${sub.topics.map((t) => `<label><input type="checkbox" data-act="ws-topic" value="${t.id}" ${W.picked.includes(t.id) ? 'checked' : ''}><span><b>${esc(t.name)}</b><small>${esc(t.sgk)}</small></span></label>`).join('')}</div>
      ${G.challenge.some((t) => t.subj === W.subj) ? `<h2 class="ws-ch">🏆 Bài nâng cao (Thử thách của Mít)</h2><div class="checks">${G.challenge.filter((t) => t.subj === W.subj).map((t) => `<label><input type="checkbox" data-act="ws-topic" value="${t.id}" ${W.picked.includes(t.id) ? 'checked' : ''}><span><b>${esc(t.name)}</b><small>Nâng cao</small></span></label>`).join('')}</div>` : ''}
      <div class="row"><label for="ws-n">Số câu</label><select id="ws-n" data-act="ws-n">${[6, 10, 15, 20].map((n) => `<option ${W.n === n ? 'selected' : ''}>${n}</option>`).join('')}</select>
      <button class="btn" data-act="ws-make" ${W.picked.length ? '' : 'disabled'}>Tạo phiếu</button><button class="ghost" data-act="ws-all">Chọn tất cả</button></div></main>`;
  };

  /* Góc phụ huynh: tuần này của bé (thước đo chính: số bài lên Ra hoa mỗi tuần, mục tiêu khoảng 2) */
  const WEEK_GOAL = { 1: 40, 2: 50, 3: 60, 4: 70, 5: 75 };
  const weekBox = (p) => { const w = wkSummary(p), goal = WEEK_GOAL[gradeOf(p).id] || 60, ups = [...weekUps(p).entries()], due = dueIds(p);
    return `<div class="week-box"><h3>Tuần này (từ thứ Hai)</h3>
      <p><b>${w.phut}</b>/${goal} phút học <small>(mục tiêu tuần của ${gradeOf(p).name.toLowerCase()})</small> · <b>${w.len}</b> bài lên Ra hoa 🌼 <small>(nên khoảng 2 bài/tuần)</small> · <b>${due.length}</b> bài đến hạn ôn</p>
      ${ups.length ? `<p class="h">Lên bậc: ${ups.map(([id, lv]) => `${lvIc(lv)} ${esc((topicById(id) || {}).name || id)}`).join(' · ')}</p>` : ''}
      ${due.length ? `<p class="h">Cần ôn: ${due.slice(0, 5).map((id) => esc((topicById(id) || {}).name || id)).join(' · ')}${due.length > 5 ? '…' : ''}</p>` : ''}
      <p class="note">Bậc cây mít: ${CM.LV.map((l, i) => `${lvIc(i)} ${l.ten} (${l.y})`).join(' → ')}. Ra hoa = làm đúng hết một lượt ngay từ lần đầu; Chín quả = ít nhất một ngày sau vẫn làm đúng khi ôn. Bài có thể tụt bậc khi ôn sai, đó là tín hiệu để ôn lại, không phải điểm phạt. “Chín quả” gần với mức Hoàn thành tốt nhưng không phải kết quả đánh giá chính thức của nhà trường.</p></div>`; };
  V.parent = () => {
    if (!S.unlocked) {
      if (!S.gate) { const a = 12 + Math.floor(Math.random() * 30), b = 13 + Math.floor(Math.random() * 40); S.gate = { a, b }; }
      return `${header()}<main class="wrap narrow"><button class="back" data-act="home">← Quay lại</button><form class="card" id="gate-form"><img class="gd-pic" src="img/ai/gd/dong-bo.webp" alt="" decoding="async"><h1>Góc phụ huynh</h1><p>Phần này dành cho ba mẹ. Hãy tính: <b>${S.gate.a} × 3 + ${S.gate.b}</b></p><input id="gate" inputmode="numeric" autocomplete="off" aria-label="Kết quả"><div class="row"><button class="btn" type="submit">Vào</button></div>${S.gateErr ? '<p class="err">Chưa đúng, ba mẹ thử lại nhé.</p>' : ''}</form></main>`;
    }
    const st = DB.settings;
    const rows = DB.profiles.map((p) => {
      const tot = EVERY.reduce((a, t) => { const s = topicStat(p, t.id); return { n: a.n + s.n, c: a.c + s.c }; }, { n: 0, c: 0 });
      const weak = EVERY.map((t) => ({ t, s: topicStat(p, t.id) })).filter((x) => x.s.n >= 5).sort((a, b) => a.s.c / a.s.n - b.s.c / b.s.n).slice(0, 3);
      const hist = (p.history || []).slice(-8).reverse();
      return `<section class="card kid"><header><span class="big-av">${avImg(p.avatar)}</span><div><h2>${esc(p.name)}</h2><small>${tot.n} câu đã làm · ${tot.n ? Math.round(tot.c / tot.n * 100) : 0}% đúng · hôm nay học ${usedMin(p)} phút · ${streak(p)} ngày liên tiếp · ${p.mit || 0} múi mít · ${Object.values(p.cups || {}).filter((c) => c.best).length} cúp thử thách</small><label class="kid-grade">Đang học <select data-act="kid-grade" data-id="${p.id}">${READY.map((x) => `<option value="${x.id}" ${gradeOf(p).id === x.id ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label></div></header>
        <div class="kid-grid"><div>${weekBox(p)}<h3>Theo chủ đề</h3><table class="stat"><thead><tr><th>Bài</th><th>Đúng</th><th>Bậc</th><th>Ôn</th></tr></thead><tbody>${EVERY.map((t) => { const s = topicStat(p, t.id); return s.n ? `<tr><td>${({ toan: 'Toán', tv: 'Tiếng Việt', ta: 'Tiếng Anh' })[t.subj]} ${t.grade}: ${esc(t.name)}<small class="sgk"> · ${esc(t.sgk || '')}</small></td><td class="num">${Math.round(s.c / s.n * 100)}%</td><td>${lvTag(s.lv)}</td><td class="num">${s.due ? (CM.isDue(s, Date.now()) ? '<b>đến hạn</b>' : new Date(s.due + 'T12:00').toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric' })) : ''}</td></tr>` : ''; }).join('') || '<tr><td colspan="4">Bé chưa làm bài nào.</td></tr>'}</tbody></table></div>
        <div><h3>Cần ôn thêm</h3>${weak.filter((w) => w.s.c / w.s.n < 0.8).map((w) => `<p>• ${esc(w.t.name)} <small>(${Math.round(w.s.c / w.s.n * 100)}% đúng)</small></p>`).join('') || '<p class="note">Chưa có chủ đề nào yếu (cần ít nhất 5 câu mỗi chủ đề để đánh giá).</p>'}
        <h3>Lượt gần đây</h3>${hist.map((h) => `<p class="h">${new Date(h.t).toLocaleDateString('vi-VN')} · ${esc(h.title)} · <b>${h.exam ? h.mark + ' điểm' : h.score + '/' + h.total}</b></p>`).join('') || '<p class="note">Chưa có.</p>'}
        ${(p.tl || []).length ? `<h3>Phần viết và tự luận</h3>${p.tl.slice(-6).reverse().map((h) => `<p class="h">${new Date(h.t).toLocaleDateString('vi-VN')} · ${({ toan: 'Toán', tv: 'Tiếng Việt', ta: 'Tiếng Anh' })[h.s]} ${h.g} · <b>${soVN(h.m)} điểm</b></p>`).join('')}` : ''}</div></div>
        ${quaParent(p)}
        <div class="kid-school"><h3>Lớp, trường và bảng xếp hạng</h3>${schoolFields(p, p.id)}
          <label class="ck"><input type="checkbox" data-act="kid-rank" data-id="${p.id}" ${p.rank ? 'checked' : ''} ${Cloud.user ? '' : 'disabled'}> Cho ${esc(p.name)} có tên trên bảng xếp hạng ${gradeOf(p).name.toLowerCase()}</label>
          <p class="note">${Cloud.user ? 'Bảng xếp hạng công khai: ai vào trang cũng thấy tên gọi ở nhà, con vật, lớp, trường, tỉnh và số múi mít của bé. Không hiện email hay ảnh của ba mẹ. Tắt ô này là tên bé được gỡ khỏi bảng ngay.' : 'Ba mẹ cần đăng nhập Gmail (ở trên) thì mới đưa bé lên bảng xếp hạng được.'}</p></div>
        <div class="row">${S.confirmDel === p.id ? `<span class="err">Xoá hồ sơ ${esc(p.name)} và toàn bộ tiến độ?</span><button class="btn danger" data-act="del-yes" data-id="${p.id}">Xoá hẳn</button><button class="ghost" data-act="del-no">Không xoá</button>` : `<button class="ghost small" data-act="del-ask" data-id="${p.id}">Xoá hồ sơ này</button>`}</div></section>`;
    }).join('');
    return `${header()}<main class="wrap"><button class="back" data-act="home">← Quay lại</button><img class="gd-pic" src="img/ai/gd/goc-phu-huynh.webp" alt="" decoding="async"><h1 class="page-title">Góc phụ huynh</h1>
      ${acctBox('parent')}
      <details class="card huong-dan"><summary><b>Hướng dẫn nhanh 5 bước</b></summary><ol class="buoc">${['Mở Học cùng Mít trên điện thoại hoặc máy tính bảng, bấm Cài để dùng như ứng dụng.', 'Tạo hồ sơ cho bé: nhập tên, chọn lớp và con vật bé thích.', 'Bé vào sân trường, chọn nhà Toán, Tiếng Việt hoặc Tiếng Anh để học. Mỗi ngày 3 lượt là đủ.', 'Ba mẹ xem sao, cây mít và bài bé còn yếu ngay trong trang này.', 'Cuối tuần in phiếu bài tập để bé làm trên giấy.'].map((t, i) => `<li><img src="img/ai/gd/buoc-${i + 1}.webp" alt="" loading="lazy" onerror="this.remove()"><span>${t}</span></li>`).join('')}</ol></details>
      ${rows || '<p>Chưa có hồ sơ nào.</p>'}
      <section class="card"><h2>Cài đặt</h2>
        <div class="row"><label for="eye">Nhắc bé nghỉ mắt sau</label><select id="eye" data-act="set-eye">${[[10, '10 phút'], [15, '15 phút'], [20, '20 phút'], [30, '30 phút'], [0, 'Không nhắc']].map(([v, l]) => `<option value="${v}" ${st.eyeMin === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="row"><label for="gold">Giờ vàng (giờ học cố định mỗi ngày)</label><select id="gold" data-act="set-gold"><option value="">Không đặt</option>${Array.from({ length: 31 }, (_, i) => { const m = 360 + i * 30, v = `${String(Math.floor(m / 60)).padStart(2, '0')}:${m % 60 ? '30' : '00'}`; return `<option value="${v}" ${st.gold === v ? 'selected' : ''}>${v}</option>`; }).join('')}</select></div>
        <div class="row"><small>Trang chủ sẽ đếm ngược tới giờ vàng. Đúng giờ, Mít nhắc bé học; nếu ba mẹ cho phép thông báo, máy sẽ báo khi đang mở ứng dụng.</small></div>
        <div class="row"><label for="daymin">Mỗi bé học tối đa mỗi ngày</label><select id="daymin" data-act="set-day">${[[0, 'Không giới hạn'], [15, '15 phút'], [20, '20 phút'], [30, '30 phút'], [45, '45 phút'], [60, '60 phút']].map(([v, l]) => `<option value="${v}" ${(st.dayMin || 0) === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="row"><label><input type="checkbox" data-act="set-read" ${st.autoRead ? 'checked' : ''}> Tự đọc to câu hỏi (cho bé chưa đọc thạo)</label></div>
        <div class="row"><label><input type="checkbox" data-act="set-sound" ${st.sound ? 'checked' : ''}> Âm thanh khi trả lời (tiếng chuông nhẹ, không có nhạc nền)</label></div>
        <div class="row"><label><input type="checkbox" data-act="set-vfb" ${st.voiceFb !== false ? 'checked' : ''}> Mít nói lời khen, lời động viên sau mỗi câu</label></div>
        <div class="row"><label><input type="checkbox" data-act="set-fx" ${st.effects !== false ? 'checked' : ''}> Hiệu ứng chuyển động (pháo giấy cuối bài, Mít nhảy mừng)</label></div>
        <div class="voice-note">${voiceStatus()}</div></section>
      <section class="card"><h2>Chuyển tiến độ bằng mã (không cần đăng nhập)</h2><p class="note">Muốn chuyển sang máy khác mà không đăng nhập: bấm “Sao chép mã”, gửi mã sang máy kia, dán vào ô dưới rồi bấm “Nhập”.</p>
        <textarea id="xfer" rows="3" aria-label="Mã tiến độ">${S.exportText ? esc(S.exportText) : ''}</textarea>
        <div class="row"><button class="ghost" data-act="export">Sao chép mã</button><button class="ghost" data-act="import">Nhập</button>${S.msg ? `<span class="note">${esc(S.msg)}</span>` : ''}</div></section>
      ${installBox('parent')}
      <section class="card about"><h2>Về Học cùng Mít</h2><p>Nội dung bám theo mục lục SGK Toán và Tiếng Việt lớp 1, 2, 3, 4, 5 tập một (bộ Kết nối tri thức với cuộc sống). Câu hỏi Toán được sinh ngẫu nhiên nên mỗi lượt là một đề mới. Bài đọc hiểu do nhóm biên soạn theo chủ điểm của sách, không chép nguyên văn SGK.</p><p>Ứng dụng miễn phí, không quảng cáo. Khi chưa đăng nhập, mọi dữ liệu chỉ nằm trên máy này. Khi ba mẹ đăng nhập Gmail, tên gọi ở nhà và kết quả học của các bé được lưu vào tài khoản để dùng trên nhiều máy, ba mẹ xoá được bất cứ lúc nào.</p></section>
    </main>`;
  };

  const render = () => {
    useGrade();
    app.innerHTML = V[S.view]();
    app.setAttribute('data-view', S.view);
    if (S.view === 'home') mount3d(); else if (window.SanTruong) window.SanTruong.pause();
    if (S.view === 'quiz') {
      const Q = S.quiz;
      const qn = Q.items[Q.i];
      if (qn.en && !qn.enAfter && !Q.answered && Q.readFor !== Q.i) { Q.readFor = Q.i; setTimeout(() => speakEn(qn.en), 300); }
      else if (DB.settings.autoRead && !Q.answered && Q.readFor !== Q.i) { Q.readFor = Q.i; setTimeout(() => readAll(true), 250); }
      const nb = document.getElementById('next-btn'); if (nb) nb.focus({ preventScroll: true });
      if (!Q.answered && Q.topFor !== Q.i) { Q.topFor = Q.i; window.scrollTo(0, 0); }
      tickTimer();
    }
    if (S.view === 'result' && !S.result.played) {
      S.result.played = true; const r = S.result.score / S.result.total;
      setTimeout(() => { sfx(r >= 0.5 ? 'win' : 'pop'); if (r >= 0.7) confetti(); }, 150);
      say(S.result.sticker ? L.sticker : r === 1 ? L.perfect : r >= 0.7 ? L.good : L.tryMore, 1500);
    }
    document.documentElement.classList.toggle('no-fx', DB.settings.effects === false);
    document.documentElement.dataset.season = season();
    if (S.view === 'profiles' && S.adding) { const i = document.getElementById('pname'); if (i) i.focus(); }
    if (S.view === 'worksheet' && S.ws && S.ws.sheet) { const n = document.getElementById('print-note'); if (n) n.textContent = window.top !== window.self ? 'Nếu nút In không chạy, hãy mở trang này trong trình duyệt riêng rồi in (Ctrl + P).' : 'Mẹo: khi in, chọn “Lưu thành PDF” nếu muốn gửi phiếu qua Zalo.'; }
  };

  /* ---------- Đồng hồ làm bài thi ---------- */
  let timerId = null;
  const tickTimer = () => {
    clearInterval(timerId);
    const el = document.getElementById('timer'); if (!el) return;
    const upd = () => { const left = Math.max(0, S.quiz.deadline - Date.now()); const m = Math.floor(left / 60000), s = Math.floor(left / 1000) % 60; el.textContent = `Thời gian gợi ý còn ${m}:${String(s).padStart(2, '0')}`; el.classList.toggle('late', left === 0); };
    upd(); timerId = setInterval(() => { if (!document.getElementById('timer')) return clearInterval(timerId); upd(); }, 1000);
  };

  /* ---------- Nghỉ mắt ---------- */
  let activeMs = 0, lastTick = Date.now();
  setInterval(() => {
    const now = Date.now();
    if (S.view === 'quiz' && document.visibilityState === 'visible') { activeMs += now - lastTick; const p = me(); if (p) { p.secs = p.secs || {}; const k = today(); p.secs[k] = (p.secs[k] || 0) + Math.round((now - lastTick) / 1000); } }
    lastTick = now;
    goldAlert();
    if (DB.settings.eyeMin && activeMs > DB.settings.eyeMin * 60000 && !document.getElementById('eye-break') && !BG.dangMo()) {
      activeMs = 0;
      const d = document.createElement('div'); d.id = 'eye-break'; d.className = 'overlay';
      let left = 20;
      d.innerHTML = `<div class="card">${mascot('nghi-mat', 120)}<h2>Mình nghỉ mắt một chút nhé!</h2><p>Em hãy nhìn ra cửa sổ, nhìn thật xa và chớp mắt vài lần.</p><p class="big" id="eye-left">${left}</p></div>`;
      document.body.appendChild(d); say(L.eye, 300);
      const t = setInterval(() => { left--; const el = document.getElementById('eye-left'); if (el) el.textContent = left; if (left <= 0) { clearInterval(t); d.innerHTML = `<div class="card">${mascot('happy', 80)}<h2>Mắt khoẻ rồi!</h2><button class="btn" id="eye-done">Học tiếp</button></div>`; document.getElementById('eye-done').onclick = () => d.remove(); say(L.eyeDone); } }, 1000);
    }
  }, 1000);

  /* ---------- Bắt đầu / chấm ---------- */
  const voiceStatus = () => {
    const rec = `<b>Giọng đọc của Mít:</b> lời khen, bài đọc hiểu và câu hỏi Tiếng Việt đã được thu sẵn bằng giọng đọc tiếng Việt tự nhiên, nghe giống nhau trên mọi máy. <button class="ghost small" data-act="test-voice">Nghe thử</button>`;
    const how = `Cách cài (miễn phí):<br>• iPhone, iPad: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt → tải giọng “Linh”.<br>• Android: Cài đặt → tìm “Chuyển văn bản thành giọng nói” → Công cụ ưu tiên Google → Cài đặt dữ liệu giọng nói → Tiếng Việt.<br>• Máy tính Windows: Cài đặt → Thời gian và ngôn ngữ → Giọng nói → Thêm giọng → Tiếng Việt. Hoặc dùng trình duyệt Edge.<br>Cài xong, ba mẹ tải lại trang.`;
    let machine;
    if (!canSpeak) machine = '<b>Câu Toán có số thay đổi:</b> trình duyệt này không đọc được. Ba mẹ thử mở bằng Chrome hoặc Safari.';
    else if (viVoice) machine = `<b>Câu Toán có số thay đổi:</b> đọc bằng giọng tiếng Việt của máy (${esc(viVoice.name)}). <button class="ghost small" data-act="test-machine">Nghe thử</button>`;
    else machine = `<b>Câu Toán có số thay đổi:</b> máy này chưa có giọng đọc tiếng Việt nên chưa đọc được. ${how}`;
    return `<p>${rec}</p><p>${machine}</p>`;
  };
  /* Giờ vàng: ba mẹ chọn một giờ học cố định mỗi ngày; trang chủ nhắc trước, đúng giờ thì Mít báo (và thông báo nếu ba mẹ cho phép) */
  const GOLD_WIN = 45;
  const goldInfo = (p) => {
    const g0 = DB.settings.gold; if (!g0) return null;
    const [h, m] = g0.split(':').map(Number), now = new Date(), t = new Date(now); t.setHours(h, m, 0, 0);
    const diff = Math.round((t - now) / 60000), done = ((p.days || {})[today()] || 0) > 0;
    return { g0, diff, done, state: done ? 'done' : diff > 0 ? 'before' : diff > -GOLD_WIN ? 'now' : 'missed' };
  };
  const dur = (min) => (min >= 60 ? `${Math.floor(min / 60)} giờ${min % 60 ? ' ' + (min % 60) + ' phút' : ''}` : `${min} phút`);
  const goldCard = (p) => {
    const gi = goldInfo(p), lim = DB.settings.dayMin, used = usedMin(p);
    if (!gi && !lim) return '';
    const bar = lim ? `<div class="gold-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${lim}" aria-valuenow="${Math.min(used, lim)}"><span style="width:${Math.min(100, used / lim * 100)}%"></span></div><small>Đã học ${used}/${lim} phút hôm nay</small>` : '';
    const msg = !gi ? '' : gi.state === 'done' ? `✅ <b>Hôm nay em đã học rồi, giỏi quá!</b> Giờ vàng ngày mai: ${gi.g0}.`
      : gi.state === 'before' ? `⏰ <b>Giờ vàng hôm nay: ${gi.g0}.</b><span> Còn ${dur(gi.diff)} nữa.</span>`
      : gi.state === 'now' ? `🌟 <b>Đến giờ vàng rồi!</b> ${dueIds(p).length ? 'Bắt đầu bằng mục Ôn cùng Mít ở dưới, rồi học bài mới nhé.' : 'Mình học cùng Mít 15 phút nhé.'}`
      : `🌙 Hôm nay em chưa học. Giờ vàng ${gi.g0} qua rồi, học một lượt ngắn trước khi ngủ nhé.`;
    return `<section class="gold gold-${gi ? gi.state : 'none'}" aria-live="polite">${msg ? `<p>${msg}</p>` : ''}${bar}</section>`;
  };
  let goldFired = '', goldKey = '';
  const goldAlert = () => {
    const p = me(); if (!p) return; const gi = goldInfo(p), key = gi ? gi.state : '';
    const cd = document.querySelector('.gold-before b + span'); if (cd && gi && gi.state === 'before') cd.textContent = ` Còn ${dur(gi.diff)} nữa.`;
    if (S.view === 'home' && key !== goldKey && !document.querySelector('.overlay')) { goldKey = key; const y = window.scrollY; render(); window.scrollTo(0, y); }
    if (!gi || gi.state !== 'now' || goldFired === today() || S.view === 'quiz') return;
    goldFired = today();
    const nd = dueIds(p).length, txt = `Đến giờ vàng ${gi.g0} rồi, ${p.name} ơi! ${nd ? `Hôm nay có ${nd} bài cần ôn, mình ôn cùng Mít nhé.` : 'Mình học cùng Mít nhé.'}`;
    if (window.Notification && Notification.permission === 'granted') { const o = { body: txt, icon: 'img/app/icon-192.png', tag: 'gio-vang' }; (navigator.serviceWorker ? navigator.serviceWorker.ready.then((r) => r.showNotification('Học cùng Mít', o)) : Promise.reject()).catch(() => { try { new Notification('Học cùng Mít', o); } catch (e) { /* bỏ qua */ } }); }
    if (document.visibilityState === 'visible') say(txt, 300);
  };
  const usedMin = (p) => Math.floor(((p.secs || {})[today()] || 0) / 60);
  const overLimit = () => { const p = me(); return p && DB.settings.dayMin && usedMin(p) >= DB.settings.dayMin; };
  /* Trộn câu bài cũ (khoảng 20-30%) vào lượt luyện một bài: lấy bài cùng môn đã từ Mầm trở lên, ưu tiên bài đến hạn ôn */
  const mixOld = (items, id, k) => {
    const p = me(), t0 = topicById(id), sub = t0 && SUBJECTS[t0.subj]; if (!p || !sub) return items;
    const st = p.stats || {}, pool = sub.topics.map((t) => t.id).filter((x) => x !== id && (st[x] || {}).lv >= 2);
    if (!pool.length) return items;
    const due = CM.dueList(st, pool, Date.now()), pickIds = due.concat(shuffle(pool.filter((x) => !due.includes(x)))).slice(0, k);
    const seen = new Set(items.map((x) => x.q + JSON.stringify(x.options || x.answer) + (x.visual || '').length));
    const slots = shuffle(items.map((_, i) => i).filter((i) => i >= 2)).slice(0, pickIds.length);
    pickIds.forEach((tid, j) => { const q = makeQuestion([tid], 2, seen); if (q) { q.old = true; items[slots[j]] = q; } });
    return items;
  };
  const perRun = () => CM.PER_RUN[G.id] || 10;
  const startQuiz = (topicIds, title, mode = 'practice', extra = {}) => {
    if (overLimit()) return go('home', { limitMsg: true });
    const n = extra.n || 10;
    let items = makeSet(topicIds, n, { matrix: extra.matrix, de: extra.de, subj: extra.subj, reading: extra.reading, level: extra.level, shift: mode === 'challenge' && !extra.cupId ? (((me().cups || {})[topicIds[0]] || {}).lv || 2) - 2 : 0 });
    if (mode === 'practice' && topicIds.length === 1 && !extra.review && !extra.place && n >= 6) items = mixOld(items, topicIds[0], n >= 7 ? 2 : 1);
    go('quiz', { quiz: Object.assign({ n0: n, items, i: 0, results: [], given: [], title, mode, topicIds, answered: false }, extra, mode === 'exam' ? { deadline: Date.now() + (extra.minutes || 30) * 60000 } : {}) });
  };

  /* Luyện tập: sai lần đầu được thử lại một lần (trừ câu Đúng/Sai hai lựa chọn); thi thử thì không */
  const whyFor = (q, given) => { if (!q.why || given === undefined || given === null) return null; const g0 = String(given).replace(/\s/g, ''); const k = Object.keys(q.why).find((x) => x.replace(/\s/g, '') === g0); return k ? q.why[k] : null; };
  const canRetry = (q) => !(q.kind === 'mc' && q.options.length <= 2);
  const answer = (ok, given) => {
    const Q = S.quiz, q = Q.items[Q.i];
    if (!ok && Q.mode !== 'exam' && !Q.tried && canRetry(q)) {
      Q.tried = true; if (q.kind === 'mc') { Q.wrongPicks = (Q.wrongPicks || []).concat(Q.choice); Q.choice = null; }
      Q.input = ''; Q.order = []; Q.hinted = false; Q.firstGiven = given;
      Q.trap = whyFor(q, given); Q.loi = Q.trap ? null : CM.loiSai(q, given); Q.loiOpen = false; if (q.hints) Q.hintN = Math.max(Q.hintN || 0, 1);
      sfx('oops'); say(L.retry, 450); return render();
    }
    Q.answered = true; Q.results[Q.i] = ok; Q.loiEnd = ok || Q.mode === 'exam' ? null : whyFor(q, given) || CM.loiSai(q, given);
    /* Cây mít: 1 = đúng ngay (gợi ý bậc 1 không tính), 0.5 = đúng nhờ gợi ý bậc 2, 0 = sai, phải thử lại hoặc đã xem lời giải */
    const hn = Q.hintN || 0, sol = q.autoHint ? hn >= q.hints.length : hn >= 3;
    Q.first = Q.first || []; Q.first[Q.i] = ok && !Q.tried && !sol ? (hn >= 2 ? 0.5 : 1) : 0;
    /* Đã xem lời giải: thêm một câu tương tự ngay sau (tối đa 2 câu mỗi lượt) */
    if (sol && q.autoHint && Q.mode === 'practice' && (Q.simN || 0) < 2) { const sq = makeQuestion([q.topic], q.level || 2, new Set(Q.items.map((x) => x.q + JSON.stringify(x.options || x.answer) + (x.visual || '').length))); if (sq) { sq.sim = true; sq.old = q.old; Q.items.splice(Q.i + 1, 0, sq); Q.simN = (Q.simN || 0) + 1; } } Q.given[Q.i] = ok || !Q.tried ? given : `${Q.firstGiven}, rồi ${given}`;
    Q.streak = ok && !Q.tried ? (Q.streak || 0) + 1 : 0;
    chAdapt(Q);
    if (Q.mode !== 'exam') {
      Q.praise = Q.tried ? L.fixed : Q.streak >= 3 && Q.streak <= 10 ? L.streak(Q.streak) : pick(L.praise);
      sfx(ok ? ([3, 5, 10].includes(Q.streak) ? 'streak' : 'ok') : 'oops');
      say(ok ? Q.praise : L.wrong, 450);
    }
    render();
  };

  /* Câu gỡ: luyện một bài mà chỉ sai (hoặc phải nhờ gợi ý) đúng 1 câu thì được thêm 1 câu; làm đúng ngay là bài vẫn Ra hoa */
  const addBonus = (Q) => {
    if (Q.mode !== 'practice' || Q.topicIds.length !== 1 || Q.review || Q.bonus) return false;
    const core = Q.items.map((q, i) => i).filter((i) => !Q.items[i].old), miss = core.filter((i) => (Q.first || [])[i] !== 1);
    if (core.length < 3 || miss.length !== 1) return false;
    const q = makeQuestion(Q.topicIds, Math.max(2, Q.items[miss[0]].level || 2), new Set(Q.items.map((x) => x.q + JSON.stringify(x.options || x.answer) + (x.visual || '').length)));
    if (!q) return false;
    q.bonus = true; Q.bonus = true; Q.items.push(q);
    return true;
  };
  const finish = () => {
    const Q = S.quiz, p = me();
    const score = Q.results.filter((x) => x === true).length, total = Q.items.length;
    const ch = Q.mode === 'challenge';
    const earned = ch ? 0 : score + (score === total ? 5 : 0);
    p.mit = (p.mit || 0) + earned; p.updatedAt = Date.now();
    p.stats = p.stats || {};
    const cupSkills = [];
    if (ch && Q.cupId) { const m = {}; Q.items.forEach((q, i) => { (m[q.topic] = m[q.topic] || { r: 0, n: 0 }).n++; if ((Q.first || [])[i] === 1) m[q.topic].r++; });
      Object.entries(m).forEach(([id, x]) => { const c = (p.cups = p.cups || {})[id] || { best: 0, runs: 0, n: 0, c: 0 }, b0 = c.best || 0;
        if (x.n >= 2 && x.r === x.n) c.best = Math.min(3, b0 + 1); else if (x.n >= 2 && x.r === 0 && b0 > 1) c.best = b0 - 1;
        p.cups[id] = c; cupSkills.push({ id, r: x.r, n: x.n, from: b0, to: c.best }); }); }
    if (ch) { p.cups = p.cups || {}; const key = Q.cupId || Q.topicIds[0], c = p.cups[key] || { best: 0, runs: 0, n: 0, c: 0 }; c.runs++; c.n += total; c.c += score; c.best = Math.max(c.best, starsFor(score, total)); if (!Q.cupId) { const lv0 = c.lv || 2; c.lv = clampLv(lv0 + (score / total >= 0.75 ? 1 : score / total < 0.5 ? -1 : 0)); Q.lvMove = c.lv - lv0; } p.cups[key] = c; }
    else Q.items.forEach((q, i) => { if (q.muc === 3) return; /* câu nâng cao trong đề theo mức độ không tính vào cây mít */ const s = p.stats[q.topic] || { n: 0, c: 0, best: 0, runs: 0, lv: 0, peak: 0 }; s.n++; if (Q.results[i]) s.c++; p.stats[q.topic] = s; });
    /* Cây mít: lên, xuống bậc từng bài */
    const now = Date.now(), ups = [], fst = Q.first || [];
    const logLv = (id, r) => { if (r.to !== r.from) { p.lvLog = (p.lvLog || []).concat({ t: now, id, from: r.from, to: r.to }).slice(-300); ups.push({ id, from: r.from, to: r.to }); } };
    const byTopic = (idx) => { const m = {}; idx.forEach((i) => { const id = Q.items[i].topic; if (!id || !p.stats[id]) return; (m[id] = m[id] || { r: 0, n: 0 }).n++; if (fst[i] === 1) m[id].r++; }); return m; };
    let firstK = null;
    if (!ch) {
      const all = Q.items.map((q, i) => i);
      if (Q.mode === 'practice' && Q.topicIds.length === 1 && !Q.review) {
        const id = Q.topicIds[0], s = p.stats[id], core = all.filter((i) => !Q.items[i].old && !Q.items[i].bonus), bi = all.find((i) => Q.items[i].bonus);
        CM.migrate(s, now); s.runs++;
        const k = core.filter((i) => fst[i] === 1).length, h = core.filter((i) => fst[i] === 0.5).length;
        const perfect = k === core.length || (bi !== undefined && k === core.length - 1 && fst[bi] === 1);
        firstK = { k, n: core.length, perfect, bonus: bi !== undefined };
        logLv(id, CM.practice(s, k, h, core.length, perfect, now));
        Object.entries(byTopic(all.filter((i) => Q.items[i].old))).forEach(([tid, x]) => { CM.migrate(p.stats[tid], now); logLv(tid, CM.mixed(p.stats[tid], x.r, x.n, now)); });
      } else Object.entries(byTopic(all)).forEach(([tid, x]) => { CM.migrate(p.stats[tid], now); logLv(tid, CM.mixed(p.stats[tid], x.r, x.n, now)); });
    }
    const qua = ch ? [] : HQ.earn(p, ups, monOf, Q.review ? Q.topicIds : null, now);
    p.wk = wkSummary(p);
    p.days = p.days || {}; p.days[today()] = (p.days[today()] || 0) + 1;
    const mark = Math.round(score / total * 20) / 2;
    let sticker = null;
    if (score / total >= 0.7) { p.stickers = p.stickers || []; const left = STICKERS.filter((x) => !p.stickers.includes(x)); if (left.length) { sticker = pick(left); p.stickers.push(sticker); } }
    p.history = (p.history || []).concat(Object.assign({ t: Date.now(), title: Q.title, score, total, exam: Q.mode === 'exam' ? Q.examId : null, mark }, ch ? { ch: true } : {})).slice(-200);
    let cert;
    if (Q.mode === 'exam' && isFinalExam(Q.examId) && mark >= 8) { p.certs = (p.certs || []).concat({ t: Date.now(), title: Q.title, mark, grade: G.name }).slice(-50); cert = p.certs.length - 1; }
    const had = new Set(p.badges || []), got = earnedBadges(p), newB = got.filter((x) => !had.has(x)); p.badges = [...new Set([...had, ...got])];
    save(); if (p.rank) rankSync();
    go('result', { result: { mainId: Q.topicIds.length === 1 ? Q.topicIds[0] : null, qua, first: Q.first, place: Q.place, review: Q.review, cupSkills, ups, firstK, lvMove: Q.lvMove, sticker, badges: newB, cert, items: Q.items, results: Q.results, given: Q.given, score, total, earned, mode: Q.mode, mark, subj: Q.subj, again: { topicIds: Q.topicIds, title: Q.title, mode: Q.mode, extra: { examId: Q.examId, de: Q.de, ot: Q.ot, n: Q.n0 || Q.items.length, review: Q.review, place: Q.place, minutes: Q.minutes, subj: Q.subj, reading: Q.reading, matrix: Q.matrix, level: Q.level, cupId: Q.cupId } } } });
  };

  const givenText = (q, Q) => q.kind === 'mc' ? (q.options[Q.choice] && q.options[Q.choice].html ? `hình ${Q.choice + 1}` : q.options[Q.choice]) : q.kind === 'num' ? Q.input : q.kind === 'spell' ? (Q.order || []).map((i) => q.tiles[i]).join('') : (Q.order || []).map((i) => q.parts[i].t).join(' ');

  /* ---------- Sự kiện ---------- */
  app.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
    const act = b.dataset.act, Q = S.quiz;
    switch (act) {
      case 'home': return go(me() ? 'home' : 'profiles');
      case 'profiles': return go('profiles');
      case 'pick': DB.current = b.dataset.id; save(); return go('home');
      case 'new-profile': S.adding = true; return render();
      case 'cancel-add': S.adding = false; return render();
      case 'pwa-install': window.PWA.prompt().then(render); return;
      case 'pwa-hide': return window.PWA.hide();
      case 'parent': return go('parent');
      case 'grade-open': if (S.view !== 'home') return go('home', { gradePick: true }); S.gradePick = !S.gradePick; return render();
      case 'yard-go': return yardGo(b.dataset.to);
      case 'yard-3d': DB.settings.yard3d = true; save(); return render();
      case 'rank': return openRank();
      case 'rank-tab': S.rank.tab = b.dataset.v; return loadRank();
      case 'rank-scope': S.rank.scope = b.dataset.v; return loadRank();
      case 'grade-close': S.gradePick = false; return render();
      case 'set-grade': { const p = me(), gr = +b.dataset.g; if (p && READY.some((x) => x.id === gr)) { p.grade = gr; p.updatedAt = Date.now(); save(); if (p.rank) rankSync(); } S.gradePick = false; sfx('pop'); return render(); }
      case 'subject': return b.dataset.s ? go('subject', { s: b.dataset.s }) : go('home');
      case 'start-ch': { const t = topicById(b.dataset.t); return startQuiz([t.id], 'Thử thách: ' + t.name, 'challenge', { subj: t.subj, n: 8 }); }
      case 'start-cup': return startCup();
      case 'ch-open-all': { const p = me(); p.chOpen = true; p.updatedAt = Date.now(); save(); return render(); }
      case 'tap-doc': return go('tapdoc');
      case 'td-bai': stopRead(); return go('tapdoc', { bai: b.dataset.t });
      case 'td-doc': case 'td-tai': case 'td-xong': case 'td-nghe': case 'td-mau': return TD.bam(act, b);
      case 'goto-ch': { const el = document.getElementById('thu-thach'); if (el) el.scrollIntoView({ behavior: 'smooth' }); return; }
      case 'bai-giang': { stopRead(); if (canSpeak) speechSynthesis.cancel(); GI.stop(); const t = topicById(b.dataset.t); return BG.mo(t.id, t.name); }
      case 'hint': Q.hintN = (Q.hintN || 0) + 1; return render();
      case 'why': Q.loiOpen = true; return render();
      case 'start': { const t = topicById(b.dataset.t); return startQuiz([t.id], t.name, 'practice', { subj: t.subj, n: perRun() }); }
      case 'mix': return startQuiz(SUBJECTS[b.dataset.s].topics.map((t) => t.id), `Trộn chủ đề · ${SUBJECTS[b.dataset.s].name}`, 'practice', { subj: b.dataset.s });
      case 'exam': return startExam(examById(b.dataset.e));
      case 'onthi': return go('onthi', { s: b.dataset.s });
      case 'ot-on': return startOt(b.dataset.s, b.dataset.c);
      case 'in-de': { const m = examById(b.dataset.e); return go('worksheet', { ws: { subj: m.subj, picked: [], n: 10, fixed: true, title: m.name, tl: m.de > 5 ? tlDeMoi(m.subj, m.de) : null, sheet: makeSet(m.topics, m.n, { matrix: true, de: m.de, subj: m.subj, reading: m.reading }) } }); }
      case 'quit': return Q && (Q.mode === 'exam' || Q.ot) ? go('onthi', { s: Q.subj }) : go(Q && Q.subj ? 'subject' : 'home', { s: Q && Q.subj });
      case 'speak': return readAll();
      case 'speak-en': { const q = Q.items[Q.i]; return speakEn(Q.answered && q.enAfter ? q.enAfter : q.en, b.dataset.slow === '1'); }
      case 'test-voice': return speak(L.hello);
      case 'test-machine': { if (canSpeak) { const u = new SpeechSynthesisUtterance('Bảy cộng năm bằng mười hai.'); u.lang = 'vi-VN'; if (viVoice) u.voice = viVoice; speechSynthesis.cancel(); speechSynthesis.speak(u); } return; }
      case 'read-passage': { const ps = Q.items[Q.i].passage, tx = ps.title + '. ' + ps.text; stopRead(); return ps.en ? speakEn(tx) : speak(tx); }
      case 'choose': { if (Q.answered) return; stopRead(); Q.choice = +b.dataset.i; sfx('tap'); return render(); }
      case 'submit-mc': { const q = Q.items[Q.i]; if (Q.answered || Q.choice == null) return; stopRead(); return answer(Q.choice === q.answer, givenText(q, Q)); }
      case 'key': { if (Q.answered) return; const k = b.dataset.k; Q.input = k === 'del' ? (Q.input || '').slice(0, -1) : addKey(Q.items[Q.i], Q.input, k); return render(); }
      case 'submit-num': { const q = Q.items[Q.i]; if (!Q.input) return; return answer(numOk(q, Q.input), Q.input); }
      case 'pickw': Q.order = (Q.order || []).concat(+b.dataset.i); return render();
      case 'unpick': Q.order.splice(+b.dataset.k, 1); return render();
      case 'submit-order': { const q = Q.items[Q.i]; if (q.kind === 'spell') { const w = Q.order.map((i) => q.tiles[i]).join(''); return answer(w === q.answer.replace(/\s+/g, ''), w); } const s = Q.order.map((i) => q.parts[i].t).join(' ') + (q.end || '.'); return answer(s === q.answer, s); }
      case 'spell-hint': { const q = Q.items[Q.i]; const first = G.tvMod.letters(q.answer)[0]; const idx = q.tiles.findIndex((t, i) => t === first); Q.order = [idx]; Q.hinted = true; return render(); }
      case 'next':
        if (Q.i === Q.items.length - 1) { if (!addBonus(Q)) return finish(); }
        Q.i++; Q.answered = false; Q.input = ''; Q.order = []; Q.choice = null; Q.hinted = false; Q.tried = false; Q.wrongPicks = []; Q.hintN = 0; Q.trap = null; Q.loi = null; Q.loiEnd = null; sfx('tap'); render(); return window.scrollTo(0, 0);
      case 'cert': return go('cert', { i: +b.dataset.i });
      case 'again': { const a = S.result.again; if (a.extra.review) return startReview(); if (a.extra.de) return startExam(nextMock(me(), a.extra.subj, a.extra.examId)); if (a.extra.ot) return startOt(a.extra.subj, a.extra.ot === '*' ? '' : a.extra.ot); if (a.extra.cupId) { S.s = a.extra.subj; return startCup(); } return startQuiz(a.topicIds, a.title, a.mode, a.extra); }
      case 'review': return startReview();
      case 'qua': return go('qua');
      case 'qua-new': S.quaNew = true; return render();
      case 'qua-add': S.quaAdd = b.dataset.id; return render();
      case 'qua-fill': S.quaFill = { kid: b.dataset.id, i: +b.dataset.i }; return render();
      case 'qua-put': { const p = me(), r = HQ.put(p, b.dataset.j), j = HQ.find(p, b.dataset.j); if (r !== 'ok' && r !== 'full') return; p.updatedAt = Date.now(); save(); render();
        if (r === 'full') { sfx('win'); if (fxOn()) confetti(); toast(`${mascot('nhay', 64)}<b>Hũ “${esc(j.ten)}” đầy rồi!</b> Mít chúc mừng em. Em nhờ ba mẹ thực hiện lời hứa nhé.`, 7000); } else sfx('ok'); return; }
      case 'qua-ok': case 'qua-give': case 'qua-del': { const p = DB.profiles.find((x) => x.id === b.dataset.id); if (!p) return;
        const ok = act === 'qua-ok' ? HQ.approve(p, b.dataset.j) : act === 'qua-give' ? HQ.give(p, b.dataset.j) : HQ.remove(p, b.dataset.j);
        if (ok) { p.updatedAt = Date.now(); save(); if (act === 'qua-give') toast(`Đã ghi nhận ba mẹ trao quà cho ${esc(p.name)}. Cảm ơn ba mẹ đã giữ lời hứa!`, 4000); } return render(); }
      case 'place': { const ids = SUBJECTS[b.dataset.s].topics.map((t) => t.id); return startQuiz(ids, `Kiểm tra đầu vào · ${SUBJECTS[b.dataset.s].name} ${G.id}`, 'practice', { subj: b.dataset.s, n: ids.length, level: 2, place: true }); }
      case 'worksheet': return go('worksheet', { ws: { subj: 'toan', picked: [], n: 10 } });
      case 'ws-subj': S.ws = { subj: b.dataset.s, picked: [], n: S.ws.n }; return render();
      case 'ws-all': S.ws.picked = SUBJECTS[S.ws.subj].topics.map((t) => t.id); return render();
      case 'ws-make': case 'ws-new': {
        const W = S.ws; W.sheet = makeSet(W.picked, W.n);
        W.title = W.picked.length === 1 ? topicById(W.picked[0]).name : `Tổng hợp ${W.picked.length} bài`;
        render(); return window.scrollTo(0, 0);
      }
      case 'ws-back': if (S.ws.fixed) return go('onthi', { s: S.ws.subj }); S.ws.sheet = null; return render();
      case 'tl-mo': return tlMo(b.dataset.s);
      case 'tl-moi': { const t = S.tl, viet = t.mark === undefined && !t.xem && (t.bai.flat().some(Boolean) || t.dap.some(Boolean)); if (viet && !confirm('Đổi đề thì bài đang viết sẽ mất. Em có chắc không?')) return; tlBo(t); return tlMo(t.subj, true); }
      case 'tl-giay': S.tl.giay = b.dataset.v === '1'; tlGiu(); return render();
      case 'tl-in': stopRead(); S.tlIn = true; render(); window.scrollTo(0, 0); return;
      case 'tl-in-dong': S.tlIn = false; return render();
      case 'tl-cham': S.tl.cham = !S.tl.cham; b.textContent = `🐢 ${S.tl.cham ? 'Đang đọc chậm' : 'Đọc chậm'}`; return;
      case 'tl-nghe': { const x = S.tl.tasks[+b.dataset.k], y = x.sents[+b.dataset.i]; stopRead(); return x.en ? speakEn(y, S.tl.cham) : speak(y); }
      case 'tl-doc': stopRead(); return speak(S.tl.tasks[+b.dataset.k].de);
      case 'tl-mau': stopRead(); return speakEn(S.tl.tasks[+b.dataset.k].mau);
      case 'tl-nop': { const t = S.tl; if (!t.giay && !t.bai.flat().some((x) => x.trim()) && !t.dap.some((x) => x.trim())) { toast('Em viết bài trước đã nhé. Nếu viết ra giấy thì chọn “Viết ra giấy”.', 3500); return; } stopRead(); t.xem = true; tlGiu(); render(); window.scrollTo(0, 0); return; }
      case 'tl-sua': S.tl.xem = false; tlGiu(); render(); window.scrollTo(0, 0); return;
      case 'tl-cham-diem': { const y = window.scrollY; S.tl.diem[+b.dataset.k][+b.dataset.j] = +b.dataset.v; tlGiu(); const mo = [...document.querySelectorAll('.tl details')].map((d) => d.open); render(); document.querySelectorAll('.tl details').forEach((d, i) => { d.open = mo[i]; }); window.scrollTo(0, y); return; }
      case 'tl-luu': { const t = S.tl, p = me(); if (tlThieu(t)) return; t.mark = tlTong(t); p.tl = (p.tl || []).concat({ t: Date.now(), g: t.gr, s: t.subj, m: t.mark }).slice(-60); p.updatedAt = Date.now(); save(); tlBo(t); render(); window.scrollTo(0, 0); if (t.mark >= 7) { sfx('ok'); confetti(); } return; }
      case 'print': try { window.print(); } catch (err) { } return;
      case 'signin': Cloud.signIn(); return;
      case 'signout': Cloud.signOut().then(() => { syncState = ''; remind = null; render(); }); return;
      case 'cloud-del-ask': S.confirmCloud = true; return render();
      case 'cloud-del-no': S.confirmCloud = false; return render();
      case 'cloud-del-yes': S.confirmCloud = false; Cloud.deleteAll().then(() => { syncState = 'Đã xoá dữ liệu trên máy chủ.'; render(); }, () => { syncState = 'Chưa xoá được, thử lại sau.'; render(); }); return;
      case 'del-ask': S.confirmDel = b.dataset.id; return render();
      case 'del-no': S.confirmDel = null; return render();
      case 'del-yes': rankSync([b.dataset.id]); DB.deleted = (DB.deleted || []).concat(b.dataset.id); DB.profiles = DB.profiles.filter((p) => p.id !== b.dataset.id); if (DB.current === b.dataset.id) DB.current = null; S.confirmDel = null; save(); return render();
      case 'export': {
        const text = btoa(unescape(encodeURIComponent(JSON.stringify({ profiles: DB.profiles }))));
        S.exportText = text; S.msg = 'Đã tạo mã.';
        try { navigator.clipboard.writeText(text).then(() => { S.msg = 'Đã sao chép mã vào bộ nhớ tạm.'; render(); }, () => { S.msg = 'Hãy tự chọn và sao chép mã trong ô.'; render(); }); } catch (err) { }
        return render();
      }
      case 'import': {
        try {
          const raw = document.getElementById('xfer').value.trim();
          const data = JSON.parse(decodeURIComponent(escape(atob(raw))));
          merge({ profiles: data.profiles || [], deleted: [] });
          save(); S.msg = `Đã nhập ${data.profiles.length} hồ sơ.`;
        } catch (err) { S.msg = 'Mã không hợp lệ, hãy sao chép lại toàn bộ mã.'; }
        return render();
      }
    }
  });

  app.addEventListener('change', (e) => {
    const t = e.target, act = t.dataset.act;
    if (act === 'ws-topic') { const W = S.ws; W.picked = t.checked ? W.picked.concat(t.value) : W.picked.filter((x) => x !== t.value); return render(); }
    if (act === 'ws-n') { S.ws.n = +t.value; return; }
    if (act === 'kid-field') { const p = DB.profiles.find((x) => x.id === t.dataset.id); if (p) { p[t.dataset.f] = t.value.trim(); p.updatedAt = Date.now(); save(); if (p.rank) rankSync(); } return; }
    if (act === 'kid-rank') { const p = DB.profiles.find((x) => x.id === t.dataset.id); if (p) { p.rank = t.checked; p.updatedAt = Date.now(); save(); rankSync(); toast(t.checked ? `Đã đưa ${esc(p.name)} lên bảng xếp hạng.` : `Đã gỡ ${esc(p.name)} khỏi bảng xếp hạng.`, 3000); } return; }
    if (act === 'kid-grade') { const p = DB.profiles.find((x) => x.id === t.dataset.id); if (p) { p.grade = +t.value; p.updatedAt = Date.now(); save(); if (p.rank) rankSync(); } return render(); }
    if (act === 'qua-can') { const p = DB.profiles.find((x) => x.id === t.dataset.id); if (p && HQ.setCan(p, t.dataset.j, +t.value)) { p.updatedAt = Date.now(); save(); } return render(); }
    if (act === 'set-eye') { DB.settings.eyeMin = +t.value; save(); return; }
    if (act === 'set-gold') { DB.settings.gold = t.value; save(); if (t.value && window.Notification && Notification.permission === 'default') Notification.requestPermission(); return; }
    if (act === 'set-day') { DB.settings.dayMin = +t.value; save(); return; }
    if (act === 'remind') { const on = t.checked; Cloud.remindSet(on).then((v) => { remind = v; toast(v ? 'Đã bật email nhắc mỗi tối Chủ nhật.' : 'Đã tắt email nhắc.', 3000); }, () => { t.checked = !on; toast('Chưa đổi được, ba mẹ thử lại sau nhé.', 3000); }); return; }
    if (act === 'set-read') { DB.settings.autoRead = t.checked; save(); return; }
    if (act === 'set-sound') { DB.settings.sound = t.checked; save(); if (t.checked) sfx('ok'); return; }
    if (act === 'set-vfb') { DB.settings.voiceFb = t.checked; save(); if (t.checked) say(L.praise[2]); return; }
    if (act === 'set-fx') { DB.settings.effects = t.checked; save(); return render(); }
  });

  /* Phần tự luận: ghi lại chữ bé gõ, không vẽ lại trang để khỏi mất con trỏ */
  app.addEventListener('input', (e) => {
    const x = e.target, t = S.tl; if (!t || S.view !== 'tuluan') return;
    if (x.dataset.tlDap !== undefined) t.dap[+x.dataset.tlDap] = x.value;
    else if (x.dataset.tl !== undefined) { const k = +x.dataset.tl; if (x.dataset.i !== undefined) t.bai[k][+x.dataset.i] = x.value; else t.bai[k] = x.value; const d = app.querySelector(`[data-dem="${k}"]`); if (d) d.innerHTML = tlDem(t.tasks[k], x.value); }
    else return;
    tlGiu();
  });

  app.addEventListener('submit', (e) => {
    e.preventDefault();
    if (e.target.id === 'add-form') {
      const name = document.getElementById('pname').value.trim(); if (!name) return;
      const av = (e.target.querySelector('input[name=av]:checked') || {}).value || AVATARS[0];
      const grade = +((e.target.querySelector('input[name=gr]:checked') || {}).value || 2);
      const f = e.target.elements, val = (k) => ((f[k] && f[k].value) || '').trim();
      const p = { id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, avatar: av, grade, cls: val('cls'), school: val('school'), province: val('province'), mit: 0, stats: {}, history: [], days: {}, created: Date.now(), updatedAt: Date.now() };
      DB.profiles.push(p); DB.current = p.id; save(); S.adding = false; return go('home');
    }
    if (e.target.id === 'qua-form') {
      const f = e.target.elements, p = DB.profiles.find((x) => x.id === e.target.dataset.id); if (!p) return;
      const j = HQ.create(p, { ten: f.ten.value, ic: f.ic.value, can: +f.can.value, mon: f.mon.value }, e.target.dataset.by === 'be');
      if (!j) { toast('Ba mẹ, bé đặt tên cho hũ trước nhé.', 3000); return; }
      p.updatedAt = Date.now(); save(); S.quaNew = false; S.quaAdd = null; S.quaFill = null;
      if (j.tt === 'cho') toast(`${mascot('vay-chao', 64)}Mít đã gửi hũ “${esc(j.ten)}” cho ba mẹ. Ba mẹ đồng ý trong Góc phụ huynh là hũ mở nhé!`, 6000);
      return render();
    }
    if (e.target.id === 'gate-form') {
      const v = parseInt(document.getElementById('gate').value, 10);
      if (v === S.gate.a * 3 + S.gate.b) { S.unlocked = true; S.gateErr = false; } else { S.gateErr = true; S.gate = null; }
      return render();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (BG.dangMo()) { if (e.key === 'Escape') BG.dong(); return; }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('g[data-act=yard-go]')) { e.preventDefault(); return yardGo(e.target.dataset.to); }
    if (e.target.matches('input, textarea, select')) return;
    if (S.view === 'profiles' && /^[1-9]$/.test(e.key)) { const p = DB.profiles[+e.key - 1]; if (p) { DB.current = p.id; save(); go('home'); } return; }
    if (S.view !== 'quiz') return;
    const Q = S.quiz, q = Q.items[Q.i];
    if (Q.answered) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); document.getElementById('next-btn').click(); } return; }
    if (q.kind === 'mc' && /^[1-4]$/.test(e.key)) { const btn = app.querySelector(`[data-act=choose][data-i="${+e.key - 1}"]`); if (btn) btn.click(); }
    if (q.kind === 'mc' && e.key === 'Enter' && Q.choice != null) { e.preventDefault(); const btn = app.querySelector('[data-act=submit-mc]'); if (btn) btn.click(); }
    if (q.kind === 'num') {
      if (/^[0-9]$/.test(e.key)) { Q.input = addKey(q, Q.input, e.key); render(); }
      else if (e.key === ',' || e.key === '.') { Q.input = addKey(q, Q.input, ','); render(); }
      else if (e.key === 'Backspace') { Q.input = (Q.input || '').slice(0, -1); render(); }
      else if (e.key === 'Enter' && Q.input) { answer(numOk(q, Q.input), Q.input); }
    }
  });

  render();
  document.addEventListener('pwa-change', () => { if (S.view === 'profiles' || S.view === 'parent') render(); });
  if (Cloud.enabled) {
    Cloud.ready.then((u) => { if (u) syncNow(); else render(); });
    Cloud.onChange((u) => { if (u) syncNow(); else render(); });
  }
  window.__HCM = { makeSet, EVERY, GRADES, get ALL_TOPICS() { return ALL_TOPICS; }, state: () => S, db: () => DB };
})();
