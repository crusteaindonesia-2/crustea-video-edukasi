"""Audio video panel surya: VO pengguna + musik latar orisinal (sintesis numpy) + SFX halus.

Pemakaian: python3 -I audio.py <vo.wav> <sfx.json> <keluaran.wav> [durasi]
Musik ±13 dB di bawah suara. Loudnorm −14 LUFS dikerjakan terpisah dengan ffmpeg.
"""
import json, subprocess, sys
import numpy as np

SR = 48000


def baca(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


def rms(x):
    return float(np.sqrt(np.mean(x ** 2)) + 1e-12)


def nada(f, dur, amp=1.0):
    t = np.arange(int(dur * SR)) / SR
    return amp * np.sin(2 * np.pi * f * t)


def musik(dur):
    n = int(dur * SR)
    out = np.zeros(n)
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    # Am – F – C – G, 4 dtk per akor
    akor = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
    bar = 4.0
    t_all = np.arange(n) / SR
    for i in range(int(np.ceil(dur / bar))):
        a0 = int(i * bar * SR)
        seg = int((bar + 1.0) * SR)
        t = np.arange(seg) / SR
        env = np.minimum(1, t / 0.8) * np.exp(-np.maximum(0, t - bar) * 4)
        pad = sum(np.sin(2 * np.pi * hz(m) * t) + 0.3 * np.sin(2 * np.pi * hz(m) * 2.003 * t) for m in akor[i % 4])
        pad += 0.6 * np.sin(2 * np.pi * hz(akor[i % 4][0] - 12) * t)
        pad *= env * 0.18
        b = min(n, a0 + seg)
        out[a0:b] += pad[:b - a0]
        # petikan lembut tiap 0,625 dtk (96 bpm)
        for j in range(int(bar / 0.625)):
            p0 = a0 + int(j * 0.625 * SR)
            m = akor[i % 4][j % 3] + 12
            L = int(0.6 * SR)
            tt = np.arange(L) / SR
            pl = (np.sin(2 * np.pi * hz(m) * tt) + 0.25 * np.sin(2 * np.pi * hz(m) * 3 * tt)) * np.exp(-tt * 7) * 0.22
            e = min(n, p0 + L)
            if p0 < n:
                out[p0:e] += pl[:e - p0]
    out *= 1 + 0.08 * np.sin(2 * np.pi * 0.2 * t_all)
    # potong frekuensi tinggi sedikit (rata-rata bergerak)
    k = np.ones(6) / 6
    out = np.convolve(out, k, mode='same')
    fade = np.minimum(1, t_all / 1.5) * np.minimum(1, (dur - t_all) / 3.0)
    return out * np.clip(fade, 0, 1)


def sfx_pop(): t = np.arange(int(0.08 * SR)) / SR; f = 900 - 3000 * t; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 45)
def sfx_tick(): t = np.arange(int(0.02 * SR)) / SR; return np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 300)
def sfx_ding(): t = np.arange(int(0.9 * SR)) / SR; return (np.sin(2 * np.pi * 1318.5 * t) + 0.6 * np.sin(2 * np.pi * 1975.5 * t)) * np.exp(-t * 5) * 0.6


def sfx_whoosh():
    L = int(0.7 * SR)
    rng = np.random.default_rng(3)
    x = rng.standard_normal(L)
    for w in (12, 12, 12):
        x = np.convolve(x, np.ones(w) / w, mode='same')
    t = np.arange(L) / L
    return x * np.sin(np.pi * t) ** 2 * 3.0


def sfx_buzz():
    t = np.arange(int(0.7 * SR)) / SR
    return np.sign(np.sin(2 * np.pi * 150 * t)) * 0.3 * (np.sin(2 * np.pi * 7 * t) > 0) * np.minimum(1, (0.7 - t) * 20)


def taruh(buf, x, at, g):
    a = int(at * SR)
    b = min(len(buf), a + len(x))
    if a < len(buf):
        buf[a:b] += x[:b - a] * g


def main():
    vo_p, sfx_p, out_p = sys.argv[1:4]
    dur = float(sys.argv[4]) if len(sys.argv) > 4 else 105.0
    n = int(dur * SR)
    vo = baca(vo_p)
    vo = np.pad(vo, (0, max(0, n - len(vo))))[:n]
    aktif = vo[np.abs(vo) > 0.02]
    v_rms = rms(aktif) if len(aktif) else rms(vo)

    m = musik(dur)
    m *= (v_rms * 10 ** (-13 / 20)) / rms(m[: int(100 * SR)])
    # setelah VO selesai (loop), musik naik sedikit
    t = np.arange(n) / SR
    m *= 1 + 0.6 * np.clip((t - 100.3) / 0.8, 0, 1)

    ev = json.load(open(sfx_p))
    fx = np.zeros(n)
    lv = lambda db: v_rms * 10 ** (db / 20) / 0.3
    for at in ev['pop']: taruh(fx, sfx_pop(), at, lv(-16))
    for at in ev['tick']: taruh(fx, sfx_tick(), at, lv(-22))
    for at in ev['ding']: taruh(fx, sfx_ding(), at, lv(-15))
    for at in ev['whoosh']: taruh(fx, sfx_whoosh(), at - 0.1, lv(-19))
    for at in ev['buzz']: taruh(fx, sfx_buzz(), at, lv(-18))

    mixv = vo + m + fx
    pk = np.max(np.abs(mixv))
    if pk > 0.95:
        mixv *= 0.95 / pk
    pcm = (mixv * 32767).astype(np.int16)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', out_p],
                   input=pcm.tobytes(), check=True)
    print('ok', out_p, f'{dur:.1f} dtk')


if __name__ == '__main__':
    main()
