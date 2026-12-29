import { create } from 'zustand';
import {
  detectInitialLocale,
  saveLocale,
  type Locale,
} from '../i18n/translations';

export type Screen = 'home' | 'frames' | 'camera' | 'studio' | 'result';
export type CaptureSource = 'camera' | 'gallery';
export type FrameId =
  | 'coquette-pastel'
  | 'dreamy-sky'
  | 'retro-y2k'
  | 'scrapbook-doodle';
export type FilterId =
  | 'original'
  | 'warm-film'
  | 'soft-pastel'
  | 'retro-bw'
  | 'peachy';
export type StripFont = 'Caveat' | 'Fredoka';
export type DoodleWidth = 8 | 16 | 32;

export const MAX_STICKERS = 30;
export const MAX_CAPTION_CODEPOINTS = 24;
export const MIN_STICKER_SCALE = 0.4;
export const MAX_STICKER_SCALE = 3.0;

export interface PhotoSlot {
  id: string;
  dataUrl: string;
  source: CaptureSource;
  mirrored: boolean;
}

export interface StickerItem {
  id: string;
  stickerId: string;
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotation: number;
}

export interface DoodleLine {
  id: string;
  color: string;
  strokeWidth: DoodleWidth;
  points: number[];
}

export type PhotoSlots = [
  PhotoSlot | null,
  PhotoSlot | null,
  PhotoSlot | null,
  PhotoSlot | null,
];

export interface BoothState {
  screen: Screen;
  locale: Locale;
  captureSource: CaptureSource;
  frameId: FrameId;
  photos: PhotoSlots;
  retakeSlot: number | null;
  timerSeconds: 3 | 5 | 10;
  mirrorEnabled: boolean;
  screenFlashEnabled: boolean;
  filterId: FilterId;
  stickers: StickerItem[];
  activeStickerPresetId: string | null;
  selectedStickerId: string | null;
  doodles: DoodleLine[];
  showDateStamp: boolean;
  sessionDate: string | null;
  caption: string;
  stripFont: StripFont;
  exportedDataUrl: string | null;

  setScreen: (screen: Screen) => void;
  setLocale: (locale: Locale) => void;
  setCaptureSource: (source: CaptureSource) => void;
  setFrameId: (frameId: FrameId) => void;
  setPhotoSlot: (index: number, photo: PhotoSlot) => void;
  clearPhotoSlot: (index: number) => void;
  setRetakeSlot: (slot: number | null) => void;
  setTimerSeconds: (seconds: 3 | 5 | 10) => void;
  setMirrorEnabled: (enabled: boolean) => void;
  setScreenFlashEnabled: (enabled: boolean) => void;
  setFilterId: (filterId: FilterId) => void;
  addSticker: (sticker: StickerItem) => boolean;
  applyStickerPreset: (presetId: string | null, items: StickerItem[]) => void;
  updateSticker: (
    id: string,
    patch: Partial<Omit<StickerItem, 'id' | 'stickerId'>>,
  ) => void;
  removeSticker: (id: string) => void;
  selectSticker: (id: string | null) => void;
  addDoodle: (line: DoodleLine) => void;
  undoDoodle: () => void;
  clearDoodles: () => void;
  setShowDateStamp: (show: boolean) => void;
  setCaption: (caption: string) => void;
  setStripFont: (font: StripFont) => void;
  setExportedDataUrl: (dataUrl: string | null) => void;
  resetSession: () => void;
}

const EMPTY_PHOTOS: PhotoSlots = [null, null, null, null];

export function formatLocalSessionDate(date = new Date()): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = String(date.getFullYear());
  return `${day}.${month}.${year}`;
}

export function clampCaption(text: string): string {
  return Array.from(text).slice(0, MAX_CAPTION_CODEPOINTS).join('');
}

function clampScale(value: number): number {
  return Math.min(MAX_STICKER_SCALE, Math.max(MIN_STICKER_SCALE, value));
}

export const useBoothStore = create<BoothState>((set, get) => ({
  screen: 'home',
  locale: detectInitialLocale(),
  captureSource: 'camera',
  frameId: 'coquette-pastel',
  photos: [...EMPTY_PHOTOS],
  retakeSlot: null,
  timerSeconds: 3,
  mirrorEnabled: true,
  screenFlashEnabled: false,
  filterId: 'original',
  stickers: [],
  activeStickerPresetId: null,
  selectedStickerId: null,
  doodles: [],
  showDateStamp: true,
  sessionDate: null,
  caption: '',
  stripFont: 'Caveat',
  exportedDataUrl: null,

  setScreen: (screen) => set({ screen }),

  setLocale: (locale) => {
    saveLocale(locale);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
    }
    set({ locale });
  },

  setCaptureSource: (captureSource) => set({ captureSource }),

  setFrameId: (frameId) => set({ frameId }),

  setPhotoSlot: (index, photo) => {
    if (index < 0 || index > 3) return;
    set((state) => {
      const next: PhotoSlots = [
        state.photos[0],
        state.photos[1],
        state.photos[2],
        state.photos[3],
      ];
      next[index] = photo;
      return {
        photos: next,
        sessionDate: state.sessionDate ?? formatLocalSessionDate(),
      };
    });
  },

  clearPhotoSlot: (index) => {
    if (index < 0 || index > 3) return;
    set((state) => {
      const next: PhotoSlots = [
        state.photos[0],
        state.photos[1],
        state.photos[2],
        state.photos[3],
      ];
      next[index] = null;
      return { photos: next };
    });
  },

  setRetakeSlot: (retakeSlot) => set({ retakeSlot }),

  setTimerSeconds: (timerSeconds) => set({ timerSeconds }),

  setMirrorEnabled: (mirrorEnabled) => set({ mirrorEnabled }),

  setScreenFlashEnabled: (screenFlashEnabled) => set({ screenFlashEnabled }),

  setFilterId: (filterId) => set({ filterId }),

  addSticker: (sticker) => {
    if (get().stickers.length >= MAX_STICKERS) {
      return false;
    }
    set((state) => ({
      stickers: [
        ...state.stickers,
        {
          ...sticker,
          scaleX: clampScale(sticker.scaleX),
          scaleY: clampScale(sticker.scaleY),
        },
      ],
      selectedStickerId: sticker.id,
    }));
    return true;
  },

  applyStickerPreset: (presetId, items) =>
    set({
      activeStickerPresetId: presetId,
      selectedStickerId: null,
      stickers: items.slice(0, MAX_STICKERS).map((item) => ({
        ...item,
        scaleX: clampScale(item.scaleX),
        scaleY: clampScale(item.scaleY),
      })),
    }),

  updateSticker: (id, patch) =>
    set((state) => ({
      stickers: state.stickers.map((item) =>
        item.id === id
          ? {
              ...item,
              ...patch,
              scaleX:
                patch.scaleX !== undefined
                  ? clampScale(patch.scaleX)
                  : item.scaleX,
              scaleY:
                patch.scaleY !== undefined
                  ? clampScale(patch.scaleY)
                  : item.scaleY,
            }
          : item,
      ),
    })),

  removeSticker: (id) =>
    set((state) => ({
      stickers: state.stickers.filter((item) => item.id !== id),
      selectedStickerId:
        state.selectedStickerId === id ? null : state.selectedStickerId,
    })),

  selectSticker: (selectedStickerId) => set({ selectedStickerId }),

  addDoodle: (line) =>
    set((state) => ({ doodles: [...state.doodles, line] })),

  undoDoodle: () =>
    set((state) => ({ doodles: state.doodles.slice(0, -1) })),

  clearDoodles: () => set({ doodles: [] }),

  setShowDateStamp: (showDateStamp) => set({ showDateStamp }),

  setCaption: (caption) => set({ caption: clampCaption(caption) }),

  setStripFont: (stripFont) => set({ stripFont }),

  setExportedDataUrl: (exportedDataUrl) => set({ exportedDataUrl }),

  resetSession: () =>
    set({
      screen: 'home',
      captureSource: 'camera',
      frameId: 'coquette-pastel',
      photos: [...EMPTY_PHOTOS],
      retakeSlot: null,
      filterId: 'original',
      stickers: [],
      activeStickerPresetId: null,
      selectedStickerId: null,
      doodles: [],
      showDateStamp: true,
      sessionDate: null,
      caption: '',
      stripFont: 'Caveat',
      exportedDataUrl: null,
    }),
}));
