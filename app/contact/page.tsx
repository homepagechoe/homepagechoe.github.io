import type { Metadata } from 'next';
import { site } from '@/lib/content';
import PageHeader from '../components/PageHeader';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
  const c = site.contact;
  return (
    <>
      <PageHeader title="Contact" />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-card">
            {c.photo && <img className="round-photo" src={c.photo} alt="Prof. Wonyoung Choe" />}
            <div>
              <h2>{c.heading}</h2>
              <address>
                {c.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <dl className="facts">
                <dt>Tel</dt>
                <dd>{c.phone}</dd>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${c.email}`}>{c.email}</a>
                </dd>
              </dl>
            </div>
          </div>
          <div className="join-card" id="join-us">
            <h2>{c.joinUsTitle}</h2>
            {c.joinUs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <a className="btn btn-light" href={`mailto:${c.email}`}>
              Email Prof. Choe
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
