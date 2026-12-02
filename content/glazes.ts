// The studio's house glazes. They colour the hanging test tiles across the site and are referenced
// by `glazeId` in content/workshops.ts and content/courses.ts.
export type GlazeFinish = 'gloss' | 'satin' | 'matte';

export interface Glaze {
  /** Stable, URL-safe ID referenced by workshops and courses. */
  id: string;
  /** Name shown beside the tile. */
  name: string;
  /** Glaze colour where it pools thickly, as #RRGGBB. */
  hex: string;
  /** Colour where the glaze thins over edges ("breaks"), as #RRGGBB. */
  breakHex: string;
  /** Surface: gloss draws a highlight, satin a soft sheen, matte none. */
  finish: GlazeFinish;
  /** Firing temperature as an Orton cone number. */
  cone: number;
  /** True when the glaze is tested food-safe on functional ware. */
  foodSafe: boolean;
}

export const glazes: Glaze[] = [
  { id: 'celadon', name: 'Celadon', hex: '#8FAF9A', breakHex: '#5E7F6B', finish: 'gloss', cone: 6, foodSafe: true },
  { id: 'tenmoku', name: 'Tenmoku', hex: '#3A2116', breakHex: '#9A5A2E', finish: 'gloss', cone: 6, foodSafe: true },
  { id: 'shino', name: 'Shino', hex: '#E2A46B', breakHex: '#C0643A', finish: 'satin', cone: 6, foodSafe: true },
  { id: 'oatmeal', name: 'Oatmeal', hex: '#D9C7A6', breakHex: '#A98B62', finish: 'matte', cone: 6, foodSafe: true },
  { id: 'chun-blue', name: 'Chun Blue', hex: '#6F8FB5', breakHex: '#3F5C84', finish: 'gloss', cone: 6, foodSafe: true },
  { id: 'iron-red', name: 'Iron Red', hex: '#8E3B24', breakHex: '#4B1E12', finish: 'satin', cone: 6, foodSafe: true },
];

export function glazeById(id: string): Glaze {
  const glaze = glazes.find(entry => entry.id === id);
  if (!glaze) throw new Error(`glazes: no glaze with id "${id}"`);
  return glaze;
}
