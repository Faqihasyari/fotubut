# 03 · TECH ARCH: Arsitektur Teknis, Zustand, dan Konva

Dokumen ini menetapkan struktur proyek, manajemen state, alur kamera WebRTC, susunan layer `react-konva`, dan pipeline ekspor PNG `1200 × 3600 px`.

## 1. Tech stack terkunci

- **Build & Core:** Vite, React 18+, TypeScript (`strict: true`)
- **Styling:** Tailwind CSS
- **State:** Zustand
- **Kanvas & Editor:** `konva`, `react-konva`
- **Ikon & Font:** `lucide-react`, `@fontsource/space-grotesk`, `@fontsource/silkscreen`, `@fontsource/caveat`, `@fontsource/fredoka`
- **Hosting:** Static SPA di Vercel atau Cloudflare Pages (HTTPS wajib untuk kamera)

Tidak menggunakan Express, backend, router URL, UI kit, atau library i18n eksternal.

## 2. Struktur folder

```text
src/
├── assets/
│   ├── brand/            # logo-mark.svg, favicon.svg, mascot-hero.svg
│   ├── hero/             # Ilustrasi SVG 2.5D dekoratif Beranda
│   ├── frames/           # 4 SVG Strip 4-cut vertikal (1200x3600)
│   └── stickers/         # 12–15 SVG stiker transparan
├── config/
│   ├── frames.ts         # Manifest 4 frame, dimensi kanvas, koordinat slot
│   ├── filters.ts        # Definisi 5 preset filter piksel
│   └── stickers.ts       # Manifest katalog stiker & palet warna doodle
├── i18n/
│   └── translations.ts   # Kamus ID & EN bertipe ketat + helper t()
├── hooks/
│   ├── useCamera.ts      # getUserMedia, lifecycle stream, cleanup track
│   ├── useHistoryNav.ts  # Sinkronisasi screen state <-> history.pushState/popstate
│   └── useInAppBrowser.ts# Deteksi in-app browser (IG, TikTok, FB, Line)
├── lib/
│   ├── imageCrop.ts      # Center-crop 17:12 & mirror flip ke Offscreen/HTMLCanvas
│   ├── pixelFilters.ts   # Manipulasi piksel ImageData untuk 5 preset filter
│   └── exportStrip.ts    # Tunggu font, stage.toBlob/toDataURL, download & share
├── store/
│   └── useBoothStore.ts  # Single source of truth untuk seluruh alur 5 layar
└── components/
    ├── layout/
    │   ├── AppShell.tsx  # Bezel warm-stone, header logo, toggle ID|EN, step (x/5)
    │   └── Mascot.tsx    # Wrapper DOM untuk maskot/logo (di luar Stage)
    ├── screens/
    │   ├── HomeScreen.tsx
    │   ├── FramePickerScreen.tsx
    │   ├── CameraScreen.tsx
    │   ├── StudioScreen.tsx
    │   └── ResultScreen.tsx
    └── studio/
        ├── BoothStage.tsx     # Komponen <Stage> react-konva 6 layer
        ├── StickerNode.tsx    # Stiker draggable + Konva.Transformer
        └── StudioToolbar.tsx  # Panel 5 tab (Frame, Filter, Stiker, Doodle, Teks)
```

## 3. Skema state Zustand (`useBoothStore.ts`)

```ts
export type Screen = 'home' | 'frames' | 'camera' | 'studio' | 'result';
export type Locale = 'id' | 'en';
export type CaptureSource = 'camera' | 'gallery';
export type FilterId = 'original' | 'warm-film' | 'soft-pastel' | 'retro-bw' | 'peachy';
export type StripFont = 'Caveat' | 'Fredoka';

export interface PhotoSlot {
  id: string;
  dataUrl: string;          // Hasil crop 1020x720 (rasio 17:12)
  source: CaptureSource;
  mirrored: boolean;        // True hanya jika diambil dari kamera saat mirror aktif
}

export interface StickerItem {
  id: string;
  stickerId: string;
  x: number;                // Koordinat dalam ruang desain 1200x3600
  y: number;
  scaleX: number;           // Batas 0.4 – 3.0
  scaleY: number;
  rotation: number;
}

export interface DoodleLine {
  id: string;
  color: string;
  strokeWidth: number;      // 8 | 16 | 32 px pada ruang desain
  points: number[];         // Pasangan [x1, y1, x2, y2, ...] ruang desain
}

export interface BoothState {
  screen: Screen;
  locale: Locale;           // Disimpan di localStorage ('fotubut-locale')
  captureSource: CaptureSource;
  frameId: string;          // Default: 'coquette-pastel'
  photos: (PhotoSlot | null)[]; // Selalu panjang 4
  retakeSlot: number | null;
  timerSeconds: 3 | 5 | 10; // Default: 3
  mirrorEnabled: boolean;   // Default: true
  screenFlashEnabled: boolean; // Default: false
  filterId: FilterId;       // Default: 'original'
  stickers: StickerItem[];  // Maksimal 30
  selectedStickerId: string | null;
  doodles: DoodleLine[];
  showDateStamp: boolean;   // Default: true
  sessionDate: string | null; // Format DD.MM.YYYY, diisi saat foto pertama masuk
  caption: string;          // Maks 24 code points
  stripFont: StripFont;     // Default: 'Caveat'
  exportedDataUrl: string | null;
}
```

## 4. Alur kamera WebRTC & upload galeri

1. **Permintaan kamera:** `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false })`.
2. **Atribut `<video>` wajib (iOS Safari):** `autoPlay`, `playsInline`, `muted`.
3. **Center-crop 17:12 (`lib/imageCrop.ts`):** Baik tangkapan kamera maupun file galeri dipotong di tengah (*cover*) menjadi kanvas `1020 × 720 px`. Jika berasal dari kamera dan `mirrorEnabled === true`, balik horizontal (`ctx.translate(1020, 0); ctx.scale(-1, 1)`) saat menggambar frame video. Foto galeri tidak pernah di-mirror.
4. **Cleanup wajib:** Saat `CameraScreen` di-unmount atau berpindah layar, panggil `stream.getTracks().forEach((t) => t.stop())`. Hentikan hitung mundur bila `document.visibilityState === 'hidden'`.

## 5. Arsitektur 6 layer `<Stage>` Konva (`BoothStage.tsx`)

Seluruh koordinat internal selalu memakai ruang desain **`1200 × 3600`**. Untuk tampilan layar, terapkan `scaleX={displayScale}` dan `scaleY={displayScale}` pada `<Stage>`, di mana `displayScale = containerWidth / 1200`.

Urutan layer dari bawah ke atas:
1. **Layer 1 — Background & Slot Foto:** 4 komponen `<Image>` ditempatkan persis pada koordinat `[x, y, w, h]` dari `frames.ts`. Gambar yang dimasukkan sudah melalui *pixel filter* (`pixelFilters.ts`) sehingga konsisten di Chrome, Firefox, dan iOS Safari.
2. **Layer 2 — Overlay Frame SVG:** `<Image>` dari template SVG frame terpilih berukuran `1200 × 3600` di `(0, 0)`, `listening={false}`. Tidak pernah di-mirror atau difilter.
3. **Layer 3 — Doodle Pen:** Kumpulan `<Line>` dengan `lineCap="round"` dan `lineJoin="round"`. Saat tab Doodle aktif, event pointer pada `<Stage>` dikonversi ke koordinat desain `(pos.x / displayScale, pos.y / displayScale)` dan `touch-action: none` diterapkan pada pembungkus kanvas.
4. **Layer 4 — Stiker Interaktif:** Kumpulan `StickerNode` (`draggable` saat tab bukan Doodle) dan satu `<Transformer>` yang hanya terpasang pada `selectedStickerId` (skala dibatasi `0.4`–`3.0`).
5. **Layer 5 — Teks Footer:** `<Text>` untuk stempel tanggal (`DD.MM.YYYY`) dan `<Text>` untuk caption (maks 24 karakter) menggunakan `stripFont` (`Caveat` atau `Fredoka`) pada zona footer frame.

*(Catatan: Logo dan maskot `fotubut` tidak pernah masuk ke dalam `<Stage>`.)*

## 6. Pipeline ekspor PNG resolusi tinggi (`exportStrip.ts`)

1. Kosongkan `selectedStickerId` terlebih dahulu dan tunggu satu *animation frame* agar kotak `<Transformer>` hilang dari kanvas.
2. Panggil `await document.fonts.ready` agar font `Caveat` / `Fredoka` terjamin ter-render.
3. Hitung `pixelRatio = 1 / displayScale` sehingga output tepat **`1200 × 3600 px`**.
4. Ekspor lewat `stage.toDataURL({ mimeType: 'image/png', pixelRatio })` untuk ditampilkan sebagai `<img src={exportedDataUrl}>` di `ResultScreen` (mendukung *long-press to save* di iOS/Android & *in-app browser*).
5. Untuk tombol **Unduh PNG (HD)**, konversi ke `Blob`, buat object URL, picu unduhan dengan nama `fotubut-YYYYMMDD-HHmm.png`, lalu panggil `URL.revokeObjectURL(url)` setelah selesai.
6. Untuk tombol **Bagikan**, cek `navigator.canShare?.({ files: [file] })`. Jika pengguna membatalkan lembar bagikan (`AbortError`), abaikan secara tenang tanpa menampilkan error.