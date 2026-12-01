import type { Metadata } from 'next';
import { site } from '@/lib/content';
import PageHeader from '../components/PageHeader';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <h2>{site.pi}</h2>
            <p className="muted">{site.affiliation}</p>
            <address>
              {site.contact.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <dl className="facts">
              <dt>Phone</dt>
              <dd>{site.contact.phone}</dd>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </dd>
            </dl>
          </div>
          <div className="join-card">
            <h2>Join us</h2>
            <p>{site.contact.joinUs}</p>
            <a className="btn btn-primary" href={`mailto:${site.contact.email}`}>
              Email Prof. Choe
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
