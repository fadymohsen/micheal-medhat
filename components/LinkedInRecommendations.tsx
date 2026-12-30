'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION_EASE, prefersReducedMotion } from '@/lib/motion/config';

gsap.registerPlugin(ScrollTrigger);

const recommendations = [
  {
    name: 'Amal A.',
    role: 'Marketing & Advertising @ InterMark Network | Certified Digital Marketing Professional',
    relationship: 'Same team · December 2024',
    quote:
      'Michael is a dynamic creative director who turns ideas into stunning visuals. Leads teams with passion and drives innovative campaigns. Transforms brands through strategic creativity. We went together through successful and buzzing campaigns because of his dedication, hard working and brilliant ideas. ALWAYS OUT OF THE BOX.',
  },
  {
    name: 'Sherry Sherif',
    role: 'Creative Team Lead — Copy Based / Songwriter',
    relationship: 'Reported to Michael directly · May 2021',
    quote:
      "I've worked with Michael for a year and having dealt with many managers throughout my work experience made me see how Michael is talented as a leader and a manager with a creative vision. He has a wide knowledge and is very patient while dealing with his team. He never gives up and has a solution to every upcoming problem, besides his ability to come up with a creative idea in a short time — crazy ideas just pop up while you speak. He's very dedicated to work and passionate about what he does. That's why I really enjoyed working in his team, learned a lot from him, and would surely recommend anyone to work with him.",
  },
  {
    name: 'Mariam Selim',
    role: 'Mazora Senior Group Brand Manager at Globe International · Reported directly to CEO',
    relationship: 'Different teams · October 2021',
    quote:
      'I would like to thank Michael not for the level of ownership as he has been showing, yet he always shows a role model in dedication with the same passion and enthusiasm to deliver a winning project. He is a role model in dedication, passion, enthusiasm, ownership and commitment.',
  },
  {
    name: 'Omar Al-arnosy',
    role: 'CMO at Roboost',
    relationship: 'Same team · June 2021',
    quote:
      'I was very fortunate to work alongside Michael. Working with a creative and strategic thinker at the same time was a great experience, and gave me a lot to learn from. His strong work ethic and determination were always inspirational to all the people around him. He constantly pushed himself to learn new things, challenging his comfort zone, and constantly going the extra mile.\n\nHis expertise as a creative director and strategic thinker is considerable and it helped our team to come up with stronger ideas and enhance different projects.\n\nHis contribution to the company was undeniably valuable. I highly recommend Michael as a creative director and would love to work together again.',
  },
  {
    name: 'Sara Badaoui',
    role: 'Brand Director at almatar | المطار',
    relationship: 'Different teams · April 2020',
    quote:
      'It is a pleasure working with Michael for around 9 months now. Michael is extremely creative, innovative and hardworking. I\'ve never heard Michael say "This is not applicable" or "This won\'t happen". Michael always finds a way to exceed expectations. Keep up the great work!',
  },
  {
    name: 'Amr Kamal',
    role: 'Managing Director at Outofzfox',
    relationship: 'Direct manager · October 2022',
    quote:
      'Michael was consistently passionate and invested special effort in every project he touched. He presented ideas professionally and had a rare ability to bring out the creativity in those around him.',
  },
  {
    name: 'Waleed Faizy',
    role: 'Creative Director | Head of Media Production | Creative Technology, AI Filmmaking & Interactive Experiences',
    relationship: 'Different teams · November 2021',
    quote:
      'Michael is a hard worker and creative person, we collaborate on a lot of projects and did a really good job. Michael will be a winning card for any organisation cause he is a super dedicated and talented character. Wish you the best of luck in your career.',
  },
  {
    name: 'Mohamed Youssef',
    role: 'UI/UX Design Lead | IxDF™',
    relationship: 'Senior to Michael (not direct manager) · ~3 years at InterMark Network · March 2020',
    quote:
      'It is with much enthusiasm that I recommend Michael Medhat as a Creative and Art Director.\n\nI was working with Michael for almost 3 years @ InterMark Network and the two most outstanding characteristics is his creativity and sense of humor. Sometimes he seems to pull his ideas out of the air, though during our communication I discovered his vast knowledge in many spheres, as well as his ability to form associations between objects or subjects that at first seem to have nothing in common.\n\nTherefore, based on such personality traits of Michael, as creativity, communicability, erudition, punctuality, leadership, the ability to work in a team, and also considering his skills in visual arts, he is a perfect for the Creativity and Art Direction.',
  },
];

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
        <svg className="li-logo" viewBox="0 0 24 24" fill="currentColor" aria-label="LinkedIn">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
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
