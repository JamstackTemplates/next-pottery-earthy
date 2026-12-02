import type { ReactNode } from 'react';
import { business, formattedAddress } from '../content/business';
import { glazeById } from '../content/glazes';
import { labels } from '../content/labels';
import type { Course } from '../content/courses';
import type { Teacher } from '../content/teachers';
import { shortDate, telHref, timeRange, WEEKDAYS_SHORT } from '../lib/format';
import { mapDirectionsUrl } from '../lib/maps';
import { StagePot, type ClayStage } from './art/pots';
import { CoffeeRing, Kiln, LogHeader, ThrowingRings } from './art/studio';
import { TestTile } from './art/test-tile';
import { TeacherPlaque, type ToolName } from './art/tools';
import { Decor, DecorLayer } from './decor';
import { SectionEdge } from './edges';
import { HoursTable } from './hours';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

/** Section heading with optional eyebrow. */
export function SectionTitle({ eyebrow, children, className = '' }: { eyebrow?: string; children: ReactNode; className?: string }) {
  return <div className={className}>
    {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
    <h2 className="text-[clamp(2.1rem,4.6vw,3.6rem)]">{children}</h2>
  </div>;
}

/* ---------- Three ways in: clay stages on a throwing line ---------- */

function WaysInSection({ title, eyebrow, children }: ContentProps & { title: string; eyebrow: string }) {
  return <section className="band-deep relative py-[clamp(3.5rem,8vw,6.5rem)]">
    <SectionEdge kind="coil" fill="deep" />
    <DecorLayer>
      <Decor kind="pots" className="-right-16 bottom-4 w-[34rem] text-ink opacity-[.08]" />
      <Decor kind="spatter" className="top-6 right-[8%] w-44 rotate-12 text-[var(--accent)] opacity-25" />
    </DecorLayer>
    <div className="wrap relative">
      <SectionTitle eyebrow={eyebrow}>{title}</SectionTitle>
      <ol className="relative mt-12 grid gap-12 pl-10 md:grid-cols-3 md:gap-8 md:pl-0">
        <span aria-hidden="true" className="absolute left-3 top-4 bottom-4 border-l-[3px] border-dashed border-[var(--accent)] md:left-[12%] md:right-[12%] md:top-24 md:bottom-auto md:border-l-0 md:border-t-[3px]" />
        {children}
      </ol>
    </div>
  </section>;
}

function Step({ number, stage, title, href, link, children }: ContentProps & { number: string; stage: ClayStage; title: string; href: string; link: string }) {
  return <li className="rise relative">
    <div className="relative h-44 md:mx-auto md:w-56">
      <span aria-hidden="true" className="display absolute -left-2 -top-6 text-[7.5rem] leading-none text-[var(--accent)] opacity-60 md:left-0">{number}</span>
      <StagePot stage={stage} className="relative mx-auto h-44 w-44" />
    </div>
    <h3 className="mt-4 text-[1.9rem] md:text-center">{title}</h3>
    <p className="mt-2 text-muted md:mx-auto md:max-w-[19rem] md:text-center">{children}</p>
    <p className="mt-3 md:text-center"><SiteLink href={href} className="text-link">{link}</SiteLink></p>
  </li>;
}

export const WaysIn = Object.assign(WaysInSection, { Step });

/* ---------- Tile wall: course runs hanging from a peg rail ---------- */

export function CourseAvailabilityLabel({ course }: { course: Course }) {
  if (course.availability === 'few-places') {
    return <>{course.placesLeft === 1 ? labels.onePlaceLeft : <>{course.placesLeft} {labels.courseAvailability['few-places']}</>}</>;
  }
  return <>{labels.courseAvailability[course.availability]}</>;
}

/** One hanging tile with its tape label underneath. */
export function CourseTile({ course, compact = false }: { course: Course; compact?: boolean }) {
  const full = course.availability === 'full';
  return <SiteLink href={`/courses/#${course.id}`} className="group block w-[11.5rem] shrink-0 snap-start no-underline hover:no-underline sm:w-auto">
    <div className="flex flex-col items-center">
      <span className="nail relative z-10 -mt-[.95rem]" aria-hidden="true" />
      <TestTile glaze={glazeById(course.glazeId)} muted={full} className={`tile-swing -mt-[1.05rem] ${compact ? 'h-32 w-16' : 'h-40 w-20'}`} />
    </div>
    <div className="tape mt-4 px-4 py-3 text-[.95rem]" style={{ transform: `rotate(${(course.id.length % 3) - 1}deg)` }}>
      <p className="display text-[1.3rem] leading-tight">{course.title}</p>
      <p className="mt-1">{WEEKDAYS_SHORT[course.weekday]} {timeRange(course.start, course.end)}</p>
      <p>{shortDate(course.startDate)}</p>
      <p className={`mt-1 label-caps ${full ? 'text-[#6b5648]' : 'text-[#8a3920]'}`}><CourseAvailabilityLabel course={course} /></p>
    </div>
  </SiteLink>;
}

function TileWallSection({ title, eyebrow, hint, courses, children }: ContentProps & { title: string; eyebrow: string; hint: string; courses: Course[] }) {
  return <section className="relative py-[clamp(3.5rem,8vw,6.5rem)]">
    <SectionEdge kind="ridge" fill="bg" />
    <DecorLayer>
      <Decor kind="tiles" className="-left-10 bottom-10 w-80 -rotate-6 text-ink opacity-[.07]" />
      <Decor kind="spatter" className="-right-6 top-10 w-40 text-[var(--celadon)] opacity-30" />
    </DecorLayer>
    <div className="wrap relative grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <div>
        <SectionTitle eyebrow={eyebrow}>{title}</SectionTitle>
        <div className="mt-5 text-muted">{children}</div>
      </div>
      <div className="min-w-0">
        <div className="peg-rail" aria-hidden="true" />
        <ul className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 pt-0 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 xl:grid-cols-4" tabIndex={0} aria-label={title}>
          {courses.map(course => <li key={course.id} className="flex justify-center pt-0"><CourseTile course={course} /></li>)}
        </ul>
        <p className="mt-2 text-sm text-muted sm:hidden" aria-hidden="true">{hint}</p>
      </div>
    </div>
  </section>;
}

export const TileWall = TileWallSection;

/* ---------- Firing log sheet ---------- */

function FiringLogSheet({ children, columns, className = '' }: ContentProps & { columns?: string[]; className?: string }) {
  return <div className={`log-sheet px-5 pt-5 pb-8 sm:px-8 ${className}`}>
    <CoffeeRing className="pointer-events-none absolute -right-4 -bottom-6 h-28 w-28" />
    <div className="pl-10 sm:pl-12"><LogHeader columns={columns} /></div>
    <ol className="mt-1">{children}</ol>
  </div>;
}

function LogRow({ mark, note, children }: ContentProps & { mark: string; note?: string }) {
  return <li className="grid min-h-[2.35rem] grid-cols-[2.6rem_minmax(0,1fr)_auto] items-center gap-3 leading-tight sm:grid-cols-[3.2rem_minmax(0,1fr)_auto]">
    <span className="display text-center text-xl text-[#a4462a]">{mark}</span>
    <span className="py-1.5 text-[1.08rem] italic">{children}</span>
    {note ? <span className="label-caps text-[#6b5648]">{note}</span> : <span />}
  </li>;
}

export const FiringLog = Object.assign(FiringLogSheet, { Row: LogRow });

/* ---------- Teachers on wedging-board plaques ---------- */

export function TeacherPlaques({ teachers, courses }: { teachers: Teacher[]; courses?: Course[] }) {
  return <ul className="grid gap-10 sm:grid-cols-3">
    {teachers.map(teacher => {
      const runs = courses?.filter(course => course.teacherId === teacher.id) ?? [];
      return <li key={teacher.id} className="rise text-center">
        <TeacherPlaque tool={teacher.tool as ToolName} className="mx-auto h-44 w-44" />
        <h3 className="mt-4 text-[1.7rem]">{teacher.name}</h3>
        <p className="label-caps mt-1 text-[var(--link)]">{teacher.role}</p>
        <p className="mx-auto mt-3 max-w-[18rem] text-muted">{teacher.focus}</p>
        {runs.length ? <ul className="mx-auto mt-4 max-w-[18rem] space-y-1 text-[.95rem]">
          {runs.map(run => <li key={run.id}><SiteLink href={`/courses/#${run.id}`} className="text-link">{run.title}</SiteLink> · {shortDate(run.startDate)}</li>)}
        </ul> : null}
      </li>;
    })}
  </ul>;
}

/** A torn masking-tape note pinned at an angle. */
export function TapeNote({ who, tilt = -2, children }: ContentProps & { who: string; tilt?: number }) {
  return <figure className="tape px-6 py-5" style={{ transform: `rotate(${tilt}deg)` }}>
    <blockquote className="display text-[1.45rem] leading-snug">{children}</blockquote>
    <figcaption className="mt-3 text-sm font-bold">{who}</figcaption>
  </figure>;
}

/* ---------- Find us: kiln art beside address, hours and badge ---------- */

function FindUsSection({ title, eyebrow, children, directions }: { children?: ReactNode; title: string; eyebrow: string; directions: string }) {
  const address = formattedAddress();
  if (!address && !business.hours.length) return null;
  return <section className="relative bg-surface py-[clamp(3.5rem,8vw,6rem)]">
    <SectionEdge kind="coil" fill="surface" />
    <DecorLayer>
      <Decor kind="spatter" className="bottom-6 left-[4%] w-48 -rotate-12 text-[var(--accent)] opacity-20" />
      <Decor kind="rings" className="-right-24 -top-24 w-96 text-[var(--line)] opacity-70" />
    </DecorLayer>
    <div className="wrap relative grid items-center gap-12 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
      <Kiln className="mx-auto w-full max-w-[19rem]" />
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow={eyebrow}>{title}</SectionTitle>
          {address ? <p className="mt-5 text-lg font-semibold">{address}</p> : null}
          {address && children ? <div className="mt-3 text-muted">{children}</div> : null}
          {address ? <p className="mt-4"><a className="text-link" href={mapDirectionsUrl(business.address)}>{directions}</a></p> : null}
          <ul className="mt-6 space-y-2">
            {business.phone ? <li><a href={telHref(business.phone)} className="text-link">{business.phone}</a></li> : null}
            <li><a href={`mailto:${business.email}`} className="text-link [overflow-wrap:anywhere]">{business.email}</a></li>
          </ul>
        </div>
        {business.hours.length ? <div>
          <OpenBadge hours={business.hours} />
          <HoursTable hours={business.hours} className="mt-5" />
        </div> : null}
      </div>
    </div>
  </section>;
}

function Note({ children }: ContentProps) {
  return <p>{children}</p>;
}

export const FindUs = Object.assign(FindUsSection, { Note });

/* ---------- Closing enquiry band ---------- */

/** `edge` draws throwing ridges along the top; use it when the section above has a different colour. */
export function EnquiryBand({ title, action, href = '/contact/', edge = false, children }: { title: string; action: string; href?: string; edge?: boolean; children?: ReactNode }) {
  return <section className="relative pt-4 pb-[clamp(4rem,9vw,7rem)]">
    {edge ? <SectionEdge kind="ridge" fill="bg" /> : null}
    <DecorLayer>
      <Decor kind="seal" className="-bottom-24 -left-20 w-80 text-[var(--accent)] opacity-[.12]" />
    </DecorLayer>
    <ThrowingRings />
    <div className="wrap relative mt-10 grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        <h2 className="max-w-[18ch] text-[clamp(2.2rem,5vw,4rem)]">{title}</h2>
        {children ? <div className="mt-4 max-w-(--measure) text-muted">{children}</div> : null}
      </div>
      <SiteLink href={href} className="button text-lg">{action}</SiteLink>
    </div>
  </section>;
}
