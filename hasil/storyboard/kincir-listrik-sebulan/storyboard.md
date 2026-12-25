# Storyboard: 4 Kincir di Tambak, Listriknya Habis Berapa Sebulan?

Video Model 2 "Hitung Bareng" · 9:16 (1080×1920) · ±97 detik · naskah: [`naskah/kincir-listrik-sebulan.md`](../../../naskah/kincir-listrik-sebulan.md)

![Storyboard](storyboard.png)

Status: **draf, menunggu persetujuan**. Belum dirender.

## Dunia dan aturan tetap

- **Satu dunia isometrik:** balok tanah melayang dengan satu kolam, 4 Brush Aerator (2×2), jalan pematang, gubuk (meteran PLN, kalender, jam), tiang listrik dengan kotak Smart Energy, kabel ke tiap kincir, panel surya dengan monitor EBII di pematang kiri, probe EBII di kolam, dan beberapa pohon.
- **Karakter resmi proyek:** Brush Aerator = gambar model kolam milik pengguna (`assets/brush-aerator-kolam.png` lewat `karakter/brush-aerator.js`), Smart Energy (`karakter/smart-energy.js`), panel surya + monitor EBII (`karakter/panel-surya.js`), probe EBII (`karakter/ebii-system.js`), logo resmi (`assets/crustea-logo.png`). Semua dipakai apa adanya, berdiri tegak menghadap kamera di dalam dunia isometrik.
- **Tanpa hard cut.** Kamera meluncur 0,6–1,2 dtk (easing in-out), mulai ±0,15 dtk sebelum kata pemicu. Di antara gerakan kamera diam, dan hanya kartu yang berubah.
- **Label tetap** kiri atas: `TAMBAK · 4 KINCIR`. Logo Crustea di kanan atas.
- **Kartu kaca gelap** di atas (y 300 ke bawah): baris muncul satu per satu (fade + geser 12 px), angka hasil dihitung naik 0,6 dtk, garis lime di atas hasil.
- **Zona aman:** atas 220, bawah 380, kanan 140 px.

## Keyframe kamera

Waktu diperkirakan dari naskah (2,1 kata/dtk). Setelah rekaman datang, setiap gerakan dipindah ke kata pemicunya yang sebenarnya.

| Mulai (dtk) | Kata pemicu | Ke | Fokus dunia (x, y, z) | Zoom |
| --- | --- | --- | --- | --- |
| 0 | — | Seluruh tambak | 450, 450, 0 | 0,62 |
| 9 | "Pertama" | Meteran PLN di gubuk | 860, 175, 75 | 1,7 |
| 17 | "Contoh" | Brush Aerator #1 | 285, 320, −8 | 1,8 |
| 27 | "Sekarang" | Jam di gubuk + matahari | 815, 250, 80 | 1,6 |
| 40 | "Dikali 30 hari" | Kalender di gubuk | 790, 250, 62 | 2,0 |
| 50 | "Dan" | Meteran PLN | 860, 175, 75 | 1,7 |
| 62 | "Empat kincir" | Kolam, 4 kincir | 390, 440, −10 | 0,95 |
| 70 | "Jadi" | Seluruh tambak | 450, 450, 0 | 0,62 |
| 78 | "Tapi" | Kotak Smart Energy di tiang | 776, 433, 140 | 1,9 |
| 86 | "Mau tambakmu" | Tambak, agak ke bawah | 450, 450, 0 | 0,7 |
| 97 | (akhir narasi) | Kembali ke komposisi pembuka | 450, 450, 0 | 0,62 |

## Frame per bagian

| # | Waktu (dtk) | Bagian | Isi layar | Aksen dan gerak | SFX |
| --- | --- | --- | --- | --- | --- |
| 1 | 0–4 | Hook | Judul: "**4 Kincir** di Tambak, Listriknya Habis Berapa Sebulan?" di atas vinyet gelap | Judul pop-in per baris, kincir berputar dan memercik | whoosh pembuka |
| 2 | 4–7 | Bingung | Gelembung "?" kuning di atas tiap kincir. Pil: "Ratusan ribu?", "Sejuta?", "Atau lebih?" | Pil muncul satu per satu, pas dengan narasi | pop × 3 |
| 3 | 7–9 | Janji | Kalkulator dengan layar "Rp ?" dan teks "Kita hitung **bareng**" | Kalkulator naik dari bawah | klik tombol |
| 4 | 9–17 | Luruskan | Kartu: "Yang dibayar ke PLN bukan watt" · **kWh = W × jam** · `watt = daya · jam = lama nyala` | Cincin lime di meteran PLN | whoosh kamera, pop |
| 5 | 17–27 | Langkah 1 · daya | Kartu: Daya 1 Brush Aerator · Di SOP 550–610 W · **≈ 0,6 kW** · `dibulatkan 600 W, biar gampang` | Motor kincir #1 menyala lime, garis putus-putus dari kartu ke motor | pop, tick (count-up) |
| 6 | 27–40 | Langkah 2 · jam nyala | Kartu: Pemakaian sehari · Daya 0,6 kW · Nyala 12 jam · bar 12 dari 24 jam (asumsi) · **= 7,2 kWh/hari** | Matahari, cincin di jam, bar terisi | tick, ding |
| 7 | 40–50 | Langkah 3 · sebulan | Kartu: Pemakaian sebulan · Sehari 7,2 kWh · × 30 · **= 216 kWh/bulan** | Cincin di kalender "30" | pop, ding |
| 8 | 50–62 | Langkah 4 · rupiah | Kartu: Biaya sebulan · Energi 216 kWh · Tarif Rp1.445/kWh · `tarif perkiraan – perlu dicek` · **≈ Rp312 rb** | Cincin di meteran, angka meteran berputar ke 0216.0 | tick, ding |
| 9 | 62–70 | Langkah 5 · 4 kincir | Kartu: 4 kincir · Energi 4 × 216 = 864 kWh · **≈ Rp1,25 jt/bulan** | Lencana 1–4 muncul berurutan di atas kincir, semua motor lime | pop × 4, ding |
| 10 | 70–78 | Rekap | Kartu 4 kotak: Daya 0,6 kW · Nyala 12 jam · Energi 216 kWh · Biaya Rp312 rb · "4 kincir ≈ **Rp1,25 jt**/bulan" | Kotak muncul satu per satu | pop × 4 |
| 11 | 78–86 | Smart Energy | Kartu "contoh tampilan": Tegangan 230 V · Arus 2,6 A · Energi hari ini 7,2 kWh. Ponsel: Kincir 1 ON, Kincir 2 OFF, Jadwal 18.00–06.00 | Kabel ke kincir menyala lime, toggle Kincir 2 berpindah | whoosh, klik |
| 12 | 86–93 | Umpan komentar | Kartu: "Mau tambakmu **aku hitungkan** juga?" · Tulis di komentar ↓ · komentar "6 kincir, nyala 16 jam. Sebulan berapa?" | Komentar diketik huruf demi huruf | ketik |
| 13 | 93–97 | CTA | Kartu yang sama + ikon Simpan · Like · Kirim | Ikon pop berurutan | pop × 3 |
| 14 | 97–100 | Loop | Kembali ke judul pembuka | Komposisi sama persis dengan frame 1 | — |

## Catatan

- **Angka Smart Energy di frame 11** hanya contoh tampilan. 230 V mengikuti PLN 230 VAC di SOP, dan 2,6 A ada dalam rentang 2,4–2,8 A di SOP. Jam jadwal 18.00–06.00 hanya contoh.
- **Jam nyala 12 jam dan tarif Rp1.445/kWh** masih asumsi (lihat naskah).
- **Panel surya dan EBII** hanya tampil sebagai bagian dunia tambak. Naskah kincir tidak membahasnya.

## File

- `frame-01.png` … `frame-14.png` — frame ukuran penuh 1080×1920
- `storyboard.png` — lembar ringkas 14 frame
- `sumber/storyboard.js` — pembuat frame (`node sumber/storyboard.js .`), dunia dan kamera yang sama akan dipakai untuk render
