import type { Metadata } from 'next';
import Link from 'next/link';
import { getAboutContent, getGlobalContent } from '@/lib/cms';
import { assetSrc } from '@/lib/data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About — Creative Leadership & Personal Story',
  description:
    'Meet Michael Medhat: regional executive creative and marketing leader with experience across healthcare, automotive, tourism, experiential and integrated brand strategy.',
};

export default async function AboutPage() {
  const [content, global] = await Promise.all([getAboutContent(), getGlobalContent()]);

  return (
    <>
      <section className="page-hero about-lead-hero">
        <div className="container">
          <div className="breadcrumbs">
            <a href="/">Home</a>
            <span>/</span>
            <span>ABOUT MICHAEL</span>
          </div>
          <div className="eyebrow">{content.heroEyebrow}</div>
          <h1>
            {content.heroLine1}
            <br />
            <span className="accent">{content.heroAccent}</span>
            <br />
            {content.heroLine3}
          </h1>
          <p className="lead">{content.heroLead}</p>
          <div className="button-row">
            <Link href="/experience" className="btn">
              MY FULL CAREER JOURNEY ↗
            </Link>
            <Link href="/work" className="btn ghost">
              SEE SELECTED WORK ↗
            </Link>
          </div>
        </div>
      </section>

      {/* Intro grid */}
      <section className="section">
        <div className="container about-intro-grid">
          <div className="about-statement">
            <div className="eyebrow">{content.introEyebrow}</div>
            <h2>
              {content.introTitleBefore}
              <br />
              <span className="accent">{content.introTitleAccent}</span>
              {content.introTitleAfter}
            </h2>
            <p className="copy-large">{content.introLargeParagraph}</p>
            {content.introParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="button-row">
              <Link href="/contact" className="btn small">
                LET&apos;S WORK TOGETHER ↗
              </Link>
            </div>
          </div>
          <figure className="editorial-photo">
            <img
              src={assetSrc(content.introPhotoSrc)}
              alt={content.introPhotoAlt}
              loading="lazy"
            />
            <figcaption>{content.introPhotoCaption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Leadership proofs */}
      <section className="section" style={{ background: 'var(--bg2)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{content.bringEyebrow}</div>
              <h2>
                {content.bringTitleLine1}
                <br />
                <span className="accent">{content.bringTitleAccent}</span>
              </h2>
            </div>
            <p>{content.bringIntro}</p>
          </div>
          <div className="leadership-proof-grid">
            {content.leadershipProofs.map((proof, i) => (
              <article key={i} className="leadership-proof">
                <b>{proof.label}</b>
                <h3>{proof.title}</h3>
                <p>{proof.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stage photo + proof points */}
      <section className="section">
        <div className="container about-proof-split">
          <figure className="editorial-photo stage-photo">
            <img
              src={assetSrc(content.stagePhotoSrc)}
              alt={content.stagePhotoAlt}
              loading="lazy"
            />
            <figcaption>{content.stagePhotoCaption}</figcaption>
          </figure>
          <div>
            <div className="eyebrow">{content.practiceEyebrow}</div>
            <h2>
              {content.practiceTitleLine1}
              <br />
              <span className="accent">{content.practiceTitleAccent}</span>
            </h2>
            <div className="proof-points">
              {content.proofPoints.map((pt, i) => (
                <div key={i}>
                  <strong>{pt.value}</strong>
                  <span>{pt.label}</span>
                </div>
              ))}
            </div>
            <p className="fineprint">{content.proofFineprint}</p>
          </div>
        </div>
      </section>

      {/* Career mini */}
      <section className="section" style={{ background: 'var(--bg2)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{content.careerMiniEyebrow}</div>
              <h2>
                {content.careerMiniTitleLine1}
                <br />
                <span className="accent">{content.careerMiniTitleAccent}</span>
              </h2>
            </div>
            <p>{content.careerMiniIntro}</p>
          </div>
          <div className="home-career-mini">
            {content.careerMiniCards.map((c, i) => (
              <a key={i} className="career-mini-card" href={c.href}>
                <span>{c.period}</span>
                <strong>{c.company}</strong>
                <em>{c.title}</em>
                <small>{c.desc}</small>
              </a>
            ))}
          </div>
          <div className="button-row">
            <Link href="/experience" className="btn">
              EXPLORE ALL COMPANIES &amp; ROLES ↗
            </Link>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="section">
        <div className="container education-grid">
          <div>
            <div className="eyebrow">{content.educationEyebrow}</div>
            <h2>
              {content.educationTitleLine1}
              <br />
              <span className="accent">{content.educationTitleAccent}</span>
            </h2>
            <p>{content.educationIntro}</p>
          </div>
          <div className="education-list">
            {content.educationList.map((ed, i) => (
              <div key={i}>
                <span>{ed.year}</span>
                <strong>{ed.degree}</strong>
                <small>{ed.school}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section" style={{ background: 'var(--bg2)' }}>
        <div className="container">
          <div className="eyebrow">{content.testimonialEyebrow}</div>
          <blockquote className="testimonial">&ldquo;{content.testimonialQuote}&rdquo;</blockquote>
          <p className="quote-credit">
            {content.testimonialAuthor}{' '}
            <a href={global.linkedinUrl} target="_blank" rel="noopener noreferrer">
              View LinkedIn profile ↗
            </a>
          </p>
          <p className="fineprint">{content.testimonialFootnote}</p>
        </div>
      </section>

      {/* CTA */}
      <section className="home-end-cta">
        <div className="container">
          <div className="eyebrow">{content.endCtaEyebrow}</div>
          <h2>
            {content.endCtaTitleLine1}
            <br />
            <span className="accent">{content.endCtaTitleAccent}</span>
          </h2>
          <p>{content.endCtaLead}</p>
          <div className="button-row centered">
            <Link href="/contact" className="btn">
              START A CONVERSATION ↗
            </Link>
            <Link href="/work" className="btn ghost">
              EXPLORE MY WORK ↗
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
