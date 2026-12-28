# 06 · BUILD PHASES: Rencana Implementasi Bertahap & QA

Kerjakan satu fase per sesi sesuai `00-RULES.md`. Berhenti di akhir setiap fase, jalankan `npm run lint` dan `npm run build`, lalu laporkan hasil checklist sebelum lanjut.

## Fase 1 · Fondasi, Token, I18N, dan Store

**File yang dibuat:**
- Setup Vite + React + TypeScript (`strict`), Tailwind CSS, Zustand, `konva`, `react-konva`, `lucide-react`, `@fontsource/*`.
- `src/index.css` (token warna & font dari `02-DESIGN-SYSTEM.md`).
- `src/i18n/translations.ts` (kamus lengkap dari `05-I18N-COPY.md`).
- `src/store/useBoothStore.ts` & `src/hooks/useHistoryNav.ts`.

**Checklist verifikasi:**
- [ ] `npm run lint` dan `npm run build` lulus tanpa error.
- [ ] Tidak ada CDN di `index.html` maupun CSS.
- [ ] Pilihan bahasa tersimpan di `localStorage` dan mendeteksi bahasa browser saat pertama buka.

## Fase 2 · Shell UI, Maskot, dan Beranda

**File yang dibuat:**
- `src/assets/brand/logo-mark.svg`, `favicon.svg`, `mascot-hero.svg`.
- `src/assets/hero/` (ilustrasi SVG 2.5D bertema photobooth).
- `src/components/layout/AppShell.tsx`, `Mascot.tsx`.
- `src/hooks/useInAppBrowser.ts`.
- `src/components/screens/HomeScreen.tsx`.

**Checklist verifikasi:**
- [ ] Toggle `ID | EN` mengubah seluruh teks seketika.
- [ ] Pada viewport `360 × 640`, tombol **Mulai Foto** terlihat tanpa scroll dan tidak ada scroll horizontal.
- [ ] Tidak ada elemen brand/robotik/kartu edukasi dari gambar referensi.

## Fase 3 · 4 Template Frame SVG & Layar Pilih Frame

**File yang dibuat:**
- `src/assets/frames/coquette-pastel.svg`, `dreamy-sky.svg`, `retro-y2k.svg`, `scrapbook-doodle.svg`.
- `src/config/frames.ts` (koordinat tepat dari `04-FRAMES-AND-ASSETS.md`).
- `src/components/screens/FramePickerScreen.tsx`.

**Checklist verifikasi:**
- [ ] Keempat SVG memiliki 4 lubang transparan tepat di koordinat slot dan bebas `<text>`/logo.
- [ ] Desktop menampilkan 4 kolom; mobile menampilkan grid `2 × 2` dengan tombol konfirmasi menempel di bawah.
- [ ] Kartu terpilih menampilkan cincin oranye dan ikon centang.

## Fase 4 · Kamera WebRTC & Upload Galeri

**File yang dibuat:**
- `src/hooks/useCamera.ts`, `src/lib/imageCrop.ts`.
- `src/components/screens/CameraScreen.tsx`.

**Checklist verifikasi:**
- [ ] Kartu izin muncul sebelum `getUserMedia` dipanggil; menolak izin menampilkan panduan + jalur galeri.
- [ ] Pratinjau memakai rasio `17:12`, mirror aktif bawaan hanya pada kamera, *screen flash* ~350 ms, jeda antar jepretan 1.2 detik.
- [ ] Retake 1 slot tidak menghapus 3 slot lain; upload galeri bekerja banyak file sekaligus.
- [ ] Meninggalkan layar kamera mematikan lampu indikator kamera (`track.stop()`).
- [ ] Tidak ada tombol ganti kamera depan/belakang maupun efek suara.

## Fase 5 · Studio Edit (Konva 6 Layer)

**File yang dibuat:**
- `src/assets/stickers/*.svg` (12 stiker), `src/config/stickers.ts`, `src/config/filters.ts`.
- `src/lib/pixelFilters.ts`.
- `src/components/studio/BoothStage.tsx`, `StickerNode.tsx`, `StudioToolbar.tsx`.
- `src/components/screens/StudioScreen.tsx`.

**Checklist verifikasi:**
- [ ] 5 tab berfungsi penuh: Frame, Filter (manipulasi piksel), Stiker (maks 30, geser/skala 0.4–3/putar/hapus), Doodle (8 warna, 3 ukuran kuas, undo, hapus semua dengan konfirmasi), Teks (tanggal `DD.MM.YYYY`, caption maks 24 code point, Caveat/Fredoka).
- [ ] Filter dan mirror tidak pernah memengaruhi overlay frame, stiker, doodle, atau teks.
- [ ] Di mobile, tombol **Perbesar** memudahkan coretan dan stiker tanpa memicu scroll halaman tak sengaja.

## Fase 6 · Hasil, Ekspor PNG HD, dan QA Perangkat Nyata

**File yang dibuat:**
- `src/lib/exportStrip.ts`.
- `src/components/screens/ResultScreen.tsx`.

**Checklist verifikasi:**
- [ ] Animasi *print out* ~1.2 detik (langsung tampil jika `prefers-reduced-motion`).
- [ ] PNG hasil unduhan tepat **`1200 × 3600 px`**, bernama `fotubut-YYYYMMDD-HHmm.png`, dan 100% bersih tanpa logo, maskot, watermark, maupun kotak transformer.
- [ ] Font tanggal & caption pada PNG identik dengan pratinjau studio (`await document.fonts.ready`).
- [ ] Tab Network DevTools menunjukkan nol permintaan keluar yang membawa data pengguna.
- [ ] Diuji pada HP nyata (termasuk in-app browser Instagram/TikTok) dan webcam laptop.

---

## Prompt Pembuka untuk Antigravity (Fase 1)

Tempelkan prompt berikut untuk memulai pengerjaan:

```text
Baca seluruh dokumentasi di folder docs/ (00-RULES.md sampai 06-BUILD-PHASES.md) dengan hierarki sumber kebenaran sesuai 00-RULES.md. Kita mulai dari Fase 1 saja (Fondasi, Token, I18N, dan Store). Sebelum menulis kode, sebutkan daftar file yang akan kamu buat atau ubah. Setelah selesai, jalankan `npm run lint` dan `npm run build`, lalu laporkan checklist Fase 1 dan berhenti untuk menunggu konfirmasi saya sebelum lanjut ke Fase 2.
```