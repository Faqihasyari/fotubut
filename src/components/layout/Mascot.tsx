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
        <path
          d="M16 11C24 13.5 40 13.5 48 11C53 9.5 56 13 54.5 18C52.5 25 52.5 38 54.5 46C56 51.5 52.5 54.5 47 53C39 51 25 51 17 53C11.5 54.5 8 51.5 9.5 46C11.5 38 11.5 25 9.5 18C8 13 11 9.5 16 11Z"
          fill="var(--mascot-fill)"
          stroke="var(--ink-primary)"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="21"
          y="24"
          width="7"
          height="15"
          rx="3.5"
          fill="var(--ink-primary)"
        />
        <rect
          x="36"
          y="24"
          width="7"
          height="15"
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
 * Full squishy pillow mascot with noodle arms and clean sparkle accents,
 * rendered only in DOM outside Konva <Stage>.
 */
export function Mascot({ className = '', decorative = false }: MascotProps) {
  const locale = useBoothStore((s) => s.locale);

  return (
    <svg
      viewBox="0 0 260 220"
      fill="none"
      className={`animate-mascot-float select-none ${className}`}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : t(locale, 'brand.mascotAlt')}
    >
      {/* Soft ground shadow */}
      <ellipse
        cx="130"
        cy="194"
        rx="64"
        ry="9"
        fill="var(--ink-primary)"
        fillOpacity="0.1"
      />

      {/* Minimal sparkle & celebratory burst accents */}
      <path
        d="M36 52L39.5 61.5L49 65L39.5 68.5L36 78L32.5 68.5L23 65L32.5 61.5L36 52Z"
        fill="var(--mascot-accent)"
      />
      <path
        d="M222 50L225.5 59.5L235 63L225.5 66.5L222 76L218.5 66.5L209 63L218.5 59.5L222 50Z"
        fill="var(--mascot-accent)"
      />
      <path
        d="M188 26L193 15"
        stroke="#7AD696"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M198 30L208 22"
        stroke="#7AD696"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M203 39L214 37"
        stroke="#7AD696"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="44" cy="158" r="4.5" fill="#8CDDA5" />
      <circle cx="216" cy="152" r="4.5" fill="#8CDDA5" />

      {/* Left noodle arm (cheerful wave) */}
      <path
        d="M72 132C54 130 42 120 38 105C36 96 42 90 48 93C53 96 52 103 55 109C59 116 65 118 74 118"
        fill="var(--mascot-fill)"
        stroke="var(--ink-primary)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right noodle arm (welcoming gesture) */}
      <path
        d="M188 132C206 130 218 122 224 109C227 102 222 96 215 98C210 100 208 106 204 111C200 116 195 118 186 118"
        fill="var(--mascot-fill)"
        stroke="var(--ink-primary)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Squishy pillow body */}
      <path
        d="M78 46C99 54 161 54 182 46C195 41 203 49 199 63C192 86 192 132 199 158C203 172 194 181 180 177C158 171 102 171 80 177C66 181 57 172 61 158C68 132 68 86 61 63C57 49 65 41 78 46Z"
        fill="var(--mascot-fill)"
        stroke="var(--ink-primary)"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Seamless arm-body join */}
      <path
        d="M68 114C69 124 69 131 68 137"
        stroke="var(--mascot-fill)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M192 114C191 124 191 131 192 137"
        stroke="var(--mascot-fill)"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Subtle bottom pillow shading */}
      <path
        d="M76 164C104 159 156 159 184 164"
        stroke="#96DFAA"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Vertical capsule eyes with periodic blink */}
      <g
        className="animate-mascot-blink"
        style={{ transformOrigin: '130px 109px' }}
      >
        <rect
          x="103"
          y="92"
          width="15"
          height="34"
          rx="7.5"
          fill="var(--ink-primary)"
        />
        <rect
          x="142"
          y="92"
          width="15"
          height="34"
          rx="7.5"
          fill="var(--ink-primary)"
        />
      </g>
    </svg>
  );
}
