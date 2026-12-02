import { business, formattedAddress } from '../content/business';
import { labels } from '../content/labels';
import { telHref } from '../lib/format';
import { HoursTable } from './hours';
import { nav } from './site-header';
import { SiteLink } from './site-link';
import { Wordmark } from './wordmark';

export function SiteFooter() {
  const address = formattedAddress();
  return <footer className="band-dark relative mt-0 pt-16 pb-10">
    {/* the foot ring of a pot, seen from below */}
    <svg viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" focusable="false" className="absolute inset-x-0 -top-px h-10 w-full sm:h-14">
      <path d="M0 0 H1200 V18 C900 62 300 62 0 18 Z" fill="var(--bg)" />
      <path d="M0 18 C300 62 900 62 1200 18" fill="none" stroke="var(--accent)" strokeWidth="3" strokeDasharray="16 10" />
    </svg>
    <div className="wrap grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_.8fr]">
      <div className="min-w-0">
        <SiteLink href="/" className="no-underline hover:no-underline"><Wordmark name={business.name} /></SiteLink>
        <p className="mt-4 max-w-xs text-on-band-muted">A community pottery studio for first-timers, regulars and everyone in between.</p>
      </div>
      <div className="min-w-0 space-y-2 text-[.98rem]">
        <h2 className="label-caps mb-3 text-on-band-muted">Visit &amp; contact</h2>
        {address ? <p className="max-w-[16rem]">{address}</p> : null}
        {business.phone ? <p><a href={telHref(business.phone)} className="hover:text-[var(--link)]">{business.phone}</a></p> : null}
        <p><a href={`mailto:${business.email}`} className="[overflow-wrap:anywhere] hover:text-[var(--link)]">{business.email}</a></p>
      </div>
      {business.hours.length ? <div className="min-w-0">
        <h2 className="label-caps mb-3 text-on-band-muted">{labels.hoursHeading}</h2>
        <HoursTable hours={business.hours} short className="max-w-[15rem] text-[.95rem]" />
      </div> : null}
      <nav aria-label="Footer" className="min-w-0">
        <h2 className="label-caps mb-3 text-on-band-muted">Studio</h2>
        <ul className="space-y-2">
          <li><SiteLink href="/" className="hover:text-[var(--link)]">Home</SiteLink></li>
          {nav.map(item => <li key={item.href}><SiteLink href={item.href} className="hover:text-[var(--link)]">{item.label}</SiteLink></li>)}
          <li><SiteLink href="/contact/" className="hover:text-[var(--link)]">Class enquiries</SiteLink></li>
        </ul>
      </nav>
    </div>
    <div className="wrap mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-on-band-muted/40 pt-6 text-sm text-on-band-muted">
      <p>Places are held only once we confirm them by email.</p>
      <span title="Made with love by jamstacks.net">with <span role="img" aria-label="love">❤️</span> <a className="no-underline hover:text-[var(--link)] hover:underline" href="https://jamstacks.net">jamstacks.net</a></span>
    </div>
  </footer>;
}
