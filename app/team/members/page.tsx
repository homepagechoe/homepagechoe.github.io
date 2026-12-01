import type { Metadata } from 'next';
import Link from 'next/link';
import { currentGroups, alumniGroups, membersIn, formatMonth, groupPhotos, slugify, type Member } from '@/lib/content';
import PageHeader from '../../components/PageHeader';
import LinkList from '../../components/LinkList';

export const metadata: Metadata = { title: 'Members' };

function CurrentCard({ m }: { m: Member }) {
  const profile = m.interests ? `/team/members/${slugify(m.name)}/` : null;
  return (
    <article className="person">
      {m.photo ? <img className="avatar photo" src={m.photo} alt={m.name} loading="lazy" /> : <div className="avatar" aria-hidden="true" />}
      <div>
        <h3>{profile ? <Link href={profile}>{m.name}</Link> : m.name}</h3>
        {(m.start || m.program) && (
          <p className="meta">
            {m.start ? formatMonth(m.start) : ''}
            {m.start && m.program ? ' · ' : ''}
            {m.program}
          </p>
        )}
        {m.degrees?.map((d) => (
          <p key={d} className="small">
            {d}
          </p>
        ))}
        {m.email && (
          <p className="small">
            <a href={`mailto:${m.email}`}>{m.email}</a>
          </p>
        )}
        {m.awards && m.awards.length > 0 && (
          <details className="small">
            <summary>Awards ({m.awards.length})</summary>
            <ul>
              {m.awards.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </details>
        )}
        <LinkList links={m.links} />
      </div>
    </article>
  );
}

function AlumniRow({ m }: { m: Member }) {
  const when = m.year ?? m.period;
  return (
    <li className="alumni-row">
      <div className="alumni-name">
        <strong>{m.name}</strong>
        {when && <span className="meta"> {when}</span>}
        {m.note && <span className="muted small"> · {m.note}</span>}
      </div>
      {m.thesis && <p className="thesis">{m.thesis}</p>}
      {m.degrees && !m.thesis && <p className="small muted">{m.degrees.join(' · ')}</p>}
      {m.position && <p className="small">{m.position}</p>}
      <LinkList links={m.links} />
    </li>
  );
}

export default function MembersPage() {
  return (
    <>
      <PageHeader title="Members" />
      {groupPhotos.length > 0 && (
        <section className="photo-strip" aria-label="Group photos">
          {groupPhotos.map((g) => (
            <img key={g.image} src={g.image} alt="Choe Group members" loading="lazy" />
          ))}
        </section>
      )}
      <section className="section">
        <div className="container stack">
          {currentGroups.map((g) => {
            const list = membersIn(g.id);
            if (list.length === 0) return null;
            return (
              <div key={g.id}>
                <h2 className="group-title">
                  {g.label} <span className="count">{list.length}</span>
                </h2>
                <div className="people-grid">
                  {list.map((m) => (
                    <CurrentCard key={m.name} m={m} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container stack">
          <h2 className="section-title">Alumni</h2>
          {alumniGroups.map((g) => {
            const list = membersIn(g.id);
            if (list.length === 0) return null;
            return (
              <div key={g.id}>
                <h3 className="group-title">
                  {g.label} <span className="count">{list.length}</span>
                </h3>
                <ul className="alumni-list">
                  {list.map((m) => (
                    <AlumniRow key={`${g.id}-${m.name}`} m={m} />
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
