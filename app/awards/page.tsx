import type { Metadata } from 'next';
import { awards, formatMonth } from '@/lib/content';
import PageHeader from '../components/PageHeader';
import Pending from '../components/Pending';

export const metadata: Metadata = { title: 'Awards & Honors' };

export default function AwardsPage() {
  return (
    <>
      <PageHeader title="Awards & Honors" intro={`${awards.length} awards and honors, newest first.`} />
      <section className="section">
        <div className="container">
          {awards.length === 0 ? (
            <Pending file="data/awards.json" what="Awards and honors" />
          ) : (
            <ul className="award-list">
              {awards.map((a, i) => (
                <li key={i}>
                  <div className="award-imgs">
                    {(a.images ?? []).map((src) => (
                      <img key={src} src={src} alt="" loading="lazy" />
                    ))}
                  </div>
                  <div>
                    <span className="date">{formatMonth(a.date)}</span>
                    <h3>{a.title}</h3>
                    <p className="award-who">{a.recipients.join(', ')}</p>
                    {a.organization && <p className="small muted">{a.organization}</p>}
                    {a.coverage && a.coverage.length > 0 && (
                      <details className="small">
                        <summary>Featured in {a.coverage.length} news outlets</summary>
                        <ul className="inline-list">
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
