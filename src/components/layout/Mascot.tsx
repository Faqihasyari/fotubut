import { t } from '../../i18n/translations';
import { useBoothStore } from '../../store/useBoothStore';

interface LogoMarkProps {
  className?: string;
}

/**
 * Compact header logomark + wordmark, rendered only in DOM outside Konva <Stage>.
 */
export function BrandLogo({ className = '' }: LogoMarkProps) {
  const locale = useBoothStore((s) => s.locale);

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
        role="img"
        aria-label={t(locale, 'brand.logoAlt')}
      >
        <rect
          x="8"
          y="10"
          width="48"
          height="44"
          rx="15"
          fill="var(--mascot-fill)"
          stroke="var(--ink-primary)"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <rect
          x="21"
          y="25"
          width="7"
          height="14"
          rx="3.5"
          fill="var(--ink-primary)"
        />
        <rect
          x="36"
          y="25"
          width="7"
          height="14"
          rx="3.5"
          fill="var(--ink-primary)"
        />
      </svg>
      <span className="font-sans text-lg font-bold tracking-tight text-[var(--ink-primary)] sm:text-xl">
        {t(locale, 'brand.name')}
      </span>
    </div>
  );
}

interface MascotProps {
  className?: string;
  decorative?: boolean;
}

/**
 * Full squishy mascot with noodle arms and sparkle accents,
 * rendered only in DOM outside Konva <Stage>.
 */
export function Mascot({ className = '', decorative = false }: MascotProps) {
  const locale = useBoothStore((s) => s.locale);

  return (
    <svg
      viewBox="0 0 240 220"
      fill="none"
      className={`animate-mascot-float select-none ${className}`}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : t(locale, 'brand.mascotAlt')}
    >
      {/* Sparkle accents */}
      <path
        d="M34 42L38 52L48 56L38 60L34 70L30 60L20 56L30 52L34 42Z"
        fill="var(--mascot-accent)"
        stroke="var(--ink-primary)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M204 28L207 36L215 39L207 42L204 50L201 42L193 39L201 36L204 28Z"
        fill="var(--mascot-accent)"
        stroke="var(--ink-primary)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle
        cx="196"
        cy="170"
        r="6"
        fill="var(--mascot-accent)"
        stroke="var(--ink-primary)"
        strokeWidth="3"
      />

      {/* Left noodle arm (waving) */}
      <path
        d="M54 126C36 118 26 98 34 84"
        stroke="var(--ink-primary)"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M54 126C36 118 26 98 34 84"
        stroke="var(--mascot-fill)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Right noodle arm */}
      <path
        d="M186 126C204 122 212 106 204 92"
        stroke="var(--ink-primary)"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M186 126C204 122 212 106 204 92"
        stroke="var(--mascot-fill)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Soft ground shadow */}
      <ellipse
        cx="120"
        cy="196"
        rx="58"
        ry="10"
        fill="var(--ink-primary)"
        fillOpacity="0.12"
      />

      {/* Squishy box body */}
      <path
        d="M52 72C52 50 68 38 120 38C172 38 188 50 188 72V146C188 168 172 180 120 180C68 180 52 168 52 146V72Z"
        fill="var(--mascot-fill)"
        stroke="var(--ink-primary)"
        strokeWidth="8"
        strokeLinejoin="round"
      />

      {/* Subtle highlight */}
      <path
        d="M72 56C82 50 100 48 118 48"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Vertical capsule eyes with gentle periodic blink */}
      <g className="animate-mascot-blink" style={{ transformOrigin: '120px 106px' }}>
        <rect
          x="92"
          y="90"
          width="14"
          height="32"
          rx="7"
          fill="var(--ink-primary)"
        />
        <rect
          x="134"
          y="90"
          width="14"
          height="32"
          rx="7"
          fill="var(--ink-primary)"
        />
      </g>
    </svg>
  );
}
