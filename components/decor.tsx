/**
 * Faint background decorations for section bands. Purely decorative and positioned by the caller
 * (pass absolute placement and colour/opacity utilities in `className`). They never carry text.
 */
import type { ReactNode } from 'react';

type Kind = 'spatter' | 'pots' | 'tools' | 'seal' | 'rings' | 'tiles';

const paths: Record<Kind, { viewBox: string; body: ReactNode }> = {
  // Slip flicked off a spinning wheel: a scatter of dots.
  spatter: { viewBox: '0 0 240 200', body: <g fill="currentColor">
    {[[60, 60, 6], [84, 40, 3.5], [182, 70, 5], [200, 46, 3], [40, 120, 4], [96, 150, 3], [210, 140, 4.5], [30, 30, 2.5], [170, 176, 3], [70, 96, 2.5], [226, 100, 2], [120, 40, 2.4], [134, 104, 7], [150, 82, 3], [112, 126, 3.5], [156, 124, 2.2]].map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}
  </g> },
  // Oversized outline pots, like chalk sketches on the studio wall.
  pots: { viewBox: '0 0 520 240', body: <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M30 230 C22 170 26 110 42 70 H118 C134 110 138 170 130 230 Z" /><ellipse cx="80" cy="70" rx="38" ry="9" />
    <path d="M40 120 C64 126 96 126 122 120 M34 170 C62 178 100 178 128 170" strokeDasharray="6 8" />
    <path d="M170 150 C172 200 210 230 250 230 C290 230 328 200 330 150 Z" /><ellipse cx="250" cy="150" rx="80" ry="16" />
    <path d="M396 230 C366 214 362 160 404 140 C418 132 420 110 420 60 H440 C440 110 442 132 456 140 C498 160 494 214 464 230 Z" /><ellipse cx="430" cy="60" rx="12" ry="4" />
  </g> },
  // Tool silhouettes: needle tool, loop tool, rib, calipers.
  tools: { viewBox: '0 0 420 200', body: <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 170 L120 30 M108 46 L96 40 L28 156 L40 164 Z" />
    <path d="M150 180 V70 M150 70 C128 70 128 30 150 30 C172 30 172 70 150 70" />
    <path d="M230 40 C262 42 274 90 266 130 C258 170 244 190 226 188 C208 186 202 150 208 110 C214 70 210 40 230 40 Z" /><circle cx="234" cy="80" r="10" />
    <path d="M360 30 C330 50 320 110 336 180 M360 30 C390 50 400 110 384 180" /><circle cx="360" cy="28" r="8" />
  </g> },
  // The potter's thumbprint spiral from the chop seal, drawn huge.
  seal: { viewBox: '0 0 200 200', body: <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <circle cx="100" cy="100" r="94" />
    <path d="M100 100 c8 -4 12 4 8 12 c-8 12 -28 8 -32 -8 c-4 -20 16 -36 36 -32 c24 4 36 28 28 52 c-8 28 -40 40 -68 28 c-28 -12 -36 -48 -20 -72 c18 -26 56 -34 84 -18 c30 18 38 60 20 90" />
  </g> },
  // Concentric throwing rings from a corner.
  rings: { viewBox: '0 0 400 400', body: <g fill="none" stroke="currentColor" strokeWidth="2">
    {[60, 110, 160, 210, 260, 310, 360].map((r, i) => <circle key={r} cx="400" cy="400" r={r} strokeDasharray={i % 2 ? '10 8' : undefined} />)}
  </g> },
  // A loose row of test-tile outlines with dip lines.
  tiles: { viewBox: '0 0 360 140', body: <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    {[0, 1, 2, 3, 4, 5].map(i => <g key={i} transform={`translate(${10 + i * 58} ${i % 2 ? 14 : 0}) rotate(${(i % 3) - 1} 22 60)`}>
      <rect x="0" y="0" width="44" height="116" rx="4" /><circle cx="22" cy="12" r="5" />
      <path d="M0 76 C8 82 14 72 22 78 C30 84 36 74 44 78" />
    </g>)}
  </g> },
};

export function Decor({ kind, className = '' }: { kind: Kind; className?: string }) {
  const { viewBox, body } = paths[kind];
  return <svg viewBox={viewBox} aria-hidden="true" focusable="false" className={`pointer-events-none absolute select-none ${className}`}>
    <g filter="url(#kc-art)">{body}</g>
  </svg>;
}

/** Clipping layer for decorations, so they never cause horizontal scroll or cover edges. */
export function DecorLayer({ children }: { children: ReactNode }) {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">{children}</div>;
}
