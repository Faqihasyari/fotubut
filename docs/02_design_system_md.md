# 02 · DESIGN SYSTEM: Visual, Maskot, dan Responsivitas fotubut

Dokumen ini menerjemahkan arah visual referensi menjadi token desain, sistem tipografi, spesifikasi maskot, dan aturan tata letak responsif yang konsisten di kelima layar `fotubut`.

## 1. Prinsip visual

- **Cangkang netral-hangat, konten warna-warni:** Seluruh UI memakai palet *warm stone grey* dengan aksen oranye tegas agar 4 desain frame 4-cut yang ceria menjadi pusat perhatian tanpa tabrakan warna.
- **Taktil dan ramah:** Tombol memiliki kontras tegas, sudut terstruktur, dan umpan balik tekan yang jelas (`active:translate-y-[1px]`).
- **Kebersihan referensi:** Hanya mengambil komposisi bezel membulat, palet *warm stone* + oranye + pixel putih, kotak kontrol kanan atas, dan gaya maskot kotak empuk ber-outline tebal. Tidak menyalin elemen non-photobooth apa pun dari referensi.

## 2. Token warna

Definisikan sebagai CSS custom properties di `src/index.css` dan petakan di konfigurasi Tailwind:

| Token CSS | Hex | Penggunaan |
|---|---|---|
| `--bg-outer` | `#ECECEB` | Latar belakang luar di sekeliling bezel pada layar desktop |
| `--bg-shell` | `#E3E2DF` | Kanvas permukaan utama (*warm stone grey*) di kelima layar |
| `--bg-surface` | `#F5F4F1` | Kartu, panel alat Studio Edit, dan kotak dialog |
| `--border-bezel` | `#A9A8A5` | Garis tepi bezel luar utama |
| `--border-subtle` | `#D1D0CC` | Garis pemisah kartu, slot thumbnail, dan input |
| `--accent-primary` | `#FF7A00` | Tombol CTA utama, tab aktif, dan cincin pilihan |
| `--accent-primary-hover` | `#E66E00` | State hover tombol primer |
| `--btn-secondary` | `#D5D4D1` | Tombol sekunder (Upload Galeri, Kembali, Batal) |
| `--ink-primary` | `#1C1C1C` | Teks utama, ikon, kotak kontrol gelap, outline maskot |
| `--ink-muted` | `#575652` | Deskripsi, catatan privasi, label sekunder |
| `--pixel-watermark` | `#FFFFFF` | Teks pixel raksasa `fotu` / `but` di latar belakang Beranda |
| `--mascot-fill` | `#B8F2C6` | Warna isi default maskot (pastel mint, mudah diubah lewat variabel) |
| `--mascot-accent` | `#FFD166` | Aksen *sparkle* / kilau kecil di sekitar maskot penuh |
| `--status-danger` | `#DC2626` | Tombol hapus dan pesan galat |

## 3. Tipografi (self-hosted via `@fontsource`)

Semua font wajib dibundel lokal tanpa CDN.

| Peran | Font | Paket `@fontsource` | Penggunaan |
|---|---|---|---|
| **Display & UI** | Space Grotesk | `@fontsource/space-grotesk` | Headline kapital bertingkat, tombol, label UI |
| **Pixel / Teknis** | Silkscreen | `@fontsource/silkscreen` | Indikator langkah `(1/5)`, counter `(1/4)`, timer, watermark `fotu` / `but` |
| **Teks Strip (Opsi 1)** | Caveat | `@fontsource/caveat` | Pilihan font tulisan tangan untuk stempel tanggal & caption |
| **Teks Strip (Opsi 2)** | Fredoka | `@fontsource/fredoka` | Pilihan font membulat untuk stempel tanggal & caption |

## 4. Logo dan maskot `fotubut`

Semua aset brand berada di `src/assets/brand/` dan **hanya dirender di DOM di luar `<Stage>` Konva**.

### Varian 1: Logomark Ringkas + Wordmark (`logo-mark.svg`, `favicon.svg`)
- **Bentuk:** Badan kotak empuk (*squishy*) dengan sudut melengkung lembut, dua mata kapsul vertikal minimalis, outline `--ink-primary` tebal membulat, **tanpa lengan dan tanpa ornamen sekitar** agar tetap terbaca pada ukuran `24–32 px`.
- **Wordmark:** Teks `fotubut` (huruf kecil) dengan `Space Grotesk` tebal (`font-bold tracking-tight`) di sebelah kanan logomark.
- **Penempatan:** Pojok kiri atas header dan favicon browser.

### Varian 2: Maskot Penuh (`mascot-hero.svg`)
- **Bentuk:** Badan kotak empuk bermata kapsul yang sama, ditambah dua lengan lentur pendek (*noodle arms*) dalam pose menyapa ceria dan 2–3 aksen *sparkle* / kilau *flash* kecil.
- **Animasi:** CSS *keyframe* ringan (mengambang halus atau kedip mata sesekali); otomatis nonaktif bila `prefers-reduced-motion: reduce`.
- **Penempatan:** Beranda, kartu izin kamera, dan kartu loading ekspor.

## 5. Tata letak shell & pemetaan Beranda

### Shell global (semua 5 layar)
- **Desktop (`>= 1024px`):** Kontainer utama berpusat dengan latar `--bg-shell`, bezel `border-2 border-[var(--border-bezel)] rounded-3xl`, padding rapi di atas latar `--bg-outer`.
- **Mobile (`< 640px`):** Margin luar bezel dirampingkan (`p-2` atau penuh layar dengan `rounded-2xl`) agar ruang kerja kamera dan editor maksimal.
- **Header:** Kiri menampilkan logomark + `fotubut` + indikator langkah `(1/5)` berfont pixel; kanan menampilkan kotak kontrol vertikal/kompak berisi toggle `ID | EN` bergaya gelap-terang.

### Komposisi Beranda (`home`)
- **Kiri atas:** Indikator `(1/5)` + headline kapital 3 baris bertingkat (`Space Grotesk` bold).
- **Latar tengah:** Teks pixel putih raksasa terbelah `fotu` (kiri tengah) dan `but` (kanan bawah), `pointer-events-none select-none`.
- **Tengah:** Maskot penuh + 3–4 objek dekoratif SVG 2.5D bertema photobooth (kamera mini oranye, strip 4-cut melayang, lensa/flash) dari `src/assets/hero/`.
- **Kiri bawah:** Deskripsi 2 baris + 2 tombol sejajar: **Mulai Foto** (`--accent-primary`) dan **Upload Galeri** (`--btn-secondary`).
- **Bawah tengah:** Catatan privasi lokal dalam lekukan (*notch*) membulat halus.

### Aturan responsif mobile (`360 × 640` sebagai batas uji minimum)
- Tombol **Mulai Foto** dan **Upload Galeri** wajib terlihat di atas lipatan (*above the fold*) tanpa scroll.
- Ukuran teks pixel `fotu` / `but` diperkecil proporsional dan objek dekoratif samping disembunyikan/diringkas agar tidak menutupi tombol.
- Tidak boleh ada scroll horizontal pada lebar `360 px` maupun `1440 px`.

## 6. Konsistensi di 4 layar lainnya

- **Pilih Frame (`frames`):** Desktop 4 kolom sejajar; mobile grid `2 × 2` dengan tombol konfirmasi menempel di bawah (*sticky bottom bar*). Kartu terpilih wajib memakai cincin `--accent-primary` **dan** ikon centang (bukan warna saja).
- **Kamera (`camera`):** Desktop *viewfinder* `17:12` di kiri dan 4 thumbnail slot + kontrol di kanan; mobile *viewfinder* di atas, 4 thumbnail horizontal di bawahnya, lalu baris kontrol ramah ibu jari.
- **Studio Edit (`studio`):** Desktop kanvas Konva di tengah/kiri dan panel 5 tab di kanan; mobile kanvas di atas, panel 5 tab di bawah, dilengkapi tombol **Perbesar** untuk mode zoom/scroll penuh saat menggambar doodle atau menata stiker.
- **Hasil (`result`):** Pratinjau `<img>` strip foto dengan animasi meluncur keluar (`~1.2s`), tombol **Unduh PNG (HD)** primer, tombol **Bagikan** (kondisional), kotak panduan *long-press* yang disorot pada *in-app browser*, serta aksi **Kembali Edit** dan **Foto Sesi Baru**.