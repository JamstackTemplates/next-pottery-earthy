import { clay, E, L, R } from './primitives';

export type PotShape = 'cylinder' | 'bowl' | 'mug' | 'jar' | 'bottle';
export type ClayStage = 'wet' | 'leather' | 'bisque' | 'glazed';

const stageFill: Record<ClayStage, [string, string]> = {
  wet: [clay.wet, clay.wetDark],
  leather: [clay.leather, clay.leatherDark],
  bisque: [clay.bisque, clay.bisqueDark],
  glazed: [clay.celadon, '#5e7f6b'],
};

/** A single pot drawn on a 120×140 box with its foot on y=130. */
export function PotShapeArt({ shape, stage = 'leather', glaze }: { shape: PotShape; stage?: ClayStage; glaze?: string }) {
  const [fill, dark] = glaze ? [glaze, 'rgb(0 0 0 / .35)'] : stageFill[stage];
  const ridges = stage === 'wet' || stage === 'leather';
  const shine = stage === 'wet' || stage === 'glazed' || Boolean(glaze);
  switch (shape) {
    case 'cylinder': return <g>
      <R d="M34 130 C31 100 31 70 35 38 H85 C89 70 89 100 86 130 Z" fill={fill} />
      <E cx={60} cy={38} rx={25} ry={6} fill={dark} />
      {ridges ? <><L d="M33 62 C50 66 70 66 87 62" width={1.4} opacity={.6} /><L d="M32 86 C50 90 70 90 88 86" width={1.4} opacity={.6} /><L d="M32 108 C50 112 70 112 88 108" width={1.4} opacity={.6} /></> : null}
      {shine ? <L d="M42 50 C40 75 40 100 42 118" width={4} color="#fff" opacity={.35} /> : null}
    </g>;
    case 'mug': return <g>
      <L d="M84 66 C106 64 108 104 84 104" width={9} color="var(--art-ink)" />
      <L d="M84 66 C106 64 108 104 84 104" width={5} color={fill} />
      <R d="M32 130 C29 110 30 80 33 56 H85 C88 80 88 110 86 130 Z" fill={fill} />
      <E cx={59} cy={56} rx={26} ry={6} fill={dark} />
      {ridges ? <L d="M31 92 C50 96 70 96 87 92" width={1.4} opacity={.6} /> : null}
      {shine ? <L d="M40 66 C38 90 39 108 41 120" width={4} color="#fff" opacity={.35} /> : null}
    </g>;
    case 'jar': return <g>
      <R d="M30 130 C14 112 16 74 36 62 H84 C104 74 106 112 90 130 Z" fill={fill} />
      <E cx={60} cy={60} rx={30} ry={6} fill={fill} />
      <R d="M50 54 C50 46 70 46 70 54 Z" fill={fill} />
      <E cx={60} cy={45} rx={5} ry={3.5} fill={dark} />
      {ridges ? <L d="M22 100 C45 106 75 106 98 100" width={1.4} opacity={.6} /> : null}
      {shine ? <L d="M32 80 C26 95 28 110 34 120" width={4} color="#fff" opacity={.35} /> : null}
    </g>;
    case 'bowl': return <g>
      <R d="M48 122 H72 V130 H48 Z" fill={dark} />
      <R d="M12 72 C14 108 38 124 60 124 C82 124 106 108 108 72 Z" fill={fill} />
      <E cx={60} cy={72} rx={48} ry={10} fill={dark} />
      <L d="M24 74 C40 79 80 79 96 74" width={1.2} opacity={.5} />
      {ridges ? <L d="M18 94 C40 102 80 102 102 94" width={1.4} opacity={.6} /> : null}
      {shine ? <L d="M24 88 C28 102 36 110 46 116" width={4} color="#fff" opacity={.35} /> : null}
    </g>;
    case 'bottle': return <g>
      <R d="M40 130 C22 120 20 86 44 75 C52 71 53 60 53 36 H67 C67 60 68 71 76 75 C100 86 98 120 80 130 Z" fill={fill} />
      <E cx={60} cy={36} rx={9} ry={3} fill={dark} />
      {ridges ? <L d="M27 104 C48 110 72 110 93 104" width={1.4} opacity={.6} /> : null}
      {shine ? <L d="M36 92 C31 104 33 116 40 124" width={4} color="#fff" opacity={.35} /> : null}
    </g>;
  }
}

export function Pot({ shape, stage, glaze, className }: { shape: PotShape; stage?: ClayStage; glaze?: string; className?: string }) {
  return <svg viewBox="0 0 120 140" className={className} aria-hidden="true" focusable="false">
    <g filter="url(#kc-art)"><PotShapeArt shape={shape} stage={stage} glaze={glaze} /></g>
  </svg>;
}

/** One bowl at four clay stages: wet, leather-hard, bisque and glazed (with a bare foot). */
export function StagePot({ stage, className }: { stage: ClayStage; className?: string }) {
  return <svg viewBox="0 0 120 140" className={className} aria-hidden="true" focusable="false">
    <g filter="url(#kc-art)">
      <ellipse cx="60" cy="132" rx="46" ry="5" fill="url(#kc-halftone)" />
      <PotShapeArt shape="bowl" stage={stage} />
      {stage === 'glazed' ? <path d="M44 118 C52 121 68 121 76 118 L72 124 C66 125 54 125 48 124 Z" fill={clay.bisque} stroke="var(--art-ink)" strokeWidth="1.5" /> : null}
      {stage === 'wet' ? <g fill="#fff" opacity=".45"><circle cx="34" cy="96" r="2" /><circle cx="86" cy="100" r="1.6" /><circle cx="72" cy="108" r="1.2" /></g> : null}
    </g>
  </svg>;
}
