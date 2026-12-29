export type Locale = 'id' | 'en';

export const LOCALE_STORAGE_KEY = 'fotubut-locale';

const id = {
  'brand.name': 'fotubut',
  'brand.logoAlt': 'Logo fotubut',
  'brand.mascotAlt': 'Maskot fotubut',
  'header.langToggleLabel': 'Ganti bahasa',
  'header.stepLabel': 'Langkah {current} dari 5',
  'common.back': 'Kembali',
  'common.retry': 'Coba Lagi',
  'common.confirm': 'Ya, Lanjutkan',
  'common.cancel': 'Batal',
  'common.close': 'Tutup',
  'hero.headlineLine1': 'JEPRET LUCU',
  'hero.headlineLine2': 'HIAS BEBAS',
  'hero.headlineLine3': 'SIMPAN CEPAT',
  'hero.description':
    'Photobooth 4-cut langsung dari browser. Pilih bingkai, jepret, hias, lalu unduh.',
  'hero.ctaStart': 'Mulai Foto',
  'hero.ctaUpload': 'Upload Galeri',
  'hero.privacy':
    'Foto diproses lokal di browser & tidak pernah diunggah ke server.',
  'hero.specTag': '4-CUT',
  'hero.specSub': 'PNG 1200×3600',
  'inApp.bannerText':
    'Terbuka di browser aplikasi. Untuk hasil unduhan terbaik, buka di Chrome atau Safari.',
  'inApp.copyLink': 'Salin Tautan',
  'inApp.copied': 'Tautan tersalin!',
  'frames.title': 'Pilih Bingkai 4-Cut',
  'frames.subtitle':
    'Tenang, bingkai masih bisa diganti lagi nanti di Studio Edit.',
  'frames.confirm': 'Pakai Bingkai Ini',
  'frames.coquette': 'Coquette Pastel',
  'frames.dreamy': 'Dreamy Sky',
  'frames.y2k': 'Retro Y2K',
  'frames.scrapbook': 'Scrapbook Doodle',
  'permission.title': 'Boleh Nyalakan Kamera?',
  'permission.description':
    'Kamera hanya dipakai untuk mengambil 4 foto langsung di perangkatmu. Tidak ada yang disimpan di server.',
  'permission.allow': 'Izinkan Kamera',
  'permission.useGallery': 'Pakai Galeri Saja',
  'camera.title': 'Sesi Foto',
  'camera.slotProgress': 'Foto {current} dari 4',
  'camera.timer': 'Timer',
  'camera.mirror': 'Cermin',
  'camera.flash': 'Flash Layar',
  'camera.startCapture': 'Mulai Jepret',
  'camera.stopCapture': 'Hentikan',
  'camera.retakeSlot': 'Ulangi Foto Ini',
  'camera.switchToGallery': 'Pilih dari Galeri',
  'camera.switchToCamera': 'Pakai Kamera',
  'camera.galleryHint':
    'Foto portrait akan dipotong otomatis ke rasio 17:12 di bagian tengah.',
  'camera.tooManyFiles':
    'Hanya 4 foto pertama yang dimasukkan ke slot kosong.',
  'camera.nextStudio': 'Lanjut ke Studio',
  'editor.title': 'Studio Edit',
  'editor.tabFrame': 'Bingkai',
  'editor.tabFilter': 'Filter',
  'editor.tabSticker': 'Stiker',
  'editor.tabDoodle': 'Coretan',
  'editor.tabText': 'Teks',
  'editor.zoomIn': 'Perbesar',
  'editor.zoomOut': 'Perkecil',
  'editor.stickerLimit': 'Maksimal 30 stiker per strip.',
  'editor.deleteSticker': 'Hapus Stiker',
  'editor.doodleSize': 'Ukuran Kuas',
  'editor.doodleUndo': 'Urungkan',
  'editor.doodleClear': 'Hapus Semua',
  'editor.doodleClearConfirm': 'Hapus semua coretan di strip ini?',
  'editor.dateToggle': 'Tampilkan Tanggal',
  'editor.captionLabel': 'Caption Pendek',
  'editor.captionPlaceholder': 'Tulis momenmu...',
  'editor.fontLabel': 'Gaya Huruf',
  'editor.done': 'Selesai & Lihat Hasil',
  'filters.original': 'Asli',
  'filters.warmFilm': 'Warm Film',
  'filters.softPastel': 'Soft Pastel',
  'filters.retroBw': 'Retro B&W',
  'filters.peachy': 'Peachy',
  'stickers.hint':
    'Ketuk stiker untuk menambahkan, lalu geser atau putar di kanvas.',
  'stickers.presetsLabel': 'Template Stiker',
  'stickers.presetNone': 'Tanpa Template',
  'stickers.preset.sweetRibbon': 'Pita Manis',
  'stickers.preset.skySparkle': 'Langit Berkilau',
  'stickers.preset.y2kPop': 'Pop Y2K',
  'stickers.preset.royalCute': 'Mahkota Imut',
  'stickers.preset.berryBloom': 'Bunga & Beri',
  'stickers.preset.sunnySmile': 'Senyum Ceria',
  'stickers.preset.tapeScrap': 'Klise Selotip',
  'stickers.preset.thunderCool': 'Kilat Keren',
  'stickers.preset.dreamCloud': 'Awan Mimpi',
  'stickers.preset.loveLetter': 'Surat Cinta',
  'stickers.preset.partyMix': 'Pesta Stiker',
  'stickers.preset.minimalCorners': 'Sudut Minimalis',
  'stickers.preset.tokyoSakura': 'Tokyo Sakura',
  'stickers.preset.parisCafe': 'Kafe Paris',
  'stickers.preset.seoulPop': 'Pop Seoul',
  'stickers.preset.baliSunny': 'Cerah Bali',
  'stickers.categoriesLabel': 'Kategori stiker',
  'stickers.category.all': 'Semua',
  'stickers.category.cute': 'Lucu',
  'stickers.category.japan': 'Jepang',
  'stickers.category.paris': 'Paris',
  'stickers.category.korea': 'Korea',
  'stickers.category.indonesia': 'Indonesia',
  'stickers.item.ribbonPink': 'Pita pastel',
  'stickers.item.sparkleGold': 'Bintang kilau emas',
  'stickers.item.cloudFluffy': 'Awan lembut',
  'stickers.item.heartCute': 'Hati imut',
  'stickers.item.pixelStar': 'Bintang pixel',
  'stickers.item.washiTape': 'Washi tape',
  'stickers.item.sunglassesPixel': 'Kacamata pixel',
  'stickers.item.flowerDaisy': 'Bunga aster',
  'stickers.item.crownMini': 'Mahkota mungil',
  'stickers.item.strawberry': 'Stroberi pastel',
  'stickers.item.lightningPop': 'Petir ceria',
  'stickers.item.smileStamp': 'Stempel senyum',
  'stickers.item.jpSakura': 'Sakura Jepang',
  'stickers.item.jpOnigiri': 'Onigiri senyum',
  'stickers.item.jpTorii': 'Gerbang Torii',
  'stickers.item.jpManeki': 'Maneki-neko',
  'stickers.item.frEiffel': 'Menara Eiffel',
  'stickers.item.frCroissant': 'Croissant hangat',
  'stickers.item.frBeret': 'Topi baret Paris',
  'stickers.item.frCoffee': 'Kopi kafe',
  'stickers.item.krNamsan': 'Menara Namsan',
  'stickers.item.krBungeoppang': 'Kue bungeoppang',
  'stickers.item.krFingerHeart': 'Finger heart',
  'stickers.item.krCassette': 'Kaset retro',
  'stickers.item.idFrangipani': 'Bunga kamboja Bali',
  'stickers.item.idCoconut': 'Kelapa muda pantai',
  'stickers.item.idMonas': 'Monas mini',
  'stickers.item.idFan': 'Kipas batik',
  'colors.black': 'Hitam',
  'colors.white': 'Putih',
  'colors.orange': 'Oranye',
  'colors.pink': 'Merah Muda',
  'colors.blue': 'Biru Langit',
  'colors.mint': 'Mint',
  'colors.yellow': 'Kuning',
  'colors.purple': 'Ungu',
  'result.title': 'Strip Fotomu Siap!',
  'result.download': 'Unduh PNG (HD)',
  'result.share': 'Bagikan',
  'result.backEdit': 'Kembali Edit',
  'result.newSession': 'Foto Sesi Baru',
  'result.newSessionConfirm':
    'Mulai sesi baru? Foto dan hiasan saat ini akan dihapus.',
  'result.inAppHint':
    'Dibuka dari IG/TikTok & tombol unduh macet? Tekan lama fotonya lalu pilih Simpan. Jika tetap tidak muncul, buka tautan di Chrome atau Safari (foto perlu diambil ulang di sana).',
  'result.imageAlt': 'Hasil photo strip 4-cut',
  'result.exporting': 'Menyiapkan strip fotomu...',
  'errors.deniedTitle': 'Izin Kamera Ditolak',
  'errors.deniedDesc':
    'Aktifkan izin kamera di ikon gembok/pengaturan browser lalu tekan Coba Lagi, atau unggah foto dari galeri.',
  'errors.noCamera':
    'Kamera tidak ditemukan di perangkat ini. Kamu tetap bisa memakai foto dari galeri.',
  'errors.cameraBusy':
    'Kamera sedang dipakai aplikasi lain. Tutup aplikasi tersebut lalu coba lagi.',
  'errors.httpsRequired':
    'Akses kamera membutuhkan koneksi aman (HTTPS).',
  'errors.cameraGeneric':
    'Kamera tidak dapat dibuka saat ini. Coba lagi atau pakai foto dari galeri.',
  'errors.invalidImageFile':
    'Format file tidak didukung. Pilih foto JPEG, PNG, atau WebP.',
  'errors.shareFailed':
    'Gagal membagikan foto. Silakan gunakan tombol Unduh PNG.',
} as const;

export type TranslationKey = keyof typeof id;

const en: Record<TranslationKey, string> = {
  'brand.name': 'fotubut',
  'brand.logoAlt': 'fotubut logo',
  'brand.mascotAlt': 'fotubut mascot',
  'header.langToggleLabel': 'Switch language',
  'header.stepLabel': 'Step {current} of 5',
  'common.back': 'Back',
  'common.retry': 'Try Again',
  'common.confirm': 'Yes, Continue',
  'common.cancel': 'Cancel',
  'common.close': 'Close',
  'hero.headlineLine1': 'SNAP CUTE',
  'hero.headlineLine2': 'EDIT FREE',
  'hero.headlineLine3': 'SAVE FAST',
  'hero.description':
    '4-cut photobooth right in your browser. Pick a frame, snap, decorate, and download.',
  'hero.ctaStart': 'Start Photo',
  'hero.ctaUpload': 'Upload Gallery',
  'hero.privacy':
    'Photos are processed locally in your browser & never uploaded.',
  'hero.specTag': '4-CUT',
  'hero.specSub': 'PNG 1200×3600',
  'inApp.bannerText':
    'Opened in an in-app browser. For the best download experience, open in Chrome or Safari.',
  'inApp.copyLink': 'Copy Link',
  'inApp.copied': 'Link copied!',
  'frames.title': 'Choose a 4-Cut Frame',
  'frames.subtitle':
    'No worries, you can still switch frames later in the Studio.',
  'frames.confirm': 'Use This Frame',
  'frames.coquette': 'Coquette Pastel',
  'frames.dreamy': 'Dreamy Sky',
  'frames.y2k': 'Retro Y2K',
  'frames.scrapbook': 'Scrapbook Doodle',
  'permission.title': 'Allow Camera Access?',
  'permission.description':
    'Your camera is only used to take 4 photos right on your device. Nothing is ever sent to a server.',
  'permission.allow': 'Allow Camera',
  'permission.useGallery': 'Use Gallery Instead',
  'camera.title': 'Photo Session',
  'camera.slotProgress': 'Photo {current} of 4',
  'camera.timer': 'Timer',
  'camera.mirror': 'Mirror',
  'camera.flash': 'Screen Flash',
  'camera.startCapture': 'Start Shooting',
  'camera.stopCapture': 'Stop',
  'camera.retakeSlot': 'Retake This Shot',
  'camera.switchToGallery': 'Pick from Gallery',
  'camera.switchToCamera': 'Use Camera',
  'camera.galleryHint':
    'Portrait photos are automatically center-cropped to a 17:12 ratio.',
  'camera.tooManyFiles':
    'Only the first 4 photos were added to empty slots.',
  'camera.nextStudio': 'Go to Studio',
  'editor.title': 'Edit Studio',
  'editor.tabFrame': 'Frame',
  'editor.tabFilter': 'Filter',
  'editor.tabSticker': 'Sticker',
  'editor.tabDoodle': 'Doodle',
  'editor.tabText': 'Text',
  'editor.zoomIn': 'Zoom In',
  'editor.zoomOut': 'Fit Screen',
  'editor.stickerLimit': 'Maximum 30 stickers per strip.',
  'editor.deleteSticker': 'Delete Sticker',
  'editor.doodleSize': 'Brush Size',
  'editor.doodleUndo': 'Undo',
  'editor.doodleClear': 'Clear All',
  'editor.doodleClearConfirm': 'Clear all doodles on this strip?',
  'editor.dateToggle': 'Show Date Stamp',
  'editor.captionLabel': 'Short Caption',
  'editor.captionPlaceholder': 'Write your moment...',
  'editor.fontLabel': 'Font Style',
  'editor.done': 'Finish & Preview',
  'filters.original': 'Original',
  'filters.warmFilm': 'Warm Film',
  'filters.softPastel': 'Soft Pastel',
  'filters.retroBw': 'Retro B&W',
  'filters.peachy': 'Peachy',
  'stickers.hint':
    'Tap a sticker to add, then drag or rotate it on the canvas.',
  'stickers.presetsLabel': 'Sticker Presets',
  'stickers.presetNone': 'None',
  'stickers.preset.sweetRibbon': 'Sweet Ribbon',
  'stickers.preset.skySparkle': 'Sky Sparkle',
  'stickers.preset.y2kPop': 'Y2K Pop',
  'stickers.preset.royalCute': 'Cute Royal',
  'stickers.preset.berryBloom': 'Berry Bloom',
  'stickers.preset.sunnySmile': 'Sunny Smile',
  'stickers.preset.tapeScrap': 'Tape Scrap',
  'stickers.preset.thunderCool': 'Cool Bolt',
  'stickers.preset.dreamCloud': 'Dream Cloud',
  'stickers.preset.loveLetter': 'Love Letter',
  'stickers.preset.partyMix': 'Party Mix',
  'stickers.preset.minimalCorners': 'Minimal Corners',
  'stickers.preset.tokyoSakura': 'Tokyo Sakura',
  'stickers.preset.parisCafe': 'Paris Cafe',
  'stickers.preset.seoulPop': 'Seoul Pop',
  'stickers.preset.baliSunny': 'Bali Sunny',
  'stickers.categoriesLabel': 'Sticker categories',
  'stickers.category.all': 'All',
  'stickers.category.cute': 'Cute',
  'stickers.category.japan': 'Japan',
  'stickers.category.paris': 'Paris',
  'stickers.category.korea': 'Korea',
  'stickers.category.indonesia': 'Indonesia',
  'stickers.item.ribbonPink': 'Pastel ribbon',
  'stickers.item.sparkleGold': 'Gold sparkle',
  'stickers.item.cloudFluffy': 'Fluffy cloud',
  'stickers.item.heartCute': 'Cute heart',
  'stickers.item.pixelStar': 'Pixel star',
  'stickers.item.washiTape': 'Washi tape',
  'stickers.item.sunglassesPixel': 'Pixel sunglasses',
  'stickers.item.flowerDaisy': 'Daisy flower',
  'stickers.item.crownMini': 'Mini crown',
  'stickers.item.strawberry': 'Pastel strawberry',
  'stickers.item.lightningPop': 'Pop lightning',
  'stickers.item.smileStamp': 'Smile stamp',
  'stickers.item.jpSakura': 'Sakura blossom',
  'stickers.item.jpOnigiri': 'Smiling onigiri',
  'stickers.item.jpTorii': 'Torii gate',
  'stickers.item.jpManeki': 'Maneki-neko',
  'stickers.item.frEiffel': 'Eiffel Tower',
  'stickers.item.frCroissant': 'Warm croissant',
  'stickers.item.frBeret': 'Parisian beret',
  'stickers.item.frCoffee': 'Cafe coffee cup',
  'stickers.item.krNamsan': 'Namsan Tower',
  'stickers.item.krBungeoppang': 'Bungeoppang pastry',
  'stickers.item.krFingerHeart': 'Finger heart',
  'stickers.item.krCassette': 'Retro cassette',
  'stickers.item.idFrangipani': 'Bali frangipani',
  'stickers.item.idCoconut': 'Beach coconut',
  'stickers.item.idMonas': 'Mini Monas',
  'stickers.item.idFan': 'Batik hand fan',
  'colors.black': 'Black',
  'colors.white': 'White',
  'colors.orange': 'Orange',
  'colors.pink': 'Pink',
  'colors.blue': 'Sky Blue',
  'colors.mint': 'Mint',
  'colors.yellow': 'Yellow',
  'colors.purple': 'Purple',
  'result.title': 'Your Photo Strip is Ready!',
  'result.download': 'Download PNG (HD)',
  'result.share': 'Share',
  'result.backEdit': 'Back to Edit',
  'result.newSession': 'New Session',
  'result.newSessionConfirm':
    'Start a new session? Current photos and edits will be cleared.',
  'result.inAppHint':
    'Opened in IG/TikTok & download stuck? Long-press the image to save. If that still fails, open the link in Chrome or Safari (you will need to retake photos there).',
  'result.imageAlt': '4-cut photo strip result',
  'result.exporting': 'Preparing your photo strip...',
  'errors.deniedTitle': 'Camera Permission Denied',
  'errors.deniedDesc':
    'Enable camera access in your browser settings and tap Try Again, or upload photos from your gallery.',
  'errors.noCamera':
    'No camera found on this device. You can still upload photos from your gallery.',
  'errors.cameraBusy':
    'Camera is in use by another app. Close it and try again.',
  'errors.httpsRequired':
    'Camera access requires a secure connection (HTTPS).',
  'errors.cameraGeneric':
    'Could not open the camera right now. Try again or use photos from your gallery.',
  'errors.invalidImageFile':
    'Unsupported file format. Please choose a JPEG, PNG, or WebP photo.',
  'errors.shareFailed':
    'Could not share the photo. Please use Download PNG instead.',
};

export const translations: Record<Locale, Record<TranslationKey, string>> = {
  id,
  en,
};

export function detectInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'id' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted webviews.
  }

  if (
    typeof navigator !== 'undefined' &&
    navigator.language.toLowerCase().startsWith('id')
  ) {
    return 'id';
  }
  return 'en';
}

export function saveLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage access errors in restricted webviews.
  }
}

export function t(
  locale: Locale,
  key: TranslationKey,
  params?: Record<string, string | number>,
): string {
  const template = translations[locale][key];
  if (!params) {
    return template;
  }
  return template.replace(/\{(\w+)\}/g, (match, token: string) =>
    token in params ? String(params[token]) : match,
  );
}
