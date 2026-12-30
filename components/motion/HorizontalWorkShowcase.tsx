'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { CaseStudyRecord } from '@/lib/cms';
import { assetSrc } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';
import TiltCard3D from './TiltCard3D';
import SplitText from './SplitText';

gsap.registerPlugin(ScrollTrigger);

interface HorizontalWorkShowcaseProps {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  intro: string;
  ctaLabel: string;
  studies: CaseStudyRecord[];
}

/**
 * Sticky 100dvh Case Study Stage (Desktop & Mobile):
 * - Each study renders with Photo LEFT, Text + CTA RIGHT (exact original .card styling).
 * - Scrolling pops each next study cleanly while previous fades to opacity: 0.
 * - Final scroll step reveals ALL studies side-by-side in a grid + CTA to /work.
 */
export default function HorizontalWorkShowcase({
  eyebrow,
  titleLine1,
  titleAccent,
  intro,
  ctaLabel,
  studies,
}: HorizontalWorkShowcaseProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const totalSlides = studies.length + 1; // N individual slides + 1 final all-grid slide

  useEffect(() => {
    const pinEl = pinRef.current;
    const stackEl = stackRef.current;
    if (!pinEl || !stackEl || studies.length === 0) return;

    const slides = gsap.utils.toArray<HTMLElement>('.mm-stack-card', stackEl);
    if (slides.length <= 1) return;

    const ctx = gsap.context(() => {
      slides.forEach((slide, i) => {
        gsap.set(slide, {
          yPercent: i === 0 ? 0 : 105,
          scale: 1,
          opacity: i === 0 ? 1 : 0,
          zIndex: i + 1,
          pointerEvents: i === 0 ? 'auto' : 'none',
        });
      });

      const steps = slides.length - 1;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * Math.max(2.0, steps * 0.85))}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.15,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
            }
            const idx = Math.min(slides.length - 1, Math.round(self.progress * steps));
            setActiveIndex((prev) => (prev === idx ? prev : idx));
            slides.forEach((c, ci) => {
              c.style.pointerEvents = ci === idx ? 'auto' : 'none';
            });
          },
        },
      });

      for (let i = 1; i < slides.length; i++) {
        const at = i - 1;
        tl.to(
          slides[i - 1],
          {
            opacity: 0,
            scale: 0.96,
            yPercent: -6,
            duration: 0.55,
            ease: 'power2.inOut',
            force3D: true,
          },
          at
        );

        tl.fromTo(
          slides[i],
          { yPercent: 105, opacity: 0, scale: 1 },
          {
            yPercent: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            force3D: true,
          },
          at + 0.1
        );
      }
    }, pinEl);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [studies.length]);

  const isGridStep = activeIndex >= studies.length;
  const formattedIndex = isGridStep
    ? 'ALL'
    : String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(studies.length).padStart(2, '0');

  return (
    <section
      className="mm-stack-section mm-work-stack"
      id="selected-work"
      data-home-animated="1"
    >
      <div ref={pinRef} className="mm-stack-pin">
        <div className="container mm-stack-shell">
          <div className="mm-stack-head">
            <div>
              <div className="eyebrow">{eyebrow}</div>
              <h2>
                <SplitText text={titleLine1} mode="type" />{' '}
                <span className="accent">
                  <SplitText text={titleAccent} mode="type" delay={0.18} />
                </span>
              </h2>
            </div>
            <div className="mm-stack-head-right">
              <p className="mm-stack-intro">{intro}</p>
            </div>
          </div>

          <div className="mm-stack-meta">
            <span className="mm-hscroll-counter">
              <strong>{formattedIndex}</strong> / {formattedTotal}
            </span>
            <div className="mm-hscroll-rail" aria-hidden="true">
              <div ref={barRef} className="mm-hscroll-fill" />
            </div>
            <span className="mm-stack-hint">
              {isGridStep ? 'ALL SELECTED WORK' : 'SCROLL TO EXPLORE ↓'}
            </span>
          </div>

          <div ref={stackRef} className="mm-stack-stage">
            {/* Individual Slides: Photo LEFT, Text + CTA RIGHT */}
            {studies.map((s) => (
              <div key={s.slug} className="mm-stack-card mm-work-split-slot">
                <TiltCard3D maxTilt={6}>
                  <article className="card mm-work-split-card" data-project-card="">
                    <Link
                      href={`/case-studies/${s.slug}`}
                      className="card-media mm-work-split-media"
                      aria-label={`View ${s.title}`}
                    >
                      <img
                        src={assetSrc(s.hero)}
                        alt={s.cardHeroAlt || `${s.title} — ${s.brand}`}
                        loading="eager"
                      />
                      <span className="card-badge">{s.status}</span>
                    </Link>
                    <div className="card-body mm-work-split-body">
                      <div>
                        <div className="card-meta">
                          {s.brand} · {s.year} · {s.sector}
                        </div>
                        <h3>
                          <Link href={`/case-studies/${s.slug}`}>{s.title}</Link>
                        </h3>
                        <p>{s.subtitle}</p>
                      </div>
                      <div className="button-row">
                        <Link href={`/case-studies/${s.slug}`} className="btn">
                          VIEW CASE STUDY ↗
                        </Link>
                        <Link href="/work" className="btn ghost">
                          {ctaLabel}
                        </Link>
                      </div>
                    </div>
                  </article>
                </TiltCard3D>
              </div>
            ))}

            {/* Final Step: All Case Studies Side-by-Side Grid + CTA to /work */}
            <div className="mm-stack-card mm-finale-grid-slot">
              <div className="mm-work-finale-wrap">
                <div className="mm-work-finale-grid">
                  {studies.map((s) => (
                    <ProjectCard
                      key={`grid-${s.slug}`}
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
                <div className="mm-finale-cta-row">
                  <Link href="/work" className="btn">
                    {ctaLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
