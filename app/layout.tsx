import type { Metadata } from 'next';
import site from '@/data/site.json';
import './globals.css';

export const metadata: Metadata = {
  title: `${site.name} | ${site.affiliation}`,
  description: site.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
