// Open-studio tiers shown on /membership/, cheapest first (top shelf of the ware rack first).
// Most frequent edit: `availability` (opening or closing the Kiln Share waitlist).
export type Shelf = 'none' | 'half' | 'full' | 'double';

export interface Membership {
  /** Stable, URL-safe ID. */
  id: string;
  name: string;
  /** Whole US dollars per `period`. */
  price: number;
  period: 'month' | 'day';
  /** One sentence: when you can use the studio. */
  access: string;
  /** Shelf space; also decides how full the drawn shelf is. */
  shelf: Shelf;
  /** Clay included each month, in kilograms (0 when none). */
  clayIncluded: number;
  /** One sentence about firings. */
  firing: string;
  /** Guest passes per month. */
  guestPasses: number;
  /** One sentence, or '' when there is no requirement. */
  requirement: string;
  availability: 'open' | 'waitlist';
  /** Highlight one tier at most. */
  featured: boolean;
}

const skillsCheck = 'Finish a six-week course with us, or book a 30-minute skills check.';

export const memberships: Membership[] = [
  {
    id: 'day-pass', name: 'Studio Day Pass', price: 35, period: 'day', shelf: 'none', clayIncluded: 0, guestPasses: 0,
    access: 'Any open-studio hours on one day, with a wheel and tools for the day.',
    firing: 'Firing charged by the shelf inch.',
    requirement: '', availability: 'open', featured: false,
  },
  {
    id: 'weekday-shelf', name: 'Weekday Shelf', price: 110, period: 'month', shelf: 'half', clayIncluded: 0, guestPasses: 0,
    access: 'Open-studio hours Tuesday to Friday, 10:00–17:00.',
    firing: 'Bisque and glaze firings for one half shelf of work a month.',
    requirement: skillsCheck, availability: 'open', featured: false,
  },
  {
    id: 'full-shelf', name: 'Full Shelf', price: 165, period: 'month', shelf: 'full', clayIncluded: 12.5, guestPasses: 1,
    access: 'All open-studio hours, seven wheels and two hand-building benches.',
    firing: 'Bisque and glaze firings for a full shelf of work a month.',
    requirement: skillsCheck, availability: 'open', featured: true,
  },
  {
    id: 'kiln-share', name: 'Kiln Share', price: 245, period: 'month', shelf: 'double', clayIncluded: 25, guestPasses: 2,
    access: 'All open-studio hours plus booked solo kiln loads.',
    firing: 'Two solo cone 6 glaze loads a month in the small kiln.',
    requirement: skillsCheck, availability: 'waitlist', featured: false,
  },
];

/** The lowest monthly price, or undefined when no monthly tier exists. */
export function lowestMonthlyPrice(list: readonly Membership[] = memberships): number | undefined {
  const monthly = list.filter(entry => entry.period === 'month').map(entry => entry.price);
  return monthly.length ? Math.min(...monthly) : undefined;
}
