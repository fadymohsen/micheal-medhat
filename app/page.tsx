import type { Metadata } from 'next';
import Link from 'next/link';
import {
  getBrandsContent,
  getCaseStudies,
  getGlobalContent,
  getHomeContent,
} from '@/lib/cms';
import { assetSrc } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';
import BrandLogo from '@/components/BrandLogo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Michael Medhat | Creative Strategy Consultant & Regional Brand Advisor',
  description:
    'Michael Medhat is a regional creative strategy consultant advising brands and leadership teams on business challenges, communication platforms, brand experiences and creative execution.',
};

export default async function HomePage() {
  const [home, allStudies, brandsPage, global] = await Promise.all([
    getHomeContent(),
    getCaseStudies(),
    getBrandsContent(),
    getGlobalContent(),
  ]);

  const featured = allStudies.filter((s) => s.featuredOnHome);
  const displayStudies = featured.length > 0 ? featured : allStudies.slice(0, 6);

  const homeBrandGroups = brandsPage.groups
    .map((g) => ({
      label: g.homeGroupName || g.groupName,
      brands: g.brands.filter((b) => b.showOnHome !== false),
    }))
    .filter((g) => g.brands.length > 0);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <div className="eyebrow">{home.heroEyebrow}</div>
            <h1>
              <span>{home.heroLine1}</span>
              <span className="outline">{home.heroLine2}</span>
              <span className="accent-word">{home.heroLine3}</span>
            </h1>
            <p className="lead">{home.heroLead}</p>
            <p className="hero-support-line">{home.heroSupportLine}</p>
            <div className="button-row">
              <Link href={home.heroPrimaryCtaHref || '/work'} className="btn">
                {home.heroPrimaryCtaLabel}
              </Link>
              <Link href={home.heroSecondaryCtaHref || '/experience'} className="btn ghost">
                {home.heroSecondaryCtaLabel}
              </Link>
            </div>
          </div>
          <div className="hero-portrait">
            <img src={assetSrc(home.heroPortraitSrc)} alt={home.heroPortraitAlt} />
            <small>{home.heroPortraitCaption}</small>
          </div>
        </div>
        <div className="container hero-footer">
          <span>{home.heroFooterLeft}</span>
          <span>{home.heroFooterRight}</span>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="container stats-grid">
          {home.stats.map((st, idx) => (
            <div key={idx} className="stat">
              <strong>{st.value}</strong>
              <span>{st.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Career preview */}
      <section className="section home-career-section" id="experience-preview">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{home.careerEyebrow}</div>
              <h2>
                {home.careerTitleLine1}
                <br />
                <span className="accent">{home.careerTitleAccent}</span>
              </h2>
            </div>
            <p>{home.careerIntro}</p>
          </div>
          <div className="home-career-layout">
            <figure className="editorial-photo home-career-photo">
              <img
                src={assetSrc(home.careerPhotoSrc)}
                alt={home.careerPhotoAlt}
                loading="lazy"
              />
              <figcaption>{home.careerPhotoCaption}</figcaption>
            </figure>
            <div className="home-career-copy">
              <p className="copy-large">{home.careerCopyLarge}</p>
              <div className="home-current-roles">
                {home.careerCurrentRoles.map((r, i) => (
                  <div key={i}>
                    <span>{r.period}</span>
                    <strong>{r.company}</strong>
                    <small>{r.role}</small>
                  </div>
                ))}
              </div>
              <div className="home-career-facts">
                {home.careerFacts.map((f, i) => (
                  <span key={i}>
                    <b>{f.number}</b> {f.text}
                  </span>
                ))}
              </div>
              <Link href="/experience" className="btn">
                {home.careerCtaLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section className="section" id="selected-work">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{home.workEyebrow}</div>
              <h2>
                {home.workTitleLine1}
                <br />
                <span className="accent">{home.workTitleAccent}</span>
              </h2>
            </div>
            <p>{home.workIntro}</p>
          </div>
          <div className="feature-grid">
            {displayStudies.map((s) => (
              <ProjectCard
                key={s.slug}
                href={`/case-studies/${s.slug}`}
                title={s.title}
                brand={s.brand}
                year={s.year}
                status={s.status}
                sector={s.sector}
                subtitle={s.subtitle}
                hero={s.hero}
                heroAlt={s.cardHeroAlt}
              />
            ))}
          </div>
          <div className="button-row">
            <Link href="/work" className="btn">
              {home.workCtaLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* Craft section */}
      <section className="section" style={{ background: 'var(--bg2)' }}>
        <div className="container split">
          <div>
            <div className="eyebrow">{home.craftEyebrow}</div>
            <h2>
              {home.craftTitleLine1}
              <br />
              <span className="accent">{home.craftTitleAccent}</span>
            </h2>
            <p className="lead">{home.craftLead}</p>
            <div className="button-row">
              <Link href="/expertise" className="btn ghost">
                {home.craftCtaLabel}
              </Link>
            </div>
          </div>
          <div className="about-photo">
            <img src={assetSrc(home.craftPhotoSrc)} alt={home.craftPhotoAlt} />
          </div>
        </div>
      </section>

      {/* Brands preview */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{home.brandsEyebrow}</div>
              <h2>
                {home.brandsTitleLine1}
                <br />
                <span className="accent">{home.brandsTitleAccent}</span>
              </h2>
            </div>
            <p>{home.brandsIntro}</p>
          </div>
          {homeBrandGroups.map((group) => (
            <div key={group.label} className="brand-group">
              <p className="brand-group-label">{group.label}</p>
              <div className="brand-grid">
                {group.brands.map((b) => (
                  <BrandLogo
                    key={`${b.name}-${b.domain}`}
                    name={b.name}
                    domain={b.domain}
                    logoUrl={b.logoUrl}
                    wide={b.wide}
                    altSuffix="official-site brand mark"
                  />
                ))}
              </div>
            </div>
          ))}
          <p className="brands-caption">{home.brandsCaption}</p>
          <Link href="/brands" className="btn ghost">
            {home.brandsCtaLabel}
          </Link>
        </div>
      </section>

      {/* Process */}
      <section className="section" style={{ background: 'var(--bg2)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{home.processEyebrow}</div>
              <h2>
                {home.processTitleLine1}
                <br />
                <span className="accent">{home.processTitleAccent}</span>
              </h2>
            </div>
          </div>
          <div className="flow">
            {home.processSteps.map((step, i) => (
              <div key={i} className="panel">
                <div className="num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section">
        <div className="container">
          <div className="eyebrow">{home.testimonialEyebrow}</div>
          <blockquote className="testimonial">&ldquo;{home.testimonialQuote}&rdquo;</blockquote>
          <div className="quote-credit">
            {home.testimonialAuthor}{' '}
            <a href={global.linkedinUrl} target="_blank" rel="noopener noreferrer">
              {home.testimonialLinkLabel}
            </a>
          </div>
          <p style={{ fontSize: '.78rem', color: 'var(--muted)', marginTop: '18px' }}>
            {home.testimonialFootnote}
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="home-end-cta">
        <div className="container">
          <div className="eyebrow">{home.endCtaEyebrow}</div>
          <h2>
            {home.endCtaTitleLine1}
            <br />
            <span className="accent">{home.endCtaTitleAccent}</span>
          </h2>
          <p>{home.endCtaLead}</p>
          <div className="button-row" style={{ justifyContent: 'center' }}>
            <Link href="/contact" className="btn">
              {home.endCtaButtonLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
