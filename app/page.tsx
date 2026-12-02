import type { Metadata } from 'next';
import { RackShelf } from '../components/art/studio';
import { Pot } from '../components/art/pots';
import { Hero } from '../components/hero';
import { EnquiryBand, FindUs, FiringLog, SectionTitle, TapeNote, TeacherPlaques, TileWall, WaysIn } from '../components/sections';
import { Decor, DecorLayer } from '../components/decor';
import { SectionEdge } from '../components/edges';
import { SiteLink } from '../components/site-link';
import { headline } from '../content/business';
import { coursesByStart } from '../content/courses';
import { lowestMonthlyPrice } from '../content/memberships';
import { teachers } from '../content/teachers';
import { workshops } from '../content/workshops';
import { assertCatalog } from '../lib/catalog';
import { duration, durationNumber, price } from '../lib/format';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = { alternates: { canonical: absoluteUrl('/') } };

export default function HomePage() {
  assertCatalog();
  const firstThrow = workshops.find(workshop => workshop.id === 'first-throw') ?? workshops[0];
  const fromPrice = lowestMonthlyPrice();
  return <>
    <Hero>
      <Hero.Text>
        <Hero.Heading>{headline}</Hero.Heading>
        <Hero.Introduction>Try the wheel in a single evening, stay for a six-week course, then keep a shelf of your own in the open studio.</Hero.Introduction>
        <Hero.Chip workshop={firstThrow}>Beginners start here</Hero.Chip>
        <Hero.Actions>
          <Hero.Primary href="/contact/">Enquire about a class</Hero.Primary>
          <Hero.Secondary href="/workshops/">See all workshops</Hero.Secondary>
        </Hero.Actions>
      </Hero.Text>
      <Hero.Art alt="A potter’s hands raising a wet clay cylinder on the wheel, with shelves of pots, a wall of glaze test tiles and a glowing kiln behind" />
    </Hero>

    <WaysIn eyebrow="Wet clay to glazed pot" title="Three ways in">
      <WaysIn.Step number="1" stage="wet" title="Try a workshop" href="/workshops/" link="See workshops">
        One evening or morning at the wheel. No experience needed; we trim, glaze and fire your best pieces for you.
      </WaysIn.Step>
      <WaysIn.Step number="2" stage="bisque" title="Take a course" href="/courses/" link="See this term's courses">
        Six weeks, one class a week, the same wheel and teacher, until centring stops being a fight.
      </WaysIn.Step>
      <WaysIn.Step number="3" stage="glazed" title="Keep a shelf" href="/membership/" link="See open-studio memberships">
        Come in on your own schedule, throw what you like and put your work in every firing.
      </WaysIn.Step>
    </WaysIn>

    <TileWall eyebrow="Starting soon" title="Next courses" hint="Swipe for more" courses={coursesByStart().slice(0, 4)}>
      <p>Each course has its own glaze on the test-tile wall. Pick a tile to see the day, the teacher and what you&rsquo;ll make.</p>
      <p className="mt-4"><SiteLink href="/courses/" className="text-link">All six-week courses</SiteLink></p>
    </TileWall>

    <section className="band-deep relative py-[clamp(3.5rem,8vw,6.5rem)]">
      <SectionEdge kind="torn" fill="deep" />
      <DecorLayer>
        <Decor kind="seal" className="-right-24 top-8 w-[26rem] text-[var(--accent)] opacity-[.13]" />
        <Decor kind="tools" className="bottom-24 -left-10 w-96 -rotate-6 text-ink opacity-[.06]" />
      </DecorLayer>
      <div className="wrap relative grid items-center gap-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]">
        <div className="md:order-2">
          <SectionTitle eyebrow="Beginners' workshop">Your first throw</SectionTitle>
          <div className="mt-6 flex items-end gap-4">
            <span className="display text-[clamp(6rem,14vw,10rem)] leading-[.8] text-transparent [-webkit-text-stroke:3px_var(--accent)]" aria-hidden="true">{durationNumber(firstThrow.durationMinutes)}</span>
            <span className="pb-2 text-xl font-bold">{duration(firstThrow.durationMinutes)}<br /><span className="display text-3xl">{price(firstThrow.price)}</span></span>
          </div>
          <p className="mt-6 max-w-md text-lg">{firstThrow.takeHome}</p>
          <p className="mt-6"><SiteLink href={`/workshops/#${firstThrow.id}`} className="text-link">Session times and details</SiteLink></p>
        </div>
        <FiringLog columns={['STEP', 'MIN']} className="md:order-1 md:-rotate-1">
          <FiringLog.Row mark="1" note="0:00">Wedge a few balls of clay</FiringLog.Row>
          <FiringLog.Row mark="2" note="0:20">Centre on the wheel, then centre again</FiringLog.Row>
          <FiringLog.Row mark="3" note="0:50">Open the ball and find the floor</FiringLog.Row>
          <FiringLog.Row mark="4" note="1:15">Pull the walls up into a cylinder</FiringLog.Row>
          <FiringLog.Row mark="5" note="2:10">Choose your keepers and a glaze</FiringLog.Row>
        </FiringLog>
      </div>
      <div className="wrap relative mt-14 flex items-end justify-center gap-3 sm:gap-8" aria-hidden="true">
        <Pot shape="cylinder" stage="leather" className="h-24 w-20 sm:h-32 sm:w-28" />
        <Pot shape="bowl" stage="leather" className="h-24 w-20 sm:h-32 sm:w-28" />
        <Pot shape="mug" stage="bisque" className="h-24 w-20 sm:h-32 sm:w-28" />
        <Pot shape="cylinder" stage="wet" className="hidden h-32 w-28 sm:block" />
        <Pot shape="bottle" stage="leather" className="hidden h-32 w-28 sm:block" />
      </div>
      <div className="wrap relative"><div className="plank" aria-hidden="true" /></div>
    </section>

    <section className="band-dark relative pt-[clamp(3.5rem,8vw,6.5rem)] pb-[clamp(4.5rem,9vw,7.5rem)]">
      <SectionEdge kind="ridge" fill="dark" />
      <SectionEdge kind="drip" fill="dark" />
      <DecorLayer>
        <Decor kind="rings" className="-right-10 -bottom-10 w-[30rem] text-[var(--on-band-muted)] opacity-[.12]" />
        <Decor kind="spatter" className="top-10 left-[46%] w-40 text-[var(--ember)] opacity-25" />
      </DecorLayer>
      <div className="wrap relative grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="relative rounded-md border-x-[14px] border-[#8b908e] px-3 pt-2 pb-3" aria-hidden="true">
          <RackShelf shelf="full" className="block h-auto w-full" />
          <RackShelf shelf="half" className="mt-6 block h-auto w-full" />
          <RackShelf shelf="double" className="mt-6 block h-auto w-full" />
        </div>
        <div>
          <SectionTitle eyebrow="For people who already throw">Open studio</SectionTitle>
          <p className="mt-5 max-w-md text-lg text-on-band-muted">A shelf with your name on the tape, a wheel when you want one, and a place in every bisque and glaze firing.</p>
          {fromPrice ? <p className="mt-6 text-xl">From <strong className="display text-4xl">{price(fromPrice)}</strong> a month</p> : null}
          <p className="mt-3 text-on-band-muted">Bisque firings on Mondays, glaze firings on Thursdays.</p>
          <SiteLink href="/membership/" className="button mt-8">Shelves and prices</SiteLink>
        </div>
      </div>
    </section>

    <section className="relative pt-[clamp(5rem,10vw,8rem)] pb-[clamp(3.5rem,8vw,6.5rem)]">
      <DecorLayer>
        <Decor kind="tools" className="-left-16 top-40 w-[28rem] rotate-6 text-ink opacity-[.06]" />
        <Decor kind="spatter" className="right-[6%] bottom-16 w-44 text-[var(--celadon)] opacity-30" />
      </DecorLayer>
      <div className="wrap relative">
        <SectionTitle eyebrow="Teachers" className="text-center">The people at the wheels</SectionTitle>
        <div className="mt-12"><TeacherPlaques teachers={teachers} /></div>
        <div className="mx-auto mt-16 grid max-w-4xl gap-8 sm:grid-cols-2">
          <TapeNote who="Amira, Full Shelf member" tilt={-2}>I came for one Friday and I&rsquo;ve had a shelf for two years.</TapeNote>
          <TapeNote who="Dev, Wheel Foundations" tilt={1.5}>Six weeks in, my mugs have handles that stay on.</TapeNote>
        </div>
      </div>
    </section>

    <FindUs eyebrow="Visit the studio" title="Find us" directions="Get directions">
      <FindUs.Note>A short walk from Railyard Park; look for the roller door with the kiln vent above it.</FindUs.Note>
    </FindUs>

    <EnquiryBand title="Not sure where to start? Tell us what you'd like to make." action="Start an enquiry" edge />

    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }} />
  </>;
}
