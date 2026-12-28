import type { CSSProperties } from 'react';

type MotifKind = 'sparkle' | 'cross' | 'frame';

interface MotifSpec {
  id: string;
  kind: MotifKind;
  positionClass: string;
  sizeClass: string;
  color: string;
  opacity: number;
  duration: string;
  delay: string;
}

const MOTIFS: readonly MotifSpec[] = [
  {
    id: 'm-1',
    kind: 'sparkle',
    positionClass: 'top-[15%] left-[6%] sm:left-[4%]',
    sizeClass: 'h-4 w-4 sm:h-5 sm:w-5',
    color: 'var(--accent-primary)',
    opacity: 0.22,
    duration: '13s',
    delay: '-2s',
  },
  {
    id: 'm-2',
    kind: 'cross',
    positionClass: 'top-[20%] right-[16%] sm:right-[14%]',
    sizeClass: 'h-3.5 w-3.5 sm:h-4 sm:w-4',
    color: 'var(--ink-primary)',
    opacity: 0.17,
    duration: '15s',
    delay: '-6s',
  },
  {
    id: 'm-3',
    kind: 'frame',
    positionClass: 'top-[48%] left-[8%] hidden sm:block',
    sizeClass: 'h-6 w-5',
    color: 'var(--ink-primary)',
    opacity: 0.16,
    duration: '17s',
    delay: '-4s',
  },
  {
    id: 'm-4',
    kind: 'sparkle',
    positionClass: 'top-[32%] left-[44%] hidden sm:block',
    sizeClass: 'h-4 w-4',
    color: 'var(--mascot-accent)',
    opacity: 0.25,
    duration: '12s',
    delay: '-8s',
  },
  {
    id: 'm-5',
    kind: 'cross',
    positionClass: 'bottom-[26%] left-[12%] sm:left-[38%]',
    sizeClass: 'h-3.5 w-3.5 sm:h-4 sm:w-4',
    color: 'var(--accent-primary)',
    opacity: 0.2,
    duration: '14s',
    delay: '-10s',
  },
  {
    id: 'm-6',
    kind: 'frame',
    positionClass: 'bottom-[28%] right-[7%] sm:right-[6%]',
    sizeClass: 'h-5 w-4 sm:h-6 sm:w-5',
    color: 'var(--ink-primary)',
    opacity: 0.17,
    duration: '16s',
    delay: '-3s',
  },
  {
    id: 'm-7',
    kind: 'sparkle',
    positionClass: 'top-[62%] right-[18%] hidden sm:block',
    sizeClass: 'h-4 w-4',
    color: 'var(--ink-primary)',
    opacity: 0.16,
    duration: '11.5s',
    delay: '-5s',
  },
  {
    id: 'm-8',
    kind: 'cross',
    positionClass: 'bottom-[14%] right-[30%] hidden sm:block',
    sizeClass: 'h-4 w-4',
    color: 'var(--ink-primary)',
    opacity: 0.18,
    duration: '15.5s',
    delay: '-9s',
  },
];

function MotifIcon({ kind, className }: { kind: MotifKind; className: string }) {
  if (kind === 'sparkle') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
      </svg>
    );
  }
  if (kind === 'cross') {
    return (
      <svg viewBox="0 0 16 16" fill="currentColor" className={className}>
        <rect x="6.5" y="1" width="3" height="14" rx="1" />
        <rect x="1" y="6.5" width="14" height="3" rx="1" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 20 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <rect x="2" y="2" width="16" height="22" rx="3" />
      <rect x="4.5" y="4.5" width="11" height="6" rx="1" />
      <rect x="4.5" y="12.5" width="11" height="6" rx="1" />
    </svg>
  );
}

/**
 * Lightweight 3-layer GPU-composited background for non-camera/non-editor screens:
 * 1. Slowly drifting dot + pixel-cross grid (28px seamless tile via transform)
 * 2. Soft ambient color drift (pastel mint, warm peach/orange, light cream)
 * 3. Floating micro photobooth motifs (sparkles, pixel crosses, mini strip frames)
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Layer 1: Seamless diagonal scrolling dot + pixel-cross pattern */}
      <div className="ambient-grid-move absolute -inset-7 opacity-[0.065]">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="fotubut-ambient-grid"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="4" cy="4" r="1.4" fill="#1C1C1C" />
              <path
                d="M18 15.5V20.5M15.5 18H20.5"
                stroke="#1C1C1C"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#fotubut-ambient-grid)" />
        </svg>
      </div>

      {/* Layer 2: Soft ambient radial color drift */}
      <div className="ambient-drift-a absolute -top-24 right-[8%] h-72 w-72 rounded-full bg-[var(--mascot-fill)] blur-3xl sm:h-[420px] sm:w-[420px]" />
      <div className="ambient-drift-b absolute bottom-[4%] left-[4%] h-64 w-64 rounded-full bg-[var(--accent-primary)] blur-3xl sm:h-[360px] sm:w-[360px]" />
      <div className="ambient-drift-c absolute top-[28%] left-[34%] hidden h-80 w-80 rounded-full bg-[var(--bg-surface)] blur-3xl sm:block lg:h-[460px] lg:w-[460px]" />

      {/* Layer 3: Floating photobooth micro-motifs */}
      {MOTIFS.map((motif) => {
        const style = {
          color: motif.color,
          '--motif-opacity': motif.opacity,
          '--motif-duration': motif.duration,
          '--motif-delay': motif.delay,
        } as CSSProperties;

        return (
          <div
            key={motif.id}
            style={style}
            className={`ambient-motif-float absolute ${motif.positionClass}`}
          >
            <MotifIcon kind={motif.kind} className={motif.sizeClass} />
          </div>
        );
      })}
    </div>
  );
}
