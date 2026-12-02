import type { ReactNode } from 'react';
import { Tool, type ToolName } from './art/tools';
import { Decor, DecorLayer } from './decor';
import { SectionEdge } from './edges';

/**
 * Inner-page heading on a clay band: big Fraunces title, intro beside it, throwing rings and slip
 * spatter behind, one tool for the page, and glaze dripping off the bottom edge into the page.
 */
export function PageHead({ title, tool, children, id }: { title: string; tool: ToolName; children?: ReactNode; id?: string }) {
  return <header className="band-deep relative z-[6] mb-6">
    <DecorLayer>
      <div className="rings absolute inset-0 [--rings-x:100%] [--rings-y:100%]" />
      <Decor kind="spatter" className="left-[38%] top-4 w-40 -rotate-12 text-[var(--accent)] opacity-25" />
    </DecorLayer>
    <div className="wrap relative grid items-end gap-6 pt-[clamp(2.75rem,7vw,5.5rem)] pb-[clamp(2.25rem,4vw,3.75rem)] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto]">
      <h1 id={id} className="text-[clamp(2.75rem,7vw,4.6rem)] [overflow-wrap:anywhere]">{title}</h1>
      {children ? <div className="max-w-(--measure) text-[clamp(1.08rem,1.6vw,1.22rem)] text-muted md:pb-2">{children}</div> : null}
      <Tool name={tool} className="absolute right-3 top-4 h-24 w-16 rotate-12 opacity-90 sm:right-6 md:static md:h-36 md:w-24" />
    </div>
    <SectionEdge kind="drip" fill="deep" />
  </header>;
}
