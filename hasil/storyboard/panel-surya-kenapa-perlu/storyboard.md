# Storyboard: Kenapa Tambakmu Perlu Panel Surya Crustea?

Video Model 2 "Hitung Bareng", 9:16, ±100 detik, 13 frame. Naskah: `naskah/panel-surya-kenapa-perlu.md` (versi dengan hook baru).

- **Satu dunia isometrik:** satu kolam udang dengan 2 Brush Aerator, gubuk tanpa meteran PLN, panel surya dengan monitor EBII di pematang kanan, probe EBII di kolam, dan tiang PLN di pulau kecil di kejauhan (tambak belum tersambung).
- **Karakter resmi proyek:** panel surya + monitor EBII (`karakter/panel-surya.js`), probe EBII (`karakter/ebii-system.js`), Brush Aerator dan udang model kolam (`assets/brush-aerator-kolam.png` lewat `karakter/brush-aerator.js`, `assets/udang-kolam.png`), logo resmi (`assets/crustea-logo.png`). Semua dipakai apa adanya.
- **Suasana berganti tanpa potongan:** siang → malam (Alasan 3) → siang dengan matahari (Alasan 4) → mendung (Mendung) → siang.
- **Label tetap:** `TAMBAK · PANEL SURYA` kiri atas, logo kanan atas.

| # | Waktu (dtk) | Bagian | Kamera | Di layar |
| --- | --- | --- | --- | --- |
| 1 | 0–4 | Hook | Seluruh tambak | Judul: "Tambakmu belum ada akses listrik PLN? Perlu panel surya?" |
| 2 | 4–7 | Keberatan | Diam | Gelembung: Mahal? · Ribet? · Kalau mendung? |
| 3 | 7–9 | Janji | Diam | Kalkulator, "Kita bahas satu-satu" |
| 4 | 9–16 | Luruskan | Ke panel di pematang | Kartu: bukan cuma soal hemat → **Alat tetap nyala** |
| 5 | 16–26 | Alasan 1 · dekat alat | Mundur, tiang PLN jauh | Garis putus-putus merah "ratusan meter" dari tiang PLN ke gubuk. Kartu: **Panel: dekat alat** |
| 6 | 26–40 | Alasan 2 · EBII 24 jam | Ikuti kabel ke EBII | Kabel panel → monitor → probe menyala lime. Kartu: suhu · pH · DO · salinitas, alur Panel → Baterai → EBII |
| 7 | 40–50 | Alasan 3 · malam | Malam, dekat air | Langit gelap, bulan. Kartu: **DO < 4 mg/L**. HP: notifikasi "DO turun" |
| 8 | 50–64 | Alasan 4 · hitung hemat | Panel + matahari | 550 Wp · 4,5 jam · 80% → **≈ 2 kWh/hari** → **≈ Rp87 rb/bulan** |
| 9 | 64–72 | Mendung | Awan lewat | Bar produksi cerah vs mendung, **Baterai jadi cadangan** |
| 10 | 72–80 | Rekap | Seluruh tambak | 4 kotak: Dekat alat · 24 jam · Ke HP · Matahari |
| 11 | 80–87 | Umpan komentar | Tambak (bawah) | "Tambakmu butuh panel berapa?" + komentar "2 kolam, 1 EBII, 4 kincir…" |
| 12 | 87–92 | CTA | Tetap | + Simpan · Like · Kirim |
| 13 | 92–100 | Loop | Seluruh tambak | Judul pembuka lagi |

## Catatan

- **Angka di frame 8** (550 Wp, 4,5 jam, 80%, Rp1.445/kWh) masih contoh, menunggu spesifikasi panel dan golongan tarif dari tim. Di layar ditulis "angka contoh".
- **Baterai** (frame 6 dan 9) masih perlu dicek. Karena bentuk baterai Crustea belum ada, baterai hanya muncul sebagai ikon di kartu, tidak digambar di dunia tambak.
- **Notifikasi HP di frame 7** ("Kolam 1 · 3,6 mg/L", jam 02.14) hanya contoh tampilan.
- **Panel hanya dihubungkan ke EBII.** Brush Aerator ada di kolam tanpa kabel ke panel, karena belum jelas alat apa saja yang bisa dihidupi panel surya Crustea.

## File

- `frame-01.png` … `frame-13.png` (1080×1920), `storyboard.png` (lembar ringkas), `frames.json`
- `sumber/storyboard.js`. Jalankan dari folder ini: `node sumber/storyboard.js .`
