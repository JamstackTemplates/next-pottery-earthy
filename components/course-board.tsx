'use client';

import { useEffect, useState } from 'react';
import type { Course, CourseLevel } from '../content/courses';
import type { Glaze } from '../content/glazes';
import { labels } from '../content/labels';
import { price, shortDate, timeRange, WEEKDAYS } from '../lib/format';
import { TestTile } from './art/test-tile';
import { SiteLink } from './site-link';

type Level = 'all' | CourseLevel;
type DayGroup = 'any' | 'evenings' | 'weekends';

const filterCopy = { ...labels.filter, levels: { all: labels.filter.allLevels, ...labels.level } as Record<Level, string> };

export function matchesDay(course: Pick<Course, 'weekday' | 'start'>, group: DayGroup): boolean {
  if (group === 'weekends') return course.weekday === 0 || course.weekday === 6;
  if (group === 'evenings') return course.weekday >= 1 && course.weekday <= 5 && course.start >= '17:00';
  return true;
}

type Row = Course & { glaze: Pick<Glaze, 'hex' | 'breakHex' | 'finish'>; teacherName: string };

/** Tile rack plus ruled term sheet. Without JavaScript every course shows and the chips stay hidden. */
export function CourseBoard({ rows }: { rows: Row[] }) {
  const [ready, setReady] = useState(false);
  const [level, setLevel] = useState<Level>('all');
  const [day, setDay] = useState<DayGroup>('any');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const l = params.get('level'), d = params.get('day');
    if (l && l in filterCopy.levels) setLevel(l as Level);
    if (d === 'weekend' || d === 'weekends') setDay('weekends');
    else if (d === 'evenings' || d === 'evening') setDay('evenings');
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const params = new URLSearchParams(window.location.search);
    if (level === 'all') params.delete('level'); else params.set('level', level);
    if (day === 'any') params.delete('day'); else params.set('day', day === 'weekends' ? 'weekend' : 'evenings');
    const query = params.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
  }, [ready, level, day]);

  const visible = rows.filter(row => (level === 'all' || row.level === level) && matchesDay(row, day));
  const shown = new Set(visible.map(row => row.id));

  const chip = (active: boolean) => `inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-[var(--art-ink)] px-3 py-1.5 text-sm font-bold transition ${active ? 'bg-[var(--accent)] text-[#2e2119] shadow-[2px_2px_0_var(--art-ink)]' : 'bg-surface hover:bg-[var(--tape)] hover:text-[#2e2119]'}`;
  const dip = (active: boolean) => <svg viewBox="0 0 12 18" className="h-4 w-3" aria-hidden="true"><rect x="1" y="1" width="10" height="16" rx="1.5" fill="#e9d2b4" stroke="currentColor" strokeWidth="1.4" />{active ? <path d="M1 2 H11 V11 C9 12 8 10 6 12 C4 13 3 11 1 12 Z" fill="#a4462a" /> : null}</svg>;

  return <div>
    <div role="group" aria-label={filterCopy.label} className={`board mb-12 flex flex-wrap gap-x-8 gap-y-4 px-5 py-4 ${ready ? '' : 'hidden'}`}>
      <fieldset className="flex flex-wrap items-center gap-2">
        <legend className="label-caps float-left mr-2 text-muted">{filterCopy.level}</legend>
        {(Object.keys(filterCopy.levels) as Level[]).map(key => <button key={key} type="button" aria-pressed={level === key} className={chip(level === key)} onClick={() => setLevel(key)}>{dip(level === key)}{filterCopy.levels[key]}</button>)}
      </fieldset>
      <fieldset className="flex flex-wrap items-center gap-2">
        <legend className="label-caps float-left mr-2 text-muted">{filterCopy.day}</legend>
        {(Object.keys(filterCopy.days) as DayGroup[]).map(key => <button key={key} type="button" aria-pressed={day === key} className={chip(day === key)} onClick={() => setDay(key)}>{dip(day === key)}{filterCopy.days[key]}</button>)}
      </fieldset>
      <p className="sr-only" role="status">{visible.length} {filterCopy.showing}</p>
    </div>

    {/* rack of tiles */}
    <div className="peg-rail" aria-hidden="true" />
    <ul className="flex justify-between gap-x-1 px-1 sm:justify-around sm:gap-x-4 sm:px-2" aria-hidden="true">
      {rows.map(row => <li key={row.id} className={`flex flex-col items-center transition-opacity ${shown.has(row.id) ? '' : 'opacity-20'}`}>
        <span className="nail relative z-10 -mt-[.95rem]" />
        <TestTile glaze={row.glaze} muted={row.availability === 'full'} className="tile-swing -mt-[1.05rem] h-24 w-12 sm:h-36 sm:w-[4.5rem]" />
      </li>)}
    </ul>

    {/* ruled term sheet */}
    <div className="log-sheet mt-12 px-3 py-4 sm:px-6">
      <ol className="divide-y divide-[rgb(126_156_136/.6)]">
        {visible.map(row => {
          const full = row.availability === 'full';
          return <li key={row.id} id={row.id} className={`scroll-mt-8 grid items-center gap-x-5 gap-y-2 py-5 pl-12 sm:pl-14 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1.3fr)_minmax(0,1fr)_auto] ${full ? 'opacity-60' : ''}`}>
            <div className="relative">
              <TestTile glaze={row.glaze} muted={full} className="absolute -left-12 top-0 h-14 w-7 sm:-left-[3.4rem]" />
              <p className="label-caps text-[#8a3920]">{labels.level[row.level]}</p>
              <h2 className="text-[1.7rem]">{row.title}</h2>
              <p className="mt-1 text-[.98rem] text-[#6b5648]">{row.summary}</p>
            </div>
            <div className="text-[.98rem]">
              <p className="font-bold">{WEEKDAYS[row.weekday]}s, {timeRange(row.start, row.end)}</p>
              <p>{shortDate(row.startDate)} · {labels.sixWeeks}</p>
              <p>{labels.teacher} {row.teacherName}</p>
            </div>
            <div>
              <p className="display text-[1.9rem] leading-none">{price(row.price)}</p>
              <p className="label-caps mt-2 text-[#8a3920]">{row.availability === 'few-places' ? (row.placesLeft === 1 ? labels.onePlaceLeft : <>{row.placesLeft} {labels.courseAvailability['few-places']}</>) : labels.courseAvailability[row.availability]}</p>
            </div>
            <SiteLink href="/contact/" className="button justify-self-start">{full || row.availability === 'waitlist' ? labels.waitlistEnquiry : labels.enquireCourse}</SiteLink>
          </li>;
        })}
      </ol>
      {!visible.length ? <p className="py-8 pl-12 text-lg italic sm:pl-14">{filterCopy.empty}</p> : null}
      <p className="mt-4 pl-12 text-sm text-[#6b5648] sm:pl-14">{labels.updatedNote}</p>
    </div>
  </div>;
}
