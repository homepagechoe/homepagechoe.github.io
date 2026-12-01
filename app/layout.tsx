import type { Metadata } from 'next';
import { site } from '@/lib/content';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import RouteFade from './components/RouteFade';
// Self-hosted fonts (bundled at build time, no external font server):
// Montserrat for headings, Source Sans 3 for body text, Pretendard for Korean.
import '@fontsource-variable/montserrat';
import '@fontsource-variable/source-sans-3';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.affiliation}`,
    template: `%s | ${site.name}`,
  },
  description: site.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="draft-bar">Draft preview — content is being migrated from the current site.</div>
        <SiteHeader name={site.name} />
        <main id="top">{children}</main>
        <SiteFooter />
        <RouteFade />
      </body>
    </html>
  );
}
