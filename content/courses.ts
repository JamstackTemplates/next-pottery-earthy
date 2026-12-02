// Six-week course runs shown on /courses/ and in "Next courses" on Home.
// Most frequent edits: `placesLeft` and `availability`, and new `startDate`s each term.
export type CourseLevel = 'beginner' | 'improver' | 'intermediate';
export type CourseAvailability = 'open' | 'few-places' | 'full' | 'waitlist';

export interface Course {
  /** Stable, URL-safe ID for this run, e.g. wheel-foundations-tue-jan. */
  id: string;
  /** Course title; runs of the same course share a title. */
  title: string;
  level: CourseLevel;
  discipline: 'wheel' | 'handbuilding' | 'surface';
  /** Day of the week: 0 = Sunday … 6 = Saturday. Must match `startDate`. */
  weekday: number;
  /** Local start and end time, HH:MM (24-hour), same day. */
  start: string;
  end: string;
  /** First class, ISO date (YYYY-MM-DD). */
  startDate: string;
  /** Number of weekly classes. Always 6. */
  weeks: number;
  /** Whole US dollars for the full course. */
  price: number;
  /** Places in the class. */
  places: number;
  /** Places still free at last update, 0–places. */
  placesLeft: number;
  /** `full` exactly when placesLeft is 0. */
  availability: CourseAvailability;
  /** References content/teachers.ts. */
  teacherId: string;
  /** Test-tile colour; references content/glazes.ts. */
  glazeId: string;
  /** One sentence. */
  summary: string;
  /** Three short outcomes. */
  outcomes: string[];
}

const foundations = {
  title: 'Wheel Foundations', level: 'beginner', discipline: 'wheel', weeks: 6, price: 340, places: 8,
  summary: 'From wedging to trimming: six weeks to throw a confident cylinder, bowl and mug.',
  outcomes: ['Centre 1.5 kg reliably', 'Throw, trim and handle a mug', 'Glaze your own set'],
} as const;

export const courses: Course[] = [
  {
    ...foundations, outcomes: [...foundations.outcomes],
    id: 'wheel-foundations-tue-jan', weekday: 2, start: '18:30', end: '21:00', startDate: '2027-01-12',
    placesLeft: 2, availability: 'few-places', teacherId: 'marisol', glazeId: 'shino',
  },
  {
    id: 'handbuilt-tableware-wed-jan', title: 'Handbuilt Tableware', level: 'beginner', discipline: 'handbuilding',
    weekday: 3, start: '18:30', end: '21:00', startDate: '2027-01-13', weeks: 6, price: 320, places: 8,
    placesLeft: 5, availability: 'open', teacherId: 'theo', glazeId: 'oatmeal',
    summary: 'Slab plates, coil bowls and pinched cups that actually stack.',
    outcomes: ['Build with templates and slabs', 'Join and finish cleanly', 'Make a four-piece place setting'],
  },
  {
    id: 'beyond-the-cylinder-thu-jan', title: 'Beyond the Cylinder', level: 'intermediate', discipline: 'wheel',
    weekday: 4, start: '18:30', end: '21:00', startDate: '2027-01-14', weeks: 6, price: 360, places: 8,
    placesLeft: 0, availability: 'full', teacherId: 'marisol', glazeId: 'tenmoku',
    summary: 'For people who can centre: lids, spouts, pitchers and taller forms.',
    outcomes: ['Throw galleries and fitted lids', 'Pull a pouring spout', 'Throw 3 kg forms'],
  },
  {
    ...foundations, outcomes: [...foundations.outcomes],
    id: 'wheel-foundations-sat-jan', weekday: 6, start: '13:30', end: '16:00', startDate: '2027-01-16',
    placesLeft: 6, availability: 'open', teacherId: 'theo', glazeId: 'celadon',
  },
  {
    id: 'surface-and-glaze-sun-jan', title: 'Surface & Glaze', level: 'improver', discipline: 'surface',
    weekday: 0, start: '13:00', end: '16:00', startDate: '2027-01-17', weeks: 6, price: 360, places: 8,
    placesLeft: 4, availability: 'open', teacherId: 'june', glazeId: 'chun-blue',
    summary: 'Slip trailing, sgraffito, wax resist and mixing your own test tiles.',
    outcomes: ['Decorate leather-hard work', 'Layer glazes with intent', 'Mix and fire a test-tile series'],
  },
  {
    ...foundations, outcomes: [...foundations.outcomes],
    id: 'wheel-foundations-tue-mar', weekday: 2, start: '18:30', end: '21:00', startDate: '2027-03-02',
    placesLeft: 8, availability: 'open', teacherId: 'marisol', glazeId: 'iron-red',
  },
];

/** Course runs in start-date order. */
export function coursesByStart(list: readonly Course[] = courses): Course[] {
  return [...list].sort((a, b) => a.startDate.localeCompare(b.startDate) || a.start.localeCompare(b.start));
}
