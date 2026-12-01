import type { Metadata } from 'next';
import { professor, formatMonth } from '@/lib/content';
import PageHeader from '../../components/PageHeader';
import LinkList from '../../components/LinkList';

export const metadata: Metadata = { title: professor.name };

export default function ProfessorPage() {
  return (
    <>
      <PageHeader title={professor.name} intro={professor.title} />
      <section className="section">
        <div className="container profile">
          <aside className="profile-side">
            {professor.photo ? (
              <img className="avatar xl" src={professor.photo} alt={professor.name} />
            ) : (
              <div className="avatar xl" aria-hidden="true" />
            )}
            <ul className="plain">
              {professor.affiliations.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <dl className="facts">
              <dt>Office</dt>
              <dd>{professor.office}</dd>
              <dt>Lab</dt>
              <dd>{professor.lab}</dd>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${professor.email}`}>{professor.email}</a>
              </dd>
            </dl>
            <LinkList links={professor.links} />
          </aside>

          <div className="profile-main">
            <h2>Professional appointments</h2>
            <ul className="entry-list">
              {professor.appointments.map((a, i) => (
                <li key={i}>
                  <strong>{a.position}</strong>
                  <span>{a.institution}</span>
                </li>
              ))}
            </ul>

            <h2>Education</h2>
            <ul className="entry-list">
              {professor.education.map((e, i) => (
                <li key={i}>
                  <strong>
                    {e.degree} ({e.field})
                  </strong>
                  <span>{e.institution}</span>
                </li>
              ))}
            </ul>

            <h2>Awards</h2>
            <ul className="entry-list dated">
              {professor.awards.map((a, i) => (
                <li key={i}>
                  <span className="date">{formatMonth(a.date)}</span>
                  <div>
                    <strong>{a.title}</strong>
                    <span>{a.organization}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
