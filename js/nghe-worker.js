/* Máy nghe tiếng Việt chạy ngay trên máy của bé (tinyasr, WebAssembly, Apache 2.0). Âm thanh chỉ ở trong bộ nhớ, không gửi đi, không lưu lại. */
'use strict';
let x = null, M = 0;
const mem = () => new Uint8Array(x.memory.buffer);
const str = (p) => { if (!p) return null; const m = mem(); let e = p; while (m[e]) e++; return new TextDecoder().decode(m.slice(p, e)); };
const put = (b) => { const p = x.tinyasr_alloc(b.length); mem().set(b, p); return [p, b.length]; };
const free = ([p, n]) => x.tinyasr_dealloc(p, n);
const load = (m) => {
  x = new WebAssembly.Instance(new WebAssembly.Module(m.wasm), { env: { now: () => performance.now() / 1000 } }).exports;
  const a = put(new Uint8Array(m.model)), v = put(new Uint8Array(m.vad)), e = put(new Uint8Array(256));
  M = x.tinyasr_load(a[0], a[1], v[0], v[1], e[0], 256);
  const loi = str(e[0]); free(a); free(v); free(e);
  if (!M) throw new Error(loi || 'không nạp được mô hình');
};
const nghe = (pcm) => {
  const l = put(new TextEncoder().encode('vi\0')), e = put(new Uint8Array(512)), f = x.tinyasr_file_new(M, l[0], 4, e[0], 512), loi = str(e[0]);
  free(l); free(e); if (!f) throw new Error(loi || 'không bắt đầu được');
  const p = x.tinyasr_alloc(pcm.length * 4), out = [];
  const lay = () => { for (let r; (r = x.tinyasr_file_next(f));) out.push(...JSON.parse(str(r))); };
  try {
    new Float32Array(x.memory.buffer, p, pcm.length).set(pcm);
    x.tinyasr_file_push(f, p, pcm.length); lay(); x.tinyasr_file_finish(f); lay();
  } finally { x.tinyasr_dealloc(p, pcm.length * 4); x.tinyasr_file_free(f); }
  return out;
};
onmessage = (ev) => {
  const m = ev.data;
  try { postMessage({ id: m.id, kq: m.viec === 'nap' ? (load(m), true) : nghe(m.pcm) }); } catch (err) { postMessage({ id: m.id, loi: String((err && err.message) || err) }); }
};
