import type { Metadata } from 'next';
import Link from 'next/link';
import { news, awards, formatMonth } from '@/lib/content';
import PageHeader from '../components/PageHeader';
import Pending from '../components/Pending';

export const metadata: Metadata = { title: 'News' };

// Awards live in data/awards.json and are merged in here, so the Wix site's
// duplicate entries (same award on both pages) only need to be written once.
export default function NewsPage() {
  const items = [
    ...news.map((n) => ({ date: n.date, text: n.text, url: n.url, kind: 'News' })),
    ...awards.map((a) => ({ date: a.date, text: `${a.title} — ${a.recipients.join(', ')}`, url: undefined, kind: 'Award' })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  const byYear = new Map<string, typeof items>();
  for (const it of items) {
    const y = it.date.slice(0, 4);
    byYear.set(y, [...(byYear.get(y) ?? []), it]);
  }

  return (
    <>
      <PageHeader title="News" intro="Group news, events and awards." />
      <section className="section">
        <div className="container">
          {items.length === 0 ? (
            <Pending file="data/news.json" what="The news timeline (2012–2026)" />
          ) : (
            [...byYear.entries()].map(([year, list]) => (
              <div key={year} className="year-block">
                <h2 className="year">{year}</h2>
                <ul className="timeline">
                  {list.map((n, i) => (
                    <li key={i}>
                      <span className="meta">
                        {formatMonth(n.date)} · {n.kind}
                      </span>
                      {n.url ? <a href={n.url}>{n.text}</a> : n.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
          <p className="muted small">
            See also <Link href="/awards/">Awards &amp; Honors</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
