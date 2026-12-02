import type { Metadata } from 'next';
import { Kiln } from '../../components/art/studio';
import { Icon } from '../../components/art/tools';
import { CopyEmail } from '../../components/copy-email';
import { GoogleMap } from '../../components/google-map';
import { HoursTable } from '../../components/hours';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { OpenBadge } from '../../components/open-badge';
import { Decor, DecorLayer } from '../../components/decor';
import { PageHead } from '../../components/page-head';
import { TimeZoneNote } from '../../components/time-zone-note';
import { business, formattedAddress } from '../../content/business';
import { telHref } from '../../lib/format';
import { mapDirectionsUrl } from '../../lib/maps';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Class enquiries',
  description: 'Send a class enquiry for a workshop, six-week course, open-studio membership, group session or gift.',
  alternates: { canonical: absoluteUrl('/contact/') },
};

const usefulToInclude = [
  'Which workshop, course or membership you’re asking about',
  'Preferred days or dates',
  'How many people, and anyone under 16',
  'Your experience with clay, even if it’s none',
  'Anything we should know about access or mobility',
  'If it’s a gift, who it’s for and when',
];

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  const address = formattedAddress();
  return <>
    <PageHead title="Send a class enquiry" tool="needle">
      <p>Tell us what you&rsquo;d like to make and when you&rsquo;re free. We&rsquo;ll reply with dates and availability. Your place is only held once we&rsquo;ve confirmed it by email.</p>
    </PageHead>

    <div className="relative">
    <DecorLayer>
      <Decor kind="spatter" className="-left-8 top-[40%] w-48 text-[var(--accent)] opacity-20" />
      <Decor kind="tiles" className="-right-12 bottom-10 w-80 -rotate-3 text-ink opacity-[.06]" />
    </DecorLayer>
    <div className="wrap relative grid gap-12 py-[clamp(3rem,7vw,5rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]">
      <div className="min-w-0">
        <section aria-labelledby="include-heading" className="tape -rotate-[.6deg] px-6 py-6">
          <h2 id="include-heading" className="text-[1.7rem]">Useful to include in your message</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {usefulToInclude.map(tip => <li key={tip} className="flex gap-2"><span aria-hidden="true" className="mt-1.5 h-3 w-3 shrink-0 rounded-sm border-2 border-[#2e2119]" />{tip}</li>)}
          </ul>
        </section>
        <section aria-label="Enquiry form" className="board mt-10 px-5 py-6 sm:px-8 sm:py-8">
          {hosted ? <JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={business.email} />
            : <div>
              <h2 className="text-[1.9rem]">Write to us directly</h2>
              <p className="mt-3 text-muted">The enquiry form isn&rsquo;t connected yet. Email us the details above and we&rsquo;ll reply with dates and availability.</p>
              <p className="mt-5"><a className="button" href={`mailto:${business.email}`}>Email the studio</a></p>
            </div>}
        </section>
        <section aria-labelledby="next-heading" className="mt-12">
          <h2 id="next-heading" className="text-[1.9rem]">What happens next</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {[
              ['We read every enquiry', 'A teacher replies within two working days, usually sooner.'],
              ['We suggest dates', 'You get the sessions or course runs with space, and what to bring.'],
              ['You confirm by email', 'Your place is held once we’ve both confirmed it in writing.'],
            ].map(([title, text], i) => <li key={title} className="relative pl-14 sm:pl-0 sm:pt-16">
              <span aria-hidden="true" className="display absolute left-0 top-0 text-[3.4rem] leading-none text-[var(--accent)]">{i + 1}</span>
              <h3 className="text-[1.25rem]">{title}</h3>
              <p className="mt-1 text-muted">{text}</p>
            </li>)}
          </ol>
        </section>
      </div>

      <aside aria-label="Studio details" className="min-w-0">
        <div className="relative mx-auto max-w-[17rem]">
          <Kiln className="w-full" />
          <span className="absolute left-[26%] top-[54.2%] flex h-[5.8%] w-[47.5%] items-center justify-center overflow-hidden px-1 text-[.62rem] font-bold uppercase tracking-[.1em] text-[#2e2119]" title={business.name} aria-hidden="true">
            <span className="truncate">{business.name}</span>
          </span>
        </div>
        <ul className="mt-8 space-y-4 text-[1.05rem]">
          <li className="flex flex-wrap items-center gap-x-3 gap-y-2"><Icon name="mail" />
            <a className="text-link [overflow-wrap:anywhere]" href={`mailto:${business.email}`}>{business.email}</a>
            <span className="flex w-full flex-wrap items-center gap-3 pl-8"><CopyEmail email={business.email} /></span>
          </li>
          {business.phone ? <li className="flex items-center gap-3"><Icon name="phone" /><a className="text-link" href={telHref(business.phone)}>{business.phone}</a></li> : null}
          {address ? <li className="flex items-start gap-3"><Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0" /><span>{address}<br /><a className="text-link" href={mapDirectionsUrl(business.address)}>Directions</a></span></li> : null}
        </ul>
        {address ? <p className="mt-5 border-l-4 border-[var(--accent)] pl-4 text-muted">Two minutes on foot from Railyard Park, with step-free entry through the roller door.</p> : null}
        {business.hours.length ? <div className="mt-8">
          <OpenBadge hours={business.hours} />
          <HoursTable hours={business.hours} className="mt-4" />
          <TimeZoneNote />
        </div> : null}
      </aside>
    </div>
    </div>

    {address ? <section aria-label="Map" className="wrap pb-[clamp(4rem,8vw,6rem)]">
      <div className="relative mx-auto max-w-5xl rounded-[1.2rem] border-2 border-[var(--art-ink)] bg-[#e9d2b4] p-3 pt-12 shadow-[6px_6px_0_var(--line)] sm:p-5 sm:pt-14">
        <span aria-hidden="true" className="absolute left-1/2 top-4 h-6 w-6 -translate-x-1/2 rounded-full border-2 border-[#2e2119] bg-[var(--bg)]" />
        <GoogleMap address={business.address} title="Map showing the studio's address" className="overflow-hidden rounded-md border-2 border-[#2e2119]" />
      </div>
    </section> : null}
  </>;
}
