# Gaya

Gaya terpilih: **C. Doodle Cerita** (tahap uji coba).
Contoh frame: `hasil/storyboard/contoh-frame/gaya-c-doodle-cerita.png`

## Angka
- Durasi: 40 detik
- Rasio: 9:16 vertikal, 1080×1920 px
- FPS: 30, gerak halus (tanpa line boil)
- Narasi: ±130 kata per menit (±2,2 kata per detik), total ±80–88 kata
- Per kalimat: 1 ide, maksimal ±10 kata, jeda 0,3–0,5 detik setelah kalimat manfaat
- Durasi per shot: 2–3 detik, minimal 1,5 detik, total ±15–16 shot
- Area aman: atas 220 px, bawah 380 px, kanan 140 px kosong dari teks penting

## Gaya visual
- Gambar doodle dengan garis tebal yang rapi (tanpa efek bergoyang)
- Narator = **maskot Crustea** dari gambar referensi pemilik proyek (`karakter/maskot.js`). Mulutnya bergerak mengikuti suara. Kalau tidak ada di adegan, ia tampil kecil di lingkaran kiri bawah (PiP)
- Ekspresi maskot: `normal` (menjelaskan), `senang` (bangga/semangat), `kaget` (waspada), `bingung` (bertanya), `serius` (fokus/hati-hati)
- Isian warna datar, tanpa bayangan, tanpa gradasi
- Latar putih polos, doodle kecil (gelombang air, udang, garis gerak) sebagai pelengkap
- Alat teknologi digambar dengan warna aslinya masing-masing, bukan warna branding
- **Ikan, udang, dan Brush Aerator di kolam:** selalu pakai gambar **model kolam** dari pemilik (sejak Episode 2): `assets/ikan-kolam.png`, `assets/udang-kolam.png` (lewat `karakter/hewan.js`) dan `assets/brush-aerator-kolam.png` (lewat `brushAeratorKolam()` di `karakter/brush-aerator.js`). Latar sudah dihapus. Jangan digambar ulang atau diubah; animasi hanya geser, naik-turun, getar kecil, dan percikan air di sekitarnya
- **Latar kolam:** pohon dan rumput di pematang harus menyambung sampai kedua tepi layar (tidak terpotong)

## Logo
- Pakai logo resmi: `assets/crustea-logo.png` (lengkap) dan `assets/crustea-logo-ikon.png` (ikon saja)

## Warna dominan
- `#ffffff` latar
- `#05546a` garis, teks, dan subtitle
- `#658d64` elemen tambak (tanah, label)
- `#acca37` angka penghitung, garis aksen, dan bingkai lingkaran maskot
- Warna alat: sesuai alat asli (belum ditentukan)

## Gerak kamera
- Transisi antar shot: crossfade 0,35 detik
- Gerak kamera pelan: push-in, pan, dan zoom halus
- Hindari zoom mendadak dan kedip cepat
- Di dalam shot: elemen muncul dengan pop dan pantulan kecil (0,5 detik), supaya layar tetap hidup

## Gaya subtitle
- Tenang: font tulisan tangan Kalam Regular, kata kunci Kalam **Bold**
- Warna: kata biasa `#3f7484`, kata kunci `#05546a`
- Ukuran ±68 px, maksimal 2 baris, di atas kotak putih transparan (88%)
- Muncul dengan fade-in 0,3 detik dan naik pelan 12 px, hilang dengan fade 0,2 detik (tanpa pop)
- Posisi: blok subtitle berpusat di y ±1460 px, berjarak ±50 px di bawah gambar (gambar berakhir di y ±1320), bagian bawah kotak di y ±1550–1580. Selalu tampil (banyak yang menonton tanpa suara)
- Saat maskot tampil di kiri bawah, kotak subtitle bergeser ke kanan dan huruf sedikit lebih kecil (±56 px)

## Audio
- Narasi direkam terpisah, mengikuti jendela waktu di `hasil/video/<judul>/panduan-suara.md`
- Musik pelan dan tenang, di bawah narasi (±-30 LUFS), mengecil saat narasi dan naik sedikit di jeda antar kalimat
- Efek suara halus (pop, whoosh, percikan, ding), selalu di bawah suara narasi

## Formula gaya baru (mulai Episode 1)
Menjawab masukan: gambar monoton dan kaku, kurang menarik, poin penting tidak tersorot, masalah tidak dikupas rinci.
- **Struktur cerita:** Fenomena (yang dilihat petambak) → Penyebab (istilah dijelaskan) → Dampak (diagram sebab-akibat) → Tindakan (checklist) → Pemantauan (data/grafik) → Pesan utama (kartu) → End card
- **Ganti gambar tiap ±2–3 detik**, dan setiap shot punya gerak: kamera (zoom/pan), latar berlapis bergerak (parallax: awan, pohon, pematang, air), atau elemen yang tumbuh/menghitung
- **Latar berlapis**, bukan putih polos: langit gradasi, pohon jauh, pematang berumput, air bergelombang
- **Teks kinetik di bagian atas** (y ≥ 260) untuk poin penting: kata muncul satu per satu, kata kunci disapu stabilo lime. Subtitle di bawah tetap ada
- **Kartu istilah ("Kamus Tambak")** untuk istilah teknis, misalnya DO = Dissolved Oxygen = oksigen terlarut
- **Visual penjelas:** panah dan lingkaran yang tergambar, label/callout, meter (gauge), angka yang menghitung, grafik yang tergambar, molekul O₂, checklist bercentang
- **Emosi:** vignet merah berdenyut + gemetar untuk masalah; hijau + centang untuk solusi
- **Pesan utama selalu tampil sebagai kartu** di akhir, walau tidak diucapkan
- Angka di meter/grafik ditandai "ilustrasi" kalau bukan angka resmi

## Pola naskah
Rumus: **Masalah → Janji → 3× (Cara kerja → Manfaat) → Penutup**
- 0–3 dtk, **Hook:** masalah petambak dalam bentuk pertanyaan
- 3–7 dtk, **Janji:** "Ini 3 teknologi Crustea…", lalu tampilkan penghitung 1/3
- 7–17 dtk, **Teknologi 1:** 1 kalimat cara kerja + 1 kalimat manfaat
- 17–27 dtk, **Teknologi 2:** pola sama
- 27–35 dtk, **Teknologi 3:** pola sama, manfaat terbesar ditaruh di sini
- 35–40 dtk, **Penutup:** "Teknologi budidaya? Ya, Crustea." Frame terakhir mirip frame pertama (loop)

Aturan naskah:
- Jawaban dari hook baru diberikan di akhir
- Pakai bahasa hasil ("pakan tidak terbuang"), bukan istilah teknis
- Hanya tulis manfaat dan angka yang bisa dibuktikan Crustea
- Lebih dari 3 teknologi: jadikan seri, 3 teknologi per video
- Naskah yang sudah disetujui disimpan di `naskah/`
