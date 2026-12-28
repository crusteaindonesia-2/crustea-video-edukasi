# Video: Kenapa Tambakmu Perlu Panel Surya Crustea?

- File: `kenapa-perlu-panel-surya.mp4` (1080×1920, 30 fps, 105 dtk, H.264 + AAC 192k). Pratinjau: `kontak.png` (1 frame tiap 4 dtk).
- Dunia, kamera, dan kartu dari storyboard yang disetujui (`hasil/storyboard/panel-surya-kenapa-perlu/`).
- Waktu gerak kamera dan baris kartu mengikuti transkrip VO (`audio/panel-surya-kenapa-perlu/transkrip.json`).
- Audio: VO pengguna + musik latar orisinal (sintesis numpy, ±13 dB di bawah suara) + SFX (pop, tick, ding, whoosh, getar HP). Loudness akhir −14,6 LUFS, puncak −1,3 dBFS.

## Buat ulang
1. `node hasil/video/panel-surya-kenapa-perlu/sumber/video.js hasil/video/panel-surya-kenapa-perlu` → `video-tanpa-suara.mp4` + `sfx.json`
2. `python3 -I hasil/video/panel-surya-kenapa-perlu/sumber/audio.py audio/panel-surya-kenapa-perlu/vo.wav hasil/video/panel-surya-kenapa-perlu/sfx.json audio/panel-surya-kenapa-perlu/mix.wav 105`
3. Gabung dengan ffmpeg: filter di `sumber/audio-filter.txt`, lalu loudnorm 2-pass (I −14, TP −1,5).

## Masih contoh
Angka di Alasan 4 (550 Wp, 4,5 jam, 80%, Rp1.445) dan baterai masih menunggu jawaban tim. Kalau berubah, rekam ulang bagian itu dan render ulang.
