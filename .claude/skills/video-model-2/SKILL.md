---
name: video-model-2
description: Membuat video edukasi Crustea "Model 2 – Hitung Bareng" (9:16, ±60–100 dtk) untuk Reels/TikTok petambak, meniru gaya video referensi PLTS rumah 1.300 VA - satu dunia isometrik dengan kamera mengalir tanpa cut, kartu kaca gelap berisi angka yang terisi bertahap, dan naskah hook-pertanyaan → hitung langkah demi langkah → rekap → umpan komentar → CTA → loop. Pakai saat diminta membuat naskah, storyboard, atau render "video model 2", "model hitung bareng", "gaya kalkulasi", atau video yang menjawab "butuh berapa ...?" untuk tambak/kolam. Juga pakai untuk membongkar video referensi baru (durasi, tempo, gerak kamera, contact sheet).
---

# Video Model 2 — "Hitung Bareng"

Format video yang menjawab satu pertanyaan angka ("Kolam 1.000 m² butuh berapa kincir?") dengan menghitung bersama penonton sampai ketemu jawabannya.
Sumber gaya: video referensi PLTS "Rumah 1.300 VA butuh berapa panel surya?" (98,97 dtk, milik akun lain).
Contact sheet dan transkripnya hanya disimpan lokal (`referensi/` di folder skill ini dan `referensi/video-model-2/` di root). Keduanya sengaja di-.gitignore karena repo ini publik dan bahannya milik pihak lain. Kalau tidak ada, buat ulang dengan `scripts/bongkar.py` dari video referensi yang diunggah pengguna.

## Aturan proyek yang tetap berlaku
- Fakta dan angka **wajib dari SOP Teknologi Crustea**. Kalau angka tidak ada di SOP, tandai "[pengetahuan umum – perlu dicek]" dan tanyakan ke pengguna. Jangan mengarang rumus.
- Penonton: petambak umur 20–60. Bahasa santai: *aku / kamu / kita*. Kalimat pendek. Angka diucapkan lengkap.
- Warna merek: #05546A (utama), #658D64, #ACCA37, putih.
- Gambar milik pengguna (maskot, ikan, udang, Brush Aerator, logo) dipakai apa adanya. Yang boleh hanya menghapus latar.
- Jangan render sebelum storyboard disetujui. Tunjukkan naskah dulu, lalu storyboard, lalu render.
- Jangan hapus file. Jangan buka `.env`.

## 1. Pola naskah (urutan tetap)
| # | Bagian | Waktu (untuk ±95 dtk) | Isi | Contoh dari referensi |
|---|---|---|---|---|
| 1 | Hook | 0–4 dtk | Pertanyaan spesifik + angka | "Rumah 1.300 VA, butuh berapa panel surya?" |
| 2 | Bingung | 4–7 | 2–3 pertanyaan susulan cepat | "2 panel cukup? Baterai berapa? Inverter berapa watt?" |
| 3 | Janji | 7–9 | Hentikan dan ajak | "Jangan beli dulu, kita hitung bareng." |
| 4 | Luruskan | 9–16 | Satu salah kaprah + apa yang sebenarnya dihitung | "1.300 VA itu batas daya, bukan pemakaian. Yang kita butuh: kWh sehari." |
| 5 | Langkah 1–4 | 16–72 | Tiap langkah: input → rumus → hasil. Hasil dibawa ke langkah berikutnya | pemakaian → panel → baterai → inverter |
| 6 | Rekap | 72–80 | "Jadi, …" semua angka akhir dalam satu layar | 4 kotak angka |
| 7 | Umpan komentar | 80–88 | Pengecualian + tawaran menghitungkan | "Tapi tiap rumah beda… tulis di komentar… nanti aku bantu hitungkan." |
| 8 | CTA | 88–94 | Simpan · like · kirim ke orang yang tepat | "Simpan, like, dan kirim ke yang mau pasang PLTS." |
| 9 | Loop | 94–99 | Tanpa suara, kembali ke judul + logo | — |

Kata transisi yang memicu gerak kamera: **Pertama, Contoh, Sekarang, Dan, Cukup, Karena, Jadi, Tapi**.
Versi pendek (±60 dtk): pakai 2–3 langkah saja, tetap dengan semua bagian lain.

Contoh tema Crustea (angka harus dari SOP):
- "Kolam 1.000 m² butuh berapa Brush Aerator?"
- "Berapa listrik kincir sebulan?" (550–610 W, Smart Energy kWh)
- "Kolam nila padat tebar berapa ekor?" (SOP hanya punya data nila)
- "Butuh berapa EBII untuk 4 kolam?"

## 2. Tempo narasi
- Rata-rata **±2,1 kata/detik (±126 kata/menit)**. Untuk 95 dtk ≈ 190–200 kata.
- Hook dan pertanyaan susulan cepat (3,3–3,4 kata/dtk). Kalimat penuh angka pelan (1,4–1,8 kata/dtk).
- Jeda pendek 0,25–0,8 dtk. Tidak ada diam panjang. Narasi mengisi sampai ±5 dtk sebelum akhir.
- Satu kalimat = satu baris kartu baru (±2–4 dtk sekali).

## 3. Kamera dan perpindahan shot
- **Tanpa hard cut.** Satu dunia (kolam/tambak) dengan kamera yang meluncur antar-objek.
- Gerak kamera ±0,3–1,7 dtk, easing in-out, mulai ±0,15 dtk sebelum kata transisi.
- Di referensi ada 11 gerakan dalam 99 dtk, yaitu satu per bagian/langkah. Di antara gerakan, kamera diam dan **kartu yang berubah**.
- Rekap: zoom out ke seluruh dunia. Akhir: kembali ke komposisi pembuka supaya video ber-loop mulus.
- Implementasi SVG 2D: gambar seluruh dunia di satu grup `<g id="dunia">`, lalu kamera = `transform="translate(..) scale(..)"` yang diinterpolasi antar keyframe `{t, x, y, zoom}`. Paralaks ringan untuk langit/pohon.

## 4. Gaya visual
- **Isometrik lembut** (tiruan 3D clay/low-poly dengan bayangan halus), digambar 2D di SVG: tambak dan pematang di atas balok tanah melayang, langit pastel, air tosca, rumput hijau.
- **Kartu kaca gelap**: charcoal #1F2A2E opacity ±0,85, sudut membulat 18 px, padding 28 px, lebar ±80 % layar. Posisi kiri-atas atau tengah, dalam zona aman (atas 220, bawah 380, kanan 140).
  - Judul kartu putih kecil (Poppins 600).
  - Angka penting besar dalam **#ACCA37** (pengganti emas di referensi), Poppins 700.
  - Rincian kecil monospace abu-abu ("rugi: panas · kabel").
  - Baris muncul satu per satu (fade + geser 12 px, 0,25 dtk). Angka akhir dihitung naik (count-up 0,6 dtk). Ada bar/progress yang terisi.
- **Label tetap kiri-atas** sepanjang video (monospace kecil, mis. "KOLAM 1.000 m²") + logo Crustea kecil di kanan.
- **Tanpa subtitle kata per kata.** Teks di layar hanya angka dan kata kunci.
- Aksen: gelembung "?" kuning saat hook, kalkulator saat "kita hitung bareng", garis bercahya yang menghubungkan objek (mis. panel → kincir), grafik kecil (lonjakan arus start), komentar palsu yang diketik, ikon Simpan · Like · Kirim saat CTA.
- Hook: judul besar putih + angka berwarna aksen, di atas vinyet gelap radial.
- Maskot Crustea boleh muncul sebagai narator kecil (PiP kiri-bawah) hanya kalau pengguna mau. Referensi tidak memakai karakter.

## 5. Audio
- Suara pengguna sendiri. Musik latar orisinal (sintesis numpy) ±13 dB di bawah suara saat bicara.
- SFX halus: pop saat baris kartu muncul, tick saat count-up, whoosh lembut saat kamera bergerak, ding saat hasil akhir.
- Mix akhir: loudnorm 2-pass −14 LUFS, TP −1,5, AAC 192k.

## 6. Alur kerja
1. Konfirmasi tema dan angka dari SOP. Tulis naskah dengan pola di atas, beri estimasi detik per bagian (2,1 kata/dtk). Simpan ke `naskah/`.
2. Storyboard: satu frame per bagian + daftar keyframe kamera + isi tiap kartu. Simpan ke `hasil/storyboard/<judul>/`. Tunggu persetujuan.
3. Setelah rekaman suara datang, jalankan `scripts/bongkar.py <rekaman>` untuk transkrip berstempel waktu kata. Taruh gerak kamera dan baris kartu pada kata pemicunya.
4. Render: Node + Playwright → SVG per frame → ffmpeg (30 fps, libx264 crf 18, yuv420p). Lalu mix audio.
5. Cek contact sheet hasil render sebelum dikirim.

## 7. Membongkar video referensi baru
`python3 -I scripts/bongkar.py <video> <folder-keluaran>` menghasilkan:
- metadata (durasi, resolusi, fps)
- hard cut (ffmpeg scene > 0,18) dan gerak kamera (selisih frame rata-rata > 4 selama ≥ 0,3 dtk)
- transkrip per kata (faster-whisper `small`, bahasa id) dan kata/detik per kalimat. Butuh akses huggingface.co (environment "Video Tiktok") dan `HF_HUB_DISABLE_XET=1`.
- contact sheet frame tiap 2 dtk

## Checklist sebelum kirim
- [ ] Hook menyebut angka spesifik dalam 4 dtk pertama
- [ ] Setiap angka ada sumbernya di SOP (atau ditandai)
- [ ] Hasil tiap langkah dipakai lagi di langkah berikutnya
- [ ] Tidak ada hard cut; gerak kamera jatuh di kata transisi
- [ ] Rekap menampilkan semua angka akhir sekaligus
- [ ] Ada umpan komentar + CTA simpan/like/kirim
- [ ] Frame terakhir = komposisi pembuka (loop)
- [ ] −14 LUFS, teks di dalam zona aman
