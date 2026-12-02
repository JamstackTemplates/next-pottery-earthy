import type { ReactNode, SVGProps } from 'react';

/*
  Shared drawing style: flat fills with a risograph feel. Each filled shape is drawn twice, a
  fill layer nudged down and right (misregistration) under the outlined shape, and whole pieces
  are roughened slightly by the shared #kc-rough filter and dusted with #kc-grain.
  Artwork never contains business-specific text.
*/

export const clay = {
  wet: '#8c6a55',
  wetDark: '#6f5141',
  leather: '#b98e6a',
  leatherDark: '#99714f',
  bisque: '#e9d2b4',
  bisqueDark: '#cdb08d',
  wood: '#c89a63',
  woodDark: '#9e7447',
  steel: '#9aa09e',
  steelDark: '#6a706e',
  canvas: '#d8c9a6',
  canvasDark: '#b9a67e',
  slip: '#b78f70',
  slipLight: '#d9bfa3',
  terracotta: '#a4462a',
  shino: '#e2a46b',
  celadon: '#8faf9a',
  tape: '#efe0b9',
} as const;

const ink = 'var(--art-ink)';
const offset = 'translate(2.2 1.8)';

type ShapeProps = { fill: string; stroke?: string; strokeWidth?: number; opacity?: number; className?: string };

/** A path with a misregistered fill underneath. */
export function R({ d, fill, stroke = ink, strokeWidth = 2, opacity, className, fillRule }: ShapeProps & { d: string; fillRule?: 'evenodd' | 'nonzero' }) {
  return <g opacity={opacity} className={className}>
    <path d={d} fill={fill} transform={offset} opacity={.55} fillRule={fillRule} />
    <path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round" fillRule={fillRule} />
  </g>;
}

/** An ellipse with a misregistered fill underneath. */
export function E({ cx, cy, rx, ry, fill, stroke = ink, strokeWidth = 2, opacity, className }: ShapeProps & { cx: number; cy: number; rx: number; ry: number }) {
  return <g opacity={opacity} className={className}>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} transform={offset} opacity={.55} />
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
  </g>;
}

/** A plain ink line (no fill). */
export function L({ d, width = 2, color = ink, opacity, dash, className }: { d: string; width?: number; color?: string; opacity?: number; dash?: string; className?: string }) {
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" opacity={opacity} strokeDasharray={dash} className={className} />;
}

/** Wrapper for a whole piece of artwork: decorative, roughened and grained. */
export function Art({ viewBox, children, className, title, rough = true, ...rest }: Omit<SVGProps<SVGSVGElement>, 'children'> & { viewBox: string; children: ReactNode; title?: string; rough?: boolean }) {
  return <svg viewBox={viewBox} className={className} xmlns="http://www.w3.org/2000/svg"
    {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true, focusable: false })} {...rest}>
    <g filter={rough ? 'url(#kc-art)' : undefined}>{children}</g>
  </svg>;
}

/** Filters shared by every illustration on the page; rendered once in the layout. */
export function ArtDefs() {
  return <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
    <defs>
      <filter id="kc-art" x="-4%" y="-4%" width="108%" height="108%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="7" result="warp" />
        <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="rough" />
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="3" result="noise" />
        <feColorMatrix in="noise" type="matrix" values="0 0 0 0 .1  0 0 0 0 .06  0 0 0 0 .03  .9 0 0 0 -.42" result="specks" />
        <feComposite in="specks" in2="rough" operator="in" result="grain" />
        <feMerge><feMergeNode in="rough" /><feMergeNode in="grain" /></feMerge>
      </filter>
      <filter id="kc-glow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
      <pattern id="kc-halftone" width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="1.25" fill="#2e2119" opacity=".35" />
      </pattern>
    </defs>
  </svg>;
}
