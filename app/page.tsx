import type { Metadata } from 'next';
import Link from 'next/link';
import {
  getBrandsContent,
  getCaseStudies,
  getGlobalContent,
  getHomeContent,
} from '@/lib/cms';
import { assetSrc } from '@/lib/data';
import SplitText from '@/components/motion/SplitText';
import TypewriterText from '@/components/motion/TypewriterText';
import ParallaxMedia from '@/components/motion/ParallaxMedia';
import SlideUp from '@/components/motion/SlideUp';
import CareerScrollRoles from '@/components/motion/CareerScrollRoles';
import HorizontalWorkShowcase from '@/components/motion/HorizontalWorkShowcase';
import ProcessStackDeck from '@/components/motion/ProcessStackDeck';
import CategorizedBrandShowcase from '@/components/motion/CategorizedBrandShowcase';
import ScrollMarquee from '@/components/motion/ScrollMarquee';
import LinkedInRecommendations from '@/components/LinkedInRecommendations';
import StatCounter from '@/components/StatCounter';

const typeDelay = (line1: string) => line1.length * 0.04 + 0.15;

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Michael Medhat | Creative Strategy Consultant & Regional Brand Advisor',
  description:
    'Michael Medhat is a regional creative strategy consultant advising brands and leadership teams on business challenges, communication platforms, brand experiences and creative execution.',
};

export default async function HomePage() {
  const [home, allStudies, brandsPage] = await Promise.all([
    getHomeContent(),
    getCaseStudies(),
    getBrandsContent(),
    getGlobalContent(),
  ]);

  const featured = allStudies.filter((s) => s.featuredOnHome);
  const featuredSlugs = new Set(featured.map((s) => s.slug));
  const extraStudies = allStudies.filter((s) => !featuredSlugs.has(s.slug));
  const displayStudies = [...featured, ...extraStudies].slice(0, 4);

  const homeBrandGroups = brandsPage.groups
    .map((g) => ({
      label: g.homeGroupName || g.groupName,
      brands: g.brands.filter((b) => b.showOnHome !== false),
    }))
    .filter((g) => g.brands.length > 0);

  return (
    <>
      {/* Hero — Live Looping Typewriter + Per-Character Text Split + Parallax Portrait */}
      <section className="hero mm-vh-hero">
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

      {/* Stats — Scroll-Triggered Count-Up */}
      <section className="stats">
        <div className="container stats-grid">
          {home.stats.map((st, idx) => (
            <StatCounter key={idx} value={st.value} label={st.label} />
          ))}
        </div>
      </section>

      {/* Career preview — Exact Original Design + Pinned 100dvh Sequential 3-Role Scroll Reveal */}
      <CareerScrollRoles
        eyebrow={home.careerEyebrow}
        titleLine1={home.careerTitleLine1}
        titleAccent={home.careerTitleAccent}
        intro={home.careerIntro}
        photoSrc={home.careerPhotoSrc}
        photoAlt={home.careerPhotoAlt}
        photoCaption={home.careerPhotoCaption}
        copyLarge={home.careerCopyLarge}
        currentRoles={home.careerCurrentRoles}
        facts={home.careerFacts}
        ctaLabel={home.careerCtaLabel}
      />

      {/* Featured work — Exact Original ProjectCard Design in Sticky 100dvh Scroll Stage */}
      <HorizontalWorkShowcase
        eyebrow={home.workEyebrow}
        titleLine1={home.workTitleLine1}
        titleAccent={home.workTitleAccent}
        intro={home.workIntro}
        ctaLabel={home.workCtaLabel}
        studies={displayStudies}
      />

      {/* Craft section — Slide Up + Split Headline + Circle-to-Rect Portal Studio Photo */}
      <section className="section mm-vh-section" style={{ background: 'var(--bg2)' }}>
        <div className="container split">
          <SlideUp y={44} staggerChildren>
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

      {/* Brands — Categorized Auto-Flowing Brand Ribbons (Original BrandLogo Design) */}
      <CategorizedBrandShowcase
        eyebrow={home.brandsEyebrow}
        titleLine1={home.brandsTitleLine1}
        titleAccent={home.brandsTitleAccent}
        intro={home.brandsIntro}
        caption={home.brandsCaption}
        ctaLabel={home.brandsCtaLabel}
        groups={homeBrandGroups}
      />

      {/* Process — Exact Original Panel Design in Sticky 100dvh Scroll Stage */}
      <ProcessStackDeck
        eyebrow={home.processEyebrow}
        titleLine1={home.processTitleLine1}
        titleAccent={home.processTitleAccent}
        steps={home.processSteps}
      />

      {/* LinkedIn Recommendations — Exact Original Design with Scroll-Driven Slides */}
      <section className="mm-recs-scroll-section" data-home-animated="1">
        <LinkedInRecommendations scrollDriven />
      </section>

      {/* CTA — Split Headline + Magnetic Finale */}
      <section className="home-end-cta mm-vh-section">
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
