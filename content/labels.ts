// Short labels shown with the collections (workshops, courses, memberships) wherever they appear.
// Numbers and prices are formatted at runtime; the words around them live here, once.
import type { CourseAvailability, CourseLevel } from './courses.ts';
import type { WorkshopAvailability } from './workshops.ts';

export const labels = {
  courseAvailability: {
    open: 'Places available',
    'few-places': 'places left',
    full: 'Full, ask to join the waitlist',
    waitlist: 'Waitlist',
  } satisfies Record<CourseAvailability, string>,
  onePlaceLeft: '1 place left',
  workshopAvailability: {
    open: 'Places available',
    'few-places': 'A few places left',
    waitlist: 'Waitlist',
    paused: 'Not running right now',
  } satisfies Record<WorkshopAvailability, string>,
  membershipAvailability: { open: 'Open to new members', waitlist: 'Waitlist' },
  level: { beginner: 'Beginner', improver: 'Improver', intermediate: 'Intermediate' } satisfies Record<CourseLevel, string>,
  sixWeeks: '6 weeks',
  perPerson: 'per person',
  perPair: 'per pair',
  perMonth: 'a month',
  perDay: 'a day',
  minAge: 'Ages',
  plus: '+',
  places: 'places',
  pairs: 'pairs',
  takeHome: 'You take home',
  teacher: 'With',
  enquireWorkshop: 'Enquire about this workshop',
  enquireCourse: 'Enquire',
  waitlistEnquiry: 'Join the waitlist enquiry',
  askShelf: 'Ask about a shelf',
  clay: 'kg clay a month',
  noClay: 'Bring or buy your own clay',
  guests: 'guest passes a month',
  oneGuest: '1 guest pass a month',
  closed: 'Closed',
  hoursHeading: 'Studio hours',
  /** Course filter on /courses/. */
  filter: {
    label: 'Filter courses',
    level: 'Level',
    day: 'Day',
    allLevels: 'All',
    days: { any: 'Any day', evenings: 'Weekday evenings', weekends: 'Weekends' },
    empty: 'Nothing on that day this term. Send an enquiry and we’ll tell you when one opens.',
    showing: 'courses shown',
  },
  updatedNote: 'Places shown are at last update; we confirm by email.',
} as const;
