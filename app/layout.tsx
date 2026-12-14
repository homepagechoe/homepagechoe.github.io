import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/content';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import RouteFade from './components/RouteFade';
import SiteChrome from './components/SiteChrome';
// Self-hosted fonts (bundled at build time, no external font server):
// Montserrat for headings, Source Sans 3 for body text, Pretendard for Korean.
import '@fontsource-variable/montserrat';
import '@fontsource-variable/source-sans-3';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './globals.css';

const siteTitle = `${site.name} | ${site.affiliation}`;
// Share preview and tab icons: sources and render script in scripts/brand/.
const shareImage = { url: '/images/brand/og-image.jpg', width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: siteTitle,
    template: `%s | ${site.name}`,
  },
  description: site.tagline,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/images/brand/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: siteTitle,
    description: site.tagline,
    locale: 'en_US',
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    site: site.xHandle,
    title: siteTitle,
    description: site.tagline,
    images: [shareImage],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* SiteChrome hides the banner, header and footer on standalone pages (/intern/). */}
        <SiteChrome>
          {site.banner && (
            <div className="top-bar">
              <span className="top-bar-tag">{site.banner.tag}</span>
              <span className="top-bar-text">{site.banner.text}</span>
              <span className="top-bar-short">{site.banner.short}</span>
              <Link href={site.banner.href}>{site.banner.linkText} →</Link>
            </div>
          )}
          <SiteHeader name={site.name} />
        </SiteChrome>
        <main id="top">{children}</main>
        <SiteChrome>
          <SiteFooter />
        </SiteChrome>
        <RouteFade />
      </body>
    </html>
  );
}
