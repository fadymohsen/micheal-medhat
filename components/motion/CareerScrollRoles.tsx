'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { assetSrc } from '@/lib/data';
import SplitText from './SplitText';

gsap.registerPlugin(ScrollTrigger);

interface CareerRole {
  period: string;
  company: string;
  role: string;
}

interface CareerFact {
  number: string;
  text: string;
}

interface CareerScrollRolesProps {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  intro: string;
  photoSrc: string;
  photoAlt: string;
  photoCaption: string;
  copyLarge: string;
  currentRoles: CareerRole[];
  facts: CareerFact[];
  ctaLabel: string;
}

/**
 * Exact original `acf03ed` Career section design, pinned at 100dvh on scroll:
 * As you scroll, the 3 role titles appear one after another and stay visible
 * together beside each other in the grid, followed by the facts and CTA.
 */
export default function CareerScrollRoles({
  eyebrow,
  titleLine1,
  titleAccent,
  intro,
  photoSrc,
  photoAlt,
  photoCaption,
  copyLarge,
  currentRoles,
  facts,
  ctaLabel,
}: CareerScrollRolesProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const rolesRef = useRef<HTMLDivElement>(null);
  const factsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pinEl = pinRef.current;
    const rolesWrap = rolesRef.current;
    if (!pinEl || !rolesWrap) return;

    const roleCards = gsap.utils.toArray<HTMLElement>(':scope > div', rolesWrap);
    if (!roleCards.length) return;

    const ctx = gsap.context(() => {
      gsap.set(roleCards, { opacity: 0, y: 36, scale: 0.96 });
      if (factsRef.current) gsap.set(factsRef.current, { opacity: 0, y: 20 });
      if (ctaRef.current) gsap.set(ctaRef.current, { opacity: 0, y: 20 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 1.65)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.15,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Reveal the 3 role titles sequentially on scroll — all stay visible side-by-side at the end
      roleCards.forEach((card, i) => {
        tl.to(
          card,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            force3D: true,
          },
          i * 0.75
        );
      });

      const endAt = roleCards.length * 0.75;
      if (factsRef.current) {
        tl.to(factsRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, endAt);
      }
      if (ctaRef.current) {
        tl.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, endAt + 0.15);
      }
    }, pinEl);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [currentRoles.length]);

  return (
    <section className="mm-stack-section home-career-section" id="experience-preview" data-home-animated="1">
      <div ref={pinRef} className="mm-career-pin">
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
          <div className="home-career-layout">
            <figure className="editorial-photo home-career-photo">
              <img src={assetSrc(photoSrc)} alt={photoAlt} loading="lazy" />
              <figcaption>{photoCaption}</figcaption>
            </figure>
            <div className="home-career-copy">
              <p className="copy-large">{copyLarge}</p>
              <div ref={rolesRef} className="home-current-roles mm-career-roles-grid">
                {currentRoles.map((r, i) => (
                  <div key={i}>
                    <span>{r.period}</span>
                    <strong>{r.company}</strong>
                    <small>{r.role}</small>
                  </div>
                ))}
              </div>
              <div ref={factsRef} className="home-career-facts">
                {facts.map((f, i) => (
                  <span key={i}>
                    <b>{f.number}</b> {f.text}
                  </span>
                ))}
              </div>
              <div ref={ctaRef}>
                <Link href="/experience" className="btn">
                  {ctaLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
