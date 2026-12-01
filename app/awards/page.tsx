import type { Metadata } from 'next';
import { awards, formatMonth } from '@/lib/content';
import PageHeader from '../components/PageHeader';
import Pending from '../components/Pending';

export const metadata: Metadata = { title: 'Awards & Honors' };

export default function AwardsPage() {
  return (
    <>
      <PageHeader title="Awards & Honors" />
      <section className="section">
        <div className="container">
          {awards.length === 0 ? (
            <Pending file="data/awards.json" what="Awards and honors (about 39 entries, 2017–2026)" />
          ) : (
            <ul className="entry-list dated">
              {awards.map((a, i) => (
                <li key={i}>
                  <span className="date">{formatMonth(a.date)}</span>
                  <div>
                    <strong>{a.title}</strong>
                    <span>
                      {a.recipients.join(', ')}
                      {a.organization && ` · ${a.organization}`}
                    </span>
                    {a.coverage && a.coverage.length > 0 && (
                      <details className="small">
                        <summary>Press coverage ({a.coverage.length})</summary>
                        <ul>
                          {a.coverage.map((c) => (
                            <li key={c.url}>
                              <a href={c.url}>{c.outlet}</a>
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
