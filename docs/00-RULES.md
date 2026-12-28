# 00 · RULES: Aturan Keras Proyek fotubut

Dokumen ini berlaku untuk semua fase. AI coding agent wajib membacanya sebelum menulis kode apa pun.

## 1. Hierarki sumber kebenaran

Jika dua dokumen terlihat berbeda, ikuti urutan ini:

1. `00-RULES.md` (dokumen ini) untuk larangan dan batasan.
2. `01-PRD.md` untuk perilaku produk.
3. `04-FRAMES-AND-ASSETS.md` untuk semua angka koordinat frame.
4. `05-I18N-COPY.md` untuk semua teks antarmuka.
5. `02-DESIGN-SYSTEM.md` untuk visual.
6. `03-TECH-ARCH.md` untuk struktur kode.
7. `06-BUILD-PHASES.md` untuk urutan kerja.

Jika konflik tetap ada, hentikan pekerjaan dan tanyakan kepada pemilik proyek.

## 2. Aturan terkunci

| ID | Aturan |
|---|---|
| R-01 | Nama produk adalah `fotubut`, ditulis huruf kecil. Produk ditujukan untuk publik. |
| R-02 | 100% client-side. Tidak ada backend, Express, API server, database, autentikasi, atau unggah foto. |
| R-03 | Foto, hasil edit, dan caption tidak pernah dikirim lewat jaringan. Tidak ada analytics, pelacak, atau script pihak ketiga. |
| R-04 | Logo dan maskot hanya dirender sebagai elemen DOM di luar `<Stage>` Konva: header, Beranda, favicon, kartu izin kamera, dan kartu loading. |
| R-05 | PNG unduhan wajib bersih: tanpa logo, maskot, nama `fotubut`, URL, atau watermark. Aturan ini juga berlaku untuk SVG frame dan stiker. |
| R-06 | Semua teks yang dilihat atau dibacakan ke pengguna (termasuk `aria-label`, `alt`, dan `title`) berasal dari `src/i18n/translations.ts`, lengkap ID dan EN. |
| R-07 | HP portrait dan webcam laptop/PC sama pentingnya. Setiap layar wajib diuji pada keduanya. |
| R-08 | Layout v1 hanya 4 desain Strip 4-cut vertikal, kanvas `1200 × 3600 px`. |
| R-09 | Format unduhan hanya PNG resolusi tinggi `1200 × 3600 px`. |
| R-10 | Kamera diminta dengan `facingMode: 'user'` dan `audio: false`. |
| R-11 | Mirror aktif secara bawaan, hanya berlaku pada layer foto dari kamera. Frame, stiker, doodle, dan teks tidak pernah ikut terbalik. Foto galeri tidak di-mirror. |
| R-12 | Caption maksimal 24 karakter, dihitung per code point (`Array.from(text).length`). |

## 3. Fitur v1 yang wajib ada

- Kamera: timer 3/5/10 detik, mirror, retake per slot, upload dari galeri, screen flash.
- Studio Edit: filter warna, stiker (tambah, geser, perbesar, putar, hapus), stempel tanggal otomatis, caption pendek, doodle pen.
- Hasil: unduh PNG, bagikan lewat `navigator.share`, fallback tekan lama untuk menyimpan.

## 4. Fitur yang dilarang di v1

Jangan dibuat, jangan disiapkan tombolnya, jangan ditambahkan sebagai flag tersembunyi.

- Tombol ganti kamera depan/belakang.
- Efek suara apa pun, termasuk beep dan shutter.
- Ekspor PDF atau cetak 4R.
- Ekspor GIF atau video.
- Backend, Express, database, login, galeri daring, atau penyimpanan cloud.
- Filter AR atau deteksi wajah.
- Layout selain Strip 4-cut vertikal.

## 5. Kebersihan referensi visual

- Dari referensi layout, ambil hanya: komposisi hero, bezel membulat, latar abu batu hangat, aksen oranye, teks pixel putih raksasa, kotak kontrol kanan atas, dan hierarki tombol.
- Dari referensi maskot, ambil hanya: badan kotak empuk, mata kapsul vertikal, outline tebal membulat, dan lengan lentur pendek.
- Semua brand, objek teknologi atau robotik, klaim angka, dan kartu teks fitur yang ada di gambar referensi tidak boleh ditiru, disebut, atau dijadikan aset.
- Semua aset digambar orisinal sebagai SVG.

## 6. Batasan teknis

- Stack: Vite, React, TypeScript (mode `strict`), Tailwind CSS, Zustand, `konva` + `react-konva`, `lucide-react`, `@fontsource/*`.
- `lottie-react` bersifat opsional dan tidak dipasang kecuali diminta pemilik proyek.
- Dependensi baru di luar daftar ini memerlukan persetujuan.
- Tidak ada UI kit, router, atau library i18n. State layar memakai Zustand.
- Tidak ada CDN untuk font, ikon, gambar, atau script. Semua dibundel.
- Koordinat di dalam `<Stage>` selalu dalam ruang desain `1200 × 3600`. Tampilan diperkecil dengan `scale`, bukan dengan mengubah angka koordinat.
- Filter warna diproses sebagai manipulasi piksel. Jangan bergantung pada `ctx.filter` atau CSS `filter` untuk hasil ekspor, karena dukungan Safari tidak bisa diandalkan.
- `localStorage` hanya untuk pilihan bahasa. Foto tidak pernah disimpan permanen.
- Setiap `MediaStreamTrack` dihentikan saat keluar dari layar kamera. Setiap object URL dicabut saat tidak dipakai.

## 7. Do dan Don't per fase

### Fase 1 · Fondasi
- **Do:** pasang stack, token warna, font, kamus ID/EN bertipe, dan kerangka store.
- **Don't:** membuat layar jadi, memasang UI kit, atau menulis teks langsung di JSX.

### Fase 2 · Shell UI dan Beranda
- **Do:** buat bezel, header, toggle `ID | EN`, maskot SVG inline, dan hero responsif.
- **Don't:** memakai aset dari gambar referensi, atau menaruh tombol CTA di bawah lipatan pada HP `360 × 640`.

### Fase 3 · Frame
- **Do:** buat 4 SVG dengan lubang transparan tepat di koordinat slot, lalu satu manifest.
- **Don't:** menaruh `<text>`, font eksternal, `<image>` eksternal, logo, atau maskot di dalam SVG frame.

### Fase 4 · Kamera
- **Do:** tampilkan kartu izin sebelum pop-up browser, sediakan jalur galeri di setiap kondisi gagal, hentikan track saat keluar.
- **Don't:** meminta kamera otomatis saat aplikasi dibuka, meminta mikrofon, atau menambah tombol ganti kamera dan suara.

### Fase 5 · Studio Edit
- **Do:** ikuti urutan layer di `03-TECH-ARCH.md`, simpan posisi dalam koordinat desain, pastikan sentuhan jari bekerja.
- **Don't:** menaruh logo atau maskot di `<Stage>`, atau memfilter frame dan stiker.

### Fase 6 · Hasil dan QA
- **Do:** verifikasi dimensi PNG, periksa PNG dengan mata, uji di perangkat nyata termasuk in-app browser.
- **Don't:** menyatakan lulus hanya dari emulator DevTools.

## 8. Cara kerja agent

1. Kerjakan satu fase per sesi. Berhenti di akhir fase dan tunggu verifikasi.
2. Sebelum menulis kode, sebutkan file yang akan dibuat atau diubah.
3. Akhiri fase dengan `npm run lint`, `npm run build`, dan laporan checklist.
4. Laporkan dengan jujur item yang belum bisa diverifikasi, misalnya pengujian di iPhone nyata.
5. Jangan meninggalkan fungsi kosong, data palsu, atau komentar penanda pekerjaan belum selesai.

## 9. Definisi selesai

- `npm run build` berhasil tanpa error TypeScript.
- Semua acceptance criteria di `01-PRD.md` lulus.
- PNG hasil unduhan tepat `1200 × 3600 px` dan bersih dari identitas merek.
- Tab Network DevTools tidak menunjukkan permintaan keluar yang membawa data pengguna.
