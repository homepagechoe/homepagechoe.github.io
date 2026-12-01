import site from '@/data/site.json';
import research from '@/data/research.json';
import publications from '@/data/publications.json';
import members from '@/data/members.json';
import news from '@/data/news.json';
import Lattice from './Lattice';

type Publication = {
  doi: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  featured?: boolean;
};

const nav = [
  { href: '#research', label: 'Research' },
  { href: '#publications', label: 'Publications' },
  { href: '#people', label: 'People' },
  { href: '#news', label: 'News' },
  { href: '#contact', label: 'Contact' },
];

export default function Home() {
  const pubs = publications as Publication[];
  const featured = pubs.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <div className="draft-bar">Draft preview — content is being migrated from the current site.</div>

      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="wordmark">
            {site.name}
            <span className="wordmark-sub">UNIST</span>
          </a>
          <nav aria-label="Main">
            <ul className="nav-list">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-text">
              <p className="eyebrow">{site.affiliation}</p>
              <h1>{site.tagline}</h1>
              <p className="lead">{site.intro}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#research">Our research</a>
                <a className="btn btn-ghost" href="#publications">Publications</a>
              </div>
            </div>
            <figure className="hero-figure">
              <Lattice />
              <figcaption>Placeholder — a VESTA render of a group structure will go here.</figcaption>
            </figure>
          </div>
        </section>

        <section id="research" className="section">
          <div className="container">
            <h2 className="section-title">Research</h2>
            <div className="card-grid">
              {research.map((r) => (
                <article key={r.id} className="card">
                  <div className="card-art" aria-hidden="true" />
                  <h3>{r.title}</h3>
                  <p>{r.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="publications" className="section section-alt">
          <div className="container">
            <h2 className="section-title">Selected publications</h2>
            {featured.length > 0 ? (
              <div className="card-grid">
                {featured.map((p) => (
                  <article key={p.doi} className="card">
                    <p className="meta">
                      {p.journal} · {p.year}
                    </p>
                    <h3>
                      <a href={`https://doi.org/${p.doi}`}>{p.title}</a>
                    </h3>
                    <p className="authors">{p.authors}</p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="card-grid">
                {[1, 2, 3].map((i) => (
                  <article key={i} className="card card-placeholder">
                    <p className="meta">Featured paper {i}</p>
                    <h3>To be selected by the group</h3>
                    <p>The full publication list will be generated automatically from DOI data.</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="people" className="section">
          <div className="container">
            <h2 className="section-title">People</h2>
            <div className="pi">
              <div className="pi-photo" aria-hidden="true" />
              <div>
                <p className="meta">Principal investigator</p>
                <h3>{site.pi}</h3>
                <p>
                  <a href={site.links.scholar}>Google Scholar</a> · <a href={site.links.orcid}>ORCID</a>
                </p>
              </div>
            </div>
            <p className="muted">
              {members.length > 0
                ? `${members.length} members`
                : 'Member profiles will be migrated from the current site.'}
            </p>
          </div>
        </section>

        <section id="news" className="section section-alt">
          <div className="container">
            <h2 className="section-title">News</h2>
            <p className="muted">
              {news.length > 0 ? `${news.length} items` : 'News and awards will be migrated from the current site.'}
            </p>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container contact-grid">
            <div>
              <h2 className="section-title">Contact</h2>
              <address>
                {site.contact.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </div>
            <div className="contact-lines">
              <p>
                <span className="meta">Email</span>
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </p>
              <p>
                <span className="meta">Phone</span>
                {site.contact.phone}
              </p>
              <p>
                <span className="meta">Follow</span>
                <a href={site.links.x}>X (Twitter)</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {site.name}, {site.affiliation}
          </span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
