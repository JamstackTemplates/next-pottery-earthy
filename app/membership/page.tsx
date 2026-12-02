import type { Metadata } from 'next';
import { KilnWeek, WareRack } from '../../components/collections';
import { HoursTable } from '../../components/hours';
import { OpenBadge } from '../../components/open-badge';
import { Decor, DecorLayer } from '../../components/decor';
import { SectionEdge } from '../../components/edges';
import { PageHead } from '../../components/page-head';
import { EnquiryBand, FiringLog, SectionTitle } from '../../components/sections';
import { TimeZoneNote } from '../../components/time-zone-note';
import { business } from '../../content/business';
import { labels } from '../../content/labels';
import { memberships } from '../../content/memberships';
import { assertCatalog } from '../../lib/catalog';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Open studio',
  description: 'Open-studio memberships for independent potters: shelf space, wheel time and a place in every firing.',
  alternates: { canonical: absoluteUrl('/membership/') },
};

export default function MembershipPage() {
  assertCatalog();
  return <>
    <PageHead title="Open studio" tool="loop">
      <p>Your own shelf, a wheel when you want it, and a place in every firing.</p>
    </PageHead>

    <section className="relative py-[clamp(3.5rem,8vw,6rem)]" aria-label="Memberships on the ware rack">
      <DecorLayer>
        <Decor kind="spatter" className="-left-6 top-[30%] w-44 text-[var(--accent)] opacity-20" />
        <Decor kind="spatter" className="-right-4 bottom-[12%] w-40 rotate-90 text-[var(--celadon)] opacity-25" />
      </DecorLayer>
      <div className="wrap relative"><WareRack memberships={memberships} /></div>
    </section>

    <section className="band-deep relative py-[clamp(3.5rem,8vw,6rem)]">
      <SectionEdge kind="coil" fill="deep" />
      <DecorLayer><Decor kind="rings" className="-left-48 -bottom-48 w-[28rem] text-ink opacity-[.06]" /></DecorLayer>
      <div className="wrap relative grid gap-12 md:grid-cols-2">
        <div>
          <SectionTitle eyebrow="The weekly rhythm">How the studio runs</SectionTitle>
          <p className="mt-5 text-lg text-muted">Two kilns run on a fixed week, so you always know when work goes in and comes out. Load your bisque by Sunday night and your glazed work by Wednesday night.</p>
          <KilnWeek marks={{ 1: 'BISQUE', 4: 'GLAZE' }} />
        </div>
        <div>
          <h3 className="text-[1.9rem]">Studio rules</h3>
          <ol className="mt-6 space-y-5">
            {[
              'Wedge reclaim before it dries, and leave the slop bucket for the next person.',
              'Wipe your wheel, splash pan and bench before you go. Sponge, not broom: clay dust stays down.',
              'Label every shelf and every pot with your tape before it goes near a kiln.',
              'Weekday mornings until 11:00 are quiet hours: no music, low voices.',
            ].map((rule, i) => <li key={i} className="grid grid-cols-[3rem_1fr] items-start gap-3">
              <span className="display text-[3rem] leading-[.8] text-[var(--accent)]" aria-hidden="true">{i + 1}</span>
              <span>{rule}</span>
            </li>)}
          </ol>
          <p className="board mt-8 px-5 py-4"><strong>New here?</strong> Membership starts with a six-week course or a 30-minute skills check: centre, throw a cylinder and show us you can clean up. It&rsquo;s friendly, not an exam.</p>
        </div>
      </div>
    </section>

    {business.hours.length ? <section className="relative py-[clamp(3.5rem,8vw,6rem)]">
      <SectionEdge kind="ridge" fill="bg" />
      <DecorLayer><Decor kind="seal" className="-left-24 top-10 w-80 text-[var(--accent)] opacity-[.1]" /></DecorLayer>
      <div className="wrap relative grid items-start gap-10 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
        <div>
          <SectionTitle eyebrow="When the doors are open">{labels.hoursHeading}</SectionTitle>
          <p className="mt-5 text-muted">Members can use any open hours their membership covers. Mondays the studio is closed while the kilns are loaded.</p>
          <div className="mt-6"><OpenBadge hours={business.hours} /></div>
        </div>
        <FiringLog columns={['DAY', 'HOURS']} className="md:-rotate-[.5deg]">
          <li className="pl-12 pr-2 sm:pl-14"><HoursTable hours={business.hours} className="[&_td]:border-[rgb(126_156_136/.6)] [&_th]:border-[rgb(126_156_136/.6)] [&_td]:py-[.42rem] [&_th]:py-[.42rem]" /><TimeZoneNote className="text-[#6b5648]" /></li>
        </FiringLog>
      </div>
    </section> : null}

    <EnquiryBand title="Want a shelf of your own?" action="Ask about membership">
      <p>Tell us how often you throw and which membership you&rsquo;re curious about. We&rsquo;ll reply with availability and a time for a skills check.</p>
    </EnquiryBand>
  </>;
}
