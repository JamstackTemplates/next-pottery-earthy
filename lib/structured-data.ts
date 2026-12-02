import { business } from '../content/business.ts';
import { courses } from '../content/courses.ts';
import { memberships } from '../content/memberships.ts';
import { teacherById } from '../content/teachers.ts';
import { workshops } from '../content/workshops.ts';
import { addDays, WEEKDAYS } from './format.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

const iso = (minutes: number) => `PT${Math.floor(minutes / 60)}H${minutes % 60 ? `${minutes % 60}M` : ''}`;

/** The studio as a LocalBusiness (schema.org has no pottery-studio type), derived from content/. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const address = business.address.trim();
  const open = business.hours.filter(entry => entry.opens && entry.closes);
  return {
    '@context': 'https://schema.org', '@type': 'LocalBusiness',
    name: business.name, description: site.description, email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url, image: absoluteUrl('/og.png')?.replace(/\/$/, '') } : {}),
    ...(address ? { address } : {}),
    ...(open.length ? { openingHoursSpecification: open.map(entry => ({
      '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${entry.day}`, opens: entry.opens, closes: entry.closes,
    })) } : {}),
    priceRange: '$$',
    makesOffer: [
      ...workshops.filter(w => w.availability !== 'paused').map(w => ({
        '@type': 'Offer', name: w.name, description: w.summary, price: w.price, priceCurrency: 'USD',
        ...(absoluteUrl('/workshops/') ? { url: `${absoluteUrl('/workshops/')}#${w.id}` } : {}),
      })),
      ...memberships.map(m => ({
        '@type': 'Offer', name: m.name, description: m.access, price: m.price, priceCurrency: 'USD',
        ...(m.period === 'month' ? { priceSpecification: { '@type': 'UnitPriceSpecification', price: m.price, priceCurrency: 'USD', unitCode: 'MON' } } : {}),
      })),
    ],
  };
}

/** One Course per title, with a CourseInstance for each six-week run. */
export function courseStructuredData() {
  const provider = { '@type': 'LocalBusiness', name: business.name, ...(absoluteUrl('/') ? { url: absoluteUrl('/') } : {}) };
  const titles = [...new Set(courses.map(course => course.title))];
  return titles.map(title => {
    const runs = courses.filter(course => course.title === title);
    return {
      '@context': 'https://schema.org', '@type': 'Course', name: title, description: runs[0].summary, provider,
      offers: runs.map(run => ({ '@type': 'Offer', category: 'Paid', price: run.price, priceCurrency: 'USD' }))[0],
      hasCourseInstance: runs.map(run => ({
        '@type': 'CourseInstance', courseMode: 'onsite', startDate: run.startDate, endDate: addDays(run.startDate, (run.weeks - 1) * 7),
        instructor: { '@type': 'Person', name: teacherById(run.teacherId).name },
        courseSchedule: { '@type': 'Schedule', repeatFrequency: 'P1W', repeatCount: run.weeks, byDay: `https://schema.org/${WEEKDAYS[run.weekday]}`,
          startTime: run.start, endTime: run.end, duration: iso(Number(run.end.slice(0, 2)) * 60 + Number(run.end.slice(3)) - Number(run.start.slice(0, 2)) * 60 - Number(run.start.slice(3))) },
        offers: { '@type': 'Offer', price: run.price, priceCurrency: 'USD', availability: run.placesLeft > 0 ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut' },
      })),
    };
  });
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
