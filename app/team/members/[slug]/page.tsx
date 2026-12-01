import type { Metadata } from 'next';
import Link from 'next/link';
import { members, slugify, formatMonth } from '@/lib/content';
import PageHeader from '../../../components/PageHeader';
import LinkList from '../../../components/LinkList';

// A personal page is generated for every current member who has research interests listed.
const withProfile = () => members.filter((m) => m.interests && m.interests.length > 0);

export function generateStaticParams() {
  return withProfile().map((m) => ({ slug: slugify(m.name) }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = withProfile().find((x) => slugify(x.name) === slug);
  return { title: m ? m.name : 'Member' };
}

export default async function MemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = withProfile().find((x) => slugify(x.name) === slug)!;
  const photo = m.profilePhoto ?? m.photo;

  return (
    <>
      <PageHeader title={m.name} intro={m.start ? `Since ${formatMonth(m.start)}` : undefined} />
      <section className="section">
        <div className="container profile">
          <aside className="profile-side">
            {photo ? <img className="avatar xl photo" src={photo} alt={m.name} /> : <div className="avatar xl" aria-hidden="true" />}
            {m.degrees && (
              <ul className="plain">
                {m.degrees.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            )}
            {m.email && (
              <p className="small">
                <a href={`mailto:${m.email}`}>{m.email}</a>
              </p>
            )}
            <LinkList links={m.links} />
          </aside>
          <div className="profile-main">
            <h2>Research interests</h2>
            <ul className="entry-list">
              {m.interests!.map((t) => (
                <li key={t}>
                  <strong>{t}</strong>
                </li>
              ))}
            </ul>
            {m.awards && m.awards.length > 0 && (
              <>
                <h2>Awards</h2>
                <ul className="entry-list">
                  {m.awards.map((a) => (
                    <li key={a}>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p>
              <Link href="/team/members/">← All members</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
