import type { Glaze } from '../../content/glazes';
import { clay } from './primitives';

const tile = 'M10 4 H50 Q54 4 54 8 V112 Q54 116 50 116 H10 Q6 116 6 112 V8 Q6 4 10 4 Z';
const hole = 'M25 15 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 Z';
const dipLine = 'C50 79 46 72 42 77 C38 83 34 74 30 78 C25 82 22 88 18 80 C14 74 10 81 6 77';
const glazed = `M10 4 H50 Q54 4 54 8 V75 ${dipLine} V8 Q6 4 10 4 Z`;

/**
 * The signature glaze test tile: an upright bisque tile with a hanging hole, dipped two-thirds in
 * glaze that pools at the dip line and breaks to a second colour on the edges. The bare foot has an
 * abstract impressed stamp. Gloss shows a highlight, satin a soft sheen, matte none.
 */
export function TestTile({ glaze, className = '', cracked = false, muted = false }: {
  glaze: Pick<Glaze, 'hex' | 'breakHex' | 'finish'>; className?: string; cracked?: boolean; muted?: boolean;
}) {
  const ink = 'var(--art-ink)';
  return <svg viewBox="0 0 60 120" className={className} aria-hidden="true" focusable="false">
    <g opacity={muted ? .45 : 1} style={muted ? { filter: 'grayscale(.7)' } : undefined}>
      {/* misregistered fill */}
      <path d={`${tile} ${hole}`} fillRule="evenodd" fill={clay.bisque} transform="translate(2 1.6)" opacity=".5" />
      <path d={`${glazed} ${hole}`} fillRule="evenodd" fill={glaze.hex} transform="translate(2 1.6)" opacity=".5" />
      {/* bisque body */}
      <path d={`${tile} ${hole}`} fillRule="evenodd" fill={clay.bisque} />
      {/* glaze, breaking on the edges, pooling at the dip line */}
      <path d={`${glazed} ${hole}`} fillRule="evenodd" fill={glaze.hex} />
      <path d={`${glazed} ${hole}`} fillRule="evenodd" fill="none" stroke={glaze.breakHex} strokeWidth="3" opacity=".9" />
      <path d={`M54 73 ${dipLine}`} fill="none" stroke={glaze.breakHex} strokeWidth="4.5" strokeLinecap="round" opacity=".75" />
      {glaze.finish === 'gloss' ? <>
        <path d="M14 24 C15 40 14 52 16 64" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".55" fill="none" />
        <circle cx="16" cy="18" r="2" fill="#fff" opacity=".7" />
      </> : glaze.finish === 'satin' ? <path d="M13 26 C14 42 13 54 15 64" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".18" fill="none" />
        : <g fill={glaze.breakHex} opacity=".55"><circle cx="20" cy="40" r=".9" /><circle cx="38" cy="30" r=".8" /><circle cx="44" cy="55" r="1" /><circle cx="27" cy="62" r=".7" /><circle cx="15" cy="50" r=".8" /></g>}
      {/* impressed stamp on the bare foot: abstract, no letters */}
      <circle cx="30" cy="100" r="6.5" fill="none" stroke={clay.bisqueDark} strokeWidth="1.6" />
      <path d="M26.5 100 h7 M30 96.5 v7" stroke={clay.bisqueDark} strokeWidth="1.4" strokeLinecap="round" />
      {cracked ? <path d="M54 30 L44 44 L47 52 L36 63 L39 72 L27 88 L30 96 L20 116" fill="none" stroke={ink} strokeWidth="2" strokeLinejoin="round" /> : null}
      {/* outline */}
      <path d={`${tile} ${hole}`} fillRule="evenodd" fill="none" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
    </g>
  </svg>;
}
