import type Konva from 'konva';
import { ArrowLeft, Check, ZoomIn, ZoomOut } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CANVAS_HEIGHT, CANVAS_WIDTH } from '../../config/frames';
import { DOODLE_COLORS } from '../../config/stickers';
import { t } from '../../i18n/translations';
import { exportStageToDataUrl } from '../../lib/exportStrip';
import { useBoothStore, type DoodleWidth } from '../../store/useBoothStore';
import { Mascot } from '../layout/Mascot';
import { BoothStage, type StudioTab } from '../studio/BoothStage';
import { StudioToolbar } from '../studio/StudioToolbar';

function createStickerId(): string {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `stk-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Step 4: Edit Studio screen housing the 1200x3600 Konva stage and 5-tab toolbar.
 * Desktop places preview left/center and tools right; mobile fits strip height
 * and offers a full-width Zoom In toggle for accurate drawing and sticker placement.
 */
export function StudioScreen() {
  const locale = useBoothStore((s) => s.locale);
  const setScreen = useBoothStore((s) => s.setScreen);
  const setRetakeSlot = useBoothStore((s) => s.setRetakeSlot);
  const addSticker = useBoothStore((s) => s.addSticker);
  const selectSticker = useBoothStore((s) => s.selectSticker);
  const setExportedDataUrl = useBoothStore((s) => s.setExportedDataUrl);

  const stageRef = useRef<Konva.Stage | null>(null);
  const stageContainerRef = useRef<HTMLDivElement | null>(null);

  const [activeTab, setActiveTab] = useState<StudioTab>('frame');
  const [doodleColor, setDoodleColor] = useState<string>(DOODLE_COLORS[0].hex);
  const [doodleWidth, setDoodleWidth] = useState<DoodleWidth>(16);
  const [mobileZoomed, setMobileZoomed] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const [boxSize, setBoxSize] = useState({ width: 320, height: 520 });
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  );

  useEffect(() => {
    const updateViewport = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  useEffect(() => {
    const el = stageContainerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        setBoxSize({ width: rect.width, height: rect.height });
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Compute responsive displayScale while preserving 1200x3600 design coordinates.
  let displayScale: number;
  if (isDesktop) {
    const maxW = Math.max(160, boxSize.width - 16);
    const maxH = Math.max(320, boxSize.height - 16);
    displayScale = Math.min(maxW / CANVAS_WIDTH, maxH / CANVAS_HEIGHT);
  } else if (mobileZoomed) {
    const maxW = Math.max(240, boxSize.width - 12);
    displayScale = maxW / CANVAS_WIDTH;
  } else {
    displayScale = Math.min(240 / CANVAS_HEIGHT, (boxSize.width - 16) / CANVAS_WIDTH);
  }

  const handleAddSticker = (stickerId: string) => {
    const container = stageContainerRef.current;
    let designY = CANVAS_HEIGHT / 2;

    if (container) {
      const visibleCenterScreenY =
        container.scrollTop + container.clientHeight / 2;
      const computed = visibleCenterScreenY / Math.max(displayScale, 0.05);
      designY = Math.min(CANVAS_HEIGHT - 140, Math.max(140, computed));
    }

    addSticker({
      id: createStickerId(),
      stickerId,
      x: CANVAS_WIDTH / 2,
      y: designY,
      scaleX: 1,
      scaleY: 1,
      rotation: 0,
    });
  };

  const handleRetakeSlot = (slotIndex: number) => {
    selectSticker(null);
    setRetakeSlot(slotIndex);
    setScreen('camera');
  };

  const handleFinish = async () => {
    if (isExporting) return;
    setIsExporting(true);
    selectSticker(null);
    try {
      const stage = stageRef.current;
      if (stage) {
        const dataUrl = await exportStageToDataUrl(stage);
        setExportedDataUrl(dataUrl);
      }
      setScreen('result');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <section className="relative flex flex-1 flex-col gap-3 px-4 pt-1 pb-4 sm:px-8 lg:px-12 lg:pb-6">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              selectSticker(null);
              setScreen('camera');
            }}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--btn-secondary)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-[background-color,transform] hover:bg-[var(--bg-surface)] active:translate-y-[1px]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(locale, 'common.back')}</span>
          </button>

          <h1 className="font-sans text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-2xl">
            {t(locale, 'editor.title')}
          </h1>
        </div>

        {/* Mobile Zoom toggle */}
        <button
          type="button"
          onClick={() => setMobileZoomed((z) => !z)}
          aria-pressed={mobileZoomed}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-bezel)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] lg:hidden"
        >
          {mobileZoomed ? (
            <>
              <ZoomOut className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t(locale, 'editor.zoomOut')}</span>
            </>
          ) : (
            <>
              <ZoomIn className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t(locale, 'editor.zoomIn')}</span>
            </>
          )}
        </button>
      </div>

      {/* Main workspace: Desktop side-by-side, Mobile stacked */}
      <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start lg:gap-6">
        {/* Konva strip stage wrapper */}
        <div
          ref={stageContainerRef}
          className={`flex justify-center rounded-2xl bg-[var(--bg-outer)]/75 p-2 lg:col-span-7 lg:h-[calc(100dvh-168px)] lg:items-center lg:overflow-hidden lg:p-3 ${
            mobileZoomed
              ? 'max-h-[54dvh] items-start overflow-y-auto'
              : 'items-center overflow-hidden'
          }`}
        >
          <BoothStage
            stageRef={stageRef}
            displayScale={displayScale}
            activeTab={activeTab}
            doodleColor={doodleColor}
            doodleWidth={doodleWidth}
          />
        </div>

        {/* Right/Bottom tools & Finish CTA */}
        <div className="flex min-w-0 flex-col gap-3 lg:col-span-5">
          <StudioToolbar
            activeTab={activeTab}
            onTabChange={setActiveTab}
            doodleColor={doodleColor}
            onDoodleColorChange={setDoodleColor}
            doodleWidth={doodleWidth}
            onDoodleWidthChange={setDoodleWidth}
            onAddSticker={handleAddSticker}
            onRetakeSlot={handleRetakeSlot}
          />

          <button
            type="button"
            onClick={() => {
              void handleFinish();
            }}
            disabled={isExporting}
            className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-6 py-2.5 text-sm font-bold text-[var(--ink-primary)] shadow-[0_4px_14px_rgba(28,28,28,0.1)] transition-[background-color,transform] hover:bg-[var(--accent-primary-hover)] active:translate-y-[1px] disabled:cursor-wait disabled:opacity-75 sm:text-base"
          >
            <Check className="h-4 w-4 shrink-0 stroke-[2.75]" aria-hidden="true" />
            <span>{t(locale, 'editor.done')}</span>
          </button>
        </div>
      </div>

      {isExporting && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--ink-primary)]/40 p-4 backdrop-blur-[2px]"
        >
          <div className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border-2 border-[var(--ink-primary)] bg-[var(--bg-surface)] px-6 py-6 text-center shadow-[0_14px_32px_rgba(28,28,28,0.2)]">
            <Mascot decorative className="h-28 w-28" />
            <p className="font-sans text-base font-bold text-[var(--ink-primary)]">
              {t(locale, 'result.exporting')}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
