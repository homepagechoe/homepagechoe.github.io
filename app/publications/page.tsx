import type { Metadata } from 'next';
import {
  publications,
  submittedPublications,
  acceptedPublications,
  publishedPublications,
  publicationCovers,
  publicationByDoi,
  groupByYear,
  doiUrl,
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
  submitted: null, // shown under their own headings
  accepted: null,
};

// Journal name for papers without a figure, e.g. "J. Appl. Phys." from "J. Appl. Phys. 96, 3362–3365 (2004)"
// or "Inorganic Chemistry Highlights" from "In Inorganic Chemistry Highlights (Wiley-VCH, 2002)".
function journalOf(citation: string) {
  const text = citation.replace(/^in\s+/i, '');
  const cut = text.search(/\s\(|\s\d|,/);
  const name = (cut > 0 ? text.slice(0, cut) : text).replace(/[\s,;:]+$/, '');
  return name.length > 44 ? `${name.slice(0, 42).trim()}…` : name;
}

function PubItem({ p }: { p: Publication }) {
  const href = p.doi ? doiUrl(p.doi) : p.url;
  return (
    <li className="has-img">
      {p.image ? (
        <a className="pub-img" href={href ?? p.image}>
          <img src={p.image} alt="" loading="lazy" />
        </a>
      ) : (
        <span className="pub-img pub-tile" aria-hidden="true">
          <span className="pub-tile-journal">{journalOf(p.citation)}</span>
          <span className="pub-tile-year">{p.year}</span>
        </span>
      )}
      <div className="pub-body">
      {typeLabel[p.type] && <span className="tag">{typeLabel[p.type]}</span>}
      <p className="pub-title">{href ? <a href={href}>{p.title}</a> : p.title}</p>
      <p className="small">{p.authors}</p>
      {p.citation && (
        <p className="small muted">
          <em>{p.citation}</em>
          {p.preprint && (
            <>
              . {p.preprint.label}: <a href={p.preprint.url}>{p.preprint.id}</a>
            </>
          )}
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

function PubBlock({ id, title, list }: { id: string; title: string | number; list: Publication[] }) {
  return (
    <div id={id} className="year-block">
      <h2 className="year">
        {title} <span className="count">{list.length}</span>
      </h2>
      <ol className="pub-list">
        {list.map((p) => (
          <PubItem key={p.doi ?? p.title} p={p} />
        ))}
      </ol>
    </div>
  );
}

export default function PublicationsPage() {
  // Submitted, then accepted, then the published papers by year.
  const pending = [
    { id: 'submitted', title: 'Submitted', list: submittedPublications },
    { id: 'accepted', title: 'Accepted', list: acceptedPublications },
  ].filter((g) => g.list.length > 0);
  const byYear = groupByYear(publishedPublications);

  return (
    <>
      <PageHeader
        title="Publications"
        intro={`${publications.length} publications: ${submittedPublications.length} submitted, ${acceptedPublications.length} accepted and ${publishedPublications.length} published, newest first.`}
      />
      <section className="section">
        <div className="container">
          {publications.length === 0 ? (
            <Pending file="data/publications.json" what="The publication list" />
          ) : (
            <>
              {publicationCovers.length > 0 && (
                <section className="covers" aria-label="Featured papers">
                  {publicationCovers.slice(0, 6).map((c) => {
                    const p = publicationByDoi(c.doi);
                    const href = c.doi ? doiUrl(c.doi) : c.url;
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
              <p className="small muted pub-legend">
                <span>† Equal contribution</span>
                <span>* Corresponding author</span>
              </p>
              <nav className="year-jump" aria-label="Jump to year">
                {pending.map((g) => (
                  <a key={g.id} href={`#${g.id}`}>
                    {g.title}
                  </a>
                ))}
                {byYear.map(([year]) => (
                  <a key={year} href={`#y${year}`}>
                    {year}
                  </a>
                ))}
              </nav>
              {pending.map((g) => (
                <PubBlock key={g.id} {...g} />
              ))}
              {byYear.map(([year, list]) => (
                <PubBlock key={year} id={`y${year}`} title={year} list={list} />
              ))}
            </>
          )}
        </div>
      </section>
    </>
  );
}
