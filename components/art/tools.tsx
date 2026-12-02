import type { ReactNode } from 'react';
import { clay, E, L, R } from './primitives';

const ink = 'var(--art-ink)';

export type ToolName = 'needle' | 'wire' | 'loop' | 'rib' | 'sponge' | 'calipers' | 'glaze-brush' | 'slab-roller' | 'cone' | 'key' | 'clay-bag';

/** Each tool drawn upright in a 100×160 box. */
function ToolShape({ name }: { name: ToolName }) {
  switch (name) {
    case 'needle': return <g><R d="M42 60 H58 V150 Q50 158 42 150 Z" fill={clay.wood} /><L d="M50 60 V8" width={3} /><L d="M44 100 H56 M44 116 H56" width={1.2} opacity={.5} /></g>;
    case 'wire': return <g><R d="M38 6 h24 v16 h-24 Z" fill={clay.wood} /><R d="M38 138 h24 v16 h-24 Z" fill={clay.wood} /><L d="M50 22 C34 50 66 70 46 96 C36 110 58 124 50 138" width={1.6} /></g>;
    case 'loop': return <g><R d="M44 50 H56 V154 H44 Z" fill={clay.woodDark} /><L d="M50 50 V36 C30 36 30 8 50 8 C70 8 70 36 50 36" width={3} /><L d="M50 154 V158" width={3} /></g>;
    case 'rib': return <g><R d="M50 10 C78 12 88 52 80 90 C72 128 60 152 44 150 C26 148 20 116 26 80 C32 44 30 10 50 10 Z" fill={clay.woodDark} /><E cx={52} cy={44} rx={9} ry={9} fill="var(--art-paper)" /><L d="M40 70 C38 100 40 120 46 136" width={1.2} opacity={.4} /></g>;
    case 'sponge': return <g><R d="M20 70 C16 40 40 28 56 32 C80 36 88 56 84 84 C80 116 70 136 46 132 C24 128 22 100 20 70 Z" fill="#e8c46a" /><g fill="#b08a2e" opacity=".7"><circle cx="40" cy="60" r="3" /><circle cx="62" cy="76" r="3.6" /><circle cx="46" cy="98" r="2.6" /><circle cx="66" cy="110" r="2" /><circle cx="34" cy="84" r="2" /></g></g>;
    case 'calipers': return <g><L d="M50 24 C24 40 18 90 30 150" width={4} /><L d="M50 24 C76 40 82 90 70 150" width={4} /><E cx={50} cy={22} rx={9} ry={9} fill={clay.steel} /><L d="M24 104 H76" width={1.6} dash="3 4" /></g>;
    case 'glaze-brush': return <g><R d="M45 4 H55 V100 H45 Z" fill={clay.wood} /><R d="M42 100 H58 V112 H42 Z" fill={clay.steel} /><R d="M40 112 H60 C62 130 56 142 50 148 C44 142 38 130 40 112 Z" fill={clay.celadon} /><path d="M50 148 C52 154 52 158 49 160" stroke={clay.celadon} strokeWidth="3" fill="none" /></g>;
    case 'slab-roller': return <g><R d="M44 4 h12 v30 h-12 Z" fill={clay.woodDark} /><R d="M30 34 H70 V126 H30 Z" fill={clay.wood} /><L d="M30 60 H70 M30 86 H70 M30 112 H70" width={1.2} opacity={.45} /><R d="M44 126 h12 v30 h-12 Z" fill={clay.woodDark} /></g>;
    case 'cone': return <g><R d="M28 150 L46 20 L58 150 Z" fill={clay.bisque} /><R d="M60 150 L70 50 C74 40 82 46 80 56 L72 150 Z" fill={clay.shino} /><R d="M16 150 H86 V158 H16 Z" fill={clay.bisqueDark} /></g>;
    case 'key': return <g><E cx={50} cy={36} rx={22} ry={22} fill="#d7c18e" /><E cx={50} cy={36} rx={8} ry={8} fill="var(--art-paper)" /><R d="M45 56 H55 V150 H45 Z" fill="#d7c18e" /><R d="M55 112 h14 v10 h-14 Z M55 132 h10 v10 h-10 Z" fill="#d7c18e" /></g>;
    case 'clay-bag': return <g><R d="M18 30 C30 22 70 22 82 30 L88 140 C70 150 30 150 12 140 Z" fill="#c9c2b4" /><R d="M38 18 C44 10 56 10 62 18 L60 32 H40 Z" fill="#c9c2b4" /><R d="M30 70 H70 V100 H30 Z" fill={clay.wet} strokeWidth={1.5} /></g>;
  }
}

export function Tool({ name, className }: { name: ToolName; className?: string }) {
  return <svg viewBox="0 0 100 160" className={className} aria-hidden="true" focusable="false">
    <g filter="url(#kc-art)"><ToolShape name={name} /></g>
  </svg>;
}

/** A canvas tool roll with stitched pockets, one tool per pocket. Labels go underneath as HTML. */
export function ToolRoll({ tools, className }: { tools: ToolName[]; className?: string }) {
  const w = 120;
  const width = tools.length * w + 40;
  return <svg viewBox={`0 0 ${width} 250`} className={className} aria-hidden="true" focusable="false">
    <g filter="url(#kc-art)">
      <R d={`M8 60 H${width - 8} V236 H8 Z`} fill={clay.canvas} />
      {tools.map((tool, i) => <g key={tool} transform={`translate(${20 + i * w + 10} 0)`}><ToolShape name={tool} /></g>)}
      <R d={`M8 120 H${width - 8} V236 H8 Z`} fill={clay.canvasDark} />
      {tools.slice(1).map((_, i) => <L key={i} d={`M${20 + (i + 1) * w} 124 V232`} width={1.6} dash="5 5" />)}
      <L d={`M14 128 H${width - 14} M14 230 H${width - 14}`} width={1.4} dash="5 5" opacity={.7} />
      <R d={`M${width - 8} 150 h30 v14 h-30 Z`} fill={clay.terracotta} />
    </g>
  </svg>;
}

/** Round wedging-board plaque carrying one tool, used instead of a portrait. */
export function TeacherPlaque({ tool, className }: { tool: ToolName; className?: string }) {
  return <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
    <g filter="url(#kc-art)">
      <E cx={100} cy={100} rx={92} ry={92} fill={clay.wood} />
      <E cx={100} cy={100} rx={76} ry={76} fill="var(--art-paper)" strokeWidth={1.5} />
      {[60, 44].map(r => <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="6 6" />)}
      <g transform="translate(60 22) scale(.8) rotate(18 50 80)"><ToolShape name={tool} /></g>
    </g>
  </svg>;
}

/** Small 24px icons in the same wobbly ink style. */
export type IconName = 'clock' | 'people' | 'calendar' | 'bag' | 'flame' | 'shelf' | 'cone' | 'mug' | 'pin' | 'mail' | 'phone' | 'age';
const iconPaths: Record<IconName, ReactNode> = {
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5 V12.2 L15.2 14" /></>,
  people: <><circle cx="8.5" cy="8.5" r="3" /><circle cx="16.5" cy="9.5" r="2.4" /><path d="M3 19 C3.5 14.5 13.5 14.5 14 19 M14.5 14.6 C17.5 13.6 21 15 21 18.6" /></>,
  calendar: <><path d="M4 6.5 H20 V20 H4 Z M4 10.5 H20 M8 3.5 V8 M16 3.5 V8" /><path d="M8 14 H9 M12 14 H13 M16 14 H17 M8 17 H9" /></>,
  bag: <><path d="M6 7 C9 5.5 15 5.5 18 7 L19 20 C15 21.5 9 21.5 5 20 Z M10 5.5 C10.5 3.5 13.5 3.5 14 5.5" /></>,
  flame: <><path d="M12 3 C15 7 18 9.5 18 14 C18 18 15 20.5 12 20.5 C9 20.5 6 18 6 14 C6 11 8 9.5 9 7.5 C10 10 11 10.5 12 10.5 C12.5 8 12.5 5.5 12 3 Z" /></>,
  shelf: <><path d="M3 8 H21 M3 15 H21 M5 4 V20 M19 4 V20" /><path d="M8 8 V5.5 H11 V8 M13 15 V12 H16.5 V15" /></>,
  cone: <><path d="M8 20 L11 4 L14 20 Z M15 20 L17 9.5 C18 8.5 19.5 9.5 19 11 L18 20 M5 20 H21" /></>,
  mug: <><path d="M5 6 H16 V18 C16 19.5 15 20 14 20 H7 C6 20 5 19.5 5 18 Z M16 9 C20 9 20 15 16 15" /></>,
  pin: <><path d="M12 21 C8 16 5.5 12.6 5.5 9.5 C5.5 5.8 8.4 3 12 3 C15.6 3 18.5 5.8 18.5 9.5 C18.5 12.6 16 16 12 21 Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  mail: <><path d="M3.5 6 H20.5 V18.5 H3.5 Z M3.5 6.5 L12 13 L20.5 6.5" /></>,
  phone: <><path d="M6.5 3.5 L9.5 4 L10.5 8.5 L8.5 10 C9.5 12.5 11.5 14.5 14 15.5 L15.5 13.5 L20 14.5 L20.5 17.5 C20 19.5 18 20.5 16 20.2 C9.5 19 5 14.5 3.8 8 C3.5 6 4.5 4 6.5 3.5 Z" /></>,
  age: <><circle cx="12" cy="12" r="8.5" /><path d="M8.5 9.5 L10.5 8 V16 M13.5 10.5 C13.5 8.5 17 8.5 17 10.5 C17 12.5 13.5 13.5 13.5 16 H17" /></>,
};

export function Icon({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    {iconPaths[name]}
  </svg>;
}
