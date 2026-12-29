import cloudFluffySvg from '../assets/stickers/cloud-fluffy.svg';
import crownMiniSvg from '../assets/stickers/crown-mini.svg';
import flowerDaisySvg from '../assets/stickers/flower-daisy.svg';
import frBeretSvg from '../assets/stickers/fr-beret.svg';
import frCoffeeSvg from '../assets/stickers/fr-coffee.svg';
import frCroissantSvg from '../assets/stickers/fr-croissant.svg';
import frEiffelSvg from '../assets/stickers/fr-eiffel.svg';
import heartCuteSvg from '../assets/stickers/heart-cute.svg';
import idCoconutSvg from '../assets/stickers/id-coconut.svg';
import idFanSvg from '../assets/stickers/id-fan.svg';
import idFrangipaniSvg from '../assets/stickers/id-frangipani.svg';
import idMonasSvg from '../assets/stickers/id-monas.svg';
import jpManekiSvg from '../assets/stickers/jp-maneki.svg';
import jpOnigiriSvg from '../assets/stickers/jp-onigiri.svg';
import jpSakuraSvg from '../assets/stickers/jp-sakura.svg';
import jpToriiSvg from '../assets/stickers/jp-torii.svg';
import krBungeoppangSvg from '../assets/stickers/kr-bungeoppang.svg';
import krCassetteSvg from '../assets/stickers/kr-cassette.svg';
import krFingerHeartSvg from '../assets/stickers/kr-finger-heart.svg';
import krNamsanSvg from '../assets/stickers/kr-namsan.svg';
import lightningPopSvg from '../assets/stickers/lightning-pop.svg';
import pixelStarSvg from '../assets/stickers/pixel-star.svg';
import ribbonPinkSvg from '../assets/stickers/ribbon-pink.svg';
import smileStampSvg from '../assets/stickers/smile-stamp.svg';
import sparkleGoldSvg from '../assets/stickers/sparkle-gold.svg';
import strawberrySvg from '../assets/stickers/strawberry.svg';
import sunglassesPixelSvg from '../assets/stickers/sunglasses-pixel.svg';
import washiTapeSvg from '../assets/stickers/washi-tape.svg';
import type { TranslationKey } from '../i18n/translations';
import type { DoodleWidth, StickerItem } from '../store/useBoothStore';
import { UNIFORM_SLOTS } from './frames';

export const STICKER_DEFAULT_SIZE = 180;

export type StickerCategory =
  | 'cute'
  | 'japan'
  | 'paris'
  | 'korea'
  | 'indonesia';

export interface StickerConfig {
  id: string;
  category: StickerCategory;
  labelKey: TranslationKey;
  src: string;
}

export const STICKERS: readonly StickerConfig[] = [
  { id: 'ribbon-pink', category: 'cute', labelKey: 'stickers.item.ribbonPink', src: ribbonPinkSvg },
  { id: 'sparkle-gold', category: 'cute', labelKey: 'stickers.item.sparkleGold', src: sparkleGoldSvg },
  { id: 'cloud-fluffy', category: 'cute', labelKey: 'stickers.item.cloudFluffy', src: cloudFluffySvg },
  { id: 'heart-cute', category: 'cute', labelKey: 'stickers.item.heartCute', src: heartCuteSvg },
  { id: 'pixel-star', category: 'cute', labelKey: 'stickers.item.pixelStar', src: pixelStarSvg },
  { id: 'washi-tape', category: 'cute', labelKey: 'stickers.item.washiTape', src: washiTapeSvg },
  { id: 'sunglasses-pixel', category: 'cute', labelKey: 'stickers.item.sunglassesPixel', src: sunglassesPixelSvg },
  { id: 'flower-daisy', category: 'cute', labelKey: 'stickers.item.flowerDaisy', src: flowerDaisySvg },
  { id: 'crown-mini', category: 'cute', labelKey: 'stickers.item.crownMini', src: crownMiniSvg },
  { id: 'strawberry', category: 'cute', labelKey: 'stickers.item.strawberry', src: strawberrySvg },
  { id: 'lightning-pop', category: 'cute', labelKey: 'stickers.item.lightningPop', src: lightningPopSvg },
  { id: 'smile-stamp', category: 'cute', labelKey: 'stickers.item.smileStamp', src: smileStampSvg },
  { id: 'jp-sakura', category: 'japan', labelKey: 'stickers.item.jpSakura', src: jpSakuraSvg },
  { id: 'jp-onigiri', category: 'japan', labelKey: 'stickers.item.jpOnigiri', src: jpOnigiriSvg },
  { id: 'jp-torii', category: 'japan', labelKey: 'stickers.item.jpTorii', src: jpToriiSvg },
  { id: 'jp-maneki', category: 'japan', labelKey: 'stickers.item.jpManeki', src: jpManekiSvg },
  { id: 'fr-eiffel', category: 'paris', labelKey: 'stickers.item.frEiffel', src: frEiffelSvg },
  { id: 'fr-croissant', category: 'paris', labelKey: 'stickers.item.frCroissant', src: frCroissantSvg },
  { id: 'fr-beret', category: 'paris', labelKey: 'stickers.item.frBeret', src: frBeretSvg },
  { id: 'fr-coffee', category: 'paris', labelKey: 'stickers.item.frCoffee', src: frCoffeeSvg },
  { id: 'kr-namsan', category: 'korea', labelKey: 'stickers.item.krNamsan', src: krNamsanSvg },
  { id: 'kr-bungeoppang', category: 'korea', labelKey: 'stickers.item.krBungeoppang', src: krBungeoppangSvg },
  { id: 'kr-finger-heart', category: 'korea', labelKey: 'stickers.item.krFingerHeart', src: krFingerHeartSvg },
  { id: 'kr-cassette', category: 'korea', labelKey: 'stickers.item.krCassette', src: krCassetteSvg },
  { id: 'id-frangipani', category: 'indonesia', labelKey: 'stickers.item.idFrangipani', src: idFrangipaniSvg },
  { id: 'id-coconut', category: 'indonesia', labelKey: 'stickers.item.idCoconut', src: idCoconutSvg },
  { id: 'id-monas', category: 'indonesia', labelKey: 'stickers.item.idMonas', src: idMonasSvg },
  { id: 'id-fan', category: 'indonesia', labelKey: 'stickers.item.idFan', src: idFanSvg },
] as const;

export function getStickerById(id: string): StickerConfig | undefined {
  return STICKERS.find((item) => item.id === id);
}

type SlotAnchor = 'tl' | 'tr' | 'bl' | 'br' | 'tm';

interface PresetPlacement {
  slotIndex: 0 | 1 | 2 | 3;
  anchor: SlotAnchor;
  stickerId: string;
  scale: number;
  rotation: number;
}

export const STICKER_CATEGORIES: readonly {
  id: 'all' | StickerCategory;
  labelKey: TranslationKey;
}[] = [
  { id: 'all', labelKey: 'stickers.category.all' },
  { id: 'cute', labelKey: 'stickers.category.cute' },
  { id: 'japan', labelKey: 'stickers.category.japan' },
  { id: 'paris', labelKey: 'stickers.category.paris' },
  { id: 'korea', labelKey: 'stickers.category.korea' },
  { id: 'indonesia', labelKey: 'stickers.category.indonesia' },
] as const;

export interface StickerPreset {
  id: string;
  category: StickerCategory;
  labelKey: TranslationKey;
  iconSrc: string;
  placements: readonly PresetPlacement[];
}

function p(
  slotIndex: 0 | 1 | 2 | 3,
  anchor: SlotAnchor,
  stickerId: string,
  scale: number,
  rotation: number,
): PresetPlacement {
  return { slotIndex, anchor, stickerId, scale, rotation };
}

export const STICKER_PRESETS: readonly StickerPreset[] = [
  {
    id: 'sweet-ribbon',
    category: 'cute',
    labelKey: 'stickers.preset.sweetRibbon',
    iconSrc: ribbonPinkSvg,
    placements: [
      p(0, 'tl', 'ribbon-pink', 0.78, -16),
      p(0, 'br', 'heart-cute', 0.56, 12),
      p(1, 'tr', 'strawberry', 0.66, 14),
      p(1, 'bl', 'ribbon-pink', 0.72, 12),
      p(2, 'tl', 'heart-cute', 0.6, -12),
      p(2, 'br', 'strawberry', 0.68, -10),
      p(3, 'tr', 'ribbon-pink', 0.76, 15),
      p(3, 'bl', 'heart-cute', 0.58, -14),
    ],
  },
  {
    id: 'sky-sparkle',
    category: 'cute',
    labelKey: 'stickers.preset.skySparkle',
    iconSrc: sparkleGoldSvg,
    placements: [
      p(0, 'tl', 'cloud-fluffy', 0.78, -8),
      p(0, 'tr', 'sparkle-gold', 0.62, 12),
      p(1, 'br', 'cloud-fluffy', 0.74, 8),
      p(1, 'tl', 'sparkle-gold', 0.55, -15),
      p(2, 'tr', 'cloud-fluffy', 0.76, -6),
      p(2, 'bl', 'sparkle-gold', 0.64, 18),
      p(3, 'tl', 'sparkle-gold', 0.6, -10),
      p(3, 'br', 'cloud-fluffy', 0.72, 6),
    ],
  },
  {
    id: 'y2k-pop',
    category: 'cute',
    labelKey: 'stickers.preset.y2kPop',
    iconSrc: sunglassesPixelSvg,
    placements: [
      p(0, 'tl', 'washi-tape', 0.8, -18),
      p(0, 'tr', 'pixel-star', 0.62, 12),
      p(1, 'bl', 'sunglasses-pixel', 0.76, -10),
      p(1, 'br', 'lightning-pop', 0.62, 14),
      p(2, 'tr', 'washi-tape', 0.8, 16),
      p(2, 'tl', 'pixel-star', 0.6, -12),
      p(3, 'tl', 'lightning-pop', 0.64, -14),
      p(3, 'br', 'pixel-star', 0.62, 10),
    ],
  },
  {
    id: 'royal-cute',
    category: 'cute',
    labelKey: 'stickers.preset.royalCute',
    iconSrc: crownMiniSvg,
    placements: [
      p(0, 'tm', 'crown-mini', 0.78, -8),
      p(0, 'br', 'sparkle-gold', 0.55, 14),
      p(1, 'tl', 'heart-cute', 0.58, -14),
      p(1, 'tr', 'sparkle-gold', 0.58, 12),
      p(2, 'tm', 'crown-mini', 0.72, 8),
      p(2, 'bl', 'heart-cute', 0.56, 12),
      p(3, 'tr', 'crown-mini', 0.72, 16),
      p(3, 'bl', 'sparkle-gold', 0.58, -10),
    ],
  },
  {
    id: 'berry-bloom',
    category: 'cute',
    labelKey: 'stickers.preset.berryBloom',
    iconSrc: strawberrySvg,
    placements: [
      p(0, 'tl', 'strawberry', 0.7, -14),
      p(0, 'br', 'flower-daisy', 0.64, 15),
      p(1, 'tr', 'ribbon-pink', 0.74, 14),
      p(1, 'bl', 'strawberry', 0.66, 12),
      p(2, 'tl', 'flower-daisy', 0.68, -10),
      p(2, 'br', 'ribbon-pink', 0.7, -12),
      p(3, 'tr', 'flower-daisy', 0.66, 18),
      p(3, 'bl', 'strawberry', 0.64, -14),
    ],
  },
  {
    id: 'sunny-smile',
    category: 'cute',
    labelKey: 'stickers.preset.sunnySmile',
    iconSrc: smileStampSvg,
    placements: [
      p(0, 'tr', 'smile-stamp', 0.7, 14),
      p(0, 'bl', 'flower-daisy', 0.62, -12),
      p(1, 'tl', 'cloud-fluffy', 0.72, -6),
      p(1, 'br', 'sparkle-gold', 0.58, 12),
      p(2, 'tl', 'smile-stamp', 0.68, -14),
      p(2, 'br', 'flower-daisy', 0.64, 16),
      p(3, 'tr', 'sparkle-gold', 0.6, 10),
      p(3, 'bl', 'smile-stamp', 0.66, 12),
    ],
  },
  {
    id: 'tape-scrap',
    category: 'cute',
    labelKey: 'stickers.preset.tapeScrap',
    iconSrc: washiTapeSvg,
    placements: [
      p(0, 'tl', 'washi-tape', 0.84, -22),
      p(0, 'br', 'washi-tape', 0.82, -20),
      p(1, 'tr', 'washi-tape', 0.84, 22),
      p(1, 'bl', 'flower-daisy', 0.58, -10),
      p(2, 'tl', 'washi-tape', 0.84, -22),
      p(2, 'br', 'heart-cute', 0.54, 14),
      p(3, 'tr', 'washi-tape', 0.82, 20),
      p(3, 'bl', 'washi-tape', 0.8, 22),
    ],
  },
  {
    id: 'thunder-cool',
    category: 'cute',
    labelKey: 'stickers.preset.thunderCool',
    iconSrc: lightningPopSvg,
    placements: [
      p(0, 'tl', 'lightning-pop', 0.68, -14),
      p(0, 'br', 'sunglasses-pixel', 0.74, 10),
      p(1, 'tr', 'pixel-star', 0.62, 16),
      p(1, 'bl', 'lightning-pop', 0.64, 12),
      p(2, 'tl', 'sunglasses-pixel', 0.72, -12),
      p(2, 'br', 'pixel-star', 0.6, -15),
      p(3, 'tr', 'lightning-pop', 0.68, 14),
      p(3, 'bl', 'pixel-star', 0.58, 10),
    ],
  },
  {
    id: 'dream-cloud',
    category: 'cute',
    labelKey: 'stickers.preset.dreamCloud',
    iconSrc: cloudFluffySvg,
    placements: [
      p(0, 'tl', 'cloud-fluffy', 0.8, -6),
      p(0, 'br', 'heart-cute', 0.54, 12),
      p(1, 'tr', 'cloud-fluffy', 0.76, 8),
      p(1, 'bl', 'sparkle-gold', 0.56, -12),
      p(2, 'bl', 'cloud-fluffy', 0.78, -6),
      p(2, 'tr', 'heart-cute', 0.54, -10),
      p(3, 'tl', 'sparkle-gold', 0.6, 14),
      p(3, 'br', 'cloud-fluffy', 0.74, 6),
    ],
  },
  {
    id: 'love-letter',
    category: 'cute',
    labelKey: 'stickers.preset.loveLetter',
    iconSrc: heartCuteSvg,
    placements: [
      p(0, 'tl', 'heart-cute', 0.64, -18),
      p(0, 'tr', 'ribbon-pink', 0.72, 16),
      p(1, 'bl', 'washi-tape', 0.76, 18),
      p(1, 'br', 'heart-cute', 0.58, 14),
      p(2, 'tl', 'ribbon-pink', 0.7, -14),
      p(2, 'tr', 'heart-cute', 0.62, 16),
      p(3, 'bl', 'heart-cute', 0.58, -14),
      p(3, 'br', 'washi-tape', 0.76, -18),
    ],
  },
  {
    id: 'party-mix',
    category: 'cute',
    labelKey: 'stickers.preset.partyMix',
    iconSrc: crownMiniSvg,
    placements: [
      p(0, 'tl', 'crown-mini', 0.68, -16),
      p(0, 'br', 'sparkle-gold', 0.58, 14),
      p(1, 'tr', 'smile-stamp', 0.64, 12),
      p(1, 'bl', 'strawberry', 0.62, -12),
      p(2, 'tl', 'flower-daisy', 0.64, 10),
      p(2, 'br', 'pixel-star', 0.6, -14),
      p(3, 'tr', 'heart-cute', 0.58, 14),
      p(3, 'bl', 'ribbon-pink', 0.68, -12),
    ],
  },
  {
    id: 'minimal-corners',
    category: 'cute',
    labelKey: 'stickers.preset.minimalCorners',
    iconSrc: flowerDaisySvg,
    placements: [
      p(0, 'tl', 'sparkle-gold', 0.5, -10),
      p(0, 'br', 'heart-cute', 0.46, 12),
      p(1, 'tr', 'sparkle-gold', 0.5, 10),
      p(2, 'bl', 'heart-cute', 0.46, -12),
      p(3, 'tr', 'sparkle-gold', 0.5, 12),
      p(3, 'bl', 'heart-cute', 0.46, 10),
    ],
  },
  {
    id: 'tokyo-sakura',
    category: 'japan',
    labelKey: 'stickers.preset.tokyoSakura',
    iconSrc: jpSakuraSvg,
    placements: [
      p(0, 'tl', 'jp-sakura', 0.72, -14),
      p(0, 'br', 'jp-onigiri', 0.64, 10),
      p(1, 'tr', 'jp-torii', 0.68, 12),
      p(1, 'bl', 'sparkle-gold', 0.54, -12),
      p(2, 'tl', 'jp-maneki', 0.7, -10),
      p(2, 'br', 'jp-sakura', 0.66, 16),
      p(3, 'tr', 'jp-onigiri', 0.64, -10),
      p(3, 'bl', 'jp-sakura', 0.68, -14),
    ],
  },
  {
    id: 'paris-cafe',
    category: 'paris',
    labelKey: 'stickers.preset.parisCafe',
    iconSrc: frEiffelSvg,
    placements: [
      p(0, 'tl', 'fr-beret', 0.74, -16),
      p(0, 'br', 'fr-eiffel', 0.72, 10),
      p(1, 'tr', 'fr-croissant', 0.7, 14),
      p(1, 'bl', 'ribbon-pink', 0.64, -12),
      p(2, 'tl', 'fr-coffee', 0.68, -10),
      p(2, 'br', 'heart-cute', 0.54, 14),
      p(3, 'tr', 'fr-eiffel', 0.7, 12),
      p(3, 'bl', 'fr-croissant', 0.66, -14),
    ],
  },
  {
    id: 'seoul-pop',
    category: 'korea',
    labelKey: 'stickers.preset.seoulPop',
    iconSrc: krFingerHeartSvg,
    placements: [
      p(0, 'tl', 'kr-finger-heart', 0.72, -12),
      p(0, 'br', 'pixel-star', 0.56, 12),
      p(1, 'tr', 'kr-namsan', 0.72, 10),
      p(1, 'bl', 'kr-bungeoppang', 0.7, -12),
      p(2, 'tl', 'kr-cassette', 0.74, -14),
      p(2, 'br', 'sparkle-gold', 0.56, 14),
      p(3, 'tr', 'kr-finger-heart', 0.68, 12),
      p(3, 'bl', 'kr-bungeoppang', 0.68, 10),
    ],
  },
  {
    id: 'bali-sunny',
    category: 'indonesia',
    labelKey: 'stickers.preset.baliSunny',
    iconSrc: idFrangipaniSvg,
    placements: [
      p(0, 'tl', 'id-frangipani', 0.7, -12),
      p(0, 'br', 'id-coconut', 0.7, 12),
      p(1, 'tr', 'cloud-fluffy', 0.72, 8),
      p(1, 'bl', 'id-monas', 0.72, -10),
      p(2, 'tl', 'id-fan', 0.72, -14),
      p(2, 'br', 'sparkle-gold', 0.56, 14),
      p(3, 'tr', 'id-coconut', 0.68, 10),
      p(3, 'bl', 'id-frangipani', 0.68, -12),
    ],
  },
] as const;

export function buildPresetStickers(preset: StickerPreset): StickerItem[] {
  const stamp = Date.now();
  return preset.placements.map((item, idx) => {
    const slot = UNIFORM_SLOTS[item.slotIndex];
    let x = slot.x + 48;
    let y = slot.y + 42;

    switch (item.anchor) {
      case 'tl':
        x = slot.x + 48;
        y = slot.y + 42;
        break;
      case 'tr':
        x = slot.x + slot.w - 48;
        y = slot.y + 42;
        break;
      case 'bl':
        x = slot.x + 48;
        y = slot.y + slot.h - 52;
        break;
      case 'br':
        x = slot.x + slot.w - 48;
        y = slot.y + slot.h - 52;
        break;
      case 'tm':
        x = slot.x + slot.w / 2;
        y = slot.y + 24;
        break;
    }

    return {
      id: `preset-${preset.id}-${idx}-${stamp}`,
      stickerId: item.stickerId,
      x,
      y,
      scaleX: item.scale,
      scaleY: item.scale,
      rotation: item.rotation,
    };
  });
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
