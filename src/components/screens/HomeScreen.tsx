import { Camera, Images, ShieldCheck } from 'lucide-react';
import filmRollUrl from '../../assets/hero/film-roll.svg';
import flashBadgeUrl from '../../assets/hero/flash-badge.svg';
import floatingStripUrl from '../../assets/hero/floating-strip.svg';
import miniCameraUrl from '../../assets/hero/mini-camera.svg';
import { t } from '../../i18n/translations';
import { useBoothStore, type CaptureSource } from '../../store/useBoothStore';
import { Mascot } from '../layout/Mascot';

/**
 * Landing screen aligned to the warm-stone bezel layout:
 * top-left (1/5) + staggered 3-line headline, split giant pixel "fotu" / "but" backdrop,
 * centered-right squishy mascot with 2.5D photobooth SVGs, bottom-left CTAs, and bottom privacy notch.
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
    <section className="relative flex flex-1 flex-col justify-between overflow-hidden px-4 pt-0 pb-0 sm:px-7 lg:px-10">
      {/* Split giant white pixel backdrop ("fotu" mid-left, "but" bottom-right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <span className="font-pixel absolute top-[31%] left-1 text-[72px] leading-none tracking-tight text-[var(--pixel-watermark)] opacity-90 sm:top-[36%] sm:left-5 sm:text-[132px] lg:top-[38%] lg:left-8 lg:text-[176px] xl:text-[210px]">
          {wordLeft}
        </span>
        <span className="font-pixel absolute right-2 bottom-12 text-[72px] leading-none tracking-tight text-[var(--pixel-watermark)] opacity-90 sm:right-6 sm:bottom-14 sm:text-[132px] lg:right-10 lg:bottom-14 lg:text-[176px] xl:text-[210px]">
          {wordRight}
        </span>
      </div>

      {/* Main hero layout */}
      <div className="relative z-10 grid flex-1 grid-cols-1 items-center gap-1 py-1 lg:grid-cols-12 lg:gap-4 lg:py-2">
        {/* Left column: (1/5) + staggered 3-line headline + desktop description/CTAs */}
        <div className="flex flex-col justify-between gap-2 lg:col-span-6 lg:h-full lg:py-4">
          <h1 className="font-sans text-[26px] leading-[1.02] font-semibold tracking-tight text-[var(--ink-primary)] uppercase sm:text-[42px] lg:text-[48px] xl:text-[54px]">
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

          {/* Desktop description & CTAs anchored bottom-left */}
          <div className="hidden lg:flex lg:flex-col lg:gap-4">
            <p className="max-w-md text-sm leading-relaxed font-medium text-[var(--ink-muted)] xl:text-base">
              {t(locale, 'hero.description')}
            </p>
            <HeroActions onStart={handleStart} />
          </div>
        </div>

        {/* Center/Right hero stage: squishy mascot + overlapping 2.5D photobooth SVGs */}
        <div className="relative flex items-center justify-center py-0.5 lg:col-span-6 lg:translate-x-2 lg:py-4">
          {/* 2.5D floating 4-cut strip (left, overlapping "fotu") */}
          <img
            src={floatingStripUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-3 w-12 select-none sm:top-3 sm:left-10 sm:w-20 lg:-left-4 lg:w-24 xl:w-28"
          />

          {/* 2.5D flash tile (top-right, tablet/desktop) */}
          <img
            src={flashBadgeUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 right-12 hidden w-16 select-none sm:block lg:right-6 lg:w-20 xl:w-22"
          />

          <Mascot className="relative z-10 h-32 w-auto sm:h-52 lg:h-72 xl:h-80" />

          {/* 2.5D mini camera (bottom-right, overlapping "but") */}
          <img
            src={miniCameraUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-2 -bottom-1 z-20 w-16 select-none sm:right-8 sm:bottom-0 sm:w-24 lg:right-2 lg:w-28 xl:w-32"
          />

          {/* 2.5D film roll (bottom-left, tablet/desktop) */}
          <img
            src={filmRollUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-12 z-20 hidden w-16 select-none sm:block lg:left-4 lg:w-20"
          />
        </div>

        {/* Mobile/Tablet description & CTAs: guaranteed above the fold at 360x640 */}
        <div className="flex flex-col gap-2 lg:hidden">
          <p className="max-w-sm text-xs leading-snug font-medium text-[var(--ink-muted)] sm:text-sm">
            {t(locale, 'hero.description')}
          </p>
          <HeroActions onStart={handleStart} />
        </div>
      </div>

      {/* Seamless bottom-center privacy notch */}
      <div className="relative z-10 mt-1.5 flex justify-center sm:mt-3">
        <div className="inline-flex max-w-full items-center gap-1.5 rounded-t-2xl border-t-2 border-x-2 border-b-0 border-[var(--border-bezel)] bg-[var(--bg-outer)]/90 px-4 py-1.5 text-center text-[11px] leading-tight font-medium text-[var(--ink-muted)] sm:px-6 sm:py-2 sm:text-xs">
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
        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-[var(--ink-primary)] bg-[var(--accent-primary)] px-4 py-2 text-sm font-bold text-[var(--ink-primary)] shadow-[0_3px_0_var(--ink-primary)] transition-[background-color,transform,box-shadow] hover:bg-[var(--accent-primary-hover)] active:translate-y-[2px] active:shadow-[0_1px_0_var(--ink-primary)] sm:min-h-[48px] sm:px-5 sm:text-base"
      >
        <Camera className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
        <span>{t(locale, 'hero.ctaStart')}</span>
      </button>

      <button
        type="button"
        onClick={() => onStart('gallery')}
        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-[var(--border-bezel)] bg-[var(--btn-secondary)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-[background-color,border-color,transform] hover:border-[var(--ink-primary)] hover:bg-[var(--bg-surface)] active:translate-y-[1px] sm:min-h-[48px] sm:px-5 sm:text-base"
      >
        <Images className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
        <span>{t(locale, 'hero.ctaUpload')}</span>
      </button>
    </div>
  );
}
