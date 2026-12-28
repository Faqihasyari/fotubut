# 04 · FRAMES AND ASSETS: Spesifikasi 4 Frame 4-Cut & Aset

Dokumen ini mengunci koordinat matematis 4 template frame Strip 4-cut vertikal, struktur manifest `src/config/frames.ts`, katalog stiker, serta aset brand dan hero.

## 1. Geometri kanvas seragam (`1200 × 3600 px`)

Keempat frame menggunakan dimensi dan posisi lubang foto yang identik agar pengguna dapat berganti frame di Studio Edit tanpa menggeser foto maupun merusak tata letak.

- **Ukuran kanvas:** `1200 × 3600 px` (rasio `2:6`)
- **Margin kiri & kanan:** `90 px`
- **Ukuran tiap slot foto:** `1020 × 720 px` (rasio tepat `17:12`)
- **Jarak vertikal antar slot:** `60 px`
- **Area header atas:** `y = 0` s.d. `120` (`120 px`)
- **Area footer bawah (tanggal & caption):** `y = 3180` s.d. `3600` (`420 px`)

### Koordinat 4 slot foto `[x, y, w, h]`

| Slot | `x` | `y` | `w` | `h` | Rentang Y |
|---|---|---|---|---|---|
| **Slot 1** | `90` | `120` | `1020` | `720` | `120 – 840` |
| **Slot 2** | `90` | `900` | `1020` | `720` | `900 – 1620` |
| **Slot 3** | `90` | `1680` | `1020` | `720` | `1680 – 2400` |
| **Slot 4** | `90` | `2460` | `1020` | `720` | `2460 – 3180` |

### Zona aman teks footer
- **Stempel tanggal (`DD.MM.YYYY`):** berpusat horizontal di `x = 600`, `y = 3250`, ukuran font `48 px`.
- **Caption pendek (maks. 24 karakter):** berpusat horizontal di `x = 600`, `y = 3330`, lebar maksimum `960 px`, ukuran font `64 px`.

## 2. Spesifikasi 4 template frame SVG (`src/assets/frames/`)

Setiap file SVG wajib memiliki `viewBox="0 0 1200 3600"`, menggunakan `<mask>` atau `fill-rule="evenodd"` sehingga keempat area slot benar-benar transparan, dan **dilarang memuat `<text>`, font eksternal, `<image>`, logo, atau nama `fotubut`**.

| ID Frame | File SVG | Gaya Visual | Palet & Ornamen | Warna Teks Footer |
|---|---|---|---|---|
| `coquette-pastel` | `coquette-pastel.svg` | Coquette Pastel | Latar `#FFF1F4`, polkadot lembut `#F9C6D3`, pita & renda tipis `#F08CA8` di sudut slot | `#6B3A48` |
| `dreamy-sky` | `dreamy-sky.svg` | Dreamy Sky | Latar `#EBF6FF`, awan putih `#FFFFFF`, bintang *sparkle* `#FFD966` & gelembung `#9ED2FF` | `#234B7A` |
| `retro-y2k` | `retro-y2k.svg` | Retro Y2K Stickerbook | Latar `#EFE7FF`, aksen mint `#B5F5DC`, garis tepi `#252436`, *washi tape* & kilau pixel | `#252436` |
| `scrapbook-doodle` | `scrapbook-doodle.svg` | Scrapbook Doodle | Latar kertas krem `#FDF5E6`, coretan tangan `#FF9B42` & `#FFD166`, garis jahit putus-putus | `#4A3728` |

## 3. Struktur manifest (`src/config/frames.ts`)

```ts
export interface SlotRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface FrameConfig {
  id: 'coquette-pastel' | 'dreamy-sky' | 'retro-y2k' | 'scrapbook-doodle';
  nameKey: string;          // Key di translations.ts
  svgSrc: string;           // Import statis Vite
  canvasWidth: 1200;
  canvasHeight: 3600;
  footerTextColor: string;
  dateY: number;
  captionY: number;
  slots: [SlotRect, SlotRect, SlotRect, SlotRect];
}
```

## 4. Katalog stiker SVG (`src/assets/stickers/`)

Siapkan 12 stiker SVG orisinal transparan (`viewBox="0 0 200 200"`, tanpa teks merek, ukuran default saat ditambahkan ke kanvas `180 × 180 px`):
1. `ribbon-pink.svg` — Pita pastel
2. `sparkle-gold.svg` — Bintang kilau empat sudut
3. `cloud-fluffy.svg` — Awan lembut
4. `heart-cute.svg` — Hati bergaris tepi tebal
5. `pixel-star.svg` — Bintang pixel retro
6. `washi-tape.svg` — Potongan *washi tape* miring
7. `sunglasses-pixel.svg` — Kacamata pixel lucu
8. `flower-daisy.svg` — Bunga aster sederhana
9. `crown-mini.svg` — Mahkota mungil
10. `strawberry.svg` — Stroberi pastel
11. `lightning-pop.svg` — Petir ceria
12. `smile-stamp.svg` — Stempel senyum minimalis

## 5. Palet warna Doodle Pen (`src/config/stickers.ts`)

8 warna kontras untuk kuas coretan (ukuran kuas `8`, `16`, `32 px` pada ruang desain `1200 × 3600`):
`#1C1C1C` (Hitam), `#FFFFFF` (Putih), `#FF7A00` (Oranye), `#FF6B9E` (Pink), `#5AB2FF` (Biru Langit), `#6EE7B7` (Mint), `#FFD166` (Kuning), `#A78BFA` (Ungu).

## 6. Aset Brand & Hero

- **`src/assets/brand/`:** `logo-mark.svg`, `favicon.svg`, `mascot-hero.svg` (warna isi `--mascot-fill`, outline `--ink-primary`).
- **`src/assets/hero/`:** Komponen ilustrasi SVG 2.5D bertema photobooth (`mini-camera.svg`, `floating-strip.svg`, `flash-badge.svg`) bergaya oranye–putih–charcoal agar serasi dengan shell *warm stone* dan mudah diganti aset PNG 3D transparan di kemudian hari.