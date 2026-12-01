import type { Metadata } from 'next';
import Link from 'next/link';
import { news, formatNewsDate, type NewsItem } from '@/lib/content';
import PageHeader from '../components/PageHeader';
import Pending from '../components/Pending';

export const metadata: Metadata = { title: 'News' };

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
                      <li key={i}>
                        <span className="date">{formatNewsDate(n)}</span>
                        <span>{n.url ? <a href={n.url}>{n.text}</a> : n.text}</span>
                      </li>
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
