/**
 * Pottery-shaped section edges (decorative). Place inside a `relative` section.
 * - coil: the scalloped rim of a coil-built pot
 * - ridge: throwing ridges on a thrown wall
 * - drip: glaze running off the bottom of a band (use position "bottom")
 * - torn: the torn top of a firing-log sheet
 * `fill` must match the section's own background.
 */
export function SectionEdge({ kind, fill, position = kind === 'drip' ? 'bottom' : 'top', className = '' }: {
  kind: 'coil' | 'ridge' | 'drip' | 'torn';
  fill: 'bg' | 'surface' | 'deep' | 'dark';
  position?: 'top' | 'bottom';
  className?: string;
}) {
  return <div aria-hidden="true" className={`edge edge-${position} edge-${kind} fill-${fill} ${className}`} />;
}
