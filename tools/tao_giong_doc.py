"""Thu giọng đọc cho Học cùng Mít bằng VieNeu-TTS v3 Turbo (Apache 2.0, https://github.com/pnnbao97/VieNeu-TTS).
Cách chạy:  pip install vieneu ; node tools/xuat-cau-doc.js > tools/cau-doc.json ; python tools/tao_giong_doc.py tools/cau-doc.json 3
Tham số thứ hai: chỉ thu các câu có mức ưu tiên <= số này. Câu đã có tệp thì bỏ qua, nên chạy lại bao nhiêu lần cũng được."""
import json, os, re, subprocess, sys, tempfile, time
from vieneu import Vieneu

VOICE = "Quỳnh Anh"  # giọng nữ miền Bắc, phong cách đọc truyện
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "audio", "v")

def doc(t):
    t = re.sub(r"\b1/(\d)", r"một phần \1", t)          # phân số lớp 3: 1/3 đọc là "một phần ba"
    t = re.sub(r"([\d)])\s*:\s*(?=[\d(?])", r"\1 chia ", t).replace("chia ?", "chia mấy").replace("×", " nhân ").replace("°C", " độ C")
    t = re.sub(r"=\s*\?", " bằng mấy?", t).replace("=", " bằng ").replace(">", " lớn hơn ").replace("<", " bé hơn ")
    t = t.replace("☐", " chỗ trống ").replace("…", ", ").replace("−", " trừ ").replace("+", " cộng ")
    t = re.sub(r"\(([^)]*)\)", r", \1,", t)          # ngoặc đơn: đọc như chèn ý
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
    hs = sorted(f[:-4] for f in os.listdir(ROOT) if f.endswith(".mp3"))
    json.dump(hs, open(os.path.join(ROOT, "index.json"), "w"), separators=(",", ":"))

if __name__ == "__main__":
    main()
