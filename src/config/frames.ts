import coquetteSvg from '../assets/frames/coquette-pastel.svg';
import dreamySvg from '../assets/frames/dreamy-sky.svg';
import retroY2kSvg from '../assets/frames/retro-y2k.svg';
import scrapbookSvg from '../assets/frames/scrapbook-doodle.svg';
import type { TranslationKey } from '../i18n/translations';
import type { FrameId } from '../store/useBoothStore';

export const CANVAS_WIDTH = 1200;
export const CANVAS_HEIGHT = 3600;
export const PHOTO_SLOT_WIDTH = 1020;
export const PHOTO_SLOT_HEIGHT = 720;
export const FOOTER_DATE_Y = 3250;
export const FOOTER_CAPTION_Y = 3330;
export const FOOTER_CAPTION_MAX_WIDTH = 960;

export interface SlotRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export const UNIFORM_SLOTS: readonly [SlotRect, SlotRect, SlotRect, SlotRect] = [
  { x: 90, y: 120, w: PHOTO_SLOT_WIDTH, h: PHOTO_SLOT_HEIGHT },
  { x: 90, y: 900, w: PHOTO_SLOT_WIDTH, h: PHOTO_SLOT_HEIGHT },
  { x: 90, y: 1680, w: PHOTO_SLOT_WIDTH, h: PHOTO_SLOT_HEIGHT },
  { x: 90, y: 2460, w: PHOTO_SLOT_WIDTH, h: PHOTO_SLOT_HEIGHT },
] as const;

export interface FrameConfig {
  id: FrameId;
  nameKey: TranslationKey;
  svgSrc: string;
  canvasWidth: typeof CANVAS_WIDTH;
  canvasHeight: typeof CANVAS_HEIGHT;
  backgroundColor: string;
  accentColor: string;
  footerTextColor: string;
  dateY: number;
  captionY: number;
  slots: readonly [SlotRect, SlotRect, SlotRect, SlotRect];
}

export const FRAMES: readonly FrameConfig[] = [
  {
    id: 'coquette-pastel',
    nameKey: 'frames.coquette',
    svgSrc: coquetteSvg,
    canvasWidth: CANVAS_WIDTH,
    canvasHeight: CANVAS_HEIGHT,
    backgroundColor: '#FFF1F4',
    accentColor: '#F08CA8',
    footerTextColor: '#6B3A48',
    dateY: FOOTER_DATE_Y,
    captionY: FOOTER_CAPTION_Y,
    slots: UNIFORM_SLOTS,
  },
  {
    id: 'dreamy-sky',
    nameKey: 'frames.dreamy',
    svgSrc: dreamySvg,
    canvasWidth: CANVAS_WIDTH,
    canvasHeight: CANVAS_HEIGHT,
    backgroundColor: '#EBF6FF',
    accentColor: '#9ED2FF',
    footerTextColor: '#234B7A',
    dateY: FOOTER_DATE_Y,
    captionY: FOOTER_CAPTION_Y,
    slots: UNIFORM_SLOTS,
  },
  {
    id: 'retro-y2k',
    nameKey: 'frames.y2k',
    svgSrc: retroY2kSvg,
    canvasWidth: CANVAS_WIDTH,
    canvasHeight: CANVAS_HEIGHT,
    backgroundColor: '#EFE7FF',
    accentColor: '#B5F5DC',
    footerTextColor: '#252436',
    dateY: FOOTER_DATE_Y,
    captionY: FOOTER_CAPTION_Y,
    slots: UNIFORM_SLOTS,
  },
  {
    id: 'scrapbook-doodle',
    nameKey: 'frames.scrapbook',
    svgSrc: scrapbookSvg,
    canvasWidth: CANVAS_WIDTH,
    canvasHeight: CANVAS_HEIGHT,
    backgroundColor: '#FDF5E6',
    accentColor: '#FF9B42',
    footerTextColor: '#4A3728',
    dateY: FOOTER_DATE_Y,
    captionY: FOOTER_CAPTION_Y,
    slots: UNIFORM_SLOTS,
  },
] as const;

export function getFrameById(id: FrameId): FrameConfig {
  return FRAMES.find((frame) => frame.id === id) ?? FRAMES[0];
}
