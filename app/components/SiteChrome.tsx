'use client';

import { usePathname } from 'next/navigation';

// Routes that stand alone: no banner, header or footer, and no links back into the site.
const STANDALONE = ['/intern'];

/** Renders its children on every page except the standalone routes. */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? '';
  const standalone = STANDALONE.some((route) => pathname === route || pathname.startsWith(`${route}/`));
  return standalone ? null : <>{children}</>;
}
