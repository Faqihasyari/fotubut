import { PHOTO_SLOT_HEIGHT, PHOTO_SLOT_WIDTH } from '../config/frames';

const ACCEPTED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const ACCEPTED_EXT_PATTERN = /\.(jpe?g|png|webp)$/i;

export const ACCEPTED_IMAGE_INPUT = 'image/jpeg,image/png,image/webp';

export function isSupportedImageFile(file: File): boolean {
  if (file.type) {
    return ACCEPTED_MIME_TYPES.has(file.type.toLowerCase());
  }
  return ACCEPTED_EXT_PATTERN.test(file.name);
}

/**
 * Center-crops any canvas image source to 1020x720 (exact 17:12 slot ratio).
 * Applies horizontal mirror only when `mirror` is true (camera shots only).
 */
export function cropSourceToSlot(
  source: CanvasImageSource,
  srcWidth: number,
  srcHeight: number,
  mirror: boolean,
): string {
  if (srcWidth <= 0 || srcHeight <= 0) {
    throw new Error('INVALID_IMAGE_DIMENSIONS');
  }

  const targetRatio = PHOTO_SLOT_WIDTH / PHOTO_SLOT_HEIGHT;
  const srcRatio = srcWidth / srcHeight;

  let sx = 0;
  let sy = 0;
  let sw = srcWidth;
  let sh = srcHeight;

  if (srcRatio > targetRatio) {
    sw = srcHeight * targetRatio;
    sx = (srcWidth - sw) / 2;
  } else {
    sh = srcWidth / targetRatio;
    sy = (srcHeight - sh) / 2;
  }

  const canvas = document.createElement('canvas');
  canvas.width = PHOTO_SLOT_WIDTH;
  canvas.height = PHOTO_SLOT_HEIGHT;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('CANVAS_CONTEXT_UNAVAILABLE');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (mirror) {
    ctx.translate(PHOTO_SLOT_WIDTH, 0);
    ctx.scale(-1, 1);
  }

  ctx.drawImage(
    source,
    sx,
    sy,
    sw,
    sh,
    0,
    0,
    PHOTO_SLOT_WIDTH,
    PHOTO_SLOT_HEIGHT,
  );

  return canvas.toDataURL('image/png');
}

export function captureVideoFrame(
  video: HTMLVideoElement,
  mirror: boolean,
): string {
  return cropSourceToSlot(video, video.videoWidth, video.videoHeight, mirror);
}

function loadImageFromObjectUrl(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('IMAGE_DECODE_FAILED'));
    img.src = url;
  });
}

/**
 * Validates, decodes, and center-crops a gallery file to 1020x720 PNG data URL.
 * Gallery photos are never mirrored (R-11). Object URL is always revoked.
 */
export async function cropImageFile(file: File): Promise<string> {
  if (!isSupportedImageFile(file)) {
    throw new Error('INVALID_IMAGE_FILE');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImageFromObjectUrl(objectUrl);
    return cropSourceToSlot(img, img.naturalWidth, img.naturalHeight, false);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
