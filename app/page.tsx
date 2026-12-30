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
import DarrenHero from '@/components/motion/DarrenHero';
import ParallaxMedia from '@/components/motion/ParallaxMedia';
import SlideUp from '@/components/motion/SlideUp';
import CareerScrollRoles from '@/components/motion/CareerScrollRoles';
import HorizontalWorkShowcase from '@/components/motion/HorizontalWorkShowcase';
import ProcessStackDeck from '@/components/motion/ProcessStackDeck';
import CategorizedBrandShowcase from '@/components/motion/CategorizedBrandShowcase';
import RecommendationCarousel from '@/components/RecommendationCarousel';
import StatCounter from '@/components/StatCounter';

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
      {/* Hero — Darren Harroff Inspired Centered Portrait + 4-Line Staggered Difference Type */}
      <DarrenHero
        portraitSrc={home.heroPortraitSrc}
        portraitAlt={home.heroPortraitAlt}
        eyebrow={home.heroEyebrow}
        lead={home.heroLead}
        supportLine={home.heroSupportLine}
        primaryCtaLabel={home.heroPrimaryCtaLabel}
        primaryCtaHref={home.heroPrimaryCtaHref || '/work'}
        secondaryCtaLabel={home.heroSecondaryCtaLabel}
        secondaryCtaHref={home.heroSecondaryCtaHref || '/experience'}
        footerLeft={home.heroFooterLeft}
        footerRight={home.heroFooterRight}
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

      <RecommendationCarousel profileUrl={global.linkedinUrl} />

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
