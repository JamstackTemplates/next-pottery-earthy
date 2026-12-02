import type { Metadata } from 'next';
import { Cylinder } from '../../components/art/sketch';
import { IncludedRoll } from '../../components/collections';
import { CourseBoard } from '../../components/course-board';
import { Decor, DecorLayer } from '../../components/decor';
import { SectionEdge } from '../../components/edges';
import { PageHead } from '../../components/page-head';
import { EnquiryBand, FiringLog, SectionTitle, TeacherPlaques } from '../../components/sections';
import { coursesByStart } from '../../content/courses';
import { glazeById } from '../../content/glazes';
import { teacherById, teachers } from '../../content/teachers';
import { assertCatalog } from '../../lib/catalog';
import { absoluteUrl } from '../../lib/paths';
import { courseStructuredData, jsonLd } from '../../lib/structured-data';

export const metadata: Metadata = {
  title: 'Six-week courses',
  description: 'Six-week pottery courses on the wheel, hand-building and glaze, for beginners and improvers.',
  alternates: { canonical: absoluteUrl('/courses/') },
};

export default function CoursesPage() {
  assertCatalog();
  const runs = coursesByStart();
  const rows = runs.map(course => {
    const { hex, breakHex, finish } = glazeById(course.glazeId);
    return { ...course, glaze: { hex, breakHex, finish }, teacherName: teacherById(course.teacherId).name };
  });
  return <>
    <PageHead title="Six-week courses" tool="calipers">
      <p>One evening or morning a week, the same wheel, the same teacher, and six weeks to get properly good.</p>
    </PageHead>

    <section className="relative py-[clamp(3rem,7vw,5rem)]" aria-label="This term's courses">
      <DecorLayer>
        <Decor kind="spatter" className="-right-6 top-[30%] w-44 text-[var(--accent)] opacity-20" />
        <Decor kind="rings" className="-left-40 bottom-0 w-96 text-[var(--line)] opacity-60" />
      </DecorLayer>
      <div className="wrap relative"><CourseBoard rows={rows} /></div>
    </section>

    <section className="band-deep relative py-[clamp(3.5rem,8vw,6rem)]">
      <SectionEdge kind="torn" fill="deep" />
      <DecorLayer><Decor kind="seal" className="-right-20 -bottom-20 w-96 text-[var(--accent)] opacity-[.12]" /></DecorLayer>
      <div className="wrap relative grid items-center gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]">
        <FiringLog columns={['WEEK']} className="md:rotate-[.6deg]">
          <FiringLog.Row mark="1">Wedging and centring</FiringLog.Row>
          <FiringLog.Row mark="2">Cylinders</FiringLog.Row>
          <FiringLog.Row mark="3">Bowls</FiringLog.Row>
          <FiringLog.Row mark="4">Trimming and feet</FiringLog.Row>
          <FiringLog.Row mark="5">Mugs and handles</FiringLog.Row>
          <FiringLog.Row mark="6">Glazing day</FiringLog.Row>
        </FiringLog>
        <div>
          <SectionTitle eyebrow="Wheel Foundations, week by week">Six weeks on the wheel</SectionTitle>
          <p className="mt-5 text-lg text-muted">Every class starts with a demonstration, then you throw with a teacher moving between wheels. By week six you&rsquo;re glazing a set you made yourself.</p>
          <Cylinder className="mt-8 h-auto w-full max-w-xs" />
        </div>
      </div>
    </section>

    <section className="relative py-[clamp(3.5rem,8vw,6rem)]">
      <SectionEdge kind="ridge" fill="bg" />
      <DecorLayer><Decor kind="spatter" className="left-[40%] top-6 w-40 text-[var(--celadon)] opacity-25" /></DecorLayer>
      <div className="wrap relative">
        <SectionTitle eyebrow="No extras to buy">What&rsquo;s included</SectionTitle>
        <IncludedRoll items={[
          { tool: 'clay-bag', label: '12.5 kg of stoneware clay' },
          { tool: 'glaze-brush', label: 'All six house glazes' },
          { tool: 'cone', label: 'Bisque and glaze firings' },
          { tool: 'rib', label: 'Tools on loan every class' },
          { tool: 'key', label: 'Open studio in weeks 3 to 6' },
        ]} />
      </div>
    </section>

    <section className="band-deep relative py-[clamp(3.5rem,8vw,6rem)]">
      <SectionEdge kind="coil" fill="deep" />
      <DecorLayer><Decor kind="tools" className="-left-16 bottom-6 w-[28rem] rotate-3 text-ink opacity-[.06]" /></DecorLayer>
      <div className="wrap relative">
        <SectionTitle eyebrow="Teachers" className="text-center">Who&rsquo;s teaching</SectionTitle>
        <div className="mt-12"><TeacherPlaques teachers={teachers} courses={runs} /></div>
      </div>
    </section>

    <EnquiryBand title="Found your day? Ask us to hold a place." action="Enquire about a course" edge>
      <p>Tell us which course and day. We&rsquo;ll confirm availability by email before anything is held.</p>
    </EnquiryBand>

    {courseStructuredData().map(course => <script key={course.name} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(course) }} />)}
  </>;
}
