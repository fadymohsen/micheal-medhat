'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { CaseStudyRecord } from '@/lib/cms';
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

export default function HorizontalWorkShowcase({
  eyebrow,
  titleLine1,
  titleAccent,
  intro,
  ctaLabel,
  studies,
}: HorizontalWorkShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);

  useEffect(() => {
    const pinEl = pinRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!pinEl || !track || !viewport) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
      const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      if (getDistance() <= 10) return;

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: pinEl,
          pin: true,
          pinSpacing: true,
          scrub: 0.35,
          start: 'top 76px',
          end: () => `+=${Math.round(getDistance() * 1.15)}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const idx = Math.min(
              studies.length,
              Math.max(1, Math.round(self.progress * (studies.length - 1)) + 1)
            );
            setActiveIndex(idx);

          },
        },
      });

      track.querySelectorAll<HTMLElement>('.mm-hscroll-slide').forEach((slide) => {
        const img = slide.querySelector('img');
        if (!img) return;
        gsap.fromTo(
          img,
          { xPercent: -5, scale: 1.15 },
          {
            xPercent: 5,
            scale: 1.15,
            ease: 'none',
            scrollTrigger: {
              trigger: slide,
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });

      const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 280);

      return () => {
        window.clearTimeout(refreshId);
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [studies.length]);

  const formattedIndex = String(activeIndex).padStart(2, '0');
  const formattedTotal = String(studies.length).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      className="section mm-hscroll-section"
      id="selected-work"
      data-home-animated="1"
    >
      <div ref={pinRef}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{eyebrow}</div>
              <h2>
                <SplitText text={titleLine1} mode="type" />
                <br />
                <span className="accent">
                  <SplitText text={titleAccent} mode="type" delay={titleLine1.length * 0.04 + 0.15} />
                </span>
              </h2>
            </div>
            <p>{intro}</p>
          </div>

          <div className="mm-hscroll-meta">
            <span className="mm-hscroll-counter">
              <strong>{formattedIndex}</strong> / {formattedTotal}
            </span>
            <div className="mm-hscroll-rail" aria-hidden="true">
              <div ref={barRef} className="mm-hscroll-fill" />
            </div>
            <span className="mm-hscroll-hint">SCROLL TO GLIDE →</span>
          </div>

          <div ref={viewportRef} className="mm-hscroll-viewport">
            <div ref={trackRef} className="mm-hscroll-track">
              {studies.map((s) => (
                <div key={s.slug} className="mm-hscroll-slide">
                  <TiltCard3D maxTilt={12}>
                    <ProjectCard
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
                  </TiltCard3D>
                </div>
              ))}
            </div>
          </div>

          <div className="button-row">
            <Link href="/work" className="btn">
              {ctaLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
