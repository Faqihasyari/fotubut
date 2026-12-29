import {
  ArrowLeft,
  Download,
  Info,
  RotateCcw,
  Share2,
} from 'lucide-react';
import { useState } from 'react';
import { detectInAppBrowser } from '../../hooks/useInAppBrowser';
import { t } from '../../i18n/translations';
import {
  buildStripFilename,
  canSharePngFiles,
  downloadPngFromDataUrl,
  shareStripFromDataUrl,
} from '../../lib/exportStrip';
import { useBoothStore } from '../../store/useBoothStore';

export function ResultScreen() {
  const locale = useBoothStore((s) => s.locale);
  const exportedDataUrl = useBoothStore((s) => s.exportedDataUrl);
  const setScreen = useBoothStore((s) => s.setScreen);
  const resetSession = useBoothStore((s) => s.resetSession);

  const [canShare] = useState<boolean>(() => canSharePngFiles());
  const [isInApp] = useState<boolean>(() => detectInAppBrowser());
  const [isSharing, setIsSharing] = useState(false);
  const [shareFailed, setShareFailed] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);

  const handleDownload = () => {
    if (!exportedDataUrl) return;
    downloadPngFromDataUrl(exportedDataUrl, buildStripFilename());
  };

  const handleShare = async () => {
    if (!exportedDataUrl || isSharing) return;
    setShareFailed(false);
    setIsSharing(true);
    try {
      const outcome = await shareStripFromDataUrl(
        exportedDataUrl,
        t(locale, 'brand.name'),
        buildStripFilename(),
      );
      if (outcome === 'failed') {
        setShareFailed(true);
      }
    } finally {
      setIsSharing(false);
    }
  };

  if (!exportedDataUrl) {
    return (
      <section className="flex flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:px-6">
        <div className="w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[0_8px_24px_rgba(28,28,28,0.08)]">
          <h1 className="font-sans text-2xl font-bold text-[var(--ink-primary)]">
            {t(locale, 'result.title')}
          </h1>
          <button
            type="button"
            onClick={() => setScreen('studio')}
            className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-bold text-[var(--ink-primary)] transition-[background-color,transform] hover:bg-[var(--accent-primary-hover)] active:translate-y-[1px]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(locale, 'result.backEdit')}</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 pt-2 pb-10 sm:px-8 lg:px-10">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Photobooth print slot + animated 4-cut strip preview */}
        <div className="flex flex-col items-center lg:col-span-6">
          <div className="w-full max-w-[264px] sm:max-w-[288px]">
            {/* Photobooth dispenser slot */}
            <div
              aria-hidden="true"
              className="relative z-10 mx-auto flex h-7 w-[92%] items-center justify-center rounded-t-xl border-2 border-[var(--ink-primary)] bg-[var(--bg-surface)] shadow-[0_4px_10px_rgba(28,28,28,0.12)]"
            >
              <div className="h-2 w-[84%] rounded-full bg-[var(--ink-primary)]" />
            </div>

            {/* Strip print-out mask container */}
            <div className="overflow-hidden px-3 pt-0 pb-4">
              <div className="animate-strip-print rounded-b-sm bg-white shadow-[0_14px_30px_rgba(28,28,28,0.16)] ring-1 ring-[var(--ink-primary)]/10">
                <img
                  src={exportedDataUrl}
                  alt={t(locale, 'result.imageAlt')}
                  className="block h-auto w-full select-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Actions & guidance panel */}
        <div className="flex flex-col gap-4 lg:col-span-6">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 p-5 shadow-[0_10px_28px_rgba(28,28,28,0.08)] sm:p-6">
            <h1 className="font-sans text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              {t(locale, 'result.title')}
            </h1>

            {/* Primary Download & Conditional Share */}
            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-6 py-3 text-base font-bold text-[var(--ink-primary)] shadow-[0_4px_14px_rgba(28,28,28,0.1)] transition-[background-color,transform] hover:bg-[var(--accent-primary-hover)] active:translate-y-[1px]"
              >
                <Download className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
                <span>{t(locale, 'result.download')}</span>
              </button>

              {canShare && (
                <button
                  type="button"
                  onClick={() => {
                    void handleShare();
                  }}
                  disabled={isSharing}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-[var(--ink-primary)] bg-[var(--bg-surface)] px-6 py-2.5 text-base font-bold text-[var(--ink-primary)] transition-[background-color,transform] hover:bg-[var(--btn-secondary)] active:translate-y-[1px] disabled:cursor-wait disabled:opacity-70"
                >
                  <Share2 className="h-4 w-4 shrink-0 stroke-[2.25]" aria-hidden="true" />
                  <span>{t(locale, 'result.share')}</span>
                </button>
              )}

              {shareFailed && (
                <p
                  role="alert"
                  className="rounded-lg border border-[var(--status-danger)]/35 bg-[var(--status-danger)]/10 px-3.5 py-2 text-xs font-semibold text-[var(--status-danger)] sm:text-sm"
                >
                  {t(locale, 'errors.shareFailed')}
                </p>
              )}
            </div>

            {/* Always-visible long-press fallback guide, highlighted in in-app browsers */}
            <div
              className={`mt-4 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed sm:text-sm ${
                isInApp
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/14 font-semibold text-[var(--ink-primary)] shadow-[0_2px_8px_rgba(255,122,0,0.12)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-shell)]/65 text-[var(--ink-muted)]'
              }`}
            >
              <Info
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  isInApp ? 'text-[var(--accent-primary)]' : 'text-[var(--ink-muted)]'
                }`}
                aria-hidden="true"
              />
              <p>{t(locale, 'result.inAppHint')}</p>
            </div>

            {/* Secondary navigation: Back to Studio & New Session */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setScreen('studio')}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--btn-secondary)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-[background-color,transform] hover:bg-[var(--bg-shell)] active:translate-y-[1px]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t(locale, 'result.backEdit')}</span>
              </button>

              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--border-bezel)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-[background-color,transform] hover:bg-[var(--bg-shell)] active:translate-y-[1px]"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t(locale, 'result.newSession')}</span>
              </button>
            </div>

            {/* Inline confirmation before resetting session */}
            {confirmingReset && (
              <div
                role="dialog"
                aria-modal="false"
                aria-label={t(locale, 'result.newSession')}
                className="mt-3 rounded-xl border border-[var(--status-danger)]/35 bg-[var(--status-danger)]/8 p-3.5"
              >
                <p className="text-xs font-semibold text-[var(--ink-primary)] sm:text-sm">
                  {t(locale, 'result.newSessionConfirm')}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={resetSession}
                    className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-lg bg-[var(--status-danger)] px-4 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90 sm:text-sm"
                  >
                    {t(locale, 'common.confirm')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-lg bg-[var(--btn-secondary)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-shell)] sm:text-sm"
                  >
                    {t(locale, 'common.cancel')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
