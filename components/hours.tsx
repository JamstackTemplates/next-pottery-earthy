'use client';

import { useEffect, useState } from 'react';
import { labels } from '../content/labels';
import { DAYS, type OpeningHours } from '../lib/hours';
import { site } from '../lib/site';
import { timeRange } from '../lib/format';

/** Today's weekday name in the studio's time zone, computed only in the browser. */
function useToday() {
  const [today, setToday] = useState<string>('');
  useEffect(() => {
    const update = () => {
      try {
        setToday(new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: site.timeZone || undefined }).format(new Date()));
      } catch { setToday(''); }
    };
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);
  return today;
}

/** Weekly hours. Static output is neutral; the browser highlights today's row. */
export function HoursTable({ hours, className = '', short = false }: { hours: readonly OpeningHours[]; className?: string; short?: boolean }) {
  const today = useToday();
  if (!hours.length) return null;
  const ordered = DAYS.map(day => hours.find(entry => entry.day === day)).filter(Boolean) as OpeningHours[];
  return <table className={`hours-table w-full border-collapse ${className}`}>
    <caption className="sr-only">{labels.hoursHeading}</caption>
    <tbody>
      {ordered.map(entry => <tr key={entry.day} data-today={entry.day === today ? '' : undefined}>
        <th scope="row">{short ? entry.day.slice(0, 3) : entry.day}</th>
        <td>{entry.opens && entry.closes ? timeRange(entry.opens, entry.closes) : labels.closed}</td>
      </tr>)}
    </tbody>
  </table>;
}
