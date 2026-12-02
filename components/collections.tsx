import type { ReactNode } from 'react';
import { glazeById } from '../content/glazes';
import { labels } from '../content/labels';
import type { Membership } from '../content/memberships';
import type { Workshop } from '../content/workshops';
import { duration, price, timeRange, WEEKDAYS } from '../lib/format';
import { Pot } from './art/pots';
import { RackShelf } from './art/studio';
import { TestTile } from './art/test-tile';
import { Icon, Tool, ToolRoll, type ToolName } from './art/tools';
import { SiteLink } from './site-link';

/* ---------- Workshops on the ware board ---------- */

/** Each workshop: a pot on its own length of plank with its test tile, facing a tape label. */
export function WareBoard({ workshops }: { workshops: Workshop[] }) {
  return <div className="space-y-[clamp(3.5rem,8vw,6rem)]">
    {workshops.map((workshop, index) => {
      const glaze = glazeById(workshop.glazeId);
      const flip = index % 2 === 1;
      const waitlist = workshop.availability === 'waitlist';
      const paused = workshop.availability === 'paused';
      return <article key={workshop.id} id={workshop.id} className="grid scroll-mt-8 items-center gap-8 md:grid-cols-2 md:gap-14">
        <div className={`rise relative ${flip ? 'md:order-2' : ''}`}>
          <div className="relative mx-auto flex max-w-md items-end justify-center gap-6 px-6">
            <Pot shape={workshop.pot} stage={index % 2 ? 'bisque' : 'leather'} className="relative z-10 -mb-1 h-52 w-48 sm:h-64 sm:w-56" />
            <div className="relative z-10 -mb-1 flex flex-col items-center self-start pt-2">
              <span className="nail relative z-10" aria-hidden="true" />
              <TestTile glaze={glaze} className="tile-swing -mt-[1.05rem] h-36 w-[4.5rem]" />
              <span className="label-caps mt-2 text-muted">{glaze.name}</span>
            </div>
          </div>
          <div className="plank mx-auto max-w-lg" aria-hidden="true" />
          <div className="mx-auto flex max-w-lg justify-between px-10" aria-hidden="true">
            <span className="h-8 w-4 border-2 border-t-0 border-[var(--art-ink)] bg-[#9e7447]" /><span className="h-8 w-4 border-2 border-t-0 border-[var(--art-ink)] bg-[#9e7447]" />
          </div>
        </div>
        <div className={`tape px-6 py-7 sm:px-9 ${flip ? 'md:order-1 md:rotate-[.8deg]' : 'md:-rotate-[.6deg]'}`}>
          <p className="label-caps text-[#8a3920]">{labels.workshopAvailability[workshop.availability]}{workshop.seasonal ? <> · {workshop.seasonal}</> : null}</p>
          <h2 className="mt-2 text-[clamp(2rem,4vw,2.9rem)]">{workshop.name}</h2>
          <p className="mt-3 text-[1.1rem]">{workshop.summary}</p>
          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-[.98rem]">
            <div className="flex items-center gap-2"><Icon name="clock" /><dt className="sr-only">Length</dt><dd>{duration(workshop.durationMinutes)}</dd></div>
            <div className="flex items-center gap-2"><dt className="sr-only">Price</dt><dd><strong className="display text-2xl">{price(workshop.price)}</strong> {workshop.priceUnit === 'pair' ? labels.perPair : labels.perPerson}</dd></div>
            <div className="flex items-center gap-2"><Icon name="people" /><dt className="sr-only">Places</dt><dd>{workshop.places} {workshop.priceUnit === 'pair' ? labels.pairs : labels.places}</dd></div>
            <div className="flex items-center gap-2"><Icon name="age" /><dt className="sr-only">Minimum age</dt><dd>{labels.minAge} {workshop.minAge}{labels.plus}{workshop.ageNote ? <> {workshop.ageNote}</> : null}</dd></div>
            <div className="col-span-2 flex items-start gap-2"><Icon name="calendar" className="mt-0.5 h-5 w-5 shrink-0" /><dt className="sr-only">When</dt>
              <dd><ul>{workshop.sessions.map((session, i) => <li key={i}>{WEEKDAYS[session.weekday]}s, {timeRange(session.start, session.end)}</li>)}</ul></dd></div>
            <div className="col-span-2 flex items-start gap-2"><Icon name="mug" className="mt-0.5 h-5 w-5 shrink-0" /><dt className="sr-only">{labels.takeHome}</dt><dd><strong>{labels.takeHome}:</strong> {workshop.takeHome}</dd></div>
          </dl>
          {workshop.note ? <p className="mt-4 border-l-4 border-[#a4462a] pl-3 text-[.95rem] font-semibold">{workshop.note}</p> : null}
          {!paused ? <SiteLink href="/contact/" className="button mt-6">{waitlist ? labels.waitlistEnquiry : labels.enquireWorkshop}</SiteLink> : null}
        </div>
      </article>;
    })}
  </div>;
}

/* ---------- Kiln timeline: what happens to your pots ---------- */

function TimelineSection({ children }: { children: ReactNode }) {
  return <ol className="relative mt-12 grid gap-10 pl-10 md:grid-cols-4 md:gap-6 md:pl-0">
    <span aria-hidden="true" className="absolute left-3 top-2 bottom-2 border-l-2 border-[var(--art-ink)] md:left-0 md:right-0 md:top-[7.25rem] md:bottom-auto md:border-l-0 md:border-t-2" />
    {children}
  </ol>;
}

function TimelineStep({ when, art, title, children }: { when: string; art: ReactNode; title: string; children: ReactNode }) {
  return <li className="rise relative">
    <div className="flex h-28 items-end">{art}</div>
    <span aria-hidden="true" className="absolute -left-[2.15rem] top-[6.9rem] h-4 w-4 rounded-full border-2 border-[var(--art-ink)] bg-[var(--accent)] md:left-6" />
    <p className="label-caps mt-6 text-[var(--link)]">{when}</p>
    <h3 className="mt-1 text-[1.6rem]">{title}</h3>
    <p className="mt-2 text-muted">{children}</p>
  </li>;
}

export const KilnTimeline = Object.assign(TimelineSection, { Step: TimelineStep });

/* ---------- FAQ as tool-roll pockets ---------- */

export function Faq({ children }: { children: ReactNode }) {
  return <div className="mt-10 grid gap-4 md:grid-cols-2">{children}</div>;
}
export function FaqItem({ question, children }: { question: string; children: ReactNode }) {
  return <details className="faq board self-start px-5 py-4 [background-color:var(--surface)]">
    <summary className="display text-[1.3rem] leading-snug">{question}</summary>
    <div className="mt-3 border-t border-dashed border-line pt-3 text-muted">{children}</div>
  </details>;
}

/* ---------- What's included: the tool roll ---------- */

export function IncludedRoll({ items }: { items: { tool: ToolName; label: string }[] }) {
  return <div className="mt-10 overflow-x-auto pb-2">
    <div className="min-w-[40rem]">
      <ToolRoll tools={items.map(item => item.tool)} className="block h-auto w-full" />
      <ul className="grid px-[3.3%]" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map(item => <li key={item.tool} className="px-2 pt-3 text-center font-semibold">{item.label}</li>)}
      </ul>
    </div>
  </div>;
}

/* ---------- Memberships on the steel ware rack ---------- */

export function WareRack({ memberships }: { memberships: Membership[] }) {
  return <div className="relative mx-auto max-w-5xl">
    <span aria-hidden="true" className="steel absolute left-0 top-0 bottom-0 hidden w-4 rounded-sm md:block" />
    <span aria-hidden="true" className="steel absolute right-0 top-0 bottom-0 hidden w-4 rounded-sm md:block" />
    <ul className="space-y-14 md:space-y-10 md:px-10">
      {memberships.map(tier => {
        const featured = tier.featured;
        return <li key={tier.id} id={tier.id} className="grid scroll-mt-8 items-end gap-5 md:items-center md:grid-cols-[minmax(0,.9fr)_minmax(0,1fr)] md:gap-10">
          <RackShelf shelf={tier.shelf} className="block h-auto w-full" />
          <div className={`tape px-6 py-6 ${featured ? '!bg-[#a4462a] !bg-none text-[#fff] [&_.muted]:text-[#fff]/85' : ''}`} style={{ transform: `rotate(${featured ? 1 : -.6}deg)` }}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-[clamp(1.8rem,3.4vw,2.4rem)]">{tier.name}</h2>
              <p><strong className="display text-[2rem]">{price(tier.price)}</strong> {tier.period === 'month' ? labels.perMonth : labels.perDay}</p>
            </div>
            <p className={`label-caps mt-1 ${featured ? 'text-[#fff]' : 'text-[#8a3920]'}`}>{labels.membershipAvailability[tier.availability]}</p>
            <ul className="mt-4 space-y-2 text-[.98rem]">
              <li className="flex gap-2"><Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0" />{tier.access}</li>
              <li className="flex gap-2"><Icon name="flame" className="mt-0.5 h-5 w-5 shrink-0" />{tier.firing}</li>
              <li className="flex gap-2"><Icon name="bag" className="mt-0.5 h-5 w-5 shrink-0" />{tier.clayIncluded ? <span>{tier.clayIncluded} {labels.clay}</span> : labels.noClay}</li>
              {tier.guestPasses ? <li className="flex gap-2"><Icon name="people" className="mt-0.5 h-5 w-5 shrink-0" />{tier.guestPasses === 1 ? labels.oneGuest : <span>{tier.guestPasses} {labels.guests}</span>}</li> : null}
            </ul>
            {tier.requirement ? <p className="muted mt-4 text-sm italic">{tier.requirement}</p> : null}
            <SiteLink href="/contact/" className={`button mt-5 ${featured ? '!bg-[#fbf5ec] !text-[#2e2119]' : ''}`}>{tier.availability === 'waitlist' ? labels.waitlistEnquiry : labels.askShelf}</SiteLink>
          </div>
        </li>;
      })}
    </ul>
  </div>;
}

/** A kiln week: seven day blocks with the firing days marked. */
export function KilnWeek({ marks }: { marks: Record<number, string> }) {
  const order = [1, 2, 3, 4, 5, 6, 0];
  return <ol className="mt-8 grid grid-cols-7 gap-1.5 sm:gap-2" aria-label="Firing week">
    {order.map(day => {
      const mark = marks[day];
      return <li key={day} className={`flex min-h-24 flex-col items-center justify-between rounded-md border-2 border-[var(--art-ink)] px-1 py-2 text-center ${mark ? 'bg-[var(--accent)] text-[#2e2119]' : 'bg-surface'}`}>
        <span className="label-caps">{WEEKDAYS[day].slice(0, 3)}</span>
        {mark ? <><Icon name="flame" className="h-6 w-6" /><span className="label-caps text-[.6rem] sm:text-[.7rem]">{mark}</span></> : <span className="h-6" />}
      </li>;
    })}
  </ol>;
}

export { Tool };
