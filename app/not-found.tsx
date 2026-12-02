import type { Metadata } from 'next';
import { CrackedTile } from '../components/art/studio';
import { Decor, DecorLayer } from '../components/decor';
import { SiteLink } from '../components/site-link';

export const metadata: Metadata = { title: 'Page not found' };

const links = [
  { href: '/', label: 'Back to the studio' },
  { href: '/workshops/', label: 'Browse the workshops' },
  { href: '/courses/', label: 'See this term' },
  { href: '/contact/', label: 'Send an enquiry' },
];

export default function NotFound() {
  return <section className="band-deep relative">
    <DecorLayer>
      <div className="rings absolute inset-0 [--rings-x:20%] [--rings-y:80%]" />
      <Decor kind="spatter" className="right-[8%] top-8 w-52 rotate-12 text-[var(--accent)] opacity-25" />
      <Decor kind="tiles" className="-bottom-6 right-[4%] w-80 text-ink opacity-[.07]" />
    </DecorLayer>
    <div className="wrap relative grid items-center gap-10 py-[clamp(3.5rem,9vw,7rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <CrackedTile className="mx-auto aspect-[7/5] w-full max-w-lg" />
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-3 text-[clamp(2.8rem,7vw,5rem)]">This one cracked in the kiln.</h1>
        <p className="mt-5 max-w-md text-lg text-muted">The page you were after didn&rsquo;t survive the firing. Try one of these instead.</p>
        <ul className="mt-8 flex flex-wrap gap-4">
          {links.map((link, i) => <li key={link.href}>
            <SiteLink href={link.href} className="tape inline-block px-4 py-2 font-bold no-underline hover:no-underline" style={{ transform: `rotate(${i % 2 ? 1.2 : -1}deg)` }}>{link.label}</SiteLink>
          </li>)}
        </ul>
      </div>
    </div>
  </section>;
}
