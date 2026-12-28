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
 * outer highlight ring, top-left brand logomark, and top-right vertical dark/light ID | EN control box.
 */
export function AppShell({ children, banner }: AppShellProps) {
  const screen = useBoothStore((s) => s.screen);
  const locale = useBoothStore((s) => s.locale);
  const setLocale = useBoothStore((s) => s.setLocale);

  const stepNumber = SCREEN_STEP[screen];

  return (
    <div className="flex min-h-dvh w-full justify-center bg-[var(--bg-outer)] p-2 sm:p-4 lg:p-6">
      <div className="relative flex w-full max-w-[1320px] flex-col overflow-hidden rounded-2xl border-2 border-[var(--border-bezel)] bg-[var(--bg-shell)] shadow-[0_14px_38px_rgba(28,28,28,0.08)] ring-2 ring-white/75 sm:rounded-3xl">
        {banner}

        <header className="relative z-20 flex items-start justify-between gap-3 px-4 pt-3 pb-1 sm:px-7 sm:pt-5 sm:pb-2 lg:px-10">
          <div className="flex items-center gap-2.5 pt-1 sm:gap-3">
            <BrandLogo />
            {screen !== 'home' && (
              <span
                className="font-pixel rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-[11px] leading-none text-[var(--ink-muted)] sm:text-xs"
                aria-label={t(locale, 'header.stepLabel', {
                  current: stepNumber,
                })}
              >
                ({stepNumber}/5)
              </span>
            )}
          </div>

          <div
            role="group"
            aria-label={t(locale, 'header.langToggleLabel')}
            className="flex w-[46px] shrink-0 flex-col overflow-hidden rounded-xl border-2 border-[var(--border-bezel)] bg-[var(--bg-surface)] shadow-[0_3px_10px_rgba(28,28,28,0.08)] sm:w-[48px]"
          >
            {LOCALES.map((code, index) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-pressed={active}
                  className={`flex min-h-[34px] w-full cursor-pointer items-center justify-center font-pixel text-[11px] leading-none uppercase transition-colors sm:min-h-[38px] sm:text-xs ${
                    index === 0
                      ? 'border-b border-[var(--border-subtle)]'
                      : ''
                  } ${
                    active
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-surface)]'
                      : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-shell)]'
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
