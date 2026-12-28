# 05 · I18N COPY: Kamus Bilingual ID / EN

Seluruh teks antarmuka `fotubut` (termasuk `aria-label`, `alt`, dan `title`) wajib diambil dari `src/i18n/translations.ts` dengan struktur key di bawah ini.

## 1. Aturan bahasa

- **Deteksi awal:** Jika `localStorage.getItem('fotubut-locale')` bernilai `'id'` atau `'en'`, gunakan nilai tersebut. Jika kosong, gunakan `'id'` bila `navigator.language.toLowerCase().startsWith('id')`, selain itu `'en'`.
- **Gaya bahasa:** Santai, singkat, ramah, dan langsung pada tindakan.

## 2. Kamus lengkap (`src/i18n/translations.ts`)

| Key | Bahasa Indonesia (`id`) | English (`en`) |
|---|---|---|
| `brand.name` | `fotubut` | `fotubut` |
| `brand.logoAlt` | `Logo fotubut` | `fotubut logo` |
| `brand.mascotAlt` | `Maskot fotubut` | `fotubut mascot` |
| `header.langToggleLabel` | `Ganti bahasa` | `Switch language` |
| `header.stepLabel` | `Langkah {current} dari 5` | `Step {current} of 5` |
| `common.back` | `Kembali` | `Back` |
| `common.retry` | `Coba Lagi` | `Try Again` |
| `common.confirm` | `Ya, Lanjutkan` | `Yes, Continue` |
| `common.cancel` | `Batal` | `Cancel` |
| `common.close` | `Tutup` | `Close` |
| `hero.headlineLine1` | `JEPRET LUCU` | `SNAP CUTE` |
| `hero.headlineLine2` | `HIAS BEBAS` | `EDIT FREE` |
| `hero.headlineLine3` | `SIMPAN CEPAT` | `SAVE FAST` |
| `hero.description` | `Photobooth 4-cut langsung dari browser. Pilih bingkai, jepret, hias, lalu unduh.` | `4-cut photobooth right in your browser. Pick a frame, snap, decorate, and download.` |
| `hero.ctaStart` | `Mulai Foto` | `Start Photo` |
| `hero.ctaUpload` | `Upload Galeri` | `Upload Gallery` |
| `hero.privacy` | `Foto diproses lokal di browser & tidak pernah diunggah ke server.` | `Photos are processed locally in your browser & never uploaded.` |
| `inApp.bannerText` | `Terbuka di browser aplikasi. Untuk hasil unduhan terbaik, buka di Chrome atau Safari.` | `Opened in an in-app browser. For the best download experience, open in Chrome or Safari.` |
| `inApp.copyLink` | `Salin Tautan` | `Copy Link` |
| `inApp.copied` | `Tautan tersalin!` | `Link copied!` |
| `frames.title` | `Pilih Bingkai 4-Cut` | `Choose a 4-Cut Frame` |
| `frames.subtitle` | `Tenang, bingkai masih bisa diganti lagi nanti di Studio Edit.` | `No worries, you can still switch frames later in the Studio.` |
| `frames.confirm` | `Pakai Bingkai Ini` | `Use This Frame` |
| `frames.coquette` | `Coquette Pastel` | `Coquette Pastel` |
| `frames.dreamy` | `Dreamy Sky` | `Dreamy Sky` |
| `frames.y2k` | `Retro Y2K` | `Retro Y2K` |
| `frames.scrapbook` | `Scrapbook Doodle` | `Scrapbook Doodle` |
| `permission.title` | `Boleh Nyalakan Kamera?` | `Allow Camera Access?` |
| `permission.description` | `Kamera hanya dipakai untuk mengambil 4 foto langsung di perangkatmu. Tidak ada yang disimpan di server.` | `Your camera is only used to take 4 photos right on your device. Nothing is ever sent to a server.` |
| `permission.allow` | `Izinkan Kamera` | `Allow Camera` |
| `permission.useGallery` | `Pakai Galeri Saja` | `Use Gallery Instead` |
| `camera.title` | `Sesi Foto` | `Photo Session` |
| `camera.slotProgress` | `Foto {current} dari 4` | `Photo {current} of 4` |
| `camera.timer` | `Timer` | `Timer` |
| `camera.mirror` | `Cermin` | `Mirror` |
| `camera.flash` | `Flash Layar` | `Screen Flash` |
| `camera.startCapture` | `Mulai Jepret` | `Start Shooting` |
| `camera.stopCapture` | `Hentikan` | `Stop` |
| `camera.retakeSlot` | `Ulangi Foto Ini` | `Retake This Shot` |
| `camera.switchToGallery` | `Pilih dari Galeri` | `Pick from Gallery` |
| `camera.switchToCamera` | `Pakai Kamera` | `Use Camera` |
| `camera.galleryHint` | `Foto portrait akan dipotong otomatis ke rasio 17:12 di bagian tengah.` | `Portrait photos are automatically center-cropped to a 17:12 ratio.` |
| `camera.tooManyFiles` | `Hanya 4 foto pertama yang dimasukkan ke slot kosong.` | `Only the first 4 photos were added to empty slots.` |
| `camera.nextStudio` | `Lanjut ke Studio` | `Go to Studio` |
| `editor.title` | `Studio Edit` | `Edit Studio` |
| `editor.tabFrame` | `Bingkai` | `Frame` |
| `editor.tabFilter` | `Filter` | `Filter` |
| `editor.tabSticker` | `Stiker` | `Sticker` |
| `editor.tabDoodle` | `Coretan` | `Doodle` |
| `editor.tabText` | `Teks` | `Text` |
| `editor.zoomIn` | `Perbesar` | `Zoom In` |
| `editor.zoomOut` | `Perkecil` | `Fit Screen` |
| `editor.stickerLimit` | `Maksimal 30 stiker per strip.` | `Maximum 30 stickers per strip.` |
| `editor.deleteSticker` | `Hapus Stiker` | `Delete Sticker` |
| `editor.doodleSize` | `Ukuran Kuas` | `Brush Size` |
| `editor.doodleUndo` | `Urungkan` | `Undo` |
| `editor.doodleClear` | `Hapus Semua` | `Clear All` |
| `editor.doodleClearConfirm` | `Hapus semua coretan di strip ini?` | `Clear all doodles on this strip?` |
| `editor.dateToggle` | `Tampilkan Tanggal` | `Show Date Stamp` |
| `editor.captionLabel` | `Caption Pendek` | `Short Caption` |
| `editor.captionPlaceholder` | `Tulis momenmu...` | `Write your moment...` |
| `editor.fontLabel` | `Gaya Huruf` | `Font Style` |
| `editor.done` | `Selesai & Lihat Hasil` | `Finish & Preview` |
| `filters.original` | `Asli` | `Original` |
| `filters.warmFilm` | `Warm Film` | `Warm Film` |
| `filters.softPastel` | `Soft Pastel` | `Soft Pastel` |
| `filters.retroBw` | `Retro B&W` | `Retro B&W` |
| `filters.peachy` | `Peachy` | `Peachy` |
| `stickers.hint` | `Ketuk stiker untuk menambahkan, lalu geser atau putar di kanvas.` | `Tap a sticker to add, then drag or rotate it on the canvas.` |
| `colors.black` | `Hitam` | `Black` |
| `colors.white` | `Putih` | `White` |
| `colors.orange` | `Oranye` | `Orange` |
| `colors.pink` | `Merah Muda` | `Pink` |
| `colors.blue` | `Biru Langit` | `Sky Blue` |
| `colors.mint` | `Mint` | `Mint` |
| `colors.yellow` | `Kuning` | `Yellow` |
| `colors.purple` | `Ungu` | `Purple` |
| `result.title` | `Strip Fotomu Siap!` | `Your Photo Strip is Ready!` |
| `result.download` | `Unduh PNG (HD)` | `Download PNG (HD)` |
| `result.share` | `Bagikan` | `Share` |
| `result.backEdit` | `Kembali Edit` | `Back to Edit` |
| `result.newSession` | `Foto Sesi Baru` | `New Session` |
| `result.newSessionConfirm` | `Mulai sesi baru? Foto dan hiasan saat ini akan dihapus.` | `Start a new session? Current photos and edits will be cleared.` |
| `result.inAppHint` | `Dibuka dari IG/TikTok & tombol unduh macet? Tekan lama fotonya lalu pilih Simpan. Jika tetap tidak muncul, buka tautan di Chrome atau Safari (foto perlu diambil ulang di sana).` | `Opened in IG/TikTok & download stuck? Long-press the image to save. If that still fails, open the link in Chrome or Safari (you will need to retake photos there).` |
| `result.imageAlt` | `Hasil photo strip 4-cut` | `4-cut photo strip result` |
| `errors.deniedTitle` | `Izin Kamera Ditolak` | `Camera Permission Denied` |
| `errors.deniedDesc` | `Aktifkan izin kamera di ikon gembok/pengaturan browser lalu tekan Coba Lagi, atau unggah foto dari galeri.` | `Enable camera access in your browser settings and tap Try Again, or upload photos from your gallery.` |
| `errors.noCamera` | `Kamera tidak ditemukan di perangkat ini. Kamu tetap bisa memakai foto dari galeri.` | `No camera found on this device. You can still upload photos from your gallery.` |
| `errors.cameraBusy` | `Kamera sedang dipakai aplikasi lain. Tutup aplikasi tersebut lalu coba lagi.` | `Camera is in use by another app. Close it and try again.` |
| `errors.httpsRequired` | `Akses kamera membutuhkan koneksi aman (HTTPS).` | `Camera access requires a secure connection (HTTPS).` |
| `errors.shareFailed` | `Gagal membagikan foto. Silakan gunakan tombol Unduh PNG.` | `Could not share the photo. Please use Download PNG instead.` |