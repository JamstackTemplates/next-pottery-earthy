import { ChopSeal } from './art/studio';

/**
 * The studio name set live from site.config.json. If the name contains "&" or " and ", only that
 * joining word is set in italic terracotta; any other name renders plainly.
 */
export function Wordmark({ name, className = '', seal = true }: { name: string; className?: string; seal?: boolean }) {
  const match = name.match(/^(.+?)(\s+(?:&|and)\s+)(.+)$/i);
  return <span className={`inline-flex min-w-0 items-center gap-2.5 ${className}`}>
    {seal ? <ChopSeal className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" /> : null}
    <span className="display min-w-0 text-[clamp(1.05rem,3.6vw,1.45rem)] leading-[1.05] font-semibold [overflow-wrap:anywhere]">
      {match ? <>{match[1]}{' '}<em className="font-normal text-[var(--link)] italic">{match[2].trim()}</em>{' '}{match[3]}</> : name}
    </span>
  </span>;
}
