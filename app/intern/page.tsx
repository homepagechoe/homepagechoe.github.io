import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { intern, site } from '@/lib/content';
import InternMotion from './InternMotion';
import WorkIcon from './WorkIcon';
import './intern.css';

// Standalone recruiting page (Korean). The site banner, header and footer are hidden here
// by app/components/SiteChrome.tsx; the links out are the application form, the recruiting mail and the lab homepage.
export const metadata: Metadata = {
  title: intern.title,
  description: intern.description,
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: `${intern.title} | ${site.name}`,
    description: intern.description,
    locale: 'ko_KR',
    images: [{ url: '/images/brand/og-image.jpg', width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
  },
};

// Stagger for scroll reveals: the nth item of a group starts a little later.
const delay = (n: number, step = 80) => ({ '--d': `${n * step}ms` }) as CSSProperties;

// The exclamation mark of the headline, drawn as a micropipette: the body is the stroke,
// the drop is the dot. The plunger presses and a new drop falls into place (see intern.css).
function PipetteMark() {
  return (
    <svg className="intern-pipette" viewBox="0 0 40 140" aria-hidden="true">
      <g className="pip-plunger">
        <rect x="4" y="0" width="20" height="8" rx="3.5" />
        <rect x="10.5" y="7" width="7" height="8" />
      </g>
      <path
        fillRule="evenodd"
        d="M6 14H22Q28 14 28 20V54C28 63 20.8 65 20 73V75H8V73C7.2 65 0 63 0 54V20Q0 14 6 14ZM8 24H20V34H8Z"
      />
      <path d="M26 18H33Q40 18 40 25V33Q40 36.5 36.5 36.5Q33 36.5 33 33V27H26Z" />
      <path d="M8.5 79H19.5L16.3 98H11.7Z" />
      <path
        className="pip-drop"
        d="M14 109C9.5 116.5 1.5 121 1.5 127.5A12.5 12.5 0 0 0 26.5 127.5C26.5 121 18.5 116.5 14 109Z"
      />
    </svg>
  );
}

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      className="intern-arrow"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {down ? <path d="M12 5v14M6 13l6 6 6-6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
    </svg>
  );
}

export default function InternPage() {
  const { facts, equipment, work, details, apply, footer } = intern;
  const formUrl = intern.formUrl.trim();

  return (
    <div className="intern" lang="ko">
      <InternMotion />

      <header className="intern-hero">
        <div className="intern-col">
          <div className="intern-brand">
            <span className="intern-brand-name">{site.name}</span>
            <span className="intern-brand-tag" lang="en">
              {site.tagline}
            </span>
          </div>
          <div className="intern-hero-main">
            <div className="intern-headline-box">
              <h1 className="intern-headline" lang="en" aria-label="We are hiring!">
                <span className="intern-line intern-line-1" aria-hidden="true">
                  WE ARE
                </span>
                <span className="intern-line intern-line-2" aria-hidden="true">
                  <span>HIRING</span>
                  <PipetteMark />
                </span>
              </h1>
            </div>
            <div className="intern-hero-text">
              <p className="intern-title">{intern.title}</p>
              <p className="intern-subtitle">{intern.subtitle}</p>
            </div>
            <a className="intern-cta" href="#apply">
              지원하기
              <Arrow down />
            </a>
          </div>
        </div>
      </header>

      <section className="intern-col intern-facts" aria-label="모집 요약">
        {facts.map((fact, i) => (
          <div className="intern-fact" key={fact.label} style={{ '--i': i } as CSSProperties}>
            <span className="intern-label">{fact.label}</span>
            <span className="intern-fact-value">{fact.value}</span>
            {fact.note && <span className="intern-fact-note">{fact.note}</span>}
          </div>
        ))}
      </section>

      <section className="intern-col intern-section">
        <div className="intern-head" data-reveal>
          <span className="intern-label" lang="en">
            EQUIPMENT
          </span>
          <h2>{equipment.heading}</h2>
          <p>{equipment.intro}</p>
        </div>
        <ul className="intern-equip">
          {equipment.items.map((item, i) => (
            <li key={item.name} data-reveal style={delay(i, 60)}>
              <div className="intern-equip-photo">
                <img src={item.image} alt={item.alt} width={600} height={800} loading="lazy" />
              </div>
              <div className="intern-equip-text">
                <span className="intern-equip-kicker">{item.kicker}</span>
                <strong className="intern-equip-name">{item.name}</strong>
                <span className="intern-equip-summary">{item.summary}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="intern-col intern-section">
        <div className="intern-head" data-reveal>
          <span className="intern-label" lang="en">
            WHAT YOU DO
          </span>
          <h2>하는 일</h2>
        </div>
        <ol className="intern-work">
          {work.map((job, i) => (
            <li key={job.title} data-reveal style={delay(i)}>
              {job.icon ? (
                <WorkIcon name={job.icon} />
              ) : (
                <span className="intern-work-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              )}
              <div className="intern-work-body">
                <h3>{job.title}</h3>
                {job.items.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="intern-col intern-section intern-details">
        {details.map((block) => (
          <div className="intern-detail" key={block.title} data-reveal>
            <h2>{block.title}</h2>
            <dl className="intern-rows">
              {block.rows.map((row) => (
                <div className={row.highlight ? 'intern-row is-highlight' : 'intern-row'} key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            {block.note && <p className="intern-note">{block.note}</p>}
          </div>
        ))}
      </section>

      <section className="intern-apply" id="apply">
        <div className="intern-col">
          <div className="intern-head" data-reveal>
            <span className="intern-label" lang="en">
              APPLY
            </span>
            <h2>지원 방법</h2>
          </div>
          {/* Three ways to apply, all in the same row format: label, value, optional note. */}
          <dl className="intern-rows intern-apply-rows">
            <div className="intern-row" data-reveal style={delay(0)}>
              <dt>방문</dt>
              <dd>
                <span className="intern-apply-value">{apply.visit}</span>
              </dd>
            </div>
            <div className="intern-row" data-reveal style={delay(1)}>
              <dt>메일</dt>
              <dd>
                <a className="intern-apply-value" href={`mailto:${apply.email}`}>
                  {apply.email}
                </a>
                {apply.emailNote && <span className="intern-apply-note">{apply.emailNote}</span>}
              </dd>
            </div>
            <div className="intern-row" data-reveal style={delay(2)}>
              <dt>구글폼</dt>
              <dd>
                {formUrl ? (
                  <a className="intern-apply-value" href={formUrl} target="_blank" rel="noopener noreferrer">
                    {apply.formLabel}
                    <Arrow />
                  </a>
                ) : (
                  <>
                    <span className="intern-apply-value">{apply.formLabel}</span>
                    <span className="intern-apply-note">{apply.formPendingNote}</span>
                  </>
                )}
              </dd>
            </div>
          </dl>
          <footer className="intern-footer">
            <span>{footer.text}</span>
            <a href={footer.linkUrl} target="_blank" rel="noopener noreferrer">
              {footer.linkLabel}
            </a>
          </footer>
        </div>
      </section>
    </div>
  );
}
