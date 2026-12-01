import type { Metadata } from 'next';
import Link from 'next/link';
import { news, formatNewsDate, type NewsItem } from '@/lib/content';
import PageHeader from '../components/PageHeader';
import Pending from '../components/Pending';

export const metadata: Metadata = { title: 'News' };

function Item({ n }: { n: NewsItem }) {
  return (
    <li className={n.image ? 'has-img' : undefined}>
      <span className="date">{formatNewsDate(n)}</span>
      <div className="news-body">
        <p className="news-text">{n.url && !n.linkText ? <a href={n.url}>{n.text}</a> : n.text}</p>
        {n.linkText && n.url && (
          <p className="small">
            <a href={n.url}>{n.linkText} ↗</a>
          </p>
        )}
        {n.linkText && !n.url && <p className="small muted">{n.linkText}</p>}
        {n.detail && (
          <blockquote className="detail">
            {n.detail.map((d, i) => (
              <p key={i}>{d}</p>
            ))}
          </blockquote>
        )}
      </div>
      {n.image && <img className="news-img" src={n.image} alt="" loading="lazy" />}
    </li>
  );
}

export default function NewsPage() {
  const byYear = new Map<string, NewsItem[]>();
  for (const it of news) {
    const y = it.date.slice(0, 4);
    byYear.set(y, [...(byYear.get(y) ?? []), it]);
  }
  const years = [...byYear.keys()];

  return (
    <>
      <PageHeader title="News" intro="Conferences, talks, new members, graduations and other group news." />
      <section className="section">
        <div className="container">
          {news.length === 0 ? (
            <Pending file="data/news.json" what="The news timeline" />
          ) : (
            <>
              <nav className="year-jump" aria-label="Jump to year">
                {years.map((y) => (
                  <a key={y} href={`#y${y}`}>
                    {y}
                  </a>
                ))}
              </nav>
              {years.map((year) => (
                <div key={year} id={`y${year}`} className="year-block">
                  <h2 className="year">{year}</h2>
                  <ul className="timeline dated">
                    {byYear.get(year)!.map((n, i) => (
                      <Item key={i} n={n} />
                    ))}
                  </ul>
                </div>
              ))}
            </>
          )}
          <p className="muted small">
            See also <Link href="/awards/">Awards &amp; Honors</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
