# 01 · PRD: fotubut Web Photobooth

## 1. Gambaran produk

`fotubut` adalah web photobooth publik yang ceria dan taktil. Pengguna memilih bingkai 4-cut vertikal, memotret atau mengunggah 4 foto, menghiasnya, lalu mengunduh satu PNG `1200 × 3600 px` yang bersih. Semua proses terjadi di browser.

| Aspek | Keputusan |
|---|---|
| Pengguna utama | Siapa saja yang ingin membuat photo strip cepat, sendiri atau bersama teman, dari HP atau laptop |
| Tugas utama | Dari membuka web sampai PNG tersimpan, tanpa daftar akun |
| Bahasa | Indonesia dan Inggris, toggle `ID \| EN` di header |
| Privasi | Foto tidak meninggalkan perangkat |
| Hosting | Situs statis di Vercel atau Cloudflare |

## 2. Alur lima layar

```
[1 home] → [2 frames] → [3 camera] → [4 studio] → [5 result]
              ↑              ↑            │              │
              └──────────────┴────────────┘              │
                                          ↑              │
                                          └──────────────┘
```

Nilai state `screen`: `home`, `frames`, `camera`, `studio`, `result`. Tidak ada router URL. Tombol Back browser atau Android memundurkan satu layar lewat `history.pushState` dan event `popstate`.

| Dari | Aksi | Ke | Data |
|---|---|---|---|
| home | Mulai Foto | frames | `captureSource = 'camera'` |
| home | Upload Galeri | frames | `captureSource = 'gallery'` |
| frames | Pakai Bingkai Ini | camera | `frameId` tersimpan |
| frames | Kembali | home | Foto yang ada tetap tersimpan |
| camera | Lanjut ke Studio (4 slot terisi) | studio | Foto tersimpan |
| camera | Kembali | frames | Foto tetap tersimpan |
| studio | Ganti frame di tab Frame | studio | Foto dan hiasan tetap |
| studio | Ulangi foto slot N | camera | `retakeSlot = N`, 3 foto lain dan hiasan tetap |
| camera (mode retake) | Jepretan slot N selesai, atau batal | studio | Hanya slot N berubah |
| studio | Selesai & Lihat Hasil | result | PNG dibuat sebelum pindah layar |
| result | Kembali Edit | studio | Semua hiasan tetap |
| result | Foto Sesi Baru (dengan konfirmasi) | home | Semua data sesi dihapus, bahasa tetap |

Saat minimal satu foto ada di memori, pasang peringatan `beforeunload`. Perlu diingat bahwa iOS Safari tidak selalu menampilkannya.

Setiap layar menampilkan indikator langkah `({current}/5)` dengan font pixel.

## 3. Rincian layar

### 3.1 Beranda (`home`)

Isi:
- Header: logomark + wordmark di kiri, kotak kontrol `ID | EN` di kanan atas.
- Headline bertingkat tiga baris.
- Teks pixel putih raksasa `fotu` dan `but`.
- Maskot penuh dan objek dekoratif melayang.
- Deskripsi singkat.
- Tombol primer **Mulai Foto**, tombol sekunder **Upload Galeri**.
- Catatan privasi lokal.
- Banner in-app browser jika terdeteksi.

Kunci teks: `brand.*`, `header.*`, `hero.headlineLine1`, `hero.headlineLine2`, `hero.headlineLine3`, `hero.description`, `hero.ctaStart`, `hero.ctaUpload`, `hero.privacy`, `inApp.*`.

### 3.2 Pilih Frame (`frames`)

Isi:
- 4 kartu bingkai: Coquette Pastel, Dreamy Sky, Retro Y2K Stickerbook, Scrapbook Doodle.
- Tiap kartu menampilkan SVG asli dengan 4 lubang foto berisi placeholder bernomor, sehingga proporsinya akurat.
- Info bahwa bingkai masih bisa diganti saat mengedit.
- Satu kartu selalu terpilih. Bawaan: `coquette-pastel`.
- Desktop: 4 kolom. HP: grid 2 × 2 dengan tombol konfirmasi menempel di bawah.

Kunci teks: `frames.*`, `common.back`.

### 3.3 Kamera & Sesi Foto (`camera`)

**Kartu izin.** Sebelum memanggil `getUserMedia`, tampilkan kartu berisi maskot, alasan kamera diperlukan, catatan privasi, tombol **Izinkan Kamera**, dan tombol **Pakai Galeri Saja**. Pop-up browser hanya muncul setelah tombol ditekan. Kartu dilewati jika izin sudah diberikan sebelumnya (terbaca lewat Permissions API bila didukung).

**Area kamera.**
- Pratinjau memakai rasio slot `17:12` dengan `object-cover`, sehingga yang terlihat sama dengan yang tersimpan. Pada HP portrait, bagian atas dan bawah gambar kamera terpotong.
- 4 thumbnail slot dengan penanda `({current}/4)`.

**Kontrol.**

| Kontrol | Perilaku |
|---|---|
| Timer | 3, 5, atau 10 detik. Bawaan 3. Berlaku sebelum setiap jepretan |
| Mirror | Aktif bawaan. Mengubah pratinjau dan jepretan berikutnya |
| Screen Flash | Mati bawaan. Layar putih penuh sekitar 350 ms sebelum dan saat frame diambil |
| Mulai Jepret | Mengisi semua slot kosong secara berurutan |
| Hentikan | Membatalkan hitung mundur. Foto yang sudah jadi tetap ada |
| Ulangi Foto Ini | Menjepret ulang satu slot yang dipilih |
| Pilih Foto dari Galeri | Mengisi slot kosong secara berurutan |

Jeda antar jepretan otomatis: **1.2 detik** (rentang yang diizinkan 1 sampai 1.5 detik), dipakai untuk menampilkan hasil jepretan barusan.

Jika tab disembunyikan saat hitung mundur, sesi dihentikan.

**Mode galeri.**
- Jika datang dari Upload Galeri, kamera tidak diminta. Tampilkan area unggah dan 4 slot.
- Menerima JPEG, PNG, dan WebP, banyak file sekaligus. Lebih dari 4 file: ambil 4 pertama sesuai slot kosong dan beri tahu pengguna.
- Slot terisi bisa diganti satu per satu.
- Foto dipotong tengah ke rasio `17:12`. Foto portrait kehilangan bagian atas dan bawah, dan layar menampilkan petunjuk tentang hal ini. Pengaturan posisi potong tidak ada di v1.
- Pengguna bisa pindah antara mode kamera dan galeri kapan saja. Foto tidak hilang.

Tombol **Lanjut ke Studio** aktif hanya jika 4 slot terisi.

Kunci teks: `permission.*`, `camera.*`, `errors.*`, `common.back`, `common.retry`.

### 3.4 Studio Edit (`studio`)

Pratinjau komposisi di tengah, panel alat dengan 5 tab. Desktop: panel di kanan. HP: panel di bawah, strip disesuaikan dengan tinggi layar, dan tombol **Perbesar** mengubahnya ke tampilan lebar penuh yang bisa digulir agar coretan dan stiker lebih presisi.

| Tab | Fitur |
|---|---|
| Frame | Ganti dari 4 desain. Tombol ulangi per slot foto |
| Filter | Original, Warm Film, Soft Pastel, Retro B&W, Peachy. Berlaku ke keempat foto, bukan ke frame atau stiker |
| Stiker | Ketuk untuk menambah di tengah area yang terlihat. Geser, perbesar (skala 0.4 sampai 3), putar, hapus. Maksimal 30 stiker |
| Doodle Pen | 8 warna, 3 ukuran kuas (8, 16, 32 px pada kanvas desain), undo, hapus semua dengan konfirmasi |
| Teks | Toggle stempel tanggal (bawaan aktif), 1 caption maksimal 24 karakter, pilihan huruf Caveat atau Fredoka |

Stempel tanggal berformat `DD.MM.YYYY`, diambil dari waktu lokal saat foto pertama masuk ke sesi.

Gestur:
- Tab Doodle aktif: sentuhan pada kanvas menggambar dan tidak menggeser halaman. Stiker tidak bisa dipilih.
- Tab lain: sentuhan pada stiker memilih stiker. Sentuhan di area kosong membatalkan pilihan.
- Keyboard: `Delete` atau `Backspace` menghapus stiker terpilih, kecuali fokus sedang di input teks.

Kunci teks: `editor.*`, `filters.*`, `stickers.*`, `colors.*`, `frames.*`, `common.*`.

### 3.5 Hasil & Unduh (`result`)

- Animasi photo strip meluncur keluar dari celah (sekitar 1.2 detik). Dengan `prefers-reduced-motion`, strip langsung tampil.
- Gambar hasil adalah `<img>` asli sehingga bisa ditekan lama.
- **Unduh PNG (HD)**: file `fotubut-YYYYMMDD-HHmm.png`, `1200 × 3600 px`.
- **Bagikan**: tampil hanya jika `navigator.canShare({ files })` bernilai `true`.
- Panduan cadangan tekan lama selalu tampil, dan disorot di in-app browser.
- **Kembali Edit** dan **Foto Sesi Baru**.

Kunci teks: `result.*`, `common.confirm`, `common.cancel`, `errors.shareFailed`.

## 4. Fitur MVP

1. Alur lima layar dengan state yang bertahan saat maju dan mundur.
2. 4 template Strip 4-cut vertikal.
3. Jepret otomatis 4 foto dengan timer, mirror, screen flash, dan retake per slot.
4. Upload foto galeri.
5. Studio Edit: filter, stiker, doodle, tanggal, caption.
6. Ekspor PNG resolusi tinggi, bagikan, dan fallback tekan lama.
7. Bilingual ID/EN.
8. Responsif HP portrait dan desktop.

## 5. Fitur yang sengaja ditunda

Daftar ini hanya catatan. Tidak boleh diimplementasikan di v1.

- Ganti kamera depan/belakang.
- Efek suara beep dan shutter.
- Ekspor PDF atau cetak 4R.
- GIF pendek.
- Backend atau Express.
- Filter AR wajah.
- Layout selain Strip 4-cut vertikal.
- Pengaturan posisi potong foto.
- Akun, galeri daring, dan riwayat hasil.

## 6. Acceptance criteria

### Umum
- **AC-01** Mengganti `ID | EN` mengubah semua teks seketika tanpa menghapus foto atau hiasan. Pilihan bertahan setelah halaman dimuat ulang.
- **AC-02** Bahasa awal `id` jika bahasa browser diawali `id`, selain itu `en`.
- **AC-03** Alur penuh bisa diselesaikan pada lebar 360 px dan 1440 px tanpa scroll horizontal.
- **AC-04** Tidak ada permintaan jaringan yang membawa foto, caption, atau data pengguna.

### Beranda dan frame
- **AC-05** Pada viewport `360 × 640`, tombol Mulai Foto terlihat tanpa scroll.
- **AC-06** Memilih bingkai menampilkan indikator selain warna (ring dan ikon centang).

### Kamera
- **AC-07** Kamera tidak diminta sebelum pengguna menekan Izinkan Kamera (kecuali izin sudah berstatus `granted`).
- **AC-08** Sesi otomatis menghasilkan 4 foto dengan jeda 1 sampai 1.5 detik antar jepretan.
- **AC-09** Retake satu slot tidak mengubah tiga slot lain.
- **AC-10** Dengan mirror aktif, foto tersimpan tampil sama dengan pratinjau, dan tulisan pada frame tetap tidak terbalik.
- **AC-11** Meninggalkan layar kamera mematikan lampu indikator kamera.
- **AC-12** Semua fitur kamera berjalan di webcam laptop dan kamera depan HP.

### Skenario izin kamera ditolak
- **AC-13** Given pengguna menolak pop-up izin, When browser mengembalikan `NotAllowedError`, Then tampil kartu `errors.deniedTitle` berisi cara mengaktifkan izin, tombol Coba Lagi, dan tombol Pakai Galeri.
- **AC-14** Dari kartu tersebut, pengguna bisa menyelesaikan seluruh alur hanya dengan foto galeri.
- **AC-15** Setelah izin diaktifkan di pengaturan browser, Coba Lagi (atau muat ulang halaman) menyalakan kamera.
- **AC-16** Kamera tidak ada, sedang dipakai aplikasi lain, atau halaman bukan HTTPS masing-masing menampilkan pesan yang sesuai beserta jalur galeri.

### Skenario in-app browser Instagram dan TikTok
- **AC-17** Given web dibuka di in-app browser, Then Beranda menampilkan banner yang menyarankan membuka di Chrome atau Safari sebelum mulai, dengan tombol Salin Tautan. Banner bisa ditutup.
- **AC-18** Jika kamera tidak tersedia di in-app browser, jalur galeri tetap berfungsi.
- **AC-19** Di layar Hasil, gambar memakai data URL, panduan tekan lama disorot, dan tombol Bagikan disembunyikan jika tidak didukung.
- **AC-20** Jika tekan lama juga tidak memunculkan menu simpan, panduan menyarankan membuka di Chrome atau Safari, dan menjelaskan bahwa foto perlu diambil ulang di sana.
- **AC-21** Skenario ini diverifikasi di aplikasi Instagram dan TikTok pada perangkat nyata. Perilakunya berbeda antar versi aplikasi dan sistem operasi, jadi hasil uji dicatat.

### Studio dan ekspor
- **AC-22** Stiker bisa digeser, diperbesar, diputar, dan dihapus dengan jari maupun mouse.
- **AC-23** Caption tidak bisa melebihi 24 karakter, termasuk saat ditempel, dan selalu muat di area footer.
- **AC-24** Mengganti frame atau mengulang foto tidak menghapus stiker, doodle, caption, atau filter.
- **AC-25** PNG berukuran tepat `1200 × 3600 px`.
- **AC-26** PNG tidak memuat logo, maskot, nama merek, URL, watermark, atau kotak transformer.
- **AC-27** Tampilan PNG sama dengan pratinjau studio, termasuk font tanggal dan caption.
- **AC-28** Membatalkan lembar Bagikan tidak memunculkan pesan error.
