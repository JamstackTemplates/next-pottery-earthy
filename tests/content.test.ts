import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { business, formattedAddress, headline } from '../content/business.ts';
import { courses, coursesByStart } from '../content/courses.ts';
import { glazes } from '../content/glazes.ts';
import { lowestMonthlyPrice, memberships } from '../content/memberships.ts';
import { teachers } from '../content/teachers.ts';
import { workshops } from '../content/workshops.ts';
import { catalogErrors } from '../lib/catalog.ts';
import { duration, shortDate, timeRange, weekdayOf } from '../lib/format.ts';
import { validateHours } from '../lib/hours.ts';
import { courseStructuredData, businessStructuredData, jsonLd } from '../lib/structured-data.ts';

const catalog = { glazes, workshops, courses, memberships, teachers };

test('business content has actionable required fields', () => {
  assert.ok(headline.trim().length > 0, 'headline: non-empty homepage headline required');
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  if (business.hours.length) {
    assert.doesNotThrow(() => validateHours(business.hours), 'business.hours: seven same-day entries');
  }
  assert.equal(formattedAddress('740 Cerrillos Road, Unit 4, Santa Fe, NM, 87505, US'), '740 Cerrillos Road, Unit 4, Santa Fe, NM, 87505');
  assert.equal(formattedAddress(''), '', 'a blank address hides the address');
});

test('the studio catalog is valid', () => {
  assert.deepEqual(catalogErrors(catalog), []);
});

test('catalog failures name the item to fix', () => {
  const broken = {
    ...catalog,
    courses: courses.map(c => c.id === 'wheel-foundations-tue-jan' ? { ...c, placesLeft: 9, startDate: '2027-01-13', teacherId: 'nobody' } : c),
    workshops: workshops.map(w => w.id === 'first-throw' ? { ...w, price: 85.5, glazeId: 'mystery', sessions: [{ weekday: 5, start: '23:00', end: '01:00' }] } : w),
    memberships: memberships.map(m => ({ ...m, featured: true })),
    glazes: [...glazes, { ...glazes[0] }],
  };
  const errors = catalogErrors(broken).join('\n');
  assert.match(errors, /courses "wheel-foundations-tue-jan": placesLeft must be between 0 and places/);
  assert.match(errors, /courses "wheel-foundations-tue-jan": startDate 2027-01-13 does not fall on weekday 2/);
  assert.match(errors, /courses "wheel-foundations-tue-jan": teacherId "nobody"/);
  assert.match(errors, /workshops "first-throw": price must be a positive whole number/);
  assert.match(errors, /workshops "first-throw": glazeId "mystery"/);
  assert.match(errors, /workshops "first-throw" session 1: must end after it starts, on the same day/);
  assert.match(errors, /memberships: feature one tier at most/);
  assert.match(errors, /glazes "celadon": duplicate id/);
});

test('full courses are exactly the ones with no places left', () => {
  const full = (c: typeof courses[number]) => ({ ...catalog, courses: courses.map(x => x.id === c.id ? c : x) });
  const tue = courses.find(c => c.id === 'wheel-foundations-tue-jan')!;
  assert.match(catalogErrors(full({ ...tue, placesLeft: 0 })).join(), /availability must be "full"/);
  assert.match(catalogErrors(full({ ...tue, availability: 'full' })).join(), /availability must be "full"/);
  // The common owner edit: a course fills up.
  assert.deepEqual(catalogErrors(full({ ...tue, placesLeft: 0, availability: 'full' })), []);
});

test('course runs fall on their weekday and sort by start date', () => {
  for (const c of courses) assert.equal(weekdayOf(c.startDate), c.weekday, c.id);
  assert.deepEqual(coursesByStart().slice(0, 4).map(c => c.id), [
    'wheel-foundations-tue-jan', 'handbuilt-tableware-wed-jan', 'beyond-the-cylinder-thu-jan', 'wheel-foundations-sat-jan',
  ]);
  assert.equal(lowestMonthlyPrice(), 110);
});

test('runtime formatting of times, dates and lengths', () => {
  assert.equal(timeRange('18:30', '21:00'), '6:30–9pm');
  assert.equal(timeRange('10:00', '12:30'), '10am–12:30pm');
  assert.equal(shortDate('2027-01-12'), 'Tue, Jan 12');
  assert.equal(duration(150), '2½ hours');
  assert.equal(duration(120), '2 hours');
});

test('raku is labelled decorative and every workshop states a minimum age', () => {
  const raku = workshops.find(w => w.id === 'raku-saturday')!;
  assert.match(raku.note ?? '', /decorative and not food-safe/);
  for (const w of workshops) assert.ok(w.minAge > 0, w.id);
});

test('structured data is derived from content and prices are in USD', () => {
  const local = businessStructuredData();
  assert.equal(local['@type'], 'LocalBusiness');
  const openDays = business.hours.filter(entry => entry.opens && entry.closes).length;
  assert.equal(local.openingHoursSpecification?.length ?? 0, openDays);
  assert.ok(local.makesOffer.every(offer => offer.priceCurrency === 'USD'));
  const coursesLd = courseStructuredData();
  assert.deepEqual(coursesLd.map(c => c.name).sort(), ['Beyond the Cylinder', 'Handbuilt Tableware', 'Surface & Glaze', 'Wheel Foundations']);
  assert.equal(coursesLd.find(c => c.name === 'Wheel Foundations')!.hasCourseInstance.length, 3);
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});

test('visible copy never implies a confirmed booking, order or payment', () => {
  const files: string[] = [];
  const walk = (dir: string) => { for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path); else if (/\.(tsx|ts)$/.test(entry.name)) files.push(path);
  } };
  for (const dir of ['app', 'components', 'content']) walk(new URL(`../${dir}`, import.meta.url).pathname);
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    assert.doesNotMatch(text, /\b(book now|buy now|reserve now|checkout|confirmed booking|add to cart)\b/i, file);
  }
});
