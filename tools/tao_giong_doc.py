"""Thu giọng đọc cho Học cùng Mít bằng VieNeu-TTS v3 Turbo (Apache 2.0, https://github.com/pnnbao97/VieNeu-TTS).
Cách chạy:  pip install vieneu ; node tools/xuat-cau-doc.js > tools/cau-doc.json ; python tools/tao_giong_doc.py tools/cau-doc.json 3
Tham số thứ hai: chỉ thu các câu có mức ưu tiên <= số này. Câu đã có tệp thì bỏ qua, nên chạy lại bao nhiêu lần cũng được."""
import json, os, re, subprocess, sys, tempfile, time
from vieneu import Vieneu

VOICE = "Quỳnh Anh"  # giọng nữ miền Bắc, phong cách đọc truyện
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "audio", "v")

DV = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"]
def _doc2(r, after_h):
    if r == 0: return ""
    if r < 10: return ("linh " if after_h else "") + DV[r]
    c, d = divmod(r, 10); s = "mười" if c == 1 else DV[c] + " mươi"
    if d == 0: return s
    if d == 1 and c > 1: return s + " mốt"
    if d == 5: return s + " lăm"
    return s + " " + DV[d]
def doc_so(n):
    """Đọc số tự nhiên (đến hàng trăm triệu) như sách Toán 4: 2 000 050 -> hai triệu không trăm năm mươi."""
    if n == 0: return "không"
    parts, first = [], True
    for gv, u in ((n // 10**6, "triệu"), (n // 1000 % 1000, "nghìn"), (n % 1000, "")):
        if gv == 0: continue
        h, r = divmod(gv, 100)
        w = _doc2(r, False) if (first and h == 0) else (DV[h] + " trăm " + _doc2(r, True)).strip()
        parts.append(w + (" " + u if u else "")); first = False
    return " ".join(parts)

def doc_tp(m):
    """Số thập phân lớp 5: 3,25 -> ba phẩy hai mươi lăm; 0,05 -> không phẩy không năm."""
    a, b = m.group(1), m.group(2)
    z = len(b) - len(b.lstrip("0")); r = b.lstrip("0")
    sau = " ".join(["không"] * z + ([doc_so(int(r))] if r else []))
    return doc_so(int(a)) + " phẩy " + sau

def doc(t):
    x = t.strip()   # mảnh ghép là một số: đọc thành chữ (7, 1 000, 1/3, 3,25); dấu ":" đứng riêng là phép chia
    if re.fullmatch(r"0\d\d", x): return ("không trăm " + _doc2(int(x), True)).strip()   # lớp sau của số lớn: 050, 005
    if re.fullmatch(r"\d{1,3}( \d{3})+|\d+", x): return doc_so(int(x.replace(" ", "")))
    if re.fullmatch(r"\d+/\d+", x): a, b = x.split("/"); return doc_so(int(a)) + " phần " + doc_so(int(b))
    if re.fullmatch(r"\d+,\d+", x): return doc_tp(re.match(r"(\d+),(\d+)", x))
    if x == ":": return "chia"
    t = re.sub(r"^\)?\s*:\s*(?=\(|$)", "chia ", t)
    # đơn vị đo đứng ngay sau số (mảnh ghép bắt đầu bằng đơn vị, hoặc "5 cm", "? l")
    for u, w in (("°C", "độ C"), ("km", "ki-lô-mét"), ("ml", "mi-li-lít"), ("dm", "đề-xi-mét"), ("cm", "xăng-ti-mét"), ("mm", "mi-li-mét"), ("kg", "ki-lô-gam"), ("m", "mét"), ("l", "lít"), ("g", "gam")):
        t = re.sub(r"(^|(?<=\d)\s?|(?<=\?)\s)" + u + r"(?!\w)", lambda m: m.group(1) + w, t)
    t = t.replace(" · ", ", ").replace("·", ",")
    t = re.sub(r"(\d) (?=\d{3}\b)", r"\1", t); t = re.sub(r"(\d) (?=\d{3}\b)", r"\1", t)   # 36 515 -> 36515
    t = re.sub(r"(\d+),(\d+)", doc_tp, t)                     # số thập phân (dấu phẩy liền số)
    t = re.sub(r"\b(\d+)/(\d+)\b", r"\1 phần \2", t)          # phân số: 3/5 -> 3 phần 5
    t = re.sub(r"(?:^|(?<=[\d?]) )ha\b", " héc-ta", t)
    t = re.sub(r"\d{4,}", lambda m: doc_so(int(m.group())), t)   # số lớn đọc thành chữ cho đúng cách đọc ở trường
    for a, b in (("km²", " ki-lô-mét vuông"), ("dm²", " đề-xi-mét vuông"), ("cm²", " xăng-ti-mét vuông"), ("mm²", " mi-li-mét vuông"), ("m²", " mét vuông"), ("°", " độ")): t = t.replace(a, b)
    t = re.sub(r"\b1/(\d)", r"một phần \1", t)          # phân số lớp 3: 1/3 đọc là "một phần ba"
    t = re.sub(r"([\d)])\s*:\s*(?=[\d(?])", r"\1 chia ", t).replace("chia ?", "chia mấy").replace("×", " nhân ").replace("°C", " độ C")
    t = re.sub(r"=\s*\?", " bằng mấy?", t).replace("=", " bằng ").replace(">", " lớn hơn ").replace("<", " bé hơn ")
    t = t.replace("☐", " chỗ trống ").replace("…", ", ").replace("−", " trừ ").replace("+", " cộng ")
    t = re.sub(r"\(([^)]*)\)", r", \1,", t)
    t = t.replace("(", " ").replace(")", " ")          # ngoặc lẻ trong mảnh ghép          # ngoặc đơn: đọc như chèn ý
    t = t.replace("“", "").replace("”", "").replace("\"", "")
    t = re.sub(r"\s*/\s*", " hoặc ", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t

def main():
    items = json.load(open(sys.argv[1], encoding="utf-8"))
    maxp = int(sys.argv[2]) if len(sys.argv) > 2 else 3
    os.makedirs(ROOT, exist_ok=True)
    todo = [x for x in items if x["p"] <= maxp and not os.path.exists(os.path.join(ROOT, x["h"] + ".mp3"))]
    print(f"Cần thu {len(todo)} câu", flush=True)
    tts = Vieneu()
    t0 = time.time()
    for i, x in enumerate(todo):
        try:
            audio = tts.infer(doc(x["t"]), voice=VOICE)
            with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f: wav = f.name
            tts.save(audio, wav)
            out = os.path.join(ROOT, x["h"] + ".mp3")
            # cắt khoảng lặng đầu/cuối, mono 24 kHz, 40 kb/s: đủ rõ cho giọng nói, mỗi giây khoảng 5 KB
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af",
                            "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur=0.15",
                            "-ac", "1", "-ar", "24000", "-b:a", "40k", out], check=True)
            os.remove(wav)
        except Exception as e:
            print("LỖI", x["h"], x["t"][:60], e, flush=True)
        if i % 20 == 0 or i == len(todo) - 1:
            write_index()
            print(f"{i + 1}/{len(todo)}  {time.time() - t0:.0f}s", flush=True)

def write_index():
    # gộp với danh sách cũ: bản tải về có thể không kèm tệp mp3 (sparse checkout), không được làm mất câu đã thu
    p = os.path.join(ROOT, "index.json")
    cu = json.load(open(p)) if os.path.exists(p) else []
    hs = sorted(set(cu) | {f[:-4] for f in os.listdir(ROOT) if f.endswith(".mp3")})
    t = f"{p}.{os.getpid()}"; json.dump(hs, open(t, "w"), separators=(",", ":")); os.replace(t, p)   # ghi rồi đổi tên, để chạy song song không đọc phải tệp dở

if __name__ == "__main__":
    main()
