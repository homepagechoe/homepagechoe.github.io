import Link from 'next/link';
import { site, home, research, publications, news, formatNewsDate } from '@/lib/content';
import Lattice from './components/Lattice';

export default function Home() {
  const featured = publications.filter((p) => p.featured).slice(0, 3);
  const latest = news.slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <p className="eyebrow">{site.affiliation}</p>
            <h1>{site.tagline}</h1>
            <p className="hero-sub">{home.ledBy}</p>
            <div className="hero-actions">
              <Link className="btn btn-light" href="/research/">
                Our research
              </Link>
              <Link className="btn btn-outline-light" href="/publications/">
                Publications
              </Link>
            </div>
          </div>
          <figure className="hero-figure">
            {home.heroImage ? <img src={home.heroImage} alt="" /> : <Lattice />}
          </figure>
        </div>
      </section>

      <section className="section welcome">
        <div className="container welcome-grid">
          <div>
            <p className="eyebrow">{home.welcomeHeading}</p>
            {home.intro.map((p, i) => (
              <p key={i} className={i === 0 ? 'lead' : undefined}>
                {p}
              </p>
            ))}
          </div>
          {home.highlight && (
            <a href={home.highlight.url} className="highlight-card">
              {home.highlight.image && <img src={home.highlight.image} alt={home.highlight.title} />}
              <span className="highlight-tag">Highlight</span>
              <span className="highlight-title">{home.highlight.title}</span>
            </a>
          )}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Research</h2>
            <Link href="/research/">All research →</Link>
          </div>
          <div className="card-grid">
            {research.themes.map((r) => (
              <Link key={r.id} href={`/research/#${r.id}`} className="card card-link">
                <div className="card-art" aria-hidden="true" />
                <h3>{r.title}</h3>
                <p>{r.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Selected publications</h2>
            <Link href="/publications/">All publications →</Link>
          </div>
          <div className="card-grid">
            {featured.length > 0
              ? featured.map((p) => (
                  <article key={p.doi ?? p.title} className="card">
                    {p.image && <img className="card-img" src={p.image} alt="" loading="lazy" />}
                    <p className="meta">{p.citation}</p>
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

      <section className="section section-alt">
        <div className="container two-col">
          <div>
            <div className="section-head">
              <h2 className="section-title">Latest</h2>
              <Link href="/news/">All news →</Link>
            </div>
            <ul className="timeline">
              {latest.map((n, i) => (
                <li key={i}>
                  <span className="meta">
                    {formatNewsDate(n)}, {n.date.slice(0, 4)}
                  </span>
                  {n.url ? <a href={n.url}>{n.text}</a> : n.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="join-card">
            <h2>{site.contact.joinUsTitle}</h2>
            <p>{site.contact.joinUs[0]}</p>
            <Link className="btn btn-light" href="/contact/">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
