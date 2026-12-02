import { DarkModeToggle } from 'jamstacks';
import { business } from '../content/business';
import { MobileMenu } from './mobile-menu';
import { SiteLink } from './site-link';
import { Wordmark } from './wordmark';

/** Main navigation. Edit the labels here; "Enquire" is the header button. */
export const nav = [
  { href: '/workshops/', label: 'Workshops' },
  { href: '/courses/', label: 'Courses' },
  { href: '/membership/', label: 'Open studio' },
] as const;
const enquire = { href: '/contact/', label: 'Enquire' };

export function SiteHeader() {
  return <header className="relative z-40 border-b-2 border-[var(--art-ink)] bg-bg/90">
    <div className="wrap flex min-h-[4.75rem] items-center justify-between gap-3 py-2">
      <SiteLink href="/" className="min-w-0 max-w-[62%] no-underline hover:no-underline sm:max-w-[45%]">
        <Wordmark name={business.name} />
      </SiteLink>
      <nav aria-label="Main" className="flex shrink-0 items-center gap-2 md:gap-6">
        <ul className="hidden items-center gap-6 md:flex">
          {nav.map(item => <li key={item.href}><SiteLink href={item.href} markCurrent="section" className="nav-link">{item.label}</SiteLink></li>)}
          <li><SiteLink href={enquire.href} className="button min-h-11 py-1.5">{enquire.label}</SiteLink></li>
        </ul>
        <DarkModeToggle />
        <MobileMenu label="Menu">
          <ul className="grid gap-1 text-lg">
            {nav.map(item => <li key={item.href}><SiteLink href={item.href} markCurrent="section" className="nav-link block py-2">{item.label}</SiteLink></li>)}
            <li className="pt-2"><SiteLink href={enquire.href} className="button w-full">{enquire.label}</SiteLink></li>
          </ul>
        </MobileMenu>
      </nav>
    </div>
  </header>;
}
