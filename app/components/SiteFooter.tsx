import Link from 'next/link';
import { site } from '@/lib/content';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          {site.logo && <img src={site.logo} alt="" className="footer-logo" />}
          <div>
            <strong>{site.name}</strong>
            <span className="footer-aff">{site.affiliation}</span>
          </div>
        </div>
        <ul className="footer-links">
          <li>
            <Link href="/contact/">Contact</Link>
          </li>
          <li>
            <a href={site.links.x}>X {site.xHandle}</a>
          </li>
          <li>
            <a href={site.links.polyview}>Polyview</a>
          </li>
        </ul>
        <span className="footer-copy">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
