import type { Metadata } from 'next';
import { site } from '@/lib/content';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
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
      </body>
    </html>
  );
}
