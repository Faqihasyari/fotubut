<div align="center">

<img src=".github/assets/readme-banner.svg" alt="fotubut — 100% Client-Side 4-Cut Web Photobooth" width="100%" />

<h3>A joyful, privacy-first 4-cut photobooth studio running entirely in your browser.</h3>

<p>
  <img src="https://img.shields.io/badge/React-19-1C1C1C?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6-1C1C1C?style=for-the-badge&logo=typescript&logoColor=3178C6" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-1C1C1C?style=for-the-badge&logo=vite&logoColor=FFD166" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-1C1C1C?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Konva-10-1C1C1C?style=for-the-badge&logo=html5&logoColor=FF7A00" alt="Konva 10" />
  <img src="https://img.shields.io/badge/Zustand-5-1C1C1C?style=for-the-badge&logo=react&logoColor=B8F2C6" alt="Zustand 5" />
</p>

<p>
  <img src="https://img.shields.io/badge/100%25_Client--Side-B8F2C6?style=for-the-badge&labelColor=1C1C1C" alt="100% Client-Side" />
  <img src="https://img.shields.io/badge/Bilingual_ID_%7C_EN-FF7A00?style=for-the-badge&labelColor=1C1C1C" alt="Bilingual ID / EN" />
  <img src="https://img.shields.io/badge/Output_1200%C3%973600_PNG-FFD166?style=for-the-badge&labelColor=1C1C1C" alt="Output 1200x3600 PNG" />
  <img src="https://img.shields.io/badge/Zero_Watermark-F5F4F1?style=for-the-badge&labelColor=1C1C1C" alt="Zero Watermark" />
</p>

<p>
  <a href="#-why-fotubut">✨ Highlights</a> ·
  <a href="#-user-flow--konva-pipeline">🧭 User Flow</a> ·
  <a href="#-feature-showcase">🎨 Frames &amp; Stickers</a> ·
  <a href="#-tech-stack--project-structure">🛠️ Tech Stack</a> ·
  <a href="#-getting-started">🚀 Getting Started</a> ·
  <a href="#-deployment">🌐 Deploy</a>
</p>

</div>

---

## ✨ Why `fotubut`?

`fotubut` turns any phone or laptop browser into a tactile 4-cut photobooth inspired by Korean/Japanese photo strip booths—without accounts, uploads, watermarks, or external runtime dependencies.

| 🔒 Privacy-First & Zero Backend | 🖼️ Clean HD `1200×3600` PNG |
| :--- | :--- |
| All WebRTC camera streams, `17:12` crops, `ImageData` pixel filters, Konva editing, and PNG exports stay **100% local in your browser**. Photos and captions never leave your device. | Exports crisp vertical 4-cut strips at exact `1200 × 3600 px` with `document.fonts.ready` synchronization and **zero logos, mascots, or watermarks** baked into the image. |

| 📱 Mobile & Desktop Balanced | 🌍 Instant Bilingual (`ID \| EN`) |
| :--- | :--- |
| Tuned for both portrait smartphones (including sticky mobile controls, zoom mode in Studio, and **in-app browser long-press fallback** for Instagram/TikTok) and desktop webcams. | Auto-detects browser language (`id` or `en`), persists preference in `localStorage`, and switches every label, `aria-label`, and error prompt live without losing your photos or edits. |

> [!NOTE]
> **Self-Hosted Zero-CDN Architecture:** Every font (`Space Grotesk`, `Silkscreen`, `Caveat`, `Fredoka`), SVG frame, sticker, and icon is bundled locally via `@fontsource/*`, `lucide-react`, and inline/imported SVG assets—so there are zero runtime CDN fetches.

---

## 🧭 User Flow & Konva Pipeline

`fotubut` runs as a cohesive 5-screen stateful experience (`screen` state in Zustand synced with `window.history` so the browser **Back** button steps gracefully between screens without leaving the app):

```mermaid
flowchart LR
  Home["1. Home<br/>Camera or Gallery CTA<br/>In-App Banner"] --> Frames["2. Frame Picker<br/>4 Vertical 4-Cut SVGs"]
  Frames --> Capture["3. Camera / Gallery<br/>4 Slots (17:12 Crop)"]
  Capture --> Studio["4. Edit Studio<br/>Filter, Stickers, Doodle, Text"]
  Studio --> Result["5. HD Result & Export<br/>1200×3600 PNG + Share"]

  Studio -. "Retake Slot (keeps edits)" .-> Capture
  Studio -. "Switch Frame anytime" .-> Studio
  Result -. "Back to Edit" .-> Studio
  Result -. "New Session (confirm)" .-> Home
```

### Konva `<Stage>` Layer Stack (`1200 × 3600` Design Space)

Studio previews scale responsively on screen using `<Stage scaleX={displayScale} scaleY={displayScale}>` while keeping every coordinate inside the uniform **`1200 × 3600 px`** design space (`4` photo slots of `1020 × 720 px` at `x: 90` and `y: 120 / 900 / 1680 / 2460`):

| Order (Bottom → Top) | Konva Layer / Elements | Key Behavior |
| :---: | :--- | :--- |
| **1** | **Strip Background** | Solid frame tint (`backgroundColor`) filling `1200 × 3600`. |
| **2** | **4 Filtered Photo Slots** | Pixel-filtered (`ImageData`) `17:12` crops placed inside `UNIFORM_SLOTS`. Filters never leak onto frames or stickers. |
| **3** | **SVG Frame Overlay** | Transparent cutout `viewBox="0 0 1200 3600"` artwork with 4 even-odd holes revealing the photos underneath. |
| **4** | **Doodle Pen Layer** | Vector `Konva.Line` strokes (with `touch-action: none` while drawing so mobile pages stay locked). |
| **5** | **Interactive Stickers + `<Transformer>`** | Draggable, rotatable, scalable (`0.4×`–`3.0×`, max `30` stickers). `<Transformer>` is cleared automatically before export. |
| **6** | **Footer Date Stamp & Caption** | Local session date (`DD.MM.YYYY` at `y: 3250`) + optional caption (`≤ 24` code points at `y: 3330`) in bundled `Caveat` or `Fredoka`. |

> [!TIP]
> **Strict Watermark Separation:** The `fotubut` brand logo and squishy mint mascot only live in the application DOM (`BrandLogo` & `Mascot`)—never inside `<Stage>`, frame SVGs, or exported PNGs.

---

## 🎨 Feature Showcase

### 📸 Camera & Gallery Capture
- **Permission Gate First:** Never triggers browser permission pop-ups before the user clicks **Allow Camera** (unless the Permissions API already reports `granted`).
- **Auto-Shot Booth Flow:** Supports `3s`, `5s`, or `10s` countdown timers, fills remaining empty slots sequentially with a `1.2s` review pause between shots, and supports cancelling mid-session or pausing automatically on `visibilitychange`.
- **Conditional Mirror & Screen Flash:** Toggleable horizontal mirror (applied strictly to live preview and camera shots—gallery uploads are never mirrored) plus an optional `~350 ms` white screen-flash overlay for dim rooms.
- **Retake Per Slot & Track Hygiene:** Click any captured thumbnail to retake that single slot without losing the other 3 shots (or existing Studio edits), and automatically executes `track.stop()` on unmount or mode switches.
- **Multi-File Gallery Upload:** Accepts JPEG, PNG, and WebP files with automatic `17:12` (`1020 × 720 px`) center-crop and seamless switching between Camera ↔ Gallery mid-session.

<details>
<summary>🖼️ <strong>4 Vertical 4-Cut SVG Frames</strong> (Uniform 1200×3600 Cutouts)</summary>

| Frame ID | Display Name (EN / ID) | Strip Background | Accent Tint | Vibe |
| :--- | :--- | :---: | :---: | :--- |
| `coquette-pastel` | **Coquette Pastel** | `#FFF1F4` | `#F08CA8` | Soft pastel bows, delicate dots & romantic blush |
| `dreamy-sky` | **Dreamy Sky** | `#EBF6FF` | `#9ED2FF` | Fluffy clouds, twinkles & airy sky-blue borders |
| `retro-y2k` | **Retro Y2K** | `#EFE7FF` | `#B5F5DC` | Washi tape, crisp grid geometry & purple-mint Y2K accents |
| `scrapbook-doodle` | **Scrapbook Doodle** | `#FDF5E6` | `#FF9B42` | Warm craft-paper cream with playful orange hand-drawn accents |

</details>

<details>
<summary>✨ <strong>Edit Studio Toolkit</strong> (5 Pixel Filters, 28 SVG Stickers, 16 Presets, Doodle & Text)</summary>

- **5 `ImageData` Color Filters (Safari-Consistent):** `Original`, `Warm Film`, `Soft Pastel`, `Retro B&W`, and `Peachy` — computed via direct pixel buffers instead of CSS `ctx.filter` so canvas exports match preview identically across WebKit, Chromium, and Firefox.
- **28 Transparent SVG Stickers across 5 Categories:**
  - **Cute (12):** Pastel ribbon, Gold sparkle, Fluffy cloud, Cute heart, Pixel star, Washi tape, Pixel sunglasses, Daisy flower, Mini crown, Pastel strawberry, Pop lightning, Smile stamp.
  - **Japan (4):** Sakura blossom, Smiling onigiri, Torii gate, Maneki-neko.
  - **Paris (4):** Eiffel Tower, Warm croissant, Parisian beret, Cafe coffee cup.
  - **Korea (4):** Namsan Tower, Bungeoppang pastry, Finger heart, Retro cassette.
  - **Indonesia (4):** Bali frangipani, Beach coconut, Mini Monas, Batik hand fan.
- **16 One-Click Curated Presets + Category Filter Chips:**
  - **Cute (12):** *Sweet Ribbon*, *Sky Sparkle*, *Y2K Pop*, *Cute Royal*, *Berry Bloom*, *Sunny Smile*, *Tape Scrap*, *Cool Bolt*, *Dream Cloud*, *Love Letter*, *Party Mix*, *Minimal Corners*.
  - **Travel (4):** *Tokyo Sakura*, *Paris Cafe*, *Seoul Pop*, *Bali Sunny*.
  - Every preset places `6`–`8` stickers neatly along slot corners/edges (never covering center faces or the footer text zone) and remains **100% editable** manually (drag, resize, rotate, delete, or mix up to `30` stickers).
- **Doodle Pen:** `8` colors (`Black`, `White`, `Orange`, `Pink`, `Sky Blue`, `Mint`, `Yellow`, `Purple`), `3` stroke widths (`8`, `16`, `32 px` in design space), step-by-step **Undo**, and **Clear All** confirmation.
- **Date Stamp & Caption:** Toggleable local date stamp (`DD.MM.YYYY`), Unicode-safe `24` code-point caption limit (safe against emoji & paste overflow), and bundled `Caveat` or `Fredoka` font styling.

</details>

### 📤 Result & HD Export
- **Photobooth Print-Out Animation:** Strip slides smoothly out of the dispenser chute (`~1.2s`) and disables motion automatically when `prefers-reduced-motion: reduce` is enabled.
- **Data URL `<img>` & In-App Browser Guidance:** Renders the final PNG as a native `<img>` Data URL so **long-press to save** works inside Instagram/TikTok in-app browsers, paired with a persistent fallback tip that highlights automatically in WebViews.
- **Download & Native Web Share:** Saves `fotubut-YYYYMMDD-HHmm.png` (`1200 × 3600 px`), shows **Share** only when `navigator.canShare({ files })` is supported, and treats user-cancelled shares (`AbortError`) silently without error alerts.

---

## 🛠️ Tech Stack & Project Structure

| Layer | Technology | Role in `fotubut` |
| :--- | :--- | :--- |
| **Framework** | React `19` + TypeScript `~6.0` | Strictly typed UI components & state rendering (`tsc --noEmit` enforced in lint) |
| **Bundler & CSS** | Vite `8` + Tailwind CSS `v4` (`@tailwindcss/vite`) | Fast ESM builds with `@theme` warm-stone design tokens |
| **2D Canvas** | Konva `10` + `react-konva` `19` | `1200×3600` design-space layering, touch/mouse `<Transformer>`, PNG stage export |
| **State** | Zustand `5` | Unified booth store with session retention, `retakeSlot`, and `resetSession()` |
| **Typography & Icons** | `@fontsource/*` + `lucide-react` | Self-hosted `Space Grotesk`, `Silkscreen`, `Caveat`, `Fredoka` + crisp SVG icons |

```text
src/
├── assets/
│   ├── brand/          # Header logomark & home mascot SVGs
│   ├── frames/         # 4 transparent-cutout 1200x3600 4-cut frame SVGs
│   ├── hero/           # Decorative 2.5D photobooth hero illustrations
│   └── stickers/       # 28 transparent SVG stickers (12 Cute + 16 Travel)
├── components/
│   ├── camera/         # Friendly permission gate & error/gallery fallback cards
│   ├── layout/         # AppShell, AmbientBackground, Mascot, InAppBanner
│   ├── screens/        # HomeScreen, FramePickerScreen, CameraScreen, StudioScreen, ResultScreen
│   └── studio/         # BoothStage, StickerNode (Transformer), StudioToolbar (5 tabs)
├── config/             # UNIFORM_SLOTS frame manifest, filter presets, sticker & preset catalogs
├── hooks/              # useCamera (WebRTC + cleanup), useHistoryNav, useInAppBrowser
├── i18n/               # Strictly typed bilingual ID / EN dictionary (149 keys) & t() helper
├── lib/                # 17:12 imageCrop, pixelFilters (ImageData), exportStrip (PNG + Web Share)
└── store/              # useBoothStore (Zustand state + constants)
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `20+` (or `18 LTS+`) and **npm**
- A modern browser (`Chrome`, `Edge`, `Safari`, or `Firefox`) — note that `localhost` counts as a secure context for WebRTC camera testing

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/Faqihasyari/fotubut.git
cd fotubut

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

### Available Scripts

| Command | Script Definition | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | `vite` | Launches the local dev server with HMR |
| `npm run lint` | `tsc -p tsconfig.app.json --noEmit && tsc -p tsconfig.node.json --noEmit && eslint .` | Runs full app/node TypeScript type-checking and ESLint |
| `npm run build` | `tsc -b && vite build` | Builds the production static bundle into `dist/` |
| `npm run preview` | `vite preview` | Previews the built `dist/` bundle locally |

---

## 🌐 Deployment

Because `fotubut` has zero backend dependencies, it deploys cleanly to any static hosting provider:

| Platform | Build Command | Output Directory |
| :--- | :--- | :--- |
| **Vercel** | `npm run build` | `dist` |
| **Cloudflare Pages** | `npm run build` | `dist` |

> [!IMPORTANT]
> **HTTPS Required in Production:** Browsers block `navigator.mediaDevices.getUserMedia()` on insecure `http://` origins (outside `localhost`). Ensure HTTPS is enabled on your custom domain so live camera capture works on mobile and desktop.

---

## 📐 v1 Scope & Design Principles

To keep `fotubut` fast, focused, and completely private in v1, the following boundaries are intentional by design:
- **No backend, accounts, or analytics:** Zero API servers, cloud storage, or outbound telemetry requests.
- **No external runtime CDNs:** All fonts, icons, and vector artwork ship inside the bundle.
- **Focused vertical 4-cut format:** Keeps crop geometry (`17:12`), frame cutouts (`1200×3600`), and one-click sticker presets cohesive without manual crop sliders.
- **Streamlined hardware & media scope:** Front-facing user camera only (`facingMode: 'user'`, `audio: false`), silent shutter (no audio beeps), and crisp PNG export (no PDF, 4R print sheet, or GIF/video export).

---

## 👤 Author

Created with care by **Faqih Asy'ari** ([@Faqihasyari](https://github.com/Faqihasyari)).

<div align="center">
  <sub>Built to capture moments cleanly, locally, and without watermarks — grab a frame, strike 4 poses, and keep the strip yours. ✨</sub>
</div>
