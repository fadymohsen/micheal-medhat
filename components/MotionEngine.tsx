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
    if (pathname.startsWith('/admin')) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.getElementById('main');
    if (!root) return;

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

      if (reducedMotion) return;

      const isHome = pathname === '/';

      // ── 2. Hero Entrance Choreography (Immediate on Load) ─────────────────
      const hero = root.querySelector('.hero');
      if (hero) {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out', force3D: true } });

        const eyebrow = hero.querySelector('.eyebrow');
        const lines = hero.querySelectorAll('h1 span');
        const subItems = hero.querySelectorAll('.lead, .hero-support-line, .button-row');
        const portraitImg = hero.querySelector('.hero-portrait img');
        const portraitCap = hero.querySelector('.hero-portrait small');
        const heroFooter = hero.querySelector('.hero-footer');

        if (eyebrow) tl.from(eyebrow, { y: 26, opacity: 0, duration: 0.65 }, 0);
        if (lines.length) {
          tl.from(
            lines,
            { y: 74, skewY: 3, opacity: 0, duration: 0.92, stagger: 0.11 },
            0.08
          );
        }
        if (subItems.length) {
          tl.from(subItems, { y: 34, opacity: 0, duration: 0.72, stagger: 0.09 }, 0.34);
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
              scrub: 0.75,
            },
          });

          if (lines.length >= 3) {
            scrubTl.to(lines[0], { x: -64, ease: 'none', force3D: true }, 0);
            scrubTl.to(lines[1], { x: 76, ease: 'none', force3D: true }, 0);
            scrubTl.to(lines[2], { x: -46, ease: 'none', force3D: true }, 0);
          }
          if (portraitImg) {
            // Subtle upward zoom — stays cleanly inside hero frame!
            scrubTl.to(portraitImg, { y: -28, scale: 1.06, ease: 'none', force3D: true }, 0);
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

      // ── 4. Stats Strip + Live Count-Up ────────────────────────────────────
      const stats = root.querySelectorAll<HTMLElement>('.stat');
      if (stats.length) {
        gsap.from(stats, {
          y: 54,
          opacity: 0,
          scale: 0.94,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power4.out',
          force3D: true,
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
        });
      }

      // ── 5. Section Heads Across All Pages ─────────────────────────────────
      root.querySelectorAll<HTMLElement>('.section-head').forEach((head) => {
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

      // ── 6. Home Career Preview & Behind-the-Work Parallax Photos ──────────
      root.querySelectorAll<HTMLElement>('.home-career-photo, .about-photo').forEach((frame) => {
        gsap.from(frame, {
          y: 56,
          opacity: 0,
          scale: 0.95,
          duration: 0.95,
          ease: 'power4.out',
          force3D: true,
          scrollTrigger: {
            trigger: frame,
            start: 'top 85%',
            once: true,
          },
        });

        const img = frame.querySelector('img');
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -7, scale: 1.12 },
            {
              yPercent: 7,
              scale: 1.04,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: frame,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.85,
              },
            }
          );
        }
      });

      // Home career roles & facts
      const currentRoles = root.querySelectorAll<HTMLElement>('.home-current-roles > div');
      if (currentRoles.length) {
        gsap.from(currentRoles, {
          x: -44,
          opacity: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: 'power4.out',
          force3D: true,
          scrollTrigger: {
            trigger: '.home-current-roles',
            start: 'top 86%',
            once: true,
          },
        });
      }

      const careerFacts = root.querySelectorAll<HTMLElement>('.home-career-facts span');
      if (careerFacts.length) {
        gsap.from(careerFacts, {
          y: 28,
          opacity: 0,
          duration: 0.68,
          stagger: 0.1,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: '.home-career-facts',
            start: 'top 88%',
            once: true,
            onEnter: () => {
              careerFacts.forEach((f) => {
                const b = f.querySelector<HTMLElement>('b');
                if (b) runCountUp(b);
              });
            },
          },
        });
      }

      // Split text slide-in
      root.querySelectorAll<HTMLElement>('.split > div:first-child').forEach((el) => {
        gsap.from(el, {
          x: -54,
          opacity: 0,
          duration: 0.9,
          ease: 'power4.out',
          force3D: true,
          scrollTrigger: { trigger: el, start: 'top 84%', once: true },
        });
      });

      // ── 7. Project & Archive Cards (GSAP ScrollTrigger.batch = 60fps!) ────
      const cards = gsap.utils.toArray<HTMLElement>('.card', root);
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

      // ── 8. Brand Logo Groups (Rapid Domino Wave) ──────────────────────────
      root.querySelectorAll<HTMLElement>('.brand-group').forEach((grp) => {
        const logos = grp.querySelectorAll('.brand-logo');
        if (!logos.length) return;
        gsap.from(logos, {
          y: 30,
          scale: 0.88,
          opacity: 0,
          duration: 0.62,
          stagger: 0.04,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: grp,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // ── 9. How I Work 4-Step Flow ─────────────────────────────────────────
      const flowPanels = root.querySelectorAll<HTMLElement>('.flow .panel');
      if (flowPanels.length) {
        gsap.from(flowPanels, {
          y: 66,
          scale: 0.93,
          opacity: 0,
          duration: 0.86,
          stagger: 0.11,
          ease: 'power4.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.flow',
            start: 'top 84%',
            once: true,
          },
        });
      }

      // ── 10. Testimonial Quote ─────────────────────────────────────────────
      root.querySelectorAll<HTMLElement>('.testimonial').forEach((q) => {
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
          { y: 50, scale: 0.92, opacity: 0.35 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            force3D: true,
            scrollTrigger: {
              trigger: endCta,
              start: 'top 92%',
              end: 'top 42%',
              scrub: 0.7,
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
      ctx.revert();
    };
  }, [pathname]);

  if (pathname.startsWith('/admin')) return null;

  return <div ref={progressRef} className="mm-scroll-progress" aria-hidden="true" />;
}
