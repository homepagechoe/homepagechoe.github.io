import Link from 'next/link';
import { Fragment, type CSSProperties } from 'react';
import {
  site,
  home,
  research,
  publications,
  publicationCovers,
  publicationByDoi,
  news,
  formatNewsDate,
  type Highlight,
} from '@/lib/content';
import HomeExperience from './components/home/HomeExperience';

const delay = (i: number) => ({ '--i': i }) as CSSProperties;

function HighlightCard({ h, i }: { h: Highlight; i: number }) {
  const body = (
    <>
      {h.image && <img src={h.image} alt={h.title} loading="lazy" />}
      <span className="h-card-text">
        <span className="h-tag">{h.tag}</span>
        <span className="h-card-title">{h.title}</span>
        {h.caption && <span className="h-card-caption">{h.caption}</span>}
      </span>
    </>
  );
  const cls = `h-highlight reveal${h.tag === 'Cover' ? ' is-cover' : ''}`;
  return h.url ? (
    <a href={h.url} className={cls} style={delay(i + 1)}>
      {body}
    </a>
  ) : (
    <div className={cls} style={delay(i + 1)}>
      {body}
    </div>
  );
}

export default function Home() {
  const featured = publications.filter((p) => p.featured).slice(0, 3);
  const latest = news.slice(0, 4);
  const words = site.tagline.split(' ');

  return (
    <HomeExperience>
      <section className="h-hero">
        <div className="container h-hero-inner">
          <p className="eyebrow h-in" style={delay(0)}>
            {site.affiliation}
          </p>
          <h1 className="h-title" aria-label={site.tagline}>
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="h-word" aria-hidden="true">
                  <span style={delay(i)}>{w}</span>
                </span>{' '}
              </Fragment>
            ))}
          </h1>
          <p className="h-sub h-in" style={delay(4)}>
            {home.ledBy}
          </p>
          <div className="hero-actions h-in" style={delay(5)}>
            <Link className="btn btn-light" href="/research/">
              Our research
            </Link>
            <Link className="btn btn-outline-light" href="/publications/">
              Publications
            </Link>
          </div>
        </div>
        <a className="h-scroll" href="#welcome">
          <span>Scroll to enter the framework</span>
          <i aria-hidden="true" />
        </a>
      </section>

      <div className="h-gap">
        <p className="h-gap-label reveal">Into the pores</p>
      </div>

      <section id="welcome" className="h-chapter" data-chapter="01" data-label="Welcome">
        <div className="container h-welcome">
          <div className="glass reveal">
            <p className="h-kicker">01 — Welcome</p>
            {home.intro.map((p, i) => (
              <p key={i} className={i === 0 ? 'h-lead' : undefined}>
                {p}
              </p>
            ))}
          </div>
          {home.highlights.map((h, i) => (
            <HighlightCard key={h.title} h={h} i={i} />
          ))}
        </div>
      </section>

      <div className="h-gap" />

      <section className="h-chapter" data-chapter="02" data-label="Research">
        <div className="container">
          <div className="h-head reveal">
            <p className="h-kicker">02 — Research</p>
            <h2>Research themes</h2>
            <Link href="/research/">All research →</Link>
          </div>
          <div className="h-cards">
            {research.themes.map((r, i) => (
              <Link key={r.id} href={`/research/#${r.id}`} className="glass h-theme reveal" style={delay(i)}>
                <span className="h-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{r.title}</h3>
                <p>{r.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="h-gap" />

      <section className="h-chapter" data-chapter="03" data-label="Publications">
        <div className="container">
          <div className="h-head reveal">
            <p className="h-kicker">03 — Publications</p>
            <h2>Selected papers</h2>
            <Link href="/publications/">All {publications.length} publications →</Link>
          </div>
          {featured.length > 0 ? (
            <div className="h-cards">
              {featured.map((p, i) => (
                <article key={p.doi ?? p.title} className="glass h-theme reveal" style={delay(i)}>
                  {p.image && <img className="card-img" src={p.image} alt="" loading="lazy" />}
                  <span className="h-num">{p.citation}</span>
                  <h3>{p.doi ? <a href={`https://doi.org/${p.doi}`}>{p.title}</a> : p.title}</h3>
                  <p>{p.authors}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="covers on-dark">
              {publicationCovers.slice(0, 6).map((c, i) => {
                const p = publicationByDoi(c.doi);
                return (
                  <a key={c.image} className="cover reveal" style={delay(i % 3)} href={c.doi ? `https://doi.org/${c.doi}` : c.url}>
                    <img src={c.image} alt={p ? `First page of “${p.title}”` : 'First page of a featured paper'} loading="lazy" />
                    {p && (
                      <span className="cover-caption">
                        <span className="cover-title">{p.title}</span>
                        <em>{p.citation}</em>
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <div className="h-gap" />

      <section className="h-chapter" data-chapter="04" data-label="Latest">
        <div className="container h-latest">
          <div className="glass reveal">
            <div className="h-head">
              <p className="h-kicker">04 — Latest</p>
              <Link href="/news/">All news →</Link>
            </div>
            <ul className="h-news">
              {latest.map((n, i) => (
                <li key={i}>
                  <span className="meta">
                    {formatNewsDate(n)}, {n.date.slice(0, 4)}
                  </span>
                  {n.url ? <a href={n.url}>{n.text}</a> : <span>{n.text}</span>}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass h-join reveal" style={delay(1)}>
            <h2>{site.contact.joinUsTitle}</h2>
            <p>{site.contact.joinUs[0]}</p>
            <Link className="btn btn-light" href="/contact/">
              Contact
            </Link>
          </div>
        </div>
      </section>

      <div className="h-gap short" />
    </HomeExperience>
  );
}
