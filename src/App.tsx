import { ArrowLeft, RotateCcw } from 'lucide-react';
import { AppShell } from './components/layout/AppShell';
import { InAppBanner } from './components/layout/InAppBanner';
import { CameraScreen } from './components/screens/CameraScreen';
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
  const frameId = useBoothStore((s) => s.frameId);
  const photos = useBoothStore((s) => s.photos);
  const setRetakeSlot = useBoothStore((s) => s.setRetakeSlot);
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
      {screen === 'camera' && <CameraScreen />}
      {screen !== 'home' && screen !== 'frames' && screen !== 'camera' && (
        <section className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-8 text-center sm:px-6">
          <div className="w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[0_6px_20px_rgba(28,28,28,0.06)]">
            <span className="font-pixel inline-block rounded-lg bg-[var(--mascot-fill)] px-2.5 py-1 text-xs text-[var(--ink-primary)]">
              {t(locale, activeFrame.nameKey)}
            </span>
            <h1 className="mt-3 font-sans text-2xl font-bold text-[var(--ink-primary)]">
              {t(locale, 'editor.title')}
            </h1>

            {/* Temporary Fase 4 verification grid with per-slot retake trigger */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {photos.map((slot, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    setRetakeSlot(index);
                    setScreen('camera');
                  }}
                  aria-label={t(locale, 'camera.retakeSlot')}
                  className="group relative aspect-[17/12] cursor-pointer overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-shell)]"
                >
                  {slot && (
                    <img
                      src={slot.dataUrl}
                      alt={t(locale, 'camera.slotProgress', {
                        current: index + 1,
                      })}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <span className="absolute right-1 bottom-1 flex h-6 w-6 items-center justify-center rounded-md bg-[var(--ink-primary)]/75 text-white">
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setScreen('camera')}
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
