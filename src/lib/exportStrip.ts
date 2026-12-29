import type Konva from 'konva';
import { CANVAS_HEIGHT, CANVAS_WIDTH } from '../config/frames';

function nextAnimationFrame(): Promise<void> {
  return new Promise((resolve) => {
    window.requestAnimationFrame(() => resolve());
  });
}

export function buildStripFilename(date = new Date()): string {
  const year = String(date.getFullYear());
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `fotubut-${year}${month}${day}-${hours}${minutes}.png`;
}

/**
 * Waits for fonts and Transformer removal, then exports the Konva <Stage>
 * as an exact 1200x3600 PNG data URL free of any selection handles or brand watermarks.
 */
export async function exportStageToDataUrl(
  stage: Konva.Stage,
): Promise<string> {
  await document.fonts.ready;
  await nextAnimationFrame();
  await nextAnimationFrame();
  stage.batchDraw();

  const stageWidth = stage.width();
  const ratio = stageWidth > 0 ? CANVAS_WIDTH / stageWidth : 1;
  const rawCanvas = stage.toCanvas({ pixelRatio: ratio });

  if (
    rawCanvas.width === CANVAS_WIDTH &&
    rawCanvas.height === CANVAS_HEIGHT
  ) {
    return rawCanvas.toDataURL('image/png');
  }

  const exactCanvas = document.createElement('canvas');
  exactCanvas.width = CANVAS_WIDTH;
  exactCanvas.height = CANVAS_HEIGHT;
  const ctx = exactCanvas.getContext('2d');
  if (!ctx) {
    return rawCanvas.toDataURL('image/png');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(rawCanvas, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  return exactCanvas.toDataURL('image/png');
}

export function dataUrlToPngBlob(dataUrl: string): Blob {
  const [, base64 = ''] = dataUrl.split(',');
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: 'image/png' });
}

export function downloadPngFromDataUrl(
  dataUrl: string,
  filename = buildStripFilename(),
): void {
  const blob = dataUrlToPngBlob(dataUrl);
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 1000);
}

export function canSharePngFiles(): boolean {
  if (
    typeof navigator === 'undefined' ||
    typeof navigator.canShare !== 'function' ||
    typeof navigator.share !== 'function' ||
    typeof File === 'undefined'
  ) {
    return false;
  }

  try {
    const probe = new File([new Uint8Array(1)], 'fotubut-probe.png', {
      type: 'image/png',
    });
    return navigator.canShare({ files: [probe] });
  } catch {
    return false;
  }
}

export type ShareResult = 'shared' | 'cancelled' | 'failed';

export async function shareStripFromDataUrl(
  dataUrl: string,
  title: string,
  filename = buildStripFilename(),
): Promise<ShareResult> {
  if (!canSharePngFiles()) {
    return 'failed';
  }

  try {
    const blob = dataUrlToPngBlob(dataUrl);
    const file = new File([blob], filename, { type: 'image/png' });
    await navigator.share({
      files: [file],
      title,
    });
    return 'shared';
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return 'cancelled';
    }
    return 'failed';
  }
}
