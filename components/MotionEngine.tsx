'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

function animateCountUp(el: HTMLElement) {
  if (el.dataset.counted === '1') return;
  const raw = (el.textContent || '').trim();
  const match = raw.match(/^([^\d]*)(\d+)([^\d]*)$/);
  if (!match) return;

  el.dataset.counted = '1';
  const [, prefix, numStr, suffix] = match;
  const target = parseInt(numStr, 10);
  if (Number.isNaN(target) || target <= 1) return;

  const duration = Math.min(1200, Math.max(650, target * 14));
  const start = performance.now();

  function tick(now: number) {
    const t = Math.min(1, (now - start) / duration);
    // Exponential ease-out
    const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    const val = Math.round(target * eased);
    el.textContent = `${prefix}${val}${suffix}`;
    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = raw;
    }
  }

  requestAnimationFrame(tick);
}

export default function MotionEngine() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.getElementById('main');
    if (!root) return;

    // ── 1. Top Scroll Progress Bar + Subtle Hero/Editorial Parallax ─────────
    let rafId = 0;
    const heroPortraitImg = root.querySelector<HTMLElement>('.hero-portrait img');

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${ratio})`;
        }

        if (!reducedMotion && heroPortraitImg && scrollTop < 900) {
          const offset = Math.round(scrollTop * 0.14);
          heroPortraitImg.style.transform = `translate3d(0, ${offset}px, 0)`;
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (reducedMotion) {
      return () => {
        window.removeEventListener('scroll', onScroll);
        if (rafId) cancelAnimationFrame(rafId);
      };
    }

    // ── 2. Tag elements with animation types & stagger delays ───────────────
    const assign = (
      selector: string,
      anim: string,
      staggerMs = 0,
      maxStaggerItems = 8,
      baseDelay = 0
    ) => {
      const nodes = root.querySelectorAll<HTMLElement>(selector);
      nodes.forEach((el, idx) => {
        if (el.dataset.anim) return;
        el.dataset.anim = anim;
        const delay = baseDelay + (staggerMs > 0 ? (idx % maxStaggerItems) * staggerMs : 0);
        if (delay > 0) el.style.setProperty('--anim-delay', `${delay}ms`);
      });
    };

    // Hero dramatic entrance
    assign('.hero .eyebrow, .page-hero .breadcrumbs, .page-hero .eyebrow', 'rise', 40, 4, 0);
    assign('.hero h1 span', 'headline', 95, 4, 60);
    assign('.page-hero h1', 'headline', 0, 1, 70);
    assign(
      '.hero .lead, .hero .hero-support-line, .hero .button-row, .hero .hero-footer',
      'rise',
      75,
      4,
      210
    );
    assign(
      '.page-hero .lead, .page-hero .case-meta, .page-hero .button-row',
      'rise',
      70,
      4,
      160
    );
    assign('.hero-portrait', 'portrait', 0, 1, 100);

    // Section headers & titles
    assign('.section-head .eyebrow, .section-head h2, .section-head p', 'rise', 70, 3, 0);
    assign('.home-end-cta .eyebrow, .home-end-cta h2, .home-end-cta p, .home-end-cta .button-row', 'rise', 70, 4, 0);

    // Curtain image reveals
    assign('.editorial-photo, .about-photo, .case-photo, .gallery-figure', 'curtain', 75, 4, 0);

    // Cards, panels, stats, brand tiles, timeline
    assign('.stat', 'card', 75, 4, 0);
    assign('.card', 'card', 65, 6, 0);
    assign('.brand-logo', 'tile', 32, 12, 0);
    assign('.panel, .leadership-proof, .career-mini-card, .source-text-item', 'card', 65, 6, 0);
    assign('.career-role, .case-copy, .education-list > div, .proof-points > div', 'slide-left', 60, 6, 0);
    assign('.testimonial, .quote-credit, .notice, .home-current-roles > div, .home-career-copy', 'rise', 65, 4, 0);

    // ── 3. IntersectionObserver to trigger reveals + stat count-ups ─────────
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add('is-visible');
          observer.unobserve(el);

          // Trigger number count-up for stats & proof points
          if (el.classList.contains('stat') || el.parentElement?.classList.contains('proof-points')) {
            const strong = el.querySelector<HTMLElement>('strong');
            if (strong) animateCountUp(strong);
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    );

    const observeAll = () => {
      const targets = root.querySelectorAll<HTMLElement>('[data-anim]:not(.is-visible)');
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          requestAnimationFrame(() => {
            el.classList.add('is-visible');
            if (el.classList.contains('stat') || el.parentElement?.classList.contains('proof-points')) {
              const strong = el.querySelector<HTMLElement>('strong');
              if (strong) animateCountUp(strong);
            }
          });
        } else {
          observer.observe(el);
        }
      });
    };

    observeAll();

    // Watch for dynamically filtered cards (e.g. Work page search/filter chips)
    const mut = new MutationObserver(() => {
      const freshCards = root.querySelectorAll<HTMLElement>('.card:not([data-anim])');
      freshCards.forEach((el, idx) => {
        el.dataset.anim = 'card';
        el.style.setProperty('--anim-delay', `${(idx % 6) * 45}ms`);
        requestAnimationFrame(() => el.classList.add('is-visible'));
      });
    });
    mut.observe(root, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      mut.disconnect();
    };
  }, [pathname]);

  if (pathname.startsWith('/admin')) return null;

  return <div ref={progressRef} className="mm-scroll-progress" aria-hidden="true" />;
}
