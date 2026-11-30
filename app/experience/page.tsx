import type { Metadata } from 'next';
import Link from 'next/link';
import { getCareerRoles, getExperiencePageContent } from '@/lib/cms';
import { assetSrc, normaliseLink } from '@/lib/data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Professional Experience — Career Timeline',
  description:
    'Full professional experience and leadership career of Michael Medhat: ADWIA, Promovision, Innovation Dynamics, InterMark Network, TAMAV, CAT, BrandMark, The Hub and TCL.',
};

export default async function ExperiencePage() {
  const [content, careerRoles] = await Promise.all([
    getExperiencePageContent(),
    getCareerRoles(),
  ]);

  return (
    <>
      <section className="page-hero career-hero">
        <div className="container">
          <div className="breadcrumbs">
            <a href="/">Home</a>
            <span>/</span>
            <span>EXPERIENCE</span>
          </div>
          <div className="eyebrow">{content.heroEyebrow}</div>
          <h1>
            {content.heroTitleLine1}
            <br />
            <span className="accent">{content.heroTitleAccent}</span>
          </h1>
          <p className="lead">{content.heroLead}</p>
          <div className="button-row">
            <Link href="/work" className="btn">
              EXPLORE THE WORK ↗
            </Link>
            <Link href="/about" className="btn ghost">
              THE PERSON BEHIND IT ↗
            </Link>
          </div>
        </div>
      </section>

      {/* Snapshot */}
      <section className="section" style={{ background: 'var(--bg2)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{content.snapshotEyebrow}</div>
              <h2>
                {content.snapshotTitleLine1}
                <br />
                <span className="accent">{content.snapshotTitleAccent}</span>
              </h2>
            </div>
            <p>{content.snapshotIntro}</p>
          </div>
          <div className="leadership-proof-grid">
            {content.snapshotCards.map((card, i) => (
              <article key={i} className="leadership-proof">
                <b>{card.label}</b>
                <h3>{card.name}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{content.timelineEyebrow}</div>
              <h2>
                {content.timelineTitleLine1}
                <br />
                <span className="accent">{content.timelineTitleAccent}</span>
              </h2>
            </div>
            <p>{content.timelineIntro}</p>
          </div>
          <div className="career-timeline">
            {careerRoles.map((role) => (
              <article className="career-role" key={role.id} id={role.id}>
                <div className="career-rail">
                  <span className="career-dot" />
                  <span>{role.period}</span>
                </div>
                <div className="career-body">
                  <div className="career-headline">
                    <div>
                      <div className="eyebrow">{role.company}</div>
                      <h3>{role.title}</h3>
                      <p className="career-location">{role.location}</p>
                    </div>
                    <span className="career-status">
                      {role.current ? 'CURRENT' : 'PREVIOUS'}
                    </span>
                  </div>
                  <p className="career-intro">{role.intro}</p>
                  <ul className="career-bullets">
                    {role.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                  <div className="career-tail">
                    <span>{role.lens}</span>
                    {role.links.map(([label, href], idx) => (
                      <a key={idx} href={normaliseLink(href)}>
                        {label} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="fineprint">{content.timelineFineprint}</p>
        </div>
      </section>

      {/* Leadership visual */}
      <section className="section" style={{ background: 'var(--bg2)' }}>
        <div className="container experience-visual-row">
          <div>
            <div className="eyebrow">{content.actionEyebrow}</div>
            <h2>
              {content.actionTitleLine1}
              <br />
              <span className="accent">{content.actionTitleAccent}</span>
            </h2>
            <p className="copy-large">{content.actionCopyLarge}</p>
            <Link href="/contact" className="btn">
              {content.actionCtaLabel}
            </Link>
          </div>
          <figure className="editorial-photo">
            <img
              src={assetSrc(content.actionPhotoSrc)}
              alt={content.actionPhotoAlt}
              loading="lazy"
            />
            <figcaption>{content.actionPhotoCaption}</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
