import type { Shelf } from '../../content/memberships';
import { clay, E, L, R } from './primitives';
import { PotShapeArt, type PotShape } from './pots';
import { TestTile } from './test-tile';

const ink = 'var(--art-ink)';

/**
 * Front-loading electric kiln with a latch, a blank controller display, a generic "CONE 6" plate and a
 * peephole showing a pyrometric cone pack. The blank brass plate on the door is where pages may overlay
 * the live name as HTML (at 26%–74% across, 54%–60% down).
 */
export function Kiln({ className }: { className?: string }) {
  return <svg viewBox="0 0 320 380" className={className} aria-hidden="true" focusable="false">
    <ellipse cx="160" cy="368" rx="140" ry="8" fill="url(#kc-halftone)" />
    <g filter="url(#kc-art)">
      {/* legs */}
      <R d="M40 330 h14 v34 h-14 Z" fill={clay.steelDark} />
      <R d="M266 330 h14 v34 h-14 Z" fill={clay.steelDark} />
      {/* body */}
      <R d="M24 40 Q24 26 38 26 H282 Q296 26 296 40 V336 H24 Z" fill={clay.steel} />
      {/* vent */}
      <R d="M140 6 h40 v22 h-40 Z" fill={clay.steelDark} />
      {/* door */}
      <R d="M44 60 H250 V318 H44 Z" fill="#b2b6b3" />
      <L d="M44 120 H250 M44 190 H250 M44 260 H250" width={1.4} opacity={.45} />
      <R d="M30 90 h14 v30 h-14 Z M30 250 h14 v30 h-14 Z" fill={clay.steelDark} />
      {/* latch */}
      <R d="M238 176 h40 v18 h-40 Z" fill={clay.steelDark} />
      <E cx={276} cy={185} rx={8} ry={8} fill={clay.terracotta} />
      {/* controller */}
      <R d="M262 52 h24 v70 h-24 Z" fill="#3a3f3e" />
      <g fill="var(--ember)" opacity=".35"><rect x="266" y="58" width="16" height="4" /><rect x="266" y="66" width="16" height="4" /><rect x="266" y="74" width="16" height="4" /></g>
      <g fill={clay.bisque}><circle cx="270" cy="96" r="2.6" /><circle cx="278" cy="96" r="2.6" /><circle cx="270" cy="106" r="2.6" /><circle cx="278" cy="106" r="2.6" /></g>
      {/* stamped plate: a generic firing word only */}
      <R d="M70 76 h88 v24 h-88 Z" fill="#d7c18e" strokeWidth={1.5} />
      <text x="114" y="93" textAnchor="middle" fontFamily="var(--font-sans)" fontWeight="700" fontSize="12" letterSpacing="2" fill="#2e2119">CONE 6</text>
      {/* blank brass name plate for an optional HTML overlay */}
      <R d="M84 206 h152 v22 h-152 Z" fill="#d7c18e" strokeWidth={1.5} />
      {/* peephole with cone pack */}
      <circle cx="147" cy="270" r="26" fill="var(--ember)" filter="url(#kc-glow)" opacity="var(--kiln-glow)" />
      <E cx={147} cy={270} rx={17} ry={17} fill="#3a2116" />
      <circle cx="147" cy="270" r="11" fill="var(--ember)" />
      <path d="M138 278 L141 263 L144 278 Z M146 278 L150 266 L152 278 Z M154 278 C154 272 158 268 162 270 L157 278 Z" fill={clay.bisque} />
    </g>
  </svg>;
}

/** Concentric arcs like the spiral on a wheel head; a full-width section break. */
export function ThrowingRings({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 1200 90" preserveAspectRatio="none" className={`block h-14 w-full sm:h-20 ${className}`} aria-hidden="true" focusable="false">
    <g fill="none" strokeLinecap="round">
      {[560, 470, 380, 290, 200].map((r, i) => <path key={r} d={`M${600 - r} 90 A${r} ${r * .15} 0 0 1 ${600 + r} 90`} stroke={i === 2 ? 'var(--accent)' : 'var(--line)'} strokeWidth={i === 2 ? 3 : 2} strokeDasharray={i % 2 ? '0' : '14 9'} />)}
    </g>
  </svg>;
}

/** Potter's chop seal: an abstract thumbprint spiral, no letters. */
export function ChopSeal({ className }: { className?: string }) {
  return <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
    <circle cx="24" cy="24" r="21" fill="var(--primary)" stroke={ink} strokeWidth="2" />
    <path d="M24 24 c2 -1 3 1 2 3 c-2 3 -7 2 -8 -2 c-1 -5 4 -9 9 -8 c6 1 9 7 7 13 c-2 7 -10 10 -17 7 c-7 -3 -9 -12 -5 -18" fill="none" stroke="#fbf5ec" strokeWidth="2.4" strokeLinecap="round" />
  </svg>;
}

/** Shelf strip of a steel ware rack, filled with pots according to the membership's shelf space. */
export function RackShelf({ shelf, className }: { shelf: Shelf; className?: string }) {
  const row: PotShape[] = ['cylinder', 'bowl', 'mug', 'jar', 'bottle', 'cylinder', 'mug', 'bowl'];
  const count = { none: 0, half: 2, full: 5, double: 5 }[shelf];
  const levels = shelf === 'double' ? 2 : 1;
  const h = levels * 96 + 8;
  return <svg viewBox={`0 0 420 ${h}`} className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMax meet">
    <g filter="url(#kc-art)">
      {Array.from({ length: levels }, (_, level) => {
        const base = 92 + level * 96;
        return <g key={level}>
          {row.slice(0, count).map((shape, i) => <g key={i} transform={`translate(${14 + i * 80} ${base - 82}) scale(.62)`}>
            <PotShapeArt shape={shape} stage={(i + level) % 3 === 0 ? 'bisque' : (i + level) % 3 === 1 ? 'leather' : 'glazed'} glaze={(i + level) % 3 === 2 ? ['#8faf9a', '#e2a46b', '#6f8fb5', '#8e3b24'][(i + level) % 4] : undefined} />
          </g>)}
          {count === 0 && level === 0 ? <L d="M40 80 H140 M220 82 H260" width={1.4} opacity={.35} dash="4 6" /> : null}
          <R d={`M2 ${base} H418 V${base + 8} H2 Z`} fill={clay.steel} />
        </g>;
      })}
    </g>
  </svg>;
}

/** Ruled "FIRING LOG" header strip with generic column heads. */
export function LogHeader({ columns = ['WEEK', 'CONE'] }: { columns?: string[] }) {
  return <svg viewBox="0 0 400 40" className="block h-9 w-full max-w-md" aria-hidden="true" focusable="false">
    <text x="0" y="26" fontFamily="var(--font-sans)" fontWeight="700" fontSize="20" letterSpacing="5" fill="#a4462a">FIRING LOG</text>
    {columns.map((col, i) => <text key={col} x={210 + i * 90} y="26" fontFamily="var(--font-sans)" fontWeight="700" fontSize="12" letterSpacing="3" fill="#6b5648">{col}</text>)}
    <path d="M0 34 H400" stroke="#2e2119" strokeWidth="2" />
  </svg>;
}

/** A coffee-ring stain for the log sheet's corner. */
export function CoffeeRing({ className }: { className?: string }) {
  return <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
    <path d="M50 8 C76 8 92 26 92 50 C92 76 72 92 48 91 C24 90 8 72 9 48 C10 26 26 9 50 8 Z" fill="none" stroke="#8c5a35" strokeWidth="4" opacity=".22" strokeDasharray="60 4 30 3 90 6" />
    <path d="M50 14 C72 15 86 30 86 50" fill="none" stroke="#8c5a35" strokeWidth="1.5" opacity=".18" />
  </svg>;
}

/** 404 art: a test tile cracked in two on a kiln shelf, with shards and crawled glaze beads. */
export function CrackedTile({ className }: { className?: string }) {
  const glaze = { hex: '#8faf9a', breakHex: '#5e7f6b', finish: 'gloss' as const };
  return <div className={`relative ${className ?? ''}`} aria-hidden="true">
    <svg viewBox="0 0 420 300" className="absolute inset-0 h-full w-full" focusable="false">
      <g filter="url(#kc-art)">
        <ellipse cx="210" cy="230" rx="150" ry="22" fill="#fff" opacity=".35" />
        <R d="M20 244 H400 V266 H20 Z" fill="#c7b9a5" />
        <L d="M40 255 H120 M180 256 H260 M300 254 H380" width={1.2} opacity={.4} />
        <R d="M60 266 h22 v30 h-22 Z M338 266 h22 v30 h-22 Z" fill="#c7b9a5" />
        <g fill={glaze.hex} stroke={ink} strokeWidth="1.2"><circle cx="196" cy="236" r="4" /><circle cx="208" cy="240" r="3" /><circle cx="228" cy="237" r="2.4" /></g>
        <R d="M260 238 l10 -8 l6 9 Z" fill={clay.bisque} />
        <R d="M150 240 l-8 -6 l-4 8 Z" fill={glaze.hex} />
        <R d="M300 241 l6 -4 l3 5 Z" fill={clay.bisque} />
      </g>
    </svg>
    <div className="absolute left-[24%] top-[33.5%] w-[17%] origin-bottom -rotate-[12deg]"><div style={{ clipPath: 'polygon(0 0, 100% 0, 100% 25%, 81% 37%, 87% 44%, 66% 53%, 71% 60%, 50% 73%, 55% 80%, 37% 97%, 0 100%)' }}><TestTile glaze={glaze} cracked /></div></div>
    <div className="absolute left-[52%] top-[36%] w-[17%] origin-bottom rotate-[64deg]"><div style={{ clipPath: 'polygon(100% 25%, 81% 37%, 87% 44%, 66% 53%, 71% 60%, 50% 73%, 55% 80%, 37% 97%, 34% 100%, 100% 100%)' }}><TestTile glaze={glaze} /></div></div>
  </div>;
}
