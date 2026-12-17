'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function runCountUp(el: HTMLElement) {
  if (el.dataset.counted === '1') return;
  const raw = (el.textContent || '').trim();
  const match = raw.match(/^([^\d]*)(\d+)([^\d]*)$/);
  if (!match) return;

  el.dataset.counted = '1';
  const [, prefix, numStr, suffix] = match;
  const target = parseInt(numStr, 10);
  if (Number.isNaN(target) || target <= 1) return;

  const counter = { val: 0 };
  gsap.to(counter, {
    val: target,
    duration: 1.15,
    ease: 'power3.out',
    onUpdate: () => {
      el.textContent = `${prefix}${Math.round(counter.val)}${suffix}`;
    },
    onComplete: () => {
      el.textContent = raw;
    },
  });
}

export default function MotionEngine() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pathname.startsWith('/admin') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = document.getElementById('main');
    if (!root) return;

    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      // ── 1. Top Scroll Progress Hairline ───────────────────────────────────
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
          },
        });
      }

      const isHome = pathname === '/';

      // ── 2. Hero Entrance Choreography (Immediate on Load) ─────────────────
      const hero = root.querySelector<HTMLElement>('.hero');
      if (hero) {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out', force3D: true } });

        const lines = hero.querySelectorAll('h1 > span');
        const subItems = hero.querySelectorAll('.lead, .hero-support-line, .button-row');
        const portraitImg = hero.querySelector('.hero-portrait img');
        const portraitCap = hero.querySelector('.hero-portrait small');
        const heroFooter = hero.querySelector('.hero-footer');

        if (subItems.length) {
          tl.from(subItems, { y: 38, opacity: 0, duration: 0.78, stagger: 0.09 }, 0.36);
        }
        if (portraitImg) {
          tl.from(
            portraitImg,
            { y: 42, scale: 1.04, opacity: 0, duration: 1.05, clearProps: 'opacity' },
            0.12
          );
        }
        if (portraitCap) tl.from(portraitCap, { opacity: 0, y: 12, duration: 0.55 }, 0.65);
        if (heroFooter) tl.from(heroFooter, { opacity: 0, y: 14, duration: 0.55 }, 0.6);

        // ── 3. Hero Scroll-Scrubbed Kinetic Split-Typography & Depth ────────
        if (isHome) {
          const scrubTl = gsap.timeline({
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.3,
            },
          });

          if (lines.length >= 3) {
            scrubTl.to(lines[0], { x: -220, ease: 'none', force3D: true }, 0);
            scrubTl.to(lines[1], { x: 260, ease: 'none', force3D: true }, 0);
            scrubTl.to(lines[2], { x: -150, ease: 'none', force3D: true }, 0);
          }
          const heroPortrait = hero.querySelector('.hero-portrait');
          const heroText = hero.querySelector('.hero-text');
          if (heroPortrait) {
            scrubTl.to(heroPortrait, { y: -90, ease: 'none', force3D: true }, 0);
          }
          if (heroText) {
            scrubTl.to(heroText, { y: -50, ease: 'none', force3D: true }, 0);
          }
        }
      }

      // ── Inner Page Heroes ─────────────────────────────────────────────────
      const pageHero = root.querySelector('.page-hero');
      if (pageHero) {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out', force3D: true } });
        const bits = pageHero.querySelectorAll('.breadcrumbs, .eyebrow, h1, .lead, .case-meta, .button-row');
        const casePhoto = pageHero.querySelector('.case-photo');
        if (bits.length) tl.from(bits, { y: 38, opacity: 0, duration: 0.78, stagger: 0.075 }, 0);
        if (casePhoto) tl.from(casePhoto, { y: 40, scale: 0.96, opacity: 0, duration: 0.9 }, 0.18);
      }

      // ── 4. Stats Strip — Bold 3D Flip-In + Live Count-Up ──────────────────
      const stats = root.querySelectorAll<HTMLElement>('.stat');
      if (stats.length) {
        gsap.fromTo(
          stats,
          { y: 90, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.1,
            stagger: 0.14,
            ease: 'expo.out',
            force3D: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '.stats',
              start: 'top 86%',
              once: true,
              onEnter: () => {
                stats.forEach((st) => {
                  st.classList.add('mm-line-in');
                  const strong = st.querySelector<HTMLElement>('strong');
                  if (strong) runCountUp(strong);
                });
              },
            },
          }
        );
      }

      // ── 5. Section Heads Across Inner Pages (skip Home heads with SplitText)
      root.querySelectorAll<HTMLElement>('.section-head').forEach((head) => {
        if (head.querySelector('[data-home-animated]')) {
          const p = head.querySelector(':scope > p');
          if (p) {
            gsap.from(p, {
              y: 36,
              opacity: 0,
              duration: 0.8,
              ease: 'power4.out',
              force3D: true,
              scrollTrigger: { trigger: head, start: 'top 86%', once: true },
            });
          }
          return;
        }
        const items = head.querySelectorAll('.eyebrow, h2, p');
        if (!items.length) return;
        gsap.from(items, {
          y: 48,
          opacity: 0,
          duration: 0.82,
          stagger: 0.09,
          ease: 'power4.out',
          force3D: true,
          scrollTrigger: {
            trigger: head,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // ── 6. Home Career Facts Count-Up ─────────────────────────────────────
      const careerFacts = root.querySelectorAll<HTMLElement>('.home-career-facts span');
      if (careerFacts.length) {
        ScrollTrigger.create({
          trigger: '.home-career-facts',
          start: 'top 88%',
          once: true,
          onEnter: () => {
            careerFacts.forEach((f) => {
              const b = f.querySelector<HTMLElement>('b');
              if (b) runCountUp(b);
            });
          },
        });
      }

      // ── 7. Project & Archive Cards on Inner Pages (skip Horizontal Showcase)
      const cards = gsap.utils
        .toArray<HTMLElement>('.card', root)
        .filter((c) => !c.closest('[data-home-animated]'));
      if (cards.length) {
        gsap.set(cards, { y: 64, opacity: 0, scale: 0.94 });
        ScrollTrigger.batch(cards, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.85,
              stagger: 0.085,
              ease: 'power4.out',
              force3D: true,
              clearProps: 'transform',
            });
          },
        });
      }

      // ── 8. Brand Logo Groups (3D Flip-In Domino Wave) ─────────────────────
      root.querySelectorAll<HTMLElement>('.brand-group').forEach((grp) => {
        const logos = grp.querySelectorAll('.brand-logo');
        if (!logos.length) return;
        gsap.fromTo(
          logos,
          { y: 36, rotateY: 32, scale: 0.84, opacity: 0, transformPerspective: 800 },
          {
            y: 0,
            rotateY: 0,
            scale: 1,
            opacity: 1,
            duration: 0.72,
            stagger: 0.045,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: grp,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // ── 9. How I Work 4-Step Flow (3D Flip-Up Cascade) ────────────────────
      const flowPanels = root.querySelectorAll<HTMLElement>('.flow .mm-tilt-wrap, .flow > .panel');
      if (flowPanels.length) {
        gsap.fromTo(
          flowPanels,
          { y: 76, rotateX: -24, scale: 0.9, opacity: 0, transformPerspective: 1000 },
          {
            y: 0,
            rotateX: 0,
            scale: 1,
            opacity: 1,
            duration: 0.92,
            stagger: 0.12,
            ease: 'power4.out',
            force3D: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '.flow',
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      // ── 10. Testimonial Quote (inner pages only; Home uses SplitText) ─────
      root.querySelectorAll<HTMLElement>('.testimonial').forEach((q) => {
        if (q.querySelector('[data-home-animated]')) return;
        gsap.from(q, {
          y: 48,
          opacity: 0,
          scale: 0.96,
          duration: 0.95,
          ease: 'power4.out',
          force3D: true,
          scrollTrigger: { trigger: q, start: 'top 86%', once: true },
        });
      });

      // ── 11. Closing CTA Scroll-Scrubbed Grand Finale ──────────────────────
      const endCta = root.querySelector<HTMLElement>('.home-end-cta');
      const endCtaInner = endCta?.querySelector<HTMLElement>('.container');
      if (endCta && endCtaInner) {
        gsap.fromTo(
          endCtaInner,
          { y: 120, scale: 0.8 },
          {
            y: 0,
            scale: 1,
            ease: 'power2.out',
            force3D: true,
            scrollTrigger: {
              trigger: endCta,
              start: 'top 95%',
              end: 'top 25%',
              scrub: 0.4,
            },
          }
        );
      }

      // ── 12. Inner Page Blocks (Timeline, Case Copy, Gallery, Proofs) ──────
      const innerBlocks = gsap.utils.toArray<HTMLElement>(
        '.career-role, .case-copy, .leadership-proof, .career-mini-card, .gallery-figure, .source-text-item, .education-list > div, .proof-points > div',
        root
      );
      if (innerBlocks.length) {
        gsap.set(innerBlocks, { y: 42, opacity: 0 });
        ScrollTrigger.batch(innerBlocks, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.075,
              ease: 'power4.out',
              force3D: true,
              clearProps: 'transform',
            });
            batch.forEach((el) => {
              const strong = (el as HTMLElement).querySelector<HTMLElement>('strong');
              if (strong && el.parentElement?.classList.contains('proof-points')) {
                runCountUp(strong);
              }
            });
          },
        });
      }

      // Refresh after images settle
      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 350);
      return () => window.clearTimeout(refreshTimer);
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [pathname]);

  if (pathname.startsWith('/admin')) return null;

  return <div ref={progressRef} className="mm-scroll-progress" aria-hidden="true" />;
}
