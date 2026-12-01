import Link from 'next/link';
import { site, home, research, publications, awards, news, formatMonth } from '@/lib/content';
import Lattice from './components/Lattice';

export default function Home() {
  const featured = publications.filter((p) => p.featured).slice(0, 3);
  const latest = [
    ...awards.map((a) => ({ date: a.date, text: a.title, kind: 'Award' })),
    ...news.map((n) => ({ date: n.date, text: n.text, kind: 'News' })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <p className="eyebrow">{site.affiliation}</p>
            <h1>{site.tagline}</h1>
            <p className="lead">{home.intro}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/research/">
                Our research
              </Link>
              <Link className="btn btn-ghost" href="/publications/">
                Publications
              </Link>
            </div>
          </div>
          <figure className="hero-figure">
            {home.heroImage ? <img src={home.heroImage} alt="" /> : <Lattice />}
            <figcaption>Placeholder — a VESTA render of a group structure will go here.</figcaption>
          </figure>
        </div>
      </section>

      {home.highlight && (
        <section className="highlight">
          <div className="container">
            <a href={home.highlight.url} className="highlight-link">
              <span className="highlight-tag">Highlight</span>
              {home.highlight.title}
              <span aria-hidden="true"> →</span>
            </a>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Research</h2>
            <Link href="/research/">All research →</Link>
          </div>
          <div className="card-grid">
            {research.map((r) => (
              <Link key={r.id} href={`/research/#${r.id}`} className="card card-link">
                <div className="card-art" aria-hidden="true" />
                <h3>{r.title}</h3>
                <p>{r.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Selected publications</h2>
            <Link href="/publications/">All publications →</Link>
          </div>
          <div className="card-grid">
            {featured.length > 0
              ? featured.map((p) => (
                  <article key={p.doi ?? p.title} className="card">
                    <p className="meta">
                      {p.journal} · {p.year}
                    </p>
                    <h3>{p.doi ? <a href={`https://doi.org/${p.doi}`}>{p.title}</a> : p.title}</h3>
                    <p className="authors">{p.authors}</p>
                  </article>
                ))
              : [1, 2, 3].map((i) => (
                  <article key={i} className="card card-placeholder">
                    <p className="meta">Featured paper {i}</p>
                    <h3>To be selected by the group</h3>
                    <p>
                      Mark a paper with <code>&quot;featured&quot;: true</code> in <code>data/publications.json</code>.
                    </p>
                  </article>
                ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <div className="section-head">
              <h2 className="section-title">Latest</h2>
              <Link href="/news/">All news →</Link>
            </div>
            {latest.length > 0 ? (
              <ul className="timeline">
                {latest.map((n, i) => (
                  <li key={i}>
                    <span className="meta">
                      {formatMonth(n.date)} · {n.kind}
                    </span>
                    {n.text}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">News and awards will appear here once migrated.</p>
            )}
          </div>
          <div className="join-card">
            <h2 className="section-title">Join us</h2>
            <p>{site.contact.joinUs}</p>
            <Link className="btn btn-primary" href="/contact/">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
