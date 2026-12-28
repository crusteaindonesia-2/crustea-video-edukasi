# Naskah Video: Kenapa Tambakmu Perlu Panel Surya Crustea?

25 Des 2026 · @Crustea

## Ringkasan

Video ±100 detik (210 kata) untuk Reels/TikTok yang menjawab keberatan petambak tentang panel surya, lalu ditutup dengan hitungan penghematan. Status: draf untuk review tim, storyboard sudah ada, belum direkam.

- **Format:** Model 2 “Hitung Bareng”. Satu dunia tambak isometrik, kamera mengalir tanpa potongan, kartu kaca gelap berisi angka.
- **Penonton:** petambak udang dan ikan umur 20–60.
- **Tujuan:** petambak paham kenapa panel surya Crustea membuat alat tetap menyala, lalu bertanya lewat komentar.
- **Gaya bahasa:** santai, aku/kamu/kita, kalimat pendek, angka diucapkan lengkap.
- **Label tetap di kiri atas:** `TAMBAK · PANEL SURYA`.
- Kalau terlalu panjang, naskah bisa dipadatkan jadi ±75 detik dengan menggabung Alasan 1 dan bagian Mendung.

## Naskah per bagian

Setiap baris adalah satu bagian. Kamera bergerak tepat pada kata yang ditebalkan, dan di antara gerakan hanya kartu angka yang berganti.

| Waktu (dtk) | Bagian | Narasi | Kartu di layar | Kamera |
| --- | --- | --- | --- | --- |
| 0–4 | Hook | “Tambakmu belum ada akses listrik PLN? Perlu panel surya?” | Belum ada listrik PLN? Perlu **panel surya**? | Seluruh tambak dan pematang |
| 4–7 | Keberatan | “Mahal? Ribet? Kalau mendung gimana?” | Tiga gelembung “?” | Diam |
| 7–9 | Janji | “Kita bahas satu-satu, pakai hitungan.” | Kalkulator | Diam |
| 9–16 | Luruskan | “**Pertama**, panel surya di tambak itu bukan cuma soal hemat. Yang paling penting: alatmu tetap nyala.” | Bukan cuma hemat → **alat tetap nyala** | Ke panel di pematang |
| 16–26 | Alasan 1: dekat alat | “Banyak tambak jauh dari tiang listrik. Tarik kabel ratusan meter itu mahal dan ribet. Panel surya dipasang langsung di pematang, dekat alatnya.” | Tiang PLN ↔ tambak: *kabel ratusan meter*. Panel: **dekat alat** | Mundur, tiang PLN di kejauhan |
| 26–40 | Alasan 2: EBII 24 jam | “**Contoh**, sensor EBII. Ia memantau suhu, pH, DO, dan salinitas 24 jam. Dengan panel surya dan baterai, sensor tetap kerja walau PLN padam.” | EBII · **24 jam**. Garis cahaya panel → baterai → EBII | Ikuti kabel ke EBII |
| 40–50 | Alasan 3: malam hari | “**Karena** bahaya terbesar sering datang malam hari. DO turun di bawah 4 miligram per liter, ikan mulai megap-megap. EBII langsung kirim peringatan ke HP.” | Malam. **DO < 4 mg/L**, lalu notifikasi HP | Langit gelap, mendekat ke air |
| 50–64 | Alasan 4: hitung hemat | “**Sekarang** hitungannya. Satu panel 550 Wp, matahari efektif 4,5 jam, efisiensi 80 persen. Hasilnya sekitar 2 kilowatt jam sehari. Dikali 30 hari dan tarif 1.445, sekitar 87 ribu rupiah sebulan yang tidak dibayar ke PLN.” | 550 × 4,5 × 0,8 ≈ **2 kWh/hari**, lalu × 30 × Rp1.445 ≈ **Rp87 rb/bulan** | Kembali siang, ke panel dan matahari |
| 64–72 | Mendung | “Kalau mendung? Panel tetap menghasilkan listrik, cuma lebih kecil. Baterai yang jadi cadangan.” | Awan, grafik produksi turun, **baterai cadangan** | Awan lewat |
| 72–80 | Rekap | “**Jadi**: dekat alat, sensor nyala 24 jam, peringatan ke HP, dan listrik gratis dari matahari.” | 4 kotak alasan | Seluruh tambak |
| 80–87 | Umpan komentar | “**Tapi** kebutuhan tiap tambak beda. Tulis di komentar: alat apa saja di tambakmu. Nanti aku bantu hitung butuh panel berapa.” | Komentar diketik: *“2 kolam, 1 EBII, 4 kincir…”* | Diam |
| 87–92 | CTA | “Simpan, like, dan kirim ke teman yang tambaknya sering mati listrik.” | Simpan · Like · Kirim | Kembali ke pembuka |
| 92–100 | Loop | Tanpa suara | Judul dan logo Crustea | Komposisi pembuka |

Hitungan penghematan di Alasan 4:

```latex
550\,\text{Wp} \times 4{,}5\,\text{jam} \times 0{,}8 \approx 2\,\text{kWh/hari} \qquad 2 \times 30 \times \text{Rp}1.445 \approx \text{Rp}86.700/\text{bulan}
```

## Sumber klaim

Lima klaim berasal dari SOP Teknologi Crustea, enam lainnya masih pengetahuan umum dan perlu dicek tim sebelum rekaman. Angka SOP diambil dari catatan sesi sebelumnya karena PDF SOP perlu diunggah ulang.

| Klaim di naskah | Bagian | Sumber | Catatan |
| --- | --- | --- | --- |
| EBII memantau 24 jam | Alasan 2 | Dari SOP | Monitoring IoT 24 jam |
| EBII bisa memakai tenaga surya atau PLN | Alasan 2 | Dari SOP |  |
| Parameter suhu, pH, DO, salinitas | Alasan 2 | Dari SOP | Grafana juga menampilkan TDS dan konduktivitas |
| EBII mengirim peringatan | Alasan 3 | Dari SOP |  |
| DO minimal 4 mg/L untuk ikan | Alasan 3 | Dari SOP | Batas untuk udang belum dicantumkan |
| Sistem panel surya Crustea memakai baterai | Alasan 2, Mendung | Perlu dicek | Perlu spesifikasi produk |
| Banyak tambak jauh dari jaringan PLN | Alasan 1 | Perlu dicek |  |
| DO cenderung turun di malam hari | Alasan 3 | Perlu dicek |  |
| 550 Wp × 4,5 jam × 80% ≈ 2 kWh/hari | Alasan 4 | Perlu dicek | Ganti dengan Wp panel Crustea yang sebenarnya |
| Tarif listrik Rp1.445/kWh | Alasan 4 | Perlu dicek | Tarif rumah tangga ≥1.300 VA; tambak bisa beda golongan |
| Panel tetap menghasilkan listrik saat mendung | Mendung | Perlu dicek |  |

## Pertanyaan untuk tim

Tiga jawaban pertama menentukan angka di naskah. Tanpa itu, klaim produk belum bisa dikunci.

- [ ] Berapa Wp panel surya Crustea dan berapa kapasitas baterainya?
- [ ] Apakah panel surya dijual satu paket dengan EBII, atau terpisah?
- [ ] Alat apa saja yang bisa dihidupi panel surya Crustea? Draf ini membatasi ke EBII, karena Brush Aerator 550–610 W butuh daya jauh lebih besar.
- [ ] Keunggulan lain yang boleh disebut: garansi, layanan pasang, perawatan, atau harga?
- [ ] Golongan tarif PLN yang umum dipakai tambak, untuk mengganti angka Rp1.445/kWh.
- [ ] Apakah durasi ±100 detik sudah pas, atau dipadatkan jadi ±75 detik?
- [ ] Apakah maskot Crustea perlu muncul sebagai narator kecil di pojok kiri bawah?
