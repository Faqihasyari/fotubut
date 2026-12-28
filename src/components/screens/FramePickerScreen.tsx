import { ArrowLeft, Check } from 'lucide-react';
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  FRAMES,
} from '../../config/frames';
import { t } from '../../i18n/translations';
import { useBoothStore } from '../../store/useBoothStore';

/**
 * Step 2: Frame picker screen displaying all 4 vertical 4-cut SVG frames
 * overlaid on numbered 17:12 slot placeholders (1..4).
 * Desktop renders 4 columns; mobile renders a 2x2 grid with a sticky confirm bar.
 */
export function FramePickerScreen() {
  const locale = useBoothStore((s) => s.locale);
  const frameId = useBoothStore((s) => s.frameId);
  const setFrameId = useBoothStore((s) => s.setFrameId);
  const setScreen = useBoothStore((s) => s.setScreen);

  return (
    <section className="relative flex flex-1 flex-col justify-between px-4 pt-2 pb-0 sm:px-8 lg:px-12 lg:pb-8">
      <div className="flex flex-col gap-4 sm:gap-5">
        {/* Heading + desktop actions */}
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-sans text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl lg:text-4xl">
              {t(locale, 'frames.title')}
            </h1>
            <p className="mt-1 text-xs font-medium text-[var(--ink-muted)] sm:text-sm">
              {t(locale, 'frames.subtitle')}
            </p>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() => setScreen('home')}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--btn-secondary)] px-5 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-[background-color,transform] hover:bg-[var(--bg-surface)] active:translate-y-[1px]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t(locale, 'common.back')}</span>
            </button>

            <button
              type="button"
              onClick={() => setScreen('camera')}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-6 py-2 text-sm font-bold text-[var(--ink-primary)] shadow-[0_4px_14px_rgba(28,28,28,0.1)] transition-[background-color,transform] hover:bg-[var(--accent-primary-hover)] active:translate-y-[1px]"
            >
              <Check className="h-4 w-4 shrink-0 stroke-[2.75]" aria-hidden="true" />
              <span>{t(locale, 'frames.confirm')}</span>
            </button>
          </div>
        </div>

        {/* 4 frame cards: 2x2 grid on mobile/tablet, 4 columns on desktop */}
        <div
          role="radiogroup"
          aria-label={t(locale, 'frames.title')}
          className="grid grid-cols-2 gap-3 pb-4 sm:gap-5 lg:grid-cols-4 lg:gap-6 lg:pb-0"
        >
          {FRAMES.map((frame) => {
            const selected = frame.id === frameId;
            const frameName = t(locale, frame.nameKey);

            return (
              <button
                key={frame.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setFrameId(frame.id)}
                className={`group relative flex cursor-pointer flex-col items-center rounded-2xl border-2 p-3 text-left transition-[border-color,background-color,box-shadow,transform] active:translate-y-[1px] sm:p-4 ${
                  selected
                    ? 'border-[var(--ink-primary)] bg-[var(--bg-surface)] ring-3 ring-[var(--accent-primary)] shadow-[0_12px_28px_rgba(28,28,28,0.12)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 hover:border-[var(--border-bezel)] hover:bg-[var(--bg-surface)]'
                }`}
              >
                {/* Check indicator (non-color indicator per AC-06) */}
                <span
                  aria-hidden="true"
                  className={`absolute top-2.5 right-2.5 z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors sm:top-3 sm:right-3 sm:h-7 sm:w-7 ${
                    selected
                      ? 'border-[var(--ink-primary)] bg-[var(--accent-primary)] text-[var(--ink-primary)]'
                      : 'border-[var(--border-bezel)] bg-[var(--bg-shell)] text-transparent'
                  }`}
                >
                  <Check className="h-3.5 w-3.5 stroke-[3] sm:h-4 sm:w-4" />
                </span>

                {/* 1:3 vertical strip preview with transparent holes revealing 1..4 slots */}
                <div className="relative mx-auto aspect-[1/3] w-full max-w-[104px] overflow-hidden rounded-lg bg-[var(--bg-outer)] shadow-[0_6px_16px_rgba(28,28,28,0.12)] sm:max-w-[138px] lg:max-w-[150px]">
                  {frame.slots.map((slot, index) => (
                    <div
                      key={index}
                      style={{
                        left: `${(slot.x / CANVAS_WIDTH) * 100}%`,
                        top: `${(slot.y / CANVAS_HEIGHT) * 100}%`,
                        width: `${(slot.w / CANVAS_WIDTH) * 100}%`,
                        height: `${(slot.h / CANVAS_HEIGHT) * 100}%`,
                      }}
                      className="absolute flex items-center justify-center bg-[var(--bg-shell)]"
                    >
                      <span className="font-pixel text-[10px] leading-none text-[var(--ink-muted)] sm:text-xs">
                        {index + 1}
                      </span>
                    </div>
                  ))}

                  <img
                    src={frame.svgSrc}
                    alt={frameName}
                    className="pointer-events-none relative z-10 h-full w-full select-none object-contain"
                  />
                </div>

                {/* Frame title + color accent bar */}
                <div className="mt-auto flex w-full items-center justify-between gap-2 pt-2.5 sm:pt-3">
                  <span className="font-sans text-xs leading-tight font-bold text-[var(--ink-primary)] sm:text-sm">
                    {frameName}
                  </span>
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: frame.accentColor }}
                    className="h-3.5 w-3.5 shrink-0 rounded-full border border-[var(--ink-primary)]/40"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sticky mobile/tablet confirmation bar */}
      <div className="sticky bottom-0 z-30 -mx-4 mt-auto flex items-center gap-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-shell)]/95 px-4 py-3 backdrop-blur-sm sm:-mx-8 sm:px-8 lg:hidden">
        <button
          type="button"
          onClick={() => setScreen('home')}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[var(--btn-secondary)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-[background-color,transform] hover:bg-[var(--bg-surface)] active:translate-y-[1px]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t(locale, 'common.back')}</span>
        </button>

        <button
          type="button"
          onClick={() => setScreen('camera')}
          className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2 text-sm font-bold text-[var(--ink-primary)] shadow-[0_4px_14px_rgba(28,28,28,0.1)] transition-[background-color,transform] hover:bg-[var(--accent-primary-hover)] active:translate-y-[1px]"
        >
          <Check className="h-4 w-4 shrink-0 stroke-[2.75]" aria-hidden="true" />
          <span>{t(locale, 'frames.confirm')}</span>
        </button>
      </div>
    </section>
  );
}
