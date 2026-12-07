'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

// Mirrors the menu of the original Wix site (Home, Research, Team ▾, Publications,
// Awards & Honors, News, Gallery, Contact). "More ▾" moved to the footer.
const nav: NavItem[] = [
  { href: '/research/', label: 'Research' },
  { href: '/contact/', label: 'Contact' },
  {
    href: '/team/',
    label: 'Team',
    children: [
      { href: '/team/professor/', label: 'Wonyoung Choe' },
      { href: '/team/members/', label: 'Members' },
    ],
  },
  { href: '/publications/', label: 'Publications' },
  { href: '/awards/', label: 'Awards & Honors' },
  { href: '/news/', label: 'News' },
  { href: '/gallery/', label: 'Gallery' },
];

export default function SiteHeader({ name }: { name: string }) {
  const pathname = usePathname() || '/';
  const isActive = (href: string) => pathname === href || pathname.startsWith(href);

  return (
    <header className={pathname === '/' ? 'site-header on-dark' : 'site-header'}>
      <div className="container header-inner">
        <Link href="/" className="wordmark">
          {name}
          <span className="wordmark-sub">UNIST</span>
        </Link>
        <nav aria-label="Main">
          <ul className="nav-list">
            {nav.map((item) => (
              <li key={item.href} className={item.children ? 'has-sub' : undefined}>
                <Link href={item.href} className={isActive(item.href) ? 'active' : undefined}>
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="sub-nav">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className={pathname === c.href ? 'active' : undefined}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
