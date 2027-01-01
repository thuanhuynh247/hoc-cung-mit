"""Thu giọng Anh-Anh cho môn Tiếng Anh bằng Kokoro-82M (Apache 2.0, https://github.com/thewh1teagle/kokoro-onnx), giọng bf_emma.
Cách chạy: pip install kokoro-onnx ; tải kokoro-v1.0.onnx và voices-v1.0.bin (bản phát hành model-files-v1.0 của kokoro-onnx) vào thư mục KOKORO
node tools/xuat-cau-anh.js > tools/cau-anh.json ; KOKORO=/duong/dan python tools/tao_giong_anh.py tools/cau-anh.json
Câu đã có tệp thì bỏ qua."""
import json, os, subprocess, sys, tempfile, time
import soundfile as sf
from kokoro_onnx import Kokoro

VOICE = "bf_emma"   # giọng nữ Anh-Anh
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "audio", "en")
KD = os.environ.get("KOKORO", ".")

def main():
    items = json.load(open(sys.argv[1], encoding="utf-8"))
    os.makedirs(ROOT, exist_ok=True)
    todo = [x for x in items if not os.path.exists(os.path.join(ROOT, x["h"] + ".mp3"))]
    print(f"Cần thu {len(todo)} câu", flush=True)
    k = Kokoro(os.path.join(KD, "kokoro-v1.0.onnx"), os.path.join(KD, "voices-v1.0.bin"))
    t0 = time.time()
    for i, x in enumerate(todo):
        try:
            s, sr = k.create(x["t"].replace("___", "..."), voice=VOICE, speed=0.9, lang="en-gb")
            with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f: wav = f.name
            sf.write(wav, s, sr)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af",
                            "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur=0.15",
                            "-ac", "1", "-ar", "24000", "-b:a", "40k", os.path.join(ROOT, x["h"] + ".mp3")], check=True)
            os.remove(wav)
        except Exception as e:
            print("LỖI", x["h"], x["t"][:60], e, flush=True)
        if i % 50 == 0 or i == len(todo) - 1:
            p = os.path.join(ROOT, "index.json")   # gộp với danh sách cũ, vì bản tải về có thể không kèm tệp mp3
            cu = json.load(open(p)) if os.path.exists(p) else []
            hs = sorted(set(cu) | {f[:-4] for f in os.listdir(ROOT) if f.endswith(".mp3")})
            t = f"{p}.{os.getpid()}"; json.dump(hs, open(t, "w"), separators=(",", ":")); os.replace(t, p)   # ghi rồi đổi tên, để chạy song song không đọc phải tệp dở
            print(f"{i + 1}/{len(todo)}  {time.time() - t0:.0f}s", flush=True)

if __name__ == "__main__":
    main()
