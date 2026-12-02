import type { Metadata } from 'next';
import { StagePot } from '../../components/art/pots';
import { Kiln } from '../../components/art/studio';
import { Faq, FaqItem, KilnTimeline, WareBoard } from '../../components/collections';
import { Decor, DecorLayer } from '../../components/decor';
import { SectionEdge } from '../../components/edges';
import { PageHead } from '../../components/page-head';
import { EnquiryBand, SectionTitle } from '../../components/sections';
import { SiteLink } from '../../components/site-link';
import { workshops } from '../../content/workshops';
import { assertCatalog } from '../../lib/catalog';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Workshops',
  description: 'One-off pottery workshops for beginners, pairs and families: wheel throwing, hand-building and seasonal raku.',
  alternates: { canonical: absoluteUrl('/workshops/') },
};

export default function WorkshopsPage() {
  assertCatalog();
  return <>
    <PageHead title="Workshops" tool="sponge">
      <p>One session, no experience needed, your pots fired and glazed for you.</p>
    </PageHead>

    <section className="relative py-[clamp(3.5rem,8vw,6rem)]" aria-label="Workshops on the ware board">
      <DecorLayer>
        <Decor kind="spatter" className="-left-8 top-[18%] w-48 text-[var(--accent)] opacity-20" />
        <Decor kind="pots" className="-right-24 top-[45%] w-[30rem] text-ink opacity-[.06]" />
        <Decor kind="spatter" className="right-[4%] bottom-[8%] w-40 rotate-45 text-[var(--celadon)] opacity-25" />
      </DecorLayer>
      <div className="wrap relative"><WareBoard workshops={workshops} /></div>
    </section>

    <section className="band-deep relative py-[clamp(3.5rem,8vw,6rem)]">
      <SectionEdge kind="coil" fill="deep" />
      <DecorLayer><Decor kind="tools" className="-right-10 -top-4 w-[26rem] -rotate-6 text-ink opacity-[.06]" /></DecorLayer>
      <div className="wrap relative">
        <SectionTitle eyebrow="About three weeks, start to finish">What happens to your pots</SectionTitle>
        <KilnTimeline>
          <KilnTimeline.Step when="Day 1" title="Thrown" art={<StagePot stage="wet" className="h-28 w-28" />}>
            You make the pots and pick your keepers. Everything else goes back into the reclaim bucket.
          </KilnTimeline.Step>
          <KilnTimeline.Step when="Week 1" title="Trimmed" art={<StagePot stage="leather" className="h-28 w-28" />}>
            Once leather-hard, a teacher trims a neat foot and signs the base with your initials.
          </KilnTimeline.Step>
          <KilnTimeline.Step when="Week 2" title="Bisque fired" art={<Kiln className="h-28 w-24" />}>
            A slow first firing turns clay into bisque, then each piece is dipped in the glaze you chose.
          </KilnTimeline.Step>
          <KilnTimeline.Step when="Week 3" title="Ready to collect" art={<StagePot stage="glazed" className="h-28 w-28" />}>
            After the glaze firing we email you, and your pots wait on the pickup shelf for a month.
          </KilnTimeline.Step>
        </KilnTimeline>
      </div>
    </section>

    <section className="relative py-[clamp(3.5rem,8vw,6rem)]">
      <SectionEdge kind="ridge" fill="bg" />
      <DecorLayer><Decor kind="tiles" className="-right-10 top-10 w-80 rotate-6 text-ink opacity-[.07]" /></DecorLayer>
      <div className="wrap relative">
        <SectionTitle eyebrow="Practical bits">Before you come</SectionTitle>
        <Faq>
          <FaqItem question="What should I wear?">Clothes you don&rsquo;t mind getting slip on, closed shoes, and hair tied back. We lend aprons and towels.</FaqItem>
          <FaqItem question="Do I need short nails?">Short is easiest. Long nails dig into the clay as it spins, so trim them if you can, or expect to work a little more gently.</FaqItem>
          <FaqItem question="How old do you need to be?">Most workshops are for ages 16 and up. Family Clay welcomes potters from 12 with an adult, and Raku Saturday is 18 and up because of the open kiln.</FaqItem>
          <FaqItem question="Is the studio accessible?">Yes. There is step-free entry, wheels with adjustable stools, and a hand-building bench at seated height. Tell us what helps and we&rsquo;ll set up before you arrive.</FaqItem>
          <FaqItem question="Can I give a workshop as a gift?">Yes. Send an enquiry with who it&rsquo;s for and roughly when, and we&rsquo;ll reply with how gift places work.</FaqItem>
          <FaqItem question="What if I can't make my date?">Let us know at least 48 hours before and we&rsquo;ll offer another session where there&rsquo;s space.</FaqItem>
        </Faq>
        <p className="mt-10"><SiteLink href="/courses/" className="text-link">Ready for more? See the six-week courses</SiteLink></p>
      </div>
    </section>

    <EnquiryBand title="Pick a workshop and tell us when suits." action="Enquire about a workshop">
      <p>Places are held only once we&rsquo;ve replied by email with a date.</p>
    </EnquiryBand>
  </>;
}
