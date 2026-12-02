// Validation for the studio's collections. Every failure names the item and field to fix.
// Pages call assertCatalog() at build time, and tests/content.test.ts runs the same rules.
import { courses as allCourses, type Course } from '../content/courses.ts';
import { glazes as allGlazes, type Glaze } from '../content/glazes.ts';
import { memberships as allMemberships, type Membership } from '../content/memberships.ts';
import { teachers as allTeachers, type Teacher } from '../content/teachers.ts';
import { workshops as allWorkshops, type Workshop } from '../content/workshops.ts';
import { weekdayOf } from './format.ts';

export interface Catalog {
  glazes: readonly Glaze[];
  workshops: readonly Workshop[];
  courses: readonly Course[];
  memberships: readonly Membership[];
  teachers: readonly Teacher[];
}

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const hhmm = /^([01]\d|2[0-3]):[0-5]\d$/;
const hex = /^#[0-9A-Fa-f]{6}$/;
const isoDate = /^\d{4}-\d{2}-\d{2}$/;
const minutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));

function wholeDollars(value: number) { return Number.isInteger(value) && value > 0; }

export function catalogErrors(catalog: Catalog = {
  glazes: allGlazes, workshops: allWorkshops, courses: allCourses, memberships: allMemberships, teachers: allTeachers,
}): string[] {
  const errors: string[] = [];
  const check = (ok: unknown, message: string) => { if (!ok) errors.push(message); };

  const ids = (name: string, list: readonly { id: string }[]) => {
    const seen = new Set<string>();
    for (const item of list) {
      check(slug.test(item.id), `${name} "${item.id}": id must be lowercase letters, numbers and hyphens`);
      check(!seen.has(item.id), `${name} "${item.id}": duplicate id`);
      seen.add(item.id);
    }
    return seen;
  };
  const sameDay = (label: string, start: string, end: string) => {
    check(hhmm.test(start) && hhmm.test(end), `${label}: times must be HH:MM`);
    check(minutes(start) < minutes(end), `${label}: must end after it starts, on the same day`);
  };

  const glazeIds = ids('glazes', catalog.glazes);
  for (const g of catalog.glazes) {
    check(g.name.trim(), `glazes "${g.id}": name is required`);
    check(hex.test(g.hex) && hex.test(g.breakHex), `glazes "${g.id}": hex and breakHex must be #RRGGBB`);
    check(['gloss', 'satin', 'matte'].includes(g.finish), `glazes "${g.id}": unknown finish "${g.finish}"`);
  }

  const teacherIds = ids('teachers', catalog.teachers);
  for (const t of catalog.teachers) check(t.name.trim() && t.role.trim(), `teachers "${t.id}": name and role are required`);

  ids('workshops', catalog.workshops);
  for (const w of catalog.workshops) {
    const at = `workshops "${w.id}"`;
    check(w.name.trim() && w.summary.trim() && w.takeHome.trim(), `${at}: name, summary and takeHome are required`);
    check(wholeDollars(w.price), `${at}: price must be a positive whole number of dollars`);
    check(Number.isInteger(w.places) && w.places > 0, `${at}: places must be a positive whole number`);
    check(Number.isInteger(w.minAge) && w.minAge > 0, `${at}: minAge is required`);
    check(w.durationMinutes > 0 && w.durationMinutes % 30 === 0, `${at}: durationMinutes must be a positive multiple of 30`);
    check(['open', 'few-places', 'waitlist', 'paused'].includes(w.availability), `${at}: unknown availability "${w.availability}"`);
    check(glazeIds.has(w.glazeId), `${at}: glazeId "${w.glazeId}" is not in content/glazes.ts`);
    check(w.sessions.length > 0 || w.availability === 'paused', `${at}: add at least one session or set availability to "paused"`);
    w.sessions.forEach((s, i) => {
      check(Number.isInteger(s.weekday) && s.weekday >= 0 && s.weekday <= 6, `${at} session ${i + 1}: weekday must be 0–6`);
      sameDay(`${at} session ${i + 1}`, s.start, s.end);
      check(minutes(s.end) - minutes(s.start) === w.durationMinutes, `${at} session ${i + 1}: length must equal durationMinutes`);
    });
  }

  ids('courses', catalog.courses);
  for (const c of catalog.courses) {
    const at = `courses "${c.id}"`;
    check(c.title.trim() && c.summary.trim(), `${at}: title and summary are required`);
    check(['beginner', 'improver', 'intermediate'].includes(c.level), `${at}: unknown level "${c.level}"`);
    check(c.weeks === 6, `${at}: weeks must be 6`);
    check(wholeDollars(c.price), `${at}: price must be a positive whole number of dollars`);
    check(Number.isInteger(c.places) && c.places > 0, `${at}: places must be a positive whole number`);
    check(Number.isInteger(c.placesLeft) && c.placesLeft >= 0 && c.placesLeft <= c.places, `${at}: placesLeft must be between 0 and places`);
    check(['open', 'few-places', 'full', 'waitlist'].includes(c.availability), `${at}: unknown availability "${c.availability}"`);
    check((c.placesLeft === 0) === (c.availability === 'full') || (c.placesLeft === 0 && c.availability === 'waitlist'),
      `${at}: availability must be "full" (or "waitlist") exactly when placesLeft is 0`);
    check(isoDate.test(c.startDate) && !Number.isNaN(Date.parse(c.startDate)), `${at}: startDate must be YYYY-MM-DD`);
    check(weekdayOf(c.startDate) === c.weekday, `${at}: startDate ${c.startDate} does not fall on weekday ${c.weekday}`);
    sameDay(at, c.start, c.end);
    check(teacherIds.has(c.teacherId), `${at}: teacherId "${c.teacherId}" is not in content/teachers.ts`);
    check(glazeIds.has(c.glazeId), `${at}: glazeId "${c.glazeId}" is not in content/glazes.ts`);
    check(c.outcomes.length === 3 && c.outcomes.every(o => o.trim()), `${at}: give exactly three outcomes`);
  }

  ids('memberships', catalog.memberships);
  for (const m of catalog.memberships) {
    const at = `memberships "${m.id}"`;
    check(m.name.trim() && m.access.trim() && m.firing.trim(), `${at}: name, access and firing are required`);
    check(wholeDollars(m.price), `${at}: price must be a positive whole number of dollars`);
    check(['month', 'day'].includes(m.period), `${at}: period must be "month" or "day"`);
    check(['none', 'half', 'full', 'double'].includes(m.shelf), `${at}: unknown shelf "${m.shelf}"`);
    check(m.clayIncluded >= 0 && m.guestPasses >= 0, `${at}: clayIncluded and guestPasses cannot be negative`);
    check(['open', 'waitlist'].includes(m.availability), `${at}: unknown availability "${m.availability}"`);
  }
  check(catalog.memberships.filter(m => m.featured).length <= 1, 'memberships: feature one tier at most');

  return errors;
}

/** Throws with every problem listed, so a bad edit fails the build with a useful message. */
export function assertCatalog(catalog?: Catalog): void {
  const errors = catalogErrors(catalog);
  if (errors.length) throw new Error(`Content problems:\n- ${errors.join('\n- ')}`);
}
