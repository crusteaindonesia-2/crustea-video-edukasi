#!/usr/bin/env python3
"""Bongkar video referensi / rekaman suara.

Pemakaian:  python3 -I bongkar.py <video-atau-audio> <folder-keluaran> [--tanpa-transkrip]

Menghasilkan di folder keluaran:
  info.json        durasi, resolusi, fps, hard cut, gerak kamera, tempo narasi
  transkrip.json   kalimat + kata berstempel waktu (faster-whisper small, id)
  transkrip.txt    versi mudah dibaca
  contact-sheet-N.png  frame tiap 2 detik (khusus video)
Butuh: ffmpeg, numpy, Pillow, faster-whisper (pip). Model diunduh dari huggingface.co;
set HF_HUB_DISABLE_XET=1 (otomatis di skrip ini).
"""
import json, os, subprocess, sys, wave, glob
import numpy as np

os.environ.setdefault("HF_HUB_DISABLE_XET", "1")


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def probe(src):
    r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,width,height,r_frame_rate",
             "-of", "json", src])
    j = json.loads(r.stdout)
    info = {"durasi": round(float(j["format"]["duration"]), 2)}
    for s in j.get("streams", []):
        if s.get("codec_type") == "video":
            a, b = s["r_frame_rate"].split("/")
            info.update(lebar=s["width"], tinggi=s["height"], fps=round(int(a) / int(b), 2))
    return info


def hard_cut(src):
    r = run(["ffmpeg", "-hide_banner", "-nostats", "-i", src, "-vf", "select='gt(scene,0.18)',showinfo",
             "-an", "-f", "null", "-"])
    out = []
    for line in r.stderr.splitlines():
        if "pts_time:" in line:
            out.append(round(float(line.split("pts_time:")[1].split()[0]), 2))
    return out


def gerak_kamera(src, tmp):
    raw = os.path.join(tmp, "raw.gray")
    run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", src, "-vf",
         "fps=10,scale=90:160,format=gray", "-f", "rawvideo", raw])
    a = np.fromfile(raw, dtype=np.uint8).reshape(-1, 160, 90).astype(float)
    os.remove(raw)
    d = np.abs(np.diff(a, axis=0)).mean(axis=(1, 2))
    runs, s = [], None
    for i, g in enumerate(d > 4.0):
        if g and s is None:
            s = i
        if (not g or i == len(d) - 1) and s is not None:
            if i - s >= 3:
                runs.append({"mulai": round((s + 1) / 10, 1), "selesai": round((i + 1) / 10, 1)})
            s = None
    return runs


def transkrip(src, tmp):
    from faster_whisper import WhisperModel
    wav = os.path.join(tmp, "audio16k.wav")
    run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", src, "-vn", "-ac", "1", "-ar", "16000", wav])
    w = wave.open(wav)
    x = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").astype(np.float32) / 32768
    m = WhisperModel("small", device="cpu", compute_type="int8")
    segs, _ = m.transcribe(x, language="id", word_timestamps=True, beam_size=5, vad_filter=True)
    out = [{"a": round(s.start, 2), "b": round(s.end, 2), "t": s.text.strip(),
            "w": [(round(k.start, 2), round(k.end, 2), k.word.strip()) for k in s.words]} for s in segs]
    os.remove(wav)
    return out


def tempo(T):
    W = [w for s in T for w in s["w"]]
    if not W:
        return {}
    dur = W[-1][1] - W[0][0]
    jeda = [round(W[i + 1][0] - W[i][1], 2) for i in range(len(W) - 1) if W[i + 1][0] - W[i][1] > 0.25]
    return {"kata": len(W), "narasi_mulai": W[0][0], "narasi_selesai": W[-1][1],
            "kata_per_detik": round(len(W) / dur, 2), "kata_per_menit": round(len(W) / dur * 60),
            "jumlah_jeda_>0.25": len(jeda), "jeda_terpanjang": max(jeda) if jeda else 0,
            "per_kalimat": [{"a": s["a"], "b": s["b"], "kps": round(len(s["w"]) / max(s["b"] - s["a"], 0.1), 2),
                             "t": s["t"]} for s in T]}


def contact_sheet(src, outdir, tmp):
    from PIL import Image, ImageDraw, ImageFont
    fd = os.path.join(tmp, "frames")
    os.makedirs(fd, exist_ok=True)
    run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", src, "-vf", "fps=1/2,scale=240:-2",
         os.path.join(fd, "%03d.png")])
    fs = sorted(glob.glob(os.path.join(fd, "*.png")))
    if not fs:
        return
    W, H = Image.open(fs[0]).size
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 20)
    except OSError:
        font = ImageFont.load_default()
    cols, per = 10, 30
    for n, k in enumerate(range(0, len(fs), per), 1):
        sub = fs[k:k + per]
        r = (len(sub) + cols - 1) // cols
        g = Image.new("RGB", (cols * W, r * (H + 28)), "white")
        d = ImageDraw.Draw(g)
        for i, f in enumerate(sub):
            x, y = (i % cols) * W, (i // cols) * (H + 28)
            g.paste(Image.open(f), (x, y + 28))
            t = (k + i) * 2
            d.text((x + 6, y + 3), f"{t // 60}:{t % 60:02d}", fill="black", font=font)
        g.save(os.path.join(outdir, f"contact-sheet-{n}.png"))
    for f in fs:
        os.remove(f)
    os.rmdir(fd)


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    src, outdir = sys.argv[1], sys.argv[2]
    os.makedirs(outdir, exist_ok=True)
    tmp = os.path.join(outdir, ".tmp")
    os.makedirs(tmp, exist_ok=True)
    info = probe(src)
    if "fps" in info:
        info["hard_cut"] = hard_cut(src)
        info["gerak_kamera"] = gerak_kamera(src, tmp)
        contact_sheet(src, outdir, tmp)
    if "--tanpa-transkrip" not in sys.argv:
        T = transkrip(src, tmp)
        json.dump(T, open(os.path.join(outdir, "transkrip.json"), "w"), ensure_ascii=False)
        with open(os.path.join(outdir, "transkrip.txt"), "w") as f:
            f.writelines(f"[{s['a']:6.2f}-{s['b']:6.2f}] {s['t']}\n" for s in T)
        info["tempo"] = tempo(T)
    os.rmdir(tmp)
    json.dump(info, open(os.path.join(outdir, "info.json"), "w"), ensure_ascii=False, indent=1)
    print(json.dumps({k: v for k, v in info.items() if k != "tempo"}, ensure_ascii=False))
    if "tempo" in info:
        print({k: v for k, v in info["tempo"].items() if k != "per_kalimat"})


if __name__ == "__main__":
    main()
