import cloudFluffySvg from '../assets/stickers/cloud-fluffy.svg';
import crownMiniSvg from '../assets/stickers/crown-mini.svg';
import flowerDaisySvg from '../assets/stickers/flower-daisy.svg';
import heartCuteSvg from '../assets/stickers/heart-cute.svg';
import lightningPopSvg from '../assets/stickers/lightning-pop.svg';
import pixelStarSvg from '../assets/stickers/pixel-star.svg';
import ribbonPinkSvg from '../assets/stickers/ribbon-pink.svg';
import smileStampSvg from '../assets/stickers/smile-stamp.svg';
import sparkleGoldSvg from '../assets/stickers/sparkle-gold.svg';
import strawberrySvg from '../assets/stickers/strawberry.svg';
import sunglassesPixelSvg from '../assets/stickers/sunglasses-pixel.svg';
import washiTapeSvg from '../assets/stickers/washi-tape.svg';
import type { TranslationKey } from '../i18n/translations';
import type { DoodleWidth } from '../store/useBoothStore';

export const STICKER_DEFAULT_SIZE = 180;

export interface StickerConfig {
  id: string;
  src: string;
}

export const STICKERS: readonly StickerConfig[] = [
  { id: 'ribbon-pink', src: ribbonPinkSvg },
  { id: 'sparkle-gold', src: sparkleGoldSvg },
  { id: 'cloud-fluffy', src: cloudFluffySvg },
  { id: 'heart-cute', src: heartCuteSvg },
  { id: 'pixel-star', src: pixelStarSvg },
  { id: 'washi-tape', src: washiTapeSvg },
  { id: 'sunglasses-pixel', src: sunglassesPixelSvg },
  { id: 'flower-daisy', src: flowerDaisySvg },
  { id: 'crown-mini', src: crownMiniSvg },
  { id: 'strawberry', src: strawberrySvg },
  { id: 'lightning-pop', src: lightningPopSvg },
  { id: 'smile-stamp', src: smileStampSvg },
] as const;

export function getStickerById(id: string): StickerConfig | undefined {
  return STICKERS.find((item) => item.id === id);
}

export interface DoodleColorOption {
  hex: string;
  labelKey: TranslationKey;
}

export const DOODLE_COLORS: readonly DoodleColorOption[] = [
  { hex: '#1C1C1C', labelKey: 'colors.black' },
  { hex: '#FFFFFF', labelKey: 'colors.white' },
  { hex: '#FF7A00', labelKey: 'colors.orange' },
  { hex: '#FF6B9E', labelKey: 'colors.pink' },
  { hex: '#5AB2FF', labelKey: 'colors.blue' },
  { hex: '#6EE7B7', labelKey: 'colors.mint' },
  { hex: '#FFD166', labelKey: 'colors.yellow' },
  { hex: '#A78BFA', labelKey: 'colors.purple' },
] as const;

export const DOODLE_BRUSH_WIDTHS: readonly DoodleWidth[] = [8, 16, 32] as const;
