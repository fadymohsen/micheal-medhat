'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { assetSrc } from '@/lib/data';
import { isFinePointer, MOTION_EASE, prefersReducedMotion } from '@/lib/motion/config';

gsap.registerPlugin(ScrollTrigger);

interface DarrenHeroProps {
  portraitSrc: string;
  portraitAlt: string;
  eyebrow: string;
  lead: string;
  supportLine: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  footerLeft: string;
  footerRight: string;
}

const HERO_LINES = [
  { text: 'MICHAEL', align: 'left', style: 'heavy-italic' },
  { text: 'MEDHAT', align: 'right', style: 'light-upright' },
  { text: 'CREATIVE', align: 'left', style: 'serif-italic' },
  { text: 'DIRECTOR', align: 'right', style: 'light-upright' },
] as const;

/**
 * Darren Harroff–inspired Hero Section in Michael Medhat's exact Navy/Forest colors:
 * - Centered vertical portrait with upward curtain reveal + 1.1x parallax bleed.
 * - 4 alternating staggered display lines using mix-blend-mode: difference over the portrait.
 * - 3 independent nested transform layers per line:
 *   1) Entrance slide from ±100vw (.dh-track)
 *   2) Mouse-move opposing parallax + skewX (.dh-inner)
 *   3) Scroll-scrubbed opposing ±110vw / ±40deg track exit + portrait rise & +14deg tilt (.dh-word & .dh-img-wrap)
 * - Clean editorial intro band directly below with Michael's real bio & CTAs.
 */
export default function DarrenHero({
  portraitSrc,
  portraitAlt,
  eyebrow,
  lead,
  supportLine,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  footerLeft,
  footerRight,
}: DarrenHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || prefersReducedMotion()) return;

    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      const tracks = gsap.utils.toArray<HTMLElement>('.dh-track', hero);
      const inners = gsap.utils.toArray<HTMLElement>('.dh-inner', hero);
      const words = gsap.utils.toArray<HTMLElement>('.dh-word', hero);
      const imgWrap = hero.querySelector<HTMLElement>('.dh-img-wrap');
      const curtain = hero.querySelector<HTMLElement>('.dh-img-curtain');
      const img = hero.querySelector<HTMLElement>('.dh-hero-img');

      // 1. Entrance Choreography (simultaneous portrait curtain wipe + alternating ±100vw tracks)
      const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.expo, force3D: true } });

      if (imgWrap) {
        tl.fromTo(imgWrap, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0);
      }
      if (curtain) {
        tl.fromTo(
          curtain,
          { yPercent: 0 },
          { yPercent: -101, duration: 1.05, ease: MOTION_EASE.curtain },
          0.08
        );
      }
      if (img) {
        tl.fromTo(img, { scale: 1.0 }, { scale: 1.1, duration: 1.2, ease: MOTION_EASE.strong }, 0.08);
      }

      tracks.forEach((track, i) => {
        const fromX = i % 2 === 0 ? '-100vw' : '100vw';
        tl.fromTo(
          track,
          { x: fromX },
          { x: '0vw', duration: 1.15, ease: MOTION_EASE.expo },
          0.06 + i * 0.07
        );
      });

      // 2. Desktop Mouse-Move Opposing Parallax & Skew (locked ratio skewX = 0.4 * xPercent)
      if (isFinePointer() && inners.length) {
        const xFns = inners.map((el, i) =>
          gsap.quickTo(el, 'xPercent', { duration: 0.48 + i * 0.06, ease: MOTION_EASE.strong })
        );
        const skewFns = inners.map((el, i) =>
          gsap.quickTo(el, 'skewX', { duration: 0.48 + i * 0.06, ease: MOTION_EASE.strong })
        );
        const imgX = img ? gsap.quickTo(img, 'xPercent', { duration: 0.7, ease: MOTION_EASE.strong }) : null;
        const imgY = img ? gsap.quickTo(img, 'yPercent', { duration: 0.7, ease: MOTION_EASE.strong }) : null;

        const onMove = (e: MouseEvent) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
          const ny = (e.clientY / window.innerHeight - 0.5) * 2;
          inners.forEach((_, i) => {
            const dir = i % 2 === 0 ? 1 : -1;
            const shift = nx * 12 * dir; // -12%..+12%
            xFns[i](shift);
            skewFns[i](shift * 0.4); // ±4.8deg
          });
          imgX?.(nx * 3);
          imgY?.(ny * 2.5);
        };

        const onLeave = () => {
          inners.forEach((_, i) => {
            xFns[i](0);
            skewFns[i](0);
          });
          imgX?.(0);
          imgY?.(0);
        };

        hero.addEventListener('mousemove', onMove, { passive: true });
        hero.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          hero.removeEventListener('mousemove', onMove);
          hero.removeEventListener('mouseleave', onLeave);
        });
      }

      // 3. Scroll-Scrubbed Track Exit & Portrait Rise + Clockwise Tilt (Desktop & Mobile)
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: '(min-width: 900px)',
          isMobile: '(max-width: 899px)',
        },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean };
          const travelVw = isDesktop ? 115 : 65;
          const skewDeg = isDesktop ? 42 : 20;

          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.2,
              invalidateOnRefresh: true,
            },
          });

          words.forEach((word, i) => {
            const dir = i % 2 === 0 ? 1 : -1;
            scrollTl.fromTo(
              word,
              { x: '0vw', skewX: 0 },
              {
                x: `${dir * travelVw}vw`,
                skewX: dir * skewDeg,
                ease: 'none',
                force3D: true,
              },
              0
            );
          });

          if (imgWrap) {
            scrollTl.fromTo(
              imgWrap,
              { yPercent: 0, rotate: 0 },
              {
                yPercent: isDesktop ? -44 : -26,
                rotate: isDesktop ? 14 : 8,
                ease: 'none',
                force3D: true,
              },
              0
            );
          }
        }
      );
      cleanups.push(() => mm.revert());

      // Intro band reveal directly below Hero
      if (introRef.current) {
        const introBits = introRef.current.querySelectorAll<HTMLElement>('.dh-intro-reveal');
        if (introBits.length) {
          gsap.fromTo(
            introBits,
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.09,
              ease: MOTION_EASE.expo,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: introRef.current,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }
      }
    }, hero);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <>
      {/* Darren Harroff-style Hero Stage */}
      <section ref={heroRef} className="dh-hero" data-home-animated="1">
        <div className="dh-hero-container">
          <div className="dh-hero-inner">
            {/* Centered Portrait with Curtain Reveal */}
            <div className="dh-img-wrap">
              <img
                src={assetSrc(portraitSrc)}
                alt={portraitAlt}
                className="dh-hero-img"
                loading="eager"
              />
              <div className="dh-img-curtain" aria-hidden="true" />
            </div>

            {/* 4-Line Alternating Staggered Display Headline (mix-blend-mode: difference) */}
            <h1 className="dh-heading-all" aria-label="Michael Medhat — Creative Director">
              {HERO_LINES.map((line, i) => (
                <span key={line.text} className={`dh-track dh-align-${line.align}`} aria-hidden="true">
                  <span className="dh-inner">
                    <span className={`dh-word dh-style-${line.style}`}>{line.text}</span>
                  </span>
                </span>
              ))}
            </h1>
          </div>
        </div>
      </section>

      {/* Darren Harroff-style Intro Band right below Hero */}
      <section ref={introRef} className="dh-intro-band" data-home-animated="1">
        <div className="container dh-intro-grid">
          <div className="dh-intro-left">
            <div className="eyebrow dh-intro-reveal">{eyebrow}</div>
            <p className="dh-intro-lead dh-intro-reveal">{lead}</p>
          </div>
          <div className="dh-intro-right">
            <p className="dh-intro-support dh-intro-reveal">{supportLine}</p>
            <div className="button-row dh-intro-reveal">
              <Link href={primaryCtaHref || '/work'} className="btn">
                {primaryCtaLabel}
              </Link>
              <Link href={secondaryCtaHref || '/experience'} className="btn ghost">
                {secondaryCtaLabel}
              </Link>
            </div>
            <div className="dh-intro-meta dh-intro-reveal">
              <span>{footerLeft}</span>
              <span>{footerRight}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
