import type { Metadata } from 'next';
import { research } from '@/lib/content';
import PageHeader from '../components/PageHeader';

export const metadata: Metadata = { title: 'Research' };

export default function ResearchPage() {
  return (
    <>
      <PageHeader title="Research" intro="Physical AI for Transformative Materials Discovery" />
      {research.overviewImage && (
        <section className="section">
          <div className="container">
            <figure className="research-overview">
              <img src={research.overviewImage} alt="Overview of the Choe Group research" />
            </figure>
          </div>
        </section>
      )}
      <section className="section section-alt">
        <div className="container stack">
          {research.themes.map((r, i) => (
            <article key={r.id} id={r.id} className={`research-row${i % 2 ? ' flip' : ''}`}>
              <div className="research-art">
                {r.image ? <img src={r.image} alt="" /> : <div className="card-art tall" aria-hidden="true" />}
              </div>
              <div>
                <p className="meta">Theme {i + 1}</p>
                <h2>{r.title}</h2>
                <p>{r.summary}</p>
                <p className="muted small">
                  Detailed description, figures and key papers to be added in <code>data/research.json</code>.
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
