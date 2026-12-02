// One-off workshops shown on /workshops/ and the Home page.
// Most frequent edit: `availability` (e.g. pause Raku Saturday over winter).
export type WorkshopFormat = 'wheel' | 'handbuilding' | 'glazing' | 'raku';
export type WorkshopAvailability = 'open' | 'few-places' | 'waitlist' | 'paused';

export interface Session {
  /** Day of the week: 0 = Sunday … 6 = Saturday, in the studio's time zone. */
  weekday: number;
  /** Local start time, HH:MM (24-hour). */
  start: string;
  /** Local end time, HH:MM, later the same day. */
  end: string;
}

export interface Workshop {
  /** Stable, URL-safe ID, also used as the section anchor on /workshops/. */
  id: string;
  name: string;
  /** One sentence describing the session. */
  summary: string;
  format: WorkshopFormat;
  /** Session length in minutes. */
  durationMinutes: number;
  /** Price in whole US dollars per `priceUnit`. */
  price: number;
  priceUnit: 'person' | 'pair';
  /** Maximum places per session (pairs for `pair` pricing). */
  places: number;
  /** Minimum age in years. */
  minAge: number;
  /** Optional note shown after the minimum age, e.g. "with an adult". */
  ageNote?: string;
  /** Regular weekly slots. */
  sessions: Session[];
  /** One sentence: what you take home. */
  takeHome: string;
  /** Test-tile colour; references content/glazes.ts. */
  glazeId: string;
  /** Which pot illustration stands for this workshop on the ware board. */
  pot: 'cylinder' | 'mug' | 'jar' | 'bowl' | 'bottle';
  availability: WorkshopAvailability;
  /** Optional season label, e.g. "May to October". */
  seasonal?: string;
  /** Optional safety or care note shown with the workshop. */
  note?: string;
}

export const workshops: Workshop[] = [
  {
    id: 'first-throw',
    name: 'First Throw',
    summary: 'Centre, open and pull your first cylinders with a teacher at your shoulder.',
    format: 'wheel',
    durationMinutes: 150,
    price: 85,
    priceUnit: 'person',
    places: 6,
    minAge: 16,
    sessions: [{ weekday: 5, start: '18:30', end: '21:00' }, { weekday: 6, start: '10:00', end: '12:30' }],
    takeHome: 'Your two best pieces, trimmed, glazed and fired, ready about three weeks later.',
    glazeId: 'shino',
    pot: 'cylinder',
    availability: 'open',
  },
  {
    id: 'wheel-for-two',
    name: 'Wheel for Two',
    summary: 'Share a wheel and a bench, swap turns, and make a matching pair.',
    format: 'wheel',
    durationMinutes: 150,
    price: 160,
    priceUnit: 'pair',
    places: 3,
    minAge: 16,
    sessions: [{ weekday: 6, start: '14:00', end: '16:30' }],
    takeHome: 'Two pieces each, glazed in your choice of house glaze.',
    glazeId: 'celadon',
    pot: 'mug',
    availability: 'few-places',
  },
  {
    id: 'pinch-coil-slab',
    name: 'Pinch, Coil & Slab',
    summary: 'No wheel, just hands and a slab roller: build a lidded box, a coil planter or a set of small dishes.',
    format: 'handbuilding',
    durationMinutes: 180,
    price: 75,
    priceUnit: 'person',
    places: 8,
    minAge: 16,
    sessions: [{ weekday: 3, start: '18:30', end: '21:30' }],
    takeHome: 'Up to three pieces, glazed and fired.',
    glazeId: 'oatmeal',
    pot: 'jar',
    availability: 'open',
  },
  {
    id: 'family-clay',
    name: 'Family Clay',
    summary: 'A relaxed hand-building session for an adult and a young potter to share.',
    format: 'handbuilding',
    durationMinutes: 120,
    price: 55,
    priceUnit: 'person',
    places: 10,
    minAge: 12,
    ageNote: 'with an adult',
    sessions: [{ weekday: 0, start: '12:30', end: '14:30' }],
    takeHome: 'One piece each, glazed and fired.',
    glazeId: 'chun-blue',
    pot: 'bowl',
    availability: 'open',
  },
  {
    id: 'raku-saturday',
    name: 'Raku Saturday',
    summary: 'Glaze a bisque pot, pull it red-hot from the outdoor kiln and smoke it in sawdust.',
    format: 'raku',
    durationMinutes: 240,
    price: 120,
    priceUnit: 'person',
    places: 6,
    minAge: 18,
    sessions: [{ weekday: 6, start: '09:00', end: '13:00' }],
    takeHome: 'Your raku piece the same day.',
    glazeId: 'iron-red',
    pot: 'bottle',
    availability: 'waitlist',
    seasonal: 'May to October',
    note: 'Raku pieces are decorative and not food-safe.',
  },
];
