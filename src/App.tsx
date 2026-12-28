import { ArrowLeft } from 'lucide-react';
import { AppShell } from './components/layout/AppShell';
import { InAppBanner } from './components/layout/InAppBanner';
import { FramePickerScreen } from './components/screens/FramePickerScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { getFrameById } from './config/frames';
import { useHistoryNav } from './hooks/useHistoryNav';
import { useInAppBrowser } from './hooks/useInAppBrowser';
import { t } from './i18n/translations';
import { useBoothStore } from './store/useBoothStore';

export default function App() {
  useHistoryNav();
  const screen = useBoothStore((s) => s.screen);
  const locale = useBoothStore((s) => s.locale);
  const captureSource = useBoothStore((s) => s.captureSource);
  const frameId = useBoothStore((s) => s.frameId);
  const setScreen = useBoothStore((s) => s.setScreen);
  const inApp = useInAppBrowser();

  const banner =
    screen === 'home' && inApp.visible ? (
      <InAppBanner onDismiss={inApp.dismiss} />
    ) : undefined;

  const activeFrame = getFrameById(frameId);

  return (
    <AppShell banner={banner}>
      {screen === 'home' && <HomeScreen />}
      {screen === 'frames' && <FramePickerScreen />}
      {screen !== 'home' && screen !== 'frames' && (
        <section className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-8 text-center sm:px-6">
          <div className="max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[0_6px_20px_rgba(28,28,28,0.06)]">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="font-pixel inline-block rounded-lg bg-[var(--bg-shell)] px-2.5 py-1 text-xs text-[var(--ink-primary)]">
                {t(
                  locale,
                  captureSource === 'camera'
                    ? 'camera.switchToCamera'
                    : 'camera.switchToGallery',
                )}
              </span>
              <span className="font-pixel inline-block rounded-lg bg-[var(--mascot-fill)] px-2.5 py-1 text-xs text-[var(--ink-primary)]">
                {t(locale, activeFrame.nameKey)}
              </span>
            </div>
            <h1 className="mt-3 font-sans text-2xl font-bold text-[var(--ink-primary)]">
              {t(locale, 'camera.title')}
            </h1>
            <button
              type="button"
              onClick={() => setScreen('frames')}
              className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[var(--btn-secondary)] px-5 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-[background-color,transform] hover:bg-[var(--bg-shell)] active:translate-y-[1px]"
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
