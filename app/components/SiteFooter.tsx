import Link from 'next/link';
import { site } from '@/lib/content';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong>{site.name}</strong>
          <span className="footer-aff">{site.affiliation}</span>
        </div>
        <ul className="footer-links">
          <li>
            <Link href="/contact/">Contact</Link>
          </li>
          <li>
            <a href={site.links.x}>X (Twitter)</a>
          </li>
          <li>
            <a href={site.links.polyview}>Polyview</a>
          </li>
        </ul>
        <span className="footer-copy">
          © {new Date().getFullYear()} {site.name}
        </span>
      </div>
    </footer>
  );
}
