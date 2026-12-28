import { Check, Copy, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { t } from '../../i18n/translations';
import { useBoothStore } from '../../store/useBoothStore';

interface InAppBannerProps {
  onDismiss: () => void;
}

async function copyCurrentUrl(): Promise<boolean> {
  const url = window.location.href;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      return true;
    }
  } catch {
    // Fall back to execCommand when Clipboard API is restricted in webviews.
  }

  try {
    const input = document.createElement('input');
    input.value = url;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(input);
    return ok;
  } catch {
    return false;
  }
}

export function InAppBanner({ onDismiss }: InAppBannerProps) {
  const locale = useBoothStore((s) => s.locale);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    const ok = await copyCurrentUrl();
    if (ok) {
      setCopied(true);
    }
  };

  return (
    <div
      role="region"
      aria-label={t(locale, 'inApp.bannerText')}
      className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-bezel)] bg-[var(--mascot-accent)] px-4 py-2 text-[var(--ink-primary)] sm:px-6"
    >
      <p className="min-w-0 flex-1 text-xs font-medium leading-snug sm:text-sm">
        {t(locale, 'inApp.bannerText')}
      </p>

      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border-2 border-[var(--ink-primary)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] transition-transform active:translate-y-[1px]"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{t(locale, copied ? 'inApp.copied' : 'inApp.copyLink')}</span>
        </button>

        <button
          type="button"
          onClick={onDismiss}
          aria-label={t(locale, 'common.close')}
          title={t(locale, 'common.close')}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border-2 border-[var(--ink-primary)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-transform active:translate-y-[1px]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
