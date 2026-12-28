import { ArrowLeft } from 'lucide-react';
import { AppShell } from './components/layout/AppShell';
import { InAppBanner } from './components/layout/InAppBanner';
import { HomeScreen } from './components/screens/HomeScreen';
import { useHistoryNav } from './hooks/useHistoryNav';
import { useInAppBrowser } from './hooks/useInAppBrowser';
import { t } from './i18n/translations';
import { useBoothStore } from './store/useBoothStore';

export default function App() {
  useHistoryNav();
  const screen = useBoothStore((s) => s.screen);
  const locale = useBoothStore((s) => s.locale);
  const captureSource = useBoothStore((s) => s.captureSource);
  const setScreen = useBoothStore((s) => s.setScreen);
  const inApp = useInAppBrowser();

  const banner =
    screen === 'home' && inApp.visible ? (
      <InAppBanner onDismiss={inApp.dismiss} />
    ) : undefined;

  return (
    <AppShell banner={banner}>
      {screen === 'home' ? (
        <HomeScreen />
      ) : (
        <section className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-8 text-center sm:px-6">
          <div className="max-w-md rounded-2xl border-2 border-[var(--border-bezel)] bg-[var(--bg-surface)] p-6">
            <span className="font-pixel inline-block rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-shell)] px-2.5 py-1 text-xs text-[var(--ink-primary)]">
              {t(
                locale,
                captureSource === 'camera'
                  ? 'camera.switchToCamera'
                  : 'camera.switchToGallery',
              )}
            </span>
            <h1 className="mt-3 font-sans text-2xl font-bold text-[var(--ink-primary)]">
              {t(locale, 'frames.title')}
            </h1>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              {t(locale, 'frames.subtitle')}
            </p>
            <button
              type="button"
              onClick={() => setScreen('home')}
              className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border-2 border-[var(--ink-primary)] bg-[var(--btn-secondary)] px-5 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-transform hover:bg-[var(--bg-shell)] active:translate-y-[1px]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t(locale, 'common.back')}</span>
            </button>
          </div>
        </section>
      )}
    </AppShell>
  );
}
