import type { ReactNode } from 'react';
import { t, type Locale } from '../../i18n/translations';
import { useBoothStore, type Screen } from '../../store/useBoothStore';
import { BrandLogo } from './Mascot';

const SCREEN_STEP: Record<Screen, number> = {
  home: 1,
  frames: 2,
  camera: 3,
  studio: 4,
  result: 5,
};

const LOCALES: readonly Locale[] = ['id', 'en'];

interface AppShellProps {
  children: ReactNode;
  banner?: ReactNode;
}

/**
 * Shared warm-stone bezel shell across all 5 screens:
 * top-left brand logomark + pixel step indicator, top-right ID | EN control box.
 */
export function AppShell({ children, banner }: AppShellProps) {
  const screen = useBoothStore((s) => s.screen);
  const locale = useBoothStore((s) => s.locale);
  const setLocale = useBoothStore((s) => s.setLocale);

  const stepNumber = SCREEN_STEP[screen];

  return (
    <div className="flex min-h-dvh w-full justify-center bg-[var(--bg-outer)] p-2 sm:p-4 lg:p-6">
      <div className="relative flex w-full max-w-[1320px] flex-col overflow-hidden rounded-2xl border-2 border-[var(--border-bezel)] bg-[var(--bg-shell)] sm:rounded-3xl">
        {banner}

        <header className="relative z-20 flex items-center justify-between gap-3 px-4 pt-3 pb-2 sm:px-6 sm:pt-5 sm:pb-3 lg:px-8">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <BrandLogo />
            <span
              className="font-pixel rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-[11px] leading-none text-[var(--ink-muted)] sm:text-xs"
              aria-label={t(locale, 'header.stepLabel', { current: stepNumber })}
            >
              ({stepNumber}/5)
            </span>
          </div>

          <div
            role="group"
            aria-label={t(locale, 'header.langToggleLabel')}
            className="inline-flex items-center gap-0.5 rounded-xl border-2 border-[var(--ink-primary)] bg-[var(--ink-primary)] p-0.5"
          >
            {LOCALES.map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-pressed={active}
                  className={`min-h-[38px] min-w-[44px] cursor-pointer rounded-lg px-2.5 font-pixel text-xs leading-none uppercase transition-transform active:translate-y-[1px] sm:min-h-[40px] ${
                    active
                      ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                      : 'bg-transparent text-[var(--bg-surface)] hover:text-[var(--mascot-accent)]'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>
        </header>

        <main className="relative z-10 flex flex-1 flex-col">{children}</main>
      </div>
    </div>
  );
}
