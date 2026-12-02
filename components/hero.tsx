import type { ReactNode } from 'react';
import { business } from '../content/business';
import type { Workshop } from '../content/workshops';
import { duration, price } from '../lib/format';
import { asset } from '../lib/paths';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

function HeroSection({ children }: ContentProps) {
  return <section className="hero relative overflow-hidden xl:min-h-[min(50rem,calc(100svh-4.75rem))]">
    <div className="relative grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] xl:min-h-[inherit] xl:grid-cols-1 xl:items-center">
      {children}
    </div>
  </section>;
}

/** Everything over the calm left side of the scene: heading, introduction, workshop chip and actions. */
function Text({ children }: ContentProps) {
  return <div className="relative z-10 px-5 pt-10 pb-8 sm:px-8 md:px-10 lg:py-16 lg:pr-4 xl:max-w-[min(40rem,44vw)] xl:py-20 xl:pr-0 xl:pl-[max(2.5rem,calc((100vw-76rem)/2))]">{children}</div>;
}

/** One plain string. The last word is set in italic terracotta, derived from the string. */
function Heading({ children }: { children: string }) {
  const text = children.trim();
  const cut = text.lastIndexOf(' ');
  const size = text.length > 34 ? 'text-[clamp(2.5rem,6.6vw,4.9rem)]' : 'text-[clamp(2.9rem,8.4vw,6.4rem)]';
  return <h1 className={`${size} leading-[.95] [overflow-wrap:anywhere]`}>
    {cut > 0 ? <>{text.slice(0, cut)}{' '}<em className="font-normal text-[var(--link)] italic">{text.slice(cut + 1)}</em></> : text}
  </h1>;
}

function Introduction({ children }: ContentProps) {
  return <p className="mt-6 max-w-[30rem] text-[clamp(1.1rem,1.7vw,1.3rem)] text-muted">{children}</p>;
}

/** Masking-tape chip naming the beginner workshop, with its length and price from content. */
function Chip({ workshop, children }: { workshop: Workshop; children?: ReactNode }) {
  return <SiteLink href={`/workshops/#${workshop.id}`} className="tape tape-chip mt-7 no-underline hover:no-underline">
    {children ? <span className="label-caps basis-full text-[#8a3920]">{children}</span> : null}
    <span>{workshop.name}</span><span aria-hidden="true">·</span><span>{duration(workshop.durationMinutes)}</span><span aria-hidden="true">·</span><span>{price(workshop.price)}</span>
  </SiteLink>;
}

function Actions({ children }: ContentProps) {
  return <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">{children}</div>;
}

function Primary({ children, href }: ContentProps & { href: string }) {
  return <SiteLink href={href} className="button w-full text-lg sm:w-auto">{children}</SiteLink>;
}

function Secondary({ children, href }: ContentProps & { href: string }) {
  return <SiteLink href={href} className="text-link">{children}</SiteLink>;
}

/**
 * "At the wheel": a painted studio scene with light and dark versions that follow the site theme.
 * From xl up it fills the hero behind the text; below that it sits under the text, cropped to the wheel.
 * The live studio name is a masking-tape label stuck to the bench (HTML, never part of the image).
 */
function Art({ alt }: { alt: string }) {
  return <div className="hero-art relative xl:absolute xl:inset-0">
    <img src={asset('/hero/hero-light.webp')} alt={alt} width={1376} height={768} fetchPriority="high" decoding="async"
      className="hero-img hero-img-light" />
    <img src={asset('/hero/hero-dark.webp')} alt={alt} width={1376} height={768} loading="lazy" decoding="async"
      className="hero-img hero-img-dark" />
    <span className="tape absolute right-[5%] bottom-[7%] z-[2] hidden max-w-[16rem] -rotate-[3deg] px-4 py-1.5 text-[.8rem] font-bold uppercase tracking-[.14em] text-[#2e2119] sm:block" title={business.name}>
      <span className="block truncate">{business.name}</span>
    </span>
  </div>;
}

export const Hero = Object.assign(HeroSection, { Text, Heading, Introduction, Chip, Actions, Primary, Secondary, Art });
