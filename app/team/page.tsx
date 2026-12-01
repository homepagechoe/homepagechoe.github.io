import type { Metadata } from 'next';
import Link from 'next/link';
import { professor, currentGroups, alumniGroups, membersIn, groupPhotos } from '@/lib/content';
import PageHeader from '../components/PageHeader';

export const metadata: Metadata = { title: 'Team' };

export default function TeamPage() {
  const current = currentGroups.map((g) => ({ ...g, count: membersIn(g.id).length }));
  const alumni = alumniGroups.map((g) => ({ ...g, count: membersIn(g.id).length }));

  return (
    <>
      <PageHeader title="Team" />
      {groupPhotos.length > 0 && (
        <section className="photo-strip" aria-label="Group photos">
          {groupPhotos.map((g) => (
            <img key={g.image} src={g.image} alt="Choe Group members" loading="lazy" />
          ))}
        </section>
      )}
      <section className="section">
        <div className="container card-grid two">
          <Link href="/team/professor/" className="card card-link">
            {professor.photo ? (
              <img className="avatar lg" src={professor.photo} alt={professor.name} />
            ) : (
              <div className="avatar lg" aria-hidden="true" />
            )}
            <p className="meta">{professor.title}</p>
            <h3>{professor.name}</h3>
            <p>{professor.affiliations[0]}</p>
          </Link>
          <Link href="/team/members/" className="card card-link">
            <p className="meta">Members</p>
            <h3>Current members and alumni</h3>
            <ul className="count-list">
              {current.map((g) => (
                <li key={g.id}>
                  <span>{g.label}</span>
                  <span>{g.count}</span>
                </li>
              ))}
              {alumni.map((g) => (
                <li key={g.id} className="muted">
                  <span>{g.label}</span>
                  <span>{g.count}</span>
                </li>
              ))}
            </ul>
          </Link>
        </div>
      </section>
    </>
  );
}
