'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION_EASE, prefersReducedMotion } from '@/lib/motion/config';
import { recommendations } from '@/lib/recommendations';
import LinkedInMark from './LinkedInMark';

gsap.registerPlugin(ScrollTrigger);

interface LinkedInRecommendationsProps {
  scrollDriven?: boolean;
}

/**
 * Exact original `.li-recs` visual design — NO scrollbars — with smooth
 * directional slide + subtle blur/scale transition animation between recommendations
 * driven by scroll (and synced with arrow/dot clicks).
 */
export default function LinkedInRecommendations({
  scrollDriven = false,
}: LinkedInRecommendationsProps) {
  const [active, setActive] = useState(0);
  const prevActiveRef = useRef(0);
  const directionRef = useRef<1 | -1>(1);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const hasInteractedRef = useRef(false);
  const activeRef = useRef(0);

  const total = recommendations.length;

  const goTo = useCallback(
    (nextIndex: number, dir: 1 | -1, syncScroll = true) => {
      if (nextIndex === activeRef.current) return;
      hasInteractedRef.current = true;
      prevActiveRef.current = activeRef.current;
      directionRef.current = dir;
      activeRef.current = nextIndex;
      setActive(nextIndex);

      if (syncScroll && scrollDriven && stRef.current) {
        const st = stRef.current;
        const progress = total > 1 ? nextIndex / (total - 1) : 0;
        const targetY = st.start + progress * (st.end - st.start);
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    },
    [scrollDriven, total]
  );

  const prev = useCallback(() => {
    goTo((active - 1 + total) % total, -1);
  }, [active, total, goTo]);

  const next = useCallback(() => {
    goTo((active + 1) % total, 1);
  }, [active, total, goTo]);

  // Sticky 100dvh scroll-driven slide advance on Home
  useEffect(() => {
    if (!scrollDriven || prefersReducedMotion()) return;
    const pinEl = pinRef.current;
    if (!pinEl) return;

    const ctx = gsap.context(() => {
      stRef.current = ScrollTrigger.create({
        trigger: pinEl,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * 2.6)}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(total - 1, Math.floor(self.progress * total));
          if (idx !== activeRef.current) {
            hasInteractedRef.current = true;
            prevActiveRef.current = activeRef.current;
            directionRef.current = idx > activeRef.current ? 1 : -1;
            activeRef.current = idx;
            setActive(idx);
          }
        },
      });
    }, pinEl);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      window.clearTimeout(refreshId);
      stRef.current = null;
      ctx.revert();
    };
  }, [scrollDriven, total]);

  // Smooth outgoing + incoming directional slide transition between recommendations
  useEffect(() => {
    if (!hasInteractedRef.current || prefersReducedMotion()) return;
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>('.li-card'));
    const incoming = cards[active];
    const outgoing = cards[prevActiveRef.current];
    const dir = directionRef.current;

    const tweens: gsap.core.Tween[] = [];

    if (outgoing && outgoing !== incoming) {
      tweens.push(
        gsap.fromTo(
          outgoing,
          { x: 0, opacity: 1, scale: 1 },
          {
            x: -dir * 38,
            opacity: 0,
            scale: 0.97,
            duration: 0.34,
            ease: 'power2.in',
            force3D: true,
            clearProps: 'transform',
          }
        )
      );
    }

    if (incoming) {
      tweens.push(
        gsap.fromTo(
          incoming,
          { x: dir * 48, opacity: 0, scale: 0.97 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.58,
            ease: MOTION_EASE.expo,
            force3D: true,
            clearProps: 'transform,opacity',
          }
        )
      );
    }

    return () => {
      tweens.forEach((tw) => tw.kill());
    };
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  };

  const cardBody = (
    <div
      className="li-recs"
      tabIndex={0}
      onKeyDown={onKeyDown}
      role="region"
      aria-label="LinkedIn Recommendations"
    >
      <div className="li-recs-header">
        <LinkedInMark className="li-logo" />
        <span className="li-recs-label">LinkedIn Recommendations</span>
      </div>

      {/* All cards rendered in the same grid cell — height = tallest card, zero scrollbars */}
      <div ref={trackRef} className="li-track">
        {recommendations.map((rec, i) => (
          <div key={i} className={`li-card${i === active ? ' active' : ''}`} aria-hidden={i !== active}>
            <blockquote className="li-quote">&ldquo;{rec.quote}&rdquo;</blockquote>
            <div className="li-author">
              <strong className="li-name">{rec.name}</strong>
              <span className="li-role">{rec.role}</span>
              <span className="li-rel">{rec.relationship}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="li-controls">
        <button className="li-arrow" type="button" onClick={prev} aria-label="Previous recommendation">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <div className="li-dots">
          {recommendations.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`li-dot${i === active ? ' active' : ''}`}
              onClick={() => goTo(i, i >= active ? 1 : -1)}
              aria-label={`Go to recommendation ${i + 1}`}
            />
          ))}
        </div>
        <button className="li-arrow" type="button" onClick={next} aria-label="Next recommendation">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      <p className="li-counter">
        {active + 1} / {recommendations.length}
      </p>
    </div>
  );

  if (!scrollDriven) return cardBody;

  return (
    <div ref={pinRef} className="mm-recs-pin">
      <div className="container">{cardBody}</div>
    </div>
  );
}
