import { Camera, Images, ShieldCheck } from 'lucide-react';
import filmRollUrl from '../../assets/hero/film-roll.svg';
import flashBadgeUrl from '../../assets/hero/flash-badge.svg';
import floatingStripUrl from '../../assets/hero/floating-strip.svg';
import miniCameraUrl from '../../assets/hero/mini-camera.svg';
import { t } from '../../i18n/translations';
import { useBoothStore, type CaptureSource } from '../../store/useBoothStore';
import { Mascot } from '../layout/Mascot';

/**
 * Landing screen: 3-line stacked headline, split pixel backdrop ("fotu" / "but"),
 * squishy mascot with 2.5D photobooth SVGs, dual action CTAs, and bottom privacy notch.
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
    <section className="relative flex flex-1 flex-col justify-between overflow-hidden px-4 pt-1 pb-0 sm:px-6 lg:px-8">
      {/* Split giant white pixel backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <span className="font-pixel absolute top-[26%] -left-1 text-[60px] leading-none tracking-tight text-[var(--pixel-watermark)] opacity-75 sm:top-[22%] sm:left-3 sm:text-[116px] lg:text-[152px] xl:text-[184px]">
          {wordLeft}
        </span>
        <span className="font-pixel absolute right-1 bottom-12 text-[60px] leading-none tracking-tight text-[var(--pixel-watermark)] opacity-75 sm:right-4 sm:bottom-14 sm:text-[116px] lg:text-[152px] xl:text-[184px]">
          {wordRight}
        </span>
      </div>

      {/* Main hero grid: stacks cleanly on 360x640, opens up on desktop */}
      <div className="relative z-10 grid flex-1 grid-cols-1 items-center gap-2 py-1 lg:grid-cols-12 lg:gap-6 lg:py-4">
        {/* Left column: 3-line headline + desktop description/CTAs */}
        <div className="flex flex-col justify-between gap-2 lg:col-span-6 lg:h-full lg:py-4">
          <h1 className="font-sans text-[28px] leading-[0.96] font-bold tracking-tight text-[var(--ink-primary)] uppercase sm:text-5xl lg:text-[56px]">
            <span className="block">{t(locale, 'hero.headlineLine1')}</span>
            <span className="block">{t(locale, 'hero.headlineLine2')}</span>
            <span className="block">{t(locale, 'hero.headlineLine3')}</span>
          </h1>

          {/* Desktop description & CTAs stay anchored bottom-left */}
          <div className="hidden lg:flex lg:flex-col lg:gap-4">
            <p className="max-w-md text-base leading-relaxed font-medium text-[var(--ink-muted)]">
              {t(locale, 'hero.description')}
            </p>
            <HeroActions onStart={handleStart} />
          </div>
        </div>

        {/* Center/Right visual stage: mascot + 2.5D photobooth SVGs */}
        <div className="relative flex items-center justify-center py-1 lg:col-span-6 lg:py-4">
          {/* Decorative 2.5D floating strip (left) */}
          <img
            src={floatingStripUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-2 w-12 select-none sm:top-2 sm:left-10 sm:w-20 lg:left-4 lg:w-24"
          />

          {/* Decorative 2.5D flash badge (top-right, desktop/tablet) */}
          <img
            src={flashBadgeUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-10 hidden w-16 select-none sm:block lg:right-8 lg:w-20"
          />

          <Mascot className="relative z-10 h-28 w-auto sm:h-48 lg:h-64 xl:h-72" />

          {/* Decorative 2.5D mini camera (bottom-right) */}
          <img
            src={miniCameraUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-1 bottom-0 w-14 select-none sm:right-8 sm:bottom-2 sm:w-24 lg:right-4 lg:w-28"
          />

          {/* Decorative 2.5D film roll (bottom-left, desktop/tablet) */}
          <img
            src={filmRollUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-12 hidden w-16 select-none sm:block lg:left-10 lg:w-20"
          />
        </div>

        {/* Mobile/Tablet description & CTAs: guaranteed above-the-fold at 360x640 */}
        <div className="flex flex-col gap-2.5 lg:hidden">
          <p className="max-w-sm text-xs leading-snug font-medium text-[var(--ink-muted)] sm:text-sm">
            {t(locale, 'hero.description')}
          </p>
          <HeroActions onStart={handleStart} />
        </div>
      </div>

      {/* Bottom-center privacy notch */}
      <div className="relative z-10 mt-2 flex justify-center sm:mt-4">
        <div className="inline-flex max-w-full items-center gap-1.5 rounded-t-2xl border-t-2 border-x-2 border-[var(--border-bezel)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-center text-[11px] leading-tight font-medium text-[var(--ink-muted)] sm:px-5 sm:py-2 sm:text-xs">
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
        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[var(--ink-primary)] bg-[var(--accent-primary)] px-4 py-2 text-sm font-bold text-[var(--ink-primary)] shadow-[0_3px_0_var(--ink-primary)] transition-[background-color,transform,box-shadow] hover:bg-[var(--accent-primary-hover)] active:translate-y-[2px] active:shadow-[0_1px_0_var(--ink-primary)] sm:min-h-[48px] sm:px-6 sm:text-base"
      >
        <Camera className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
        <span>{t(locale, 'hero.ctaStart')}</span>
      </button>

      <button
        type="button"
        onClick={() => onStart('gallery')}
        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[var(--ink-primary)] bg-[var(--btn-secondary)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-[background-color,transform] hover:bg-[var(--bg-surface)] active:translate-y-[1px] sm:min-h-[48px] sm:px-5 sm:text-base"
      >
        <Images className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
        <span>{t(locale, 'hero.ctaUpload')}</span>
      </button>
    </div>
  );
}
