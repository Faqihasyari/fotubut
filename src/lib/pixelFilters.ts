import type { FilterId } from '../store/useBoothStore';

function clampByte(value: number): number {
  return value < 0 ? 0 : value > 255 ? 255 : value;
}

/**
 * Pure RGBA pixel manipulation on ImageData.data (no ctx.filter or CSS filter),
 * ensuring identical output across Chrome, Firefox, and iOS Safari.
 */
export function applyPixelFilterToBuffer(
  pixels: Uint8ClampedArray,
  filterId: FilterId,
): void {
  if (filterId === 'original') return;

  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];

    switch (filterId) {
      case 'warm-film': {
        const cr = (r - 128) * 1.06 + 132;
        const cg = (g - 128) * 1.06 + 132;
        const cb = (b - 128) * 1.06 + 132;
        pixels[i] = clampByte(cr * 1.07 + 7);
        pixels[i + 1] = clampByte(cg * 1.01 + 2);
        pixels[i + 2] = clampByte(cb * 0.89 - 4);
        break;
      }
      case 'soft-pastel': {
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const sr = r + (lum - r) * 0.22;
        const sg = g + (lum - g) * 0.22;
        const sb = b + (lum - b) * 0.22;
        pixels[i] = clampByte((sr - 128) * 0.92 + 144);
        pixels[i + 1] = clampByte((sg - 128) * 0.92 + 142);
        pixels[i + 2] = clampByte((sb - 128) * 0.92 + 148);
        break;
      }
      case 'retro-bw': {
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const contrasted = (lum - 128) * 1.18 + 128;
        pixels[i] = clampByte(contrasted + 4);
        pixels[i + 1] = clampByte(contrasted + 2);
        pixels[i + 2] = clampByte(contrasted - 3);
        break;
      }
      case 'peachy': {
        pixels[i] = clampByte(r * 1.09 + 14);
        pixels[i + 1] = clampByte(g * 1.01 + 6);
        pixels[i + 2] = clampByte(b * 0.88 + 4);
        break;
      }
    }
  }
}

export function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('IMAGE_LOAD_FAILED'));
    img.src = src;
  });
}

/**
 * Renders a source image through the chosen pixel filter onto an HTMLCanvasElement
 * suitable for direct Konva.Image consumption.
 */
export async function renderFilteredPhoto(
  dataUrl: string,
  filterId: FilterId,
): Promise<HTMLCanvasElement | HTMLImageElement> {
  const img = await loadHtmlImage(dataUrl);
  if (filterId === 'original') {
    return img;
  }

  const width = img.naturalWidth || img.width;
  const height = img.naturalHeight || img.height;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return img;
  }

  ctx.drawImage(img, 0, 0, width, height);
  const imageData = ctx.getImageData(0, 0, width, height);
  applyPixelFilterToBuffer(imageData.data, filterId);
  ctx.putImageData(imageData, 0, 0);
  return canvas;
}
