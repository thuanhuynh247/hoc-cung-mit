/* Âm thanh của Học cùng Mít: tự tạo bằng Web Audio ngay trong trình duyệt, không cần tệp âm thanh, không vướng bản quyền.
   Nguyên tắc: tiếng "đúng" vui và ngắn, tiếng "chưa đúng" nhẹ và trầm (không còi báo lỗi), tiệc mừng chỉ có ở cuối bài. */
(function (g) {
  let ctx = null, master = null;
  const ensure = () => {
    if (!ctx) {
      const AC = g.AudioContext || g.webkitAudioContext; if (!AC) return null;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  };
  /* iPhone: cho âm thanh kêu cả khi gạt công tắc im lặng (iOS 17 trở lên) */
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
  /* Điện thoại chỉ cho phát âm thanh sau lần chạm đầu tiên: mở khoá ngay lần chạm đó */
  const unlock = () => { const c = ensure(); if (c) { const b = c.createBuffer(1, 1, 22050), s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); } };
  ['pointerdown', 'keydown', 'touchend'].forEach((ev) => g.addEventListener(ev, unlock, { once: true, passive: true }));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); });

  /* Một nốt kiểu chuông: lên nhanh, tắt dần */
  const note = (freq, at, dur, { type = 'sine', vol = 0.22, bend = 0 } = {}) => {
    const t = ctx.currentTime + at, o = ctx.createOscillator(), o2 = ctx.createOscillator(), gn = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); if (bend) o.frequency.exponentialRampToValueAtTime(freq * bend, t + dur);
    o2.type = 'sine'; o2.frequency.setValueAtTime(freq * 2, t); /* bồi âm cho tiếng trong như chuông */
    const g2 = ctx.createGain(); g2.gain.value = 0.25;
    gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(vol, t + 0.012); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(gn); o2.connect(g2).connect(gn); gn.connect(master);
    o.start(t); o2.start(t); o.stop(t + dur + 0.02); o2.stop(t + dur + 0.02);
  };
  const SOUNDS = {
    tap: () => note(1200, 0, 0.05, { vol: 0.06 }),
    ok: () => { note(1047, 0, 0.18); note(1319, 0.08, 0.2); note(1568, 0.16, 0.32); },            /* Đô – Mi – Son, đi lên */
    streak: () => { [1047, 1319, 1568, 2093].forEach((f, i) => note(f, i * 0.07, 0.25, { vol: 0.18 })); },
    oops: () => { note(392, 0, 0.16, { type: 'triangle', vol: 0.16 }); note(330, 0.12, 0.24, { type: 'triangle', vol: 0.14 }); }, /* hai nốt trầm, nhẹ nhàng */
    retry: () => note(523, 0, 0.15, { type: 'triangle', vol: 0.1 }),
    win: () => { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => note(f, i * 0.11, 0.35, { vol: 0.18 })); note(1568, 0.8, 0.7, { vol: 0.16 }); },
    star: () => note(1760, 0, 0.25, { vol: 0.12, bend: 1.5 }),
    pop: () => note(660, 0, 0.12, { vol: 0.12, bend: 1.8 })
  };
  g.AM = {
    on: true,
    play(name) { if (!this.on || !SOUNDS[name]) return; try { if (!ensure()) return; SOUNDS[name](); } catch (e) { } }
  };
})(window);
