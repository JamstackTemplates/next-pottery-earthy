import { L } from './primitives';

/** An annotated margin sketch: calipers measuring a cylinder, with dimension ticks. No words. */
export function Cylinder({ className }: { className?: string }) {
  return <svg viewBox="0 0 320 200" className={className} aria-hidden="true" focusable="false">
    <g filter="url(#kc-art)">
      <path d="M90 180 C86 140 88 80 96 40 H164 C172 80 174 140 170 180 Z" fill="none" stroke="var(--art-ink)" strokeWidth="2" />
      <ellipse cx="130" cy="40" rx="34" ry="7" fill="none" stroke="var(--art-ink)" strokeWidth="2" />
      <L d="M92 100 C110 106 150 106 168 100" width={1.2} opacity={.5} />
      <L d="M90 140 C110 146 150 146 170 140" width={1.2} opacity={.5} />
      {/* height ticks */}
      <L d="M60 40 V180 M52 40 H68 M52 180 H68" width={1.6} color="var(--link)" />
      <L d="M60 90 l-5 8 M60 90 l5 8" width={1.4} color="var(--link)" opacity={.6} />
      {/* calipers across the rim */}
      <L d="M130 16 C100 18 96 30 96 40" width={3} />
      <L d="M130 16 C160 18 164 30 164 40" width={3} />
      <circle cx="130" cy="14" r="5" fill="#9aa09e" stroke="var(--art-ink)" strokeWidth="2" />
      {/* a pulled handle drawn beside */}
      <path d="M220 70 C270 70 280 150 222 150" fill="none" stroke="var(--art-ink)" strokeWidth="2" />
      <path d="M220 82 C258 84 262 138 222 138" fill="none" stroke="var(--art-ink)" strokeWidth="1.5" strokeDasharray="4 4" />
      <L d="M214 110 H196 M200 104 l-5 6 5 6" width={1.6} color="var(--link)" />
    </g>
  </svg>;
}
