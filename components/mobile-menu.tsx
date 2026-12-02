'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';

/** Disclosure menu for small screens. Works as a plain <details> without JavaScript; closes on navigation. */
export function MobileMenu({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => { if (ref.current) ref.current.open = false; }, [pathname]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && ref.current?.open) { ref.current.open = false; ref.current.querySelector('summary')?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  return <details ref={ref} className="menu relative md:hidden">
    <summary className="button button-quiet min-h-11 px-3.5 py-1.5 text-sm">{label}</summary>
    <div className="tape absolute right-0 top-[calc(100%+.75rem)] z-50 w-[min(18rem,calc(100vw-2.5rem))] rotate-[-1deg] p-5 shadow-lg">{children}</div>
  </details>;
}
