# Karakter

## EBII System
- Kode: `karakter/ebii-system.js`
- Sheet asli: `assets/ebii-system-sheet-warna.webp`, `assets/ebii-system-turnaround-depan.webp`
- Turnaround 2D: `assets/ebii-system-turnaround-2d.png`
- Jenis: alat 2D datar (SVG), tanpa wajah. Suasana ditunjukkan lewat isi layar dan garis sinyal.
- Terdiri dari 2 bagian: probe (tabung sensor) dan monitor (kotak layar + antena)

### Cara pakai
- `ebiiSystem({ pose, kabel, sinyal, latar })`: gambar lengkap, bingkai 1774×887
- `probe({ pose })`: probe saja
- `monitor({ pose })`: monitor saja

### Pose (`POSE`)
- `depan`: persis seperti sheet
- `tiga_perempat`: agak serong, sisi kanan monitor terlihat
- `samping`: tampak samping, bagian depan alat menghadap ke kiri
- `belakang`: tampak belakang, posisi probe dan monitor tertukar, ada bracket dinding

### Opsi
- `kabel`: `'pisah'` (bawaan, kabel probe tergulung seperti sheet) atau `'sambung'` (kabel probe masuk ke port monitor)
- `sinyal`: `true` / `false`, garis sinyal hijau lime
- `latar`: `true` / `false`, awan hijau muda dan bayangan tanah

### Proporsi (px, skala sheet)
- Probe: 192 × 552 (±1 : 2,9), konektor kabel menonjol 40 px di atas
- Monitor: casing 565 × 378, panel bawah 122, port 48, antena 154 di atas casing
- Tinggi badan monitor (548) ≈ tinggi probe (552)
- Garis luar: 6 px, warna `#101719`

### Warna (`WARNA`)
- `kabel` #101719, `konektorKabel` #263E43
- `badanUtama` #05546A, `tutupAtas` #05546A, `highlightBadan` #087487
- `logoUtama` #ACCA37, `logoAksen` #658D64
- `panelSensor` #F2F3EE, `lubangSensor` #263D42
- `baut` #DCE3E2, `bautBawah` #DCE3E2
- `casingUtama` #E8EEF0, `panelBawah` #E8EEF0, `pengunci` #AAB9BD
- `bingkaiLayar` #073F4B, `layar` #BDEBF2
- `grafikUtama` #19A9BE, `grafikSekunder` #83D5DF
- `antena` #F4F5F2, `portKonektor` #263E43

### Catatan
- Pose `tiga_perempat`, `samping` dan `belakang` dirancang dari logika bentuk, belum dari sheet resmi.
- `tutupAtas` memakai #05546A (sama dengan badan), sesuai keputusan pemilik proyek. Dokumen sheet menulis #173B43.
