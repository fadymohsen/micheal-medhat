'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isFinePointer, MOTION_BP, MOTION_EASE, prefersReducedMotion } from '@/lib/motion/config';
import { destroyLenis, initLenis, pauseLenis, resumeLenis } from '@/lib/motion/lenis';
import CustomCursor from './motion/CustomCursor';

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
    duration: 1.2,
    ease: MOTION_EASE.smooth,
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

  // Singleton Lenis lifecycle across public routes
  useEffect(() => {
    if (pathname.startsWith('/admin') || prefersReducedMotion()) return;

    initLenis();

    // Pause Lenis when lightbox opens or mobile nav opens; support Escape on lightbox
    const observer = new MutationObserver(() => {
      const lightboxOpen = Boolean(document.querySelector('.lightbox[aria-hidden="false"]'));
      const navOpen = Boolean(document.querySelector('.nav.open, #mobileNav.open'));
      if (lightboxOpen || navOpen) {
        pauseLenis();
      } else {
        resumeLenis();
      }
    });

    observer.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ['aria-hidden', 'class'],
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const closeBtn = document.querySelector<HTMLButtonElement>('.lightbox[aria-hidden="false"] .lightbox-close, .lightbox[aria-hidden="false"] button');
        if (closeBtn) closeBtn.click();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      observer.disconnect();
      destroyLenis();
    };
  }, [pathname.startsWith('/admin')]);

  // Route-scoped GSAP choreography
  useEffect(() => {
    if (pathname.startsWith('/admin') || prefersReducedMotion()) return;

    const root = document.getElementById('main');
    if (!root) return;

    const cleanups: (() => void)[] = [];
    const finePointer = isFinePointer();
    const isHome = pathname === '/';
    const isWork = pathname === '/work';
    const isExperience = pathname === '/experience';
    const isCaseStudy = pathname.startsWith('/case-studies/');

    const ctx = gsap.context(() => {
      // ── 1. Top Scroll Progress Hairline (strictly scaleX) ─────────────────
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.25,
            },
          }
        );
      }

      // ── 2. Global Magnetic Pull on Header Brandmark, Theme Pills & CTAs ───
      if (finePointer) {
        const magneticTargets = Array.from(
          document.querySelectorAll<HTMLElement>('.btn, .brandmark, .theme-pills')
        );
        magneticTargets.forEach((el) => {
          const isEndCta = Boolean(el.closest('.home-end-cta, .footer'));
          const pull = isEndCta ? 10 : 8;
          const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: MOTION_EASE.strong });
          const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: MOTION_EASE.strong });

          const onMove = (e: MouseEvent) => {
            const rect = el.getBoundingClientRect();
            const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
            const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
            xTo(gsap.utils.clamp(-1, 1, dx) * pull);
            yTo(gsap.utils.clamp(-1, 1, dy) * pull);
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          el.addEventListener('mousemove', onMove, { passive: true });
          el.addEventListener('mouseleave', onLeave);
          cleanups.push(() => {
            el.removeEventListener('mousemove', onMove);
            el.removeEventListener('mouseleave', onLeave);
          });
        });
      }

      // ── 3. Homepage Section 1: Hero Curtain, Mouse Parallax & Scroll Exit ──
      const hero = root.querySelector<HTMLElement>('.hero');
      if (hero) {
        const subItems = hero.querySelectorAll<HTMLElement>('.lead, .hero-support-line, .button-row');
        const portraitImg = hero.querySelector<HTMLElement>('.hero-portrait img');
        const portraitCap = hero.querySelector<HTMLElement>('.hero-portrait small');
        const heroFooter = hero.querySelector<HTMLElement>('.hero-footer');
        const heroAura = hero.querySelector<HTMLElement>('.mm-hero-aura');

        const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.expo, force3D: true } });

        if (subItems.length) {
          tl.fromTo(
            subItems,
            { y: 32, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, stagger: 0.09, clearProps: 'transform,opacity' },
            0.3
          );
        }
        if (portraitImg) {
          tl.fromTo(
            portraitImg,
            { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.06 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              duration: 1.1,
              ease: MOTION_EASE.curtain,
              clearProps: 'clipPath,transform',
            },
            0.12
          );
        }
        if (portraitCap) {
          tl.fromTo(
            portraitCap,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.6, clearProps: 'transform,opacity' },
            0.65
          );
        }
        if (heroFooter) {
          tl.fromTo(
            heroFooter,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.6, clearProps: 'transform,opacity' },
            0.6
          );
        }

        // Subtle desktop mouse parallax (±10px on portrait & aura)
        if (finePointer && portraitImg) {
          const pX = gsap.quickTo(portraitImg, 'x', { duration: 0.5, ease: MOTION_EASE.strong });
          const pY = gsap.quickTo(portraitImg, 'y', { duration: 0.5, ease: MOTION_EASE.strong });
          const aX = heroAura ? gsap.quickTo(heroAura, 'x', { duration: 0.7, ease: MOTION_EASE.strong }) : null;
          const aY = heroAura ? gsap.quickTo(heroAura, 'y', { duration: 0.7, ease: MOTION_EASE.strong }) : null;

          const onHeroMove = (e: MouseEvent) => {
            const rect = hero.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            pX(nx * 20);
            pY(ny * 20);
            aX?.(nx * 26);
            aY?.(ny * 18);
          };
          const onHeroLeave = () => {
            pX(0);
            pY(0);
            aX?.(0);
            aY?.(0);
          };

          hero.addEventListener('mousemove', onHeroMove, { passive: true });
          hero.addEventListener('mouseleave', onHeroLeave);
          cleanups.push(() => {
            hero.removeEventListener('mousemove', onHeroMove);
            hero.removeEventListener('mouseleave', onHeroLeave);
          });
        }

        // Scroll-out mask drift (yPercent: -12, opacity: 1 -> 0.25, scrub: 0.7)
        if (isHome) {
          const heroGrid = hero.querySelector<HTMLElement>('.hero-grid');
          if (heroGrid) {
            gsap.fromTo(
              heroGrid,
              { yPercent: 0, opacity: 1 },
              {
                yPercent: -12,
                opacity: 0.25,
                ease: 'none',
                force3D: true,
                scrollTrigger: {
                  trigger: hero,
                  start: 'top top',
                  end: 'bottom top',
                  scrub: 0.7,
                },
              }
            );
          }
        }
      }

      // ── 4. Inner Page Heroes & Case Study Artwork Curtain ─────────────────
      const pageHero = root.querySelector<HTMLElement>('.page-hero');
      if (pageHero) {
        const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.expo, force3D: true } });
        const bits = pageHero.querySelectorAll<HTMLElement>(
          '.breadcrumbs, .eyebrow, h1, .lead, .case-meta, .button-row'
        );
        const casePhoto = pageHero.querySelector<HTMLElement>('.case-photo');
        if (bits.length) {
          tl.fromTo(
            bits,
            { y: 32, skewY: 2, opacity: 0 },
            { y: 0, skewY: 0, opacity: 1, duration: 0.85, stagger: 0.075, clearProps: 'transform,opacity' },
            0
          );
        }
        if (casePhoto) {
          tl.fromTo(
            casePhoto,
            { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.06 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              duration: 1.0,
              ease: MOTION_EASE.curtain,
              clearProps: 'clipPath,transform',
            },
            0.16
          );
        }
      }

      // ── 5. Stats Strip — Hairline Draw + Staggered Rise (StatCounter owns numbers)
      const stats = root.querySelectorAll<HTMLElement>('.stat');
      if (stats.length) {
        gsap.fromTo(
          stats,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: MOTION_EASE.expo,
            force3D: true,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.stats',
              start: 'top 85%',
              once: true,
              onEnter: () => {
                stats.forEach((st) => st.classList.add('mm-line-in'));
              },
            },
          }
        );
      }

      // ── 6. Section Heads (Inner Pages) ────────────────────────────────────
      root.querySelectorAll<HTMLElement>('.section-head').forEach((head) => {
        if (head.querySelector('[data-home-animated]')) {
          const p = head.querySelector<HTMLElement>(':scope > p');
          if (p) {
            gsap.fromTo(
              p,
              { y: 28, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: MOTION_EASE.expo,
                clearProps: 'transform,opacity',
                scrollTrigger: { trigger: head, start: 'top 86%', once: true },
              }
            );
          }
          return;
        }
        const items = head.querySelectorAll<HTMLElement>('.eyebrow, h2, p');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 36, skewY: 2, opacity: 0 },
          {
            y: 0,
            skewY: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: MOTION_EASE.expo,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: head, start: 'top 86%', once: true },
          }
        );
      });

      // ── 7. Home Career Facts Count-Up ─────────────────────────────────────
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

      // ── 8. Brands Grid Batch Reveal (Home & /brands) ──────────────────────
      const brandItems = gsap.utils.toArray<HTMLElement>('.brand-grid > *', root);
      if (brandItems.length) {
        gsap.set(brandItems, { y: 20, opacity: 0 });
        ScrollTrigger.batch(brandItems, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.035,
              ease: MOTION_EASE.expo,
              force3D: true,
              clearProps: 'transform,opacity',
            });
          },
        });
      }

      // ── 9. 04 / HOW I WORK — Accent Hairline Draw + Staggered Rise ────────
      const flowPanels = root.querySelectorAll<HTMLElement>('.flow .panel');
      if (flowPanels.length) {
        gsap.fromTo(
          flowPanels,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: MOTION_EASE.expo,
            force3D: true,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.flow',
              start: 'top 85%',
              once: true,
              onEnter: () => {
                flowPanels.forEach((p, i) => {
                  window.setTimeout(() => p.classList.add('mm-line-in'), i * 100);
                });
              },
            },
          }
        );
      }

      // ── 10. Closing CTA (.home-end-cta) ───────────────────────────────────
      const endCta = root.querySelector<HTMLElement>('.home-end-cta');
      if (endCta) {
        const heading = endCta.querySelector<HTMLElement>('h2');
        const rest = endCta.querySelectorAll<HTMLElement>('.eyebrow, p, .button-row');
        if (heading) {
          gsap.fromTo(
            heading,
            { y: 44, skewY: 3, opacity: 0 },
            {
              y: 0,
              skewY: 0,
              opacity: 1,
              duration: 0.95,
              ease: MOTION_EASE.expo,
              force3D: true,
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: endCta, start: 'top 84%', once: true },
            }
          );
        }
        if (rest.length) {
          gsap.fromTo(
            rest,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.08,
              ease: MOTION_EASE.expo,
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: endCta, start: 'top 82%', once: true },
            }
          );
        }
      }

      // ── 11. /work — 3-Speed Asymmetric Parallax on Featured Grid (Desktop) ─
      if (isWork) {
        const mm = gsap.matchMedia();
        mm.add(MOTION_BP.desktop, () => {
          const featuredCards = gsap.utils.toArray<HTMLElement>('.mm-work-featured-grid > *', root);
          const offsets = [-12, -28, -44];
          featuredCards.forEach((card, idx) => {
            const col = idx % 3;
            gsap.fromTo(
              card,
              { y: 0 },
              {
                y: offsets[col],
                ease: 'none',
                force3D: true,
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.9,
                },
              }
            );
          });
        });
        cleanups.push(() => mm.revert());
      }

      // ── 12. /experience — Continuous Timeline Rail + Sticky Era + Role Skew
      if (isExperience) {
        const timeline = root.querySelector<HTMLElement>('.career-timeline');
        if (timeline) {
          const rail = document.createElement('div');
          rail.className = 'mm-timeline-rail';
          rail.setAttribute('aria-hidden', 'true');
          const fill = document.createElement('div');
          fill.className = 'mm-timeline-rail-fill';
          rail.appendChild(fill);
          timeline.prepend(rail);

          const eraBadge = document.createElement('div');
          eraBadge.className = 'mm-era-sticky';
          eraBadge.setAttribute('aria-hidden', 'true');
          timeline.prepend(eraBadge);

          cleanups.push(() => {
            rail.remove();
            eraBadge.remove();
          });

          gsap.fromTo(
            fill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: timeline,
                start: 'top 75%',
                end: 'bottom 65%',
                scrub: 0.5,
              },
            }
          );

          const roles = gsap.utils.toArray<HTMLElement>('.career-role', timeline);
          const setEra = (text: string) => {
            if (!text || eraBadge.textContent === text) return;
            eraBadge.style.opacity = '0';
            window.setTimeout(() => {
              eraBadge.textContent = text;
              eraBadge.style.opacity = '1';
            }, 110);
          };

          roles.forEach((role, idx) => {
            const period = role.querySelector('.career-rail span:last-child')?.textContent?.trim() || '';
            const company = role.querySelector('.eyebrow')?.textContent?.trim() || '';
            const label = period && company ? `${period} · ${company}` : period || company;

            if (idx === 0 && label) {
              eraBadge.textContent = label;
              eraBadge.style.opacity = '1';
            }

            ScrollTrigger.create({
              trigger: role,
              start: 'top 52%',
              end: 'bottom 45%',
              onEnter: () => setEra(label),
              onEnterBack: () => setEra(label),
            });

            gsap.fromTo(
              role,
              { y: 28, skewY: 2, opacity: 0 },
              {
                y: 0,
                skewY: 0,
                opacity: 1,
                duration: 0.85,
                ease: MOTION_EASE.expo,
                force3D: true,
                clearProps: 'transform,opacity',
                scrollTrigger: { trigger: role, start: 'top 86%', once: true },
              }
            );
          });
        }
      }

      // ── 13. /case-studies/* — 3-Speed Asymmetric Gallery Parallax (Desktop)
      if (isCaseStudy) {
        const mm = gsap.matchMedia();
        mm.add(MOTION_BP.desktop, () => {
          const figures = gsap.utils.toArray<HTMLElement>('.gallery-figure', root);
          const offsets = [-10, -20, -32];
          figures.forEach((fig, idx) => {
            gsap.fromTo(
              fig,
              { y: 0 },
              {
                y: offsets[idx % 3],
                ease: 'none',
                force3D: true,
                scrollTrigger: {
                  trigger: fig,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.85,
                },
              }
            );
          });
        });
        cleanups.push(() => mm.revert());
      }

      // ── 14. Subpage Editorial Photos Curtain Reveal (/about, /experience) ──
      if (!isHome) {
        root.querySelectorAll<HTMLElement>('.editorial-photo, .about-photo').forEach((photo) => {
          if (photo.hasAttribute('data-home-animated')) return;
          gsap.fromTo(
            photo,
            { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.05 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              duration: 1.0,
              ease: MOTION_EASE.curtain,
              clearProps: 'clipPath,transform',
              scrollTrigger: { trigger: photo, start: 'top 85%', once: true },
            }
          );
        });
      }

      // ── 15. Inner-Page Cards, Capabilities, Testimonials & Blocks ─────────
      const cards = gsap.utils
        .toArray<HTMLElement>('.card', root)
        .filter((c) => !c.closest('[data-home-animated]'));
      if (cards.length) {
        gsap.set(cards, { y: 36, opacity: 0 });
        ScrollTrigger.batch(cards, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.06,
              ease: MOTION_EASE.expo,
              force3D: true,
              clearProps: 'transform,opacity',
            });
          },
        });
      }

      const innerBlocks = gsap.utils
        .toArray<HTMLElement>(
          '.case-copy, .leadership-proof, .career-mini-card, .gallery-figure, .source-text-item, .education-list > div, .proof-points > div, .panel:not(.flow .panel), .contact-form .field, .contact-form label',
          root
        )
        .filter((el) => !el.closest('[data-home-animated]'));
      if (innerBlocks.length) {
        gsap.set(innerBlocks, { y: 28, opacity: 0 });
        ScrollTrigger.batch(innerBlocks, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.06,
              ease: MOTION_EASE.expo,
              force3D: true,
              clearProps: 'transform,opacity',
            });
            batch.forEach((el) => {
              el.classList.add('mm-line-in');
              const strong = (el as HTMLElement).querySelector<HTMLElement>('strong');
              if (strong && el.parentElement?.classList.contains('proof-points')) {
                runCountUp(strong);
              }
            });
          },
        });
      }

      // Refresh ScrollTrigger anchors after Next.js route navigation & images settle
      const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 350);
      cleanups.push(() => {
        cancelAnimationFrame(rafId);
        window.clearTimeout(refreshTimer);
      });
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [pathname]);

  if (pathname.startsWith('/admin')) return null;

  return (
    <>
      <div ref={progressRef} className="mm-scroll-progress" aria-hidden="true" />
      <CustomCursor />
    </>
  );
}
