import type { Metadata } from 'next';
import { publications, groupByYear, type PublicationType } from '@/lib/content';
import PageHeader from '../components/PageHeader';
import Pending from '../components/Pending';

export const metadata: Metadata = { title: 'Publications' };

const typeLabel: Record<PublicationType, string | null> = {
  article: null,
  review: 'Review',
  'book-chapter': 'Book chapter',
  preprint: 'Preprint',
  submitted: 'Submitted',
};

// On the Wix site, papers before 2017 sit in "Prior to UNIST" and an unlabeled block.
// Here every paper is listed under its own year.
export default function PublicationsPage() {
  const byYear = groupByYear(publications);

  return (
    <>
      <PageHeader title="Publications" intro="Newest first. Papers are listed by DOI and refreshed automatically." />
      <section className="section">
        <div className="container">
          {byYear.length === 0 ? (
            <Pending file="data/publications.json" what="The publication list (about 103 papers, 1988–2026)" />
          ) : (
            <>
              <nav className="year-jump" aria-label="Jump to year">
                {byYear.map(([year]) => (
                  <a key={year} href={`#y${year}`}>
                    {year}
                  </a>
                ))}
              </nav>
              {byYear.map(([year, list]) => (
                <div key={year} id={`y${year}`} className="year-block">
                  <h2 className="year">{year}</h2>
                  <ol className="pub-list">
                    {list.map((p) => (
                      <li key={p.doi ?? p.title}>
                        {typeLabel[p.type] && <span className="tag">{typeLabel[p.type]}</span>}
                        <p className="pub-title">
                          {p.doi ? <a href={`https://doi.org/${p.doi}`}>{p.title}</a> : p.title}
                        </p>
                        <p className="small">{p.authors}</p>
                        <p className="small muted">
                          <em>{p.journal}</em>
                          {p.volume ? ` ${p.volume}` : ''}
                          {p.pages ? `, ${p.pages}` : ''} ({p.year})
                        </p>
                        {p.coverage && p.coverage.length > 0 && (
                          <p className="small">
                            Featured in:{' '}
                            {p.coverage.map((c, i) => (
                              <span key={c.url}>
                                {i > 0 && ', '}
                                <a href={c.url}>{c.outlet}</a>
                              </span>
                            ))}
                          </p>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </>
          )}
        </div>
      </section>
    </>
  );
}
