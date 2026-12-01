import type { Metadata } from 'next';
import {
  publications,
  publicationCovers,
  publicationByDoi,
  groupByYear,
  type Publication,
  type PublicationType,
} from '@/lib/content';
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

function PubItem({ p }: { p: Publication }) {
  const href = p.doi ? `https://doi.org/${p.doi}` : p.url;
  return (
    <li className={p.image ? 'has-img' : undefined}>
      {p.image && (
        <a className="pub-img" href={href ?? p.image}>
          <img src={p.image} alt="" loading="lazy" />
        </a>
      )}
      <div className="pub-body">
      {typeLabel[p.type] && <span className="tag">{typeLabel[p.type]}</span>}
      <p className="pub-title">{href ? <a href={href}>{p.title}</a> : p.title}</p>
      <p className="small">{p.authors}</p>
      {p.citation && (
        <p className="small muted">
          <em>{p.citation}</em>
          {p.doi && <span className="doi"> · DOI {p.doi}</span>}
        </p>
      )}
      {p.note && (
        <p className="small note">{p.noteUrl ? <a href={p.noteUrl}>{p.note}</a> : p.note}</p>
      )}
      {p.badges && p.badges.length > 0 && (
        <div className="badges">
          {p.badges.map((b) =>
            b.url ? (
              <a key={b.image} href={b.url}>
                <img src={b.image} alt="" loading="lazy" />
              </a>
            ) : (
              <img key={b.image} src={b.image} alt="" loading="lazy" />
            ),
          )}
        </div>
      )}
      {p.coverage && p.coverage.length > 0 && (
        <details className="small">
          <summary>Featured in {p.coverage.length} news outlets</summary>
          <ul className="inline-list">
            {p.coverage.map((c) => (
              <li key={c.url}>
                <a href={c.url}>{c.outlet}</a>
              </li>
            ))}
          </ul>
        </details>
      )}
      </div>
    </li>
  );
}

export default function PublicationsPage() {
  const byYear = groupByYear(publications);
  const withDoi = publications.filter((p) => p.doi).length;

  return (
    <>
      <PageHeader
        title="Publications"
        intro={`${publications.length} publications, newest first. ${withDoi} are linked by DOI.`}
      />
      <section className="section">
        <div className="container">
          {byYear.length === 0 ? (
            <Pending file="data/publications.json" what="The publication list" />
          ) : (
            <>
              {publicationCovers.length > 0 && (
                <section className="covers" aria-label="Featured papers">
                  {publicationCovers.slice(0, 6).map((c) => {
                    const p = publicationByDoi(c.doi);
                    const href = c.doi ? `https://doi.org/${c.doi}` : c.url;
                    return (
                      <a key={c.image} className="cover" href={href}>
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
                </section>
              )}
              <nav className="year-jump" aria-label="Jump to year">
                {byYear.map(([year]) => (
                  <a key={year} href={`#y${year}`}>
                    {year}
                  </a>
                ))}
              </nav>
              {byYear.map(([year, list]) => (
                <div key={year} id={`y${year}`} className="year-block">
                  <h2 className="year">
                    {year} <span className="count">{list.length}</span>
                  </h2>
                  <ol className="pub-list">
                    {list.map((p) => (
                      <PubItem key={p.doi ?? p.title} p={p} />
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
