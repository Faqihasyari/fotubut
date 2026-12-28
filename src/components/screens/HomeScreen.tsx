import { Camera, Images, ShieldCheck } from 'lucide-react';
import flashBadgeUrl from '../../assets/hero/flash-badge.svg';
import miniCameraUrl from '../../assets/hero/mini-camera.svg';
import stripShowcaseLeftUrl from '../../assets/hero/strip-showcase-left.svg';
import stripShowcaseRightUrl from '../../assets/hero/strip-showcase-right.svg';
import { t } from '../../i18n/translations';
import { useBoothStore, type CaptureSource } from '../../store/useBoothStore';
import { Mascot } from '../layout/Mascot';

/**
 * Full-bleed landing screen with subtle radial centerpiece spotlight,
 * tightened pixel "fotu" / "but" backdrop overlapped by angled 4-cut strip mockups & mascot,
 * top-right factual spec anchor, bottom-left CTAs, and safe bottom breathing room.
 */
export function HomeScreen() {
  const locale = useBoothStore((s) => s.locale);
  const setCaptureSource = useBoothStore((s) => s.setCaptureSource);
  const setScreen = useBoothStore((s) => s.setScreen);

  const brandName = t(locale, 'brand.name');
  const wordLeft = brandName.slice(0, 4);
  const wordRight = brandName.slice(4);

  const handleStart = (source: CaptureSource) => {
    setCaptureSource(source);
    setScreen('frames');
  };

  return (
    <section className="relative flex flex-1 flex-col justify-between px-4 pt-0 pb-0 sm:px-8 lg:px-12">
      {/* Split giant white pixel backdrop ("fotu" mid-left, "but" bottom-right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <span className="font-pixel absolute top-[31%] left-1 text-[68px] leading-[0.88] tracking-[-0.06em] text-[var(--pixel-watermark)] opacity-90 sm:top-[36%] sm:left-4 sm:text-[128px] lg:top-[37%] lg:left-8 lg:text-[184px] xl:text-[224px]">
          {wordLeft}
        </span>
        <span className="font-pixel absolute right-1 bottom-14 text-[68px] leading-[0.88] tracking-[-0.06em] text-[var(--pixel-watermark)] opacity-90 sm:right-5 sm:bottom-16 sm:text-[128px] lg:right-10 lg:bottom-20 lg:text-[184px] xl:text-[224px]">
          {wordRight}
        </span>
      </div>

      {/* Main hero composition */}
      <div className="relative z-10 grid flex-1 grid-cols-1 items-center gap-1 py-1 lg:grid-cols-12 lg:gap-4 lg:pt-2 lg:pb-6 xl:pb-8">
        {/* Left column: (1/5) + staggered 3-line headline + desktop description/CTAs */}
        <div className="relative z-20 flex flex-col justify-between gap-2 lg:col-span-5 lg:h-full lg:py-4">
          <h1 className="font-sans text-[26px] leading-[1.02] font-semibold tracking-tight text-[var(--ink-primary)] uppercase sm:text-[42px] lg:text-[46px] xl:text-[54px]">
            <span className="flex items-center gap-2.5 sm:gap-4">
              <span
                className="font-pixel shrink-0 text-[11px] font-normal tracking-normal text-[var(--ink-muted)] sm:text-sm"
                aria-label={t(locale, 'header.stepLabel', { current: 1 })}
              >
                (1/5)
              </span>
              <span>{t(locale, 'hero.headlineLine1')}</span>
            </span>
            <span className="block">{t(locale, 'hero.headlineLine2')}</span>
            <span className="block pl-6 sm:pl-14 lg:pl-16">
              {t(locale, 'hero.headlineLine3')}
            </span>
          </h1>

          {/* Desktop description & CTAs anchored bottom-left with safe bottom padding */}
          <div className="hidden lg:flex lg:flex-col lg:gap-4 lg:pb-2">
            <p className="max-w-md text-sm leading-relaxed font-medium text-[var(--ink-muted)] xl:text-base">
              {t(locale, 'hero.description')}
            </p>
            <HeroActions onStart={handleStart} />
          </div>
        </div>

        {/* Center/Right overlapping showcase stage */}
        <div className="relative flex items-center justify-center py-0.5 lg:col-span-7 lg:-ml-8 lg:h-full lg:py-2 xl:-ml-12">
          {/* Warm soft spotlight glow behind centerpiece */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-auto h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.55)_0%,rgba(255,209,102,0.14)_45%,transparent_72%)] sm:h-80 sm:w-80 lg:h-[440px] lg:w-[440px]"
          />

          {/* Top-right factual technical-cute anchor balancing headline on desktop */}
          <div className="pointer-events-none absolute top-2 right-0 hidden select-none flex-col items-end text-right md:flex lg:top-4">
            <svg
              viewBox="0 0 16 16"
              className="mb-1.5 h-4 w-4 text-[var(--ink-muted)]/70"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="6" y="1" width="4" height="14" rx="1" />
              <rect x="1" y="6" width="14" height="4" rx="1" />
            </svg>
            <span className="font-sans text-2xl leading-none font-semibold tracking-tight text-[var(--ink-primary)] xl:text-3xl">
              {t(locale, 'hero.specTag')}
            </span>
            <span className="font-pixel mt-1 text-[10px] tracking-wide text-[var(--ink-muted)]">
              {t(locale, 'hero.specSub')}
            </span>
          </div>

          {/* Overlapping centerpiece cluster: angled 4-cut strips + foreground mascot + asymmetric props */}
          <div className="relative flex items-center justify-center px-6 py-1 sm:px-12 lg:translate-y-2 lg:px-8">
            {/* Primary large angled 4-cut strip (Coquette + Dreamy Sky) */}
            <img
              src={stripShowcaseLeftUrl}
              alt=""
              aria-hidden="true"
              className="pointer-events-none relative z-10 -mr-5 w-16 -rotate-8 select-none drop-shadow-[0_12px_20px_rgba(28,28,28,0.16)] sm:-mr-8 sm:w-28 lg:-mr-10 lg:w-36 xl:w-44"
            />

            {/* Foreground squishy mint mascot overlapping both strips & pixel backdrop */}
            <Mascot className="relative z-20 h-28 w-auto drop-shadow-[0_14px_22px_rgba(28,28,28,0.15)] sm:h-48 lg:h-64 xl:h-72" />

            {/* Secondary angled 4-cut strip (Retro Y2K + Scrapbook, desktop/tablet) */}
            <img
              src={stripShowcaseRightUrl}
              alt=""
              aria-hidden="true"
              className="pointer-events-none relative z-10 -ml-6 hidden w-24 rotate-7 select-none drop-shadow-[0_12px_20px_rgba(28,28,28,0.16)] sm:block sm:-ml-8 sm:w-28 lg:-ml-10 lg:w-34 xl:w-40"
            />

            {/* Asymmetric mini camera tucked at bottom-right of centerpiece */}
            <img
              src={miniCameraUrl}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-2 -bottom-1 z-30 w-13 select-none drop-shadow-[0_10px_16px_rgba(28,28,28,0.18)] sm:right-6 sm:bottom-1 sm:w-20 lg:right-4 lg:bottom-3 lg:w-24 xl:w-28"
            />

            {/* Asymmetric flash tile peeking upper-right of centerpiece on tablet/desktop */}
            <img
              src={flashBadgeUrl}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-10 z-30 hidden w-12 select-none drop-shadow-[0_8px_14px_rgba(28,28,28,0.14)] sm:block lg:top-2 lg:right-8 lg:w-16"
            />
          </div>
        </div>

        {/* Mobile/Tablet description & CTAs: guaranteed above the fold at 360x640 */}
        <div className="relative z-20 flex flex-col gap-2 lg:hidden">
          <p className="max-w-sm text-xs leading-snug font-medium text-[var(--ink-muted)] sm:text-sm">
            {t(locale, 'hero.description')}
          </p>
          <HeroActions onStart={handleStart} />
        </div>
      </div>

      {/* Seamless bottom-center privacy notch */}
      <div className="relative z-20 mt-2 flex justify-center sm:mt-3">
        <div className="inline-flex max-w-full items-center gap-1.5 rounded-t-2xl border-t border-x border-[var(--border-subtle)] bg-[var(--bg-outer)]/85 px-4 py-2 text-center text-[11px] leading-tight font-medium text-[var(--ink-muted)] sm:px-6 sm:py-2.5 sm:text-xs">
          <ShieldCheck
            className="h-3.5 w-3.5 shrink-0 text-[var(--ink-primary)] sm:h-4 sm:w-4"
            aria-hidden="true"
          />
          <span>{t(locale, 'hero.privacy')}</span>
        </div>
      </div>
    </section>
  );
}

interface HeroActionsProps {
  onStart: (source: CaptureSource) => void;
}

function HeroActions({ onStart }: HeroActionsProps) {
  const locale = useBoothStore((s) => s.locale);

  return (
    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
      <button
        type="button"
        onClick={() => onStart('camera')}
        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-bold text-[var(--ink-primary)] shadow-[0_4px_14px_rgba(28,28,28,0.1)] transition-[background-color,transform] hover:bg-[var(--accent-primary-hover)] active:translate-y-[1px] sm:min-h-[48px] sm:px-6 sm:text-base"
      >
        <Camera className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
        <span>{t(locale, 'hero.ctaStart')}</span>
      </button>

      <button
        type="button"
        onClick={() => onStart('gallery')}
        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--btn-secondary)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-[background-color,transform] hover:bg-[var(--bg-surface)] active:translate-y-[1px] sm:min-h-[48px] sm:px-5 sm:text-base"
      >
        <Images className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
        <span>{t(locale, 'hero.ctaUpload')}</span>
      </button>
    </div>
  );
}
