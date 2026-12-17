import type { Metadata } from 'next';
import Link from 'next/link';
import {
  getBrandsContent,
  getCaseStudies,
  getGlobalContent,
  getHomeContent,
} from '@/lib/cms';
import { assetSrc } from '@/lib/data';
import BrandLogo from '@/components/BrandLogo';
import SplitText from '@/components/motion/SplitText';
import TypewriterText from '@/components/motion/TypewriterText';
import TiltCard3D from '@/components/motion/TiltCard3D';
import ParallaxMedia from '@/components/motion/ParallaxMedia';
import SlideUp from '@/components/motion/SlideUp';
import HorizontalWorkShowcase from '@/components/motion/HorizontalWorkShowcase';
import ScrollMarquee from '@/components/motion/ScrollMarquee';
import ScrollHighlightText from '@/components/motion/ScrollHighlightText';

const typeDelay = (line1: string) => line1.length * 0.04 + 0.15;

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
      {/* Hero — Live Looping Typewriter + Per-Character Text Split + Parallax Portrait */}
      <section className="hero">
        <div className="mm-hero-aura" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-text">
            <div className="eyebrow">
              <TypewriterText
                phrases={[
                  home.heroEyebrow,
                  'EXECUTIVE CREATIVE DIRECTOR · EGYPT, KSA & UAE',
                  'BRAND STRATEGY · CAMPAIGNS · LIVE EXPERIENCES',
                ]}
              />
            </div>
            <h1>
              <span>
                <SplitText
                  text={home.heroLine1}
                  mode="chars"
                  triggerOnScroll={false}
                  delay={0.05}
                  stagger={0.04}
                />
              </span>
              <span className="outline">
                <SplitText
                  text={home.heroLine2}
                  mode="chars"
                  triggerOnScroll={false}
                  delay={0.25}
                  stagger={0.04}
                />
              </span>
              <span className="accent-word">
                <SplitText
                  text={home.heroLine3}
                  mode="chars"
                  triggerOnScroll={false}
                  delay={0.44}
                  stagger={0.036}
                />
              </span>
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

      <ScrollMarquee
        items={[home.heroLine1, home.heroLine2, home.heroLine3, ...home.processSteps.map((x) => x.title)].filter(Boolean)}
      />

      {/* Stats — Scroll-Triggered Stagger + Live Count-Up */}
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

      {/* Career preview — Split Headline + Parallax Photo + Slide Up on Scroll */}
      <section className="section home-career-section" id="experience-preview">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{home.careerEyebrow}</div>
              <h2>
                <SplitText text={home.careerTitleLine1} mode="type" />
                <br />
                <span className="accent">
                  <SplitText text={home.careerTitleAccent} mode="type" delay={typeDelay(home.careerTitleLine1)} />
                </span>
              </h2>
            </div>
            <p>{home.careerIntro}</p>
          </div>
          <div className="home-career-layout">
            <ParallaxMedia as="figure" className="editorial-photo home-career-photo" speed={10}>
              <img
                src={assetSrc(home.careerPhotoSrc)}
                alt={home.careerPhotoAlt}
                loading="lazy"
              />
              <figcaption>{home.careerPhotoCaption}</figcaption>
            </ParallaxMedia>
            <SlideUp className="home-career-copy" y={54} staggerChildren>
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
            </SlideUp>
          </div>
        </div>
      </section>

      {/* Featured work — Pinned Horizontal Scroll Section + 3D Tilt Cards */}
      <HorizontalWorkShowcase
        eyebrow={home.workEyebrow}
        titleLine1={home.workTitleLine1}
        titleAccent={home.workTitleAccent}
        intro={home.workIntro}
        ctaLabel={home.workCtaLabel}
        studies={displayStudies}
      />

      {/* Craft section — Slide Up + Split Headline + Parallax Studio Photo */}
      <section className="section" style={{ background: 'var(--bg2)' }}>
        <div className="container split">
          <SlideUp y={56} staggerChildren>
            <div className="eyebrow">{home.craftEyebrow}</div>
            <h2>
              <SplitText text={home.craftTitleLine1} mode="type" />
              <br />
              <span className="accent">
                <SplitText text={home.craftTitleAccent} mode="type" delay={typeDelay(home.craftTitleLine1)} />
              </span>
            </h2>
            <p className="lead">{home.craftLead}</p>
            <div className="button-row">
              <Link href="/expertise" className="btn ghost">
                {home.craftCtaLabel}
              </Link>
            </div>
          </SlideUp>
          <ParallaxMedia className="about-photo" speed={10}>
            <img src={assetSrc(home.craftPhotoSrc)} alt={home.craftPhotoAlt} />
          </ParallaxMedia>
        </div>
      </section>

      {/* Brands preview — Split Headline + Scroll-Triggered Domino Wave */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{home.brandsEyebrow}</div>
              <h2>
                <SplitText text={home.brandsTitleLine1} mode="type" />
                <br />
                <span className="accent">
                  <SplitText text={home.brandsTitleAccent} mode="type" delay={typeDelay(home.brandsTitleLine1)} />
                </span>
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

      {/* Process — Split Headline + 3D Tilt Cards */}
      <section className="section" style={{ background: 'var(--bg2)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{home.processEyebrow}</div>
              <h2>
                <SplitText text={home.processTitleLine1} mode="type" />
                <br />
                <span className="accent">
                  <SplitText text={home.processTitleAccent} mode="type" delay={typeDelay(home.processTitleLine1)} />
                </span>
              </h2>
            </div>
          </div>
          <div className="flow">
            {home.processSteps.map((step, i) => (
              <TiltCard3D key={i} maxTilt={11}>
                <div className="panel" style={{ height: '100%' }}>
                  <div className="num">{step.num}</div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial — Apple-Style Scroll-Scrubbed Word Highlight + Slide Up */}
      <section className="section">
        <div className="container">
          <div className="eyebrow">{home.testimonialEyebrow}</div>
          <blockquote className="testimonial">
            &ldquo;<ScrollHighlightText text={home.testimonialQuote} />&rdquo;
          </blockquote>
          <SlideUp y={28} delay={0.15}>
            <div className="quote-credit">
              {home.testimonialAuthor}{' '}
              <a href={global.linkedinUrl} target="_blank" rel="noopener noreferrer">
                {home.testimonialLinkLabel}
              </a>
            </div>
            <p style={{ fontSize: '.78rem', color: 'var(--muted)', marginTop: '18px' }}>
              {home.testimonialFootnote}
            </p>
          </SlideUp>
        </div>
      </section>

      {/* CTA — Split Headline + Scroll-Scrubbed Scale Finale */}
      <section className="home-end-cta">
        <div className="container">
          <div className="eyebrow">{home.endCtaEyebrow}</div>
          <h2>
            <SplitText text={home.endCtaTitleLine1} mode="type" />
            <br />
            <span className="accent">
              <SplitText text={home.endCtaTitleAccent} mode="type" delay={typeDelay(home.endCtaTitleLine1)} />
            </span>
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
