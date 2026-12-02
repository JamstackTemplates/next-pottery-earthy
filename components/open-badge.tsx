"use client";
import { useEffect, useState } from 'react';
import { openingLabel, type OpeningHours } from '../lib/hours';
import { clock } from '../lib/format';
import { site } from '../lib/site';

/** Optional. Neutral static output; browser refreshes in the business zone every minute. */
export function OpenBadge({ hours, className = '' }: { hours: readonly OpeningHours[]; className?: string }) {
  const [label, setLabel] = useState('See studio hours');
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const update = () => {
      const text = openingLabel(hours, site.timeZone);
      setOpen(text.startsWith('Open') ? true : text.startsWith('Closed') ? false : null);
      setLabel(text.replace(/\b([01]\d|2[0-3]):[0-5]\d\b/g, value => clock(value)));
    };
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);
  if (!hours.length) return null;
  return <span className={`inline-flex items-center gap-2 rounded-full border-2 border-[var(--art-ink)] bg-surface px-3.5 py-1 text-sm font-bold text-ink ${className}`} role="status">
    <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${open === true ? 'bg-celadon shadow-[0_0_0_3px_color-mix(in_srgb,var(--celadon)_35%,transparent)]' : open === false ? 'bg-primary' : 'bg-line'}`} />
    {label}
  </span>;
}
