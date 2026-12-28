import {
  AlertCircle,
  Camera,
  Images,
  Lock,
  RotateCw,
  ShieldAlert,
  VideoOff,
} from 'lucide-react';
import type { CameraErrorKind } from '../../hooks/useCamera';
import { t, type TranslationKey } from '../../i18n/translations';
import { useBoothStore } from '../../store/useBoothStore';
import { Mascot } from '../layout/Mascot';

interface CameraPermissionCardProps {
  requesting: boolean;
  onAllow: () => void;
  onUseGallery: () => void;
}

/**
 * Friendly pre-permission card shown before triggering the browser camera prompt (AC-07).
 */
export function CameraPermissionCard({
  requesting,
  onAllow,
  onUseGallery,
}: CameraPermissionCardProps) {
  const locale = useBoothStore((s) => s.locale);

  return (
    <div className="flex flex-1 items-center justify-center py-4">
      <div className="flex w-full max-w-md flex-col items-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-center shadow-[0_10px_28px_rgba(28,28,28,0.08)] sm:p-8">
        <Mascot className="h-24 w-auto sm:h-28" decorative />

        <h2 className="mt-3 font-sans text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
          {t(locale, 'permission.title')}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
          {t(locale, 'permission.description')}
        </p>

        <div className="mt-6 flex w-full flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            disabled={requesting}
            onClick={onAllow}
            className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-bold text-[var(--ink-primary)] shadow-[0_4px_14px_rgba(28,28,28,0.1)] transition-[background-color,transform,opacity] hover:bg-[var(--accent-primary-hover)] active:translate-y-[1px] disabled:cursor-wait disabled:opacity-65"
          >
            <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(locale, 'permission.allow')}</span>
          </button>

          <button
            type="button"
            onClick={onUseGallery}
            className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--btn-secondary)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-[background-color,transform] hover:bg-[var(--bg-shell)] active:translate-y-[1px]"
          >
            <Images className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(locale, 'permission.useGallery')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

const ERROR_COPY_MAP: Record<
  CameraErrorKind,
  { titleKey: TranslationKey; descKey: TranslationKey; Icon: typeof AlertCircle }
> = {
  denied: {
    titleKey: 'errors.deniedTitle',
    descKey: 'errors.deniedDesc',
    Icon: ShieldAlert,
  },
  'no-camera': {
    titleKey: 'camera.title',
    descKey: 'errors.noCamera',
    Icon: VideoOff,
  },
  busy: {
    titleKey: 'camera.title',
    descKey: 'errors.cameraBusy',
    Icon: VideoOff,
  },
  'https-required': {
    titleKey: 'camera.title',
    descKey: 'errors.httpsRequired',
    Icon: Lock,
  },
  generic: {
    titleKey: 'camera.title',
    descKey: 'errors.cameraGeneric',
    Icon: AlertCircle,
  },
};

interface CameraErrorCardProps {
  errorKind: CameraErrorKind;
  onRetry: () => void;
  onUseGallery: () => void;
}

/**
 * Error fallback card for denied/missing/busy/non-HTTPS camera errors,
 * always offering Retry and direct Gallery fallback (AC-13 to AC-16).
 */
export function CameraErrorCard({
  errorKind,
  onRetry,
  onUseGallery,
}: CameraErrorCardProps) {
  const locale = useBoothStore((s) => s.locale);
  const { titleKey, descKey, Icon } = ERROR_COPY_MAP[errorKind];

  return (
    <div className="flex flex-1 items-center justify-center py-4">
      <div
        role="alert"
        className="flex w-full max-w-md flex-col items-center rounded-2xl border border-[var(--status-danger)]/35 bg-[var(--bg-surface)] p-6 text-center shadow-[0_10px_28px_rgba(28,28,28,0.08)] sm:p-8"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--status-danger)]/12 text-[var(--status-danger)]">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>

        <h2 className="mt-3 font-sans text-xl font-bold text-[var(--ink-primary)]">
          {t(locale, titleKey)}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
          {t(locale, descKey)}
        </p>

        <div className="mt-6 flex w-full flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--btn-secondary)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-[background-color,transform] hover:bg-[var(--bg-shell)] active:translate-y-[1px]"
          >
            <RotateCw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(locale, 'common.retry')}</span>
          </button>

          <button
            type="button"
            onClick={onUseGallery}
            className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-bold text-[var(--ink-primary)] shadow-[0_4px_14px_rgba(28,28,28,0.1)] transition-[background-color,transform] hover:bg-[var(--accent-primary-hover)] active:translate-y-[1px]"
          >
            <Images className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(locale, 'permission.useGallery')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
