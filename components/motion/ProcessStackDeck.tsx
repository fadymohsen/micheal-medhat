'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TiltCard3D from './TiltCard3D';
import SplitText from './SplitText';

gsap.registerPlugin(ScrollTrigger);

export interface ProcessStepItem {
  num: string;
  title: string;
  body: string;
}

interface ProcessStackDeckProps {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  steps: ProcessStepItem[];
}

/**
 * Sticky 100dvh 4-Column Process Row (Desktop & Mobile):
 * Displays all 4 phases side-by-side in the exact original `.flow` grid;
 * scrolling pops each card (`01` -> `02` -> `03` -> `04`) sequentially into place
 * with its gold top hairline while earlier cards remain cleanly visible beside it.
 */
export default function ProcessStackDeck({
  eyebrow,
  titleLine1,
  titleAccent,
  steps,
}: ProcessStackDeckProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [revealedCount, setRevealedCount] = useState(1);

  useEffect(() => {
    const pinEl = pinRef.current;
    const gridEl = gridRef.current;
    if (!pinEl || !gridEl || steps.length === 0) return;

    const cards = gsap.utils.toArray<HTMLElement>('.mm-process-pop-card', gridEl);
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.set(cards, { opacity: 0, y: 56, scale: 0.92 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 1.85)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.15,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
            }
            const count = Math.min(
              cards.length,
              Math.max(1, Math.ceil(self.progress * cards.length))
            );
            setRevealedCount((prev) => (prev === count ? prev : count));
            cards.forEach((c, idx) => {
              const panel = c.querySelector('.panel');
              if (panel) {
                if (idx < count) panel.classList.add('mm-line-in');
                else panel.classList.remove('mm-line-in');
              }
            });
          },
        },
      });

      cards.forEach((card, i) => {
        tl.to(
          card,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.25)',
            force3D: true,
          },
          i * 0.65
        );
      });
    }, pinEl);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [steps.length]);

  const formattedIndex = String(revealedCount).padStart(2, '0');
  const formattedTotal = String(steps.length).padStart(2, '0');

  return (
    <section
      className="mm-stack-section mm-process-stack"
      style={{ background: 'var(--bg2)' }}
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
          </div>

          <div className="mm-stack-meta">
            <span className="mm-hscroll-counter">
              <strong>{formattedIndex}</strong> / {formattedTotal}
            </span>
            <div className="mm-hscroll-rail" aria-hidden="true">
              <div ref={barRef} className="mm-hscroll-fill" />
            </div>
            <span className="mm-stack-hint">
              {revealedCount >= steps.length ? 'ALL 4 PHASES' : 'SCROLL THROUGH PHASES ↓'}
            </span>
          </div>

          <div className="mm-stack-stage mm-process-row-stage">
            <div ref={gridRef} className="flow mm-process-finale-grid">
              {steps.map((step) => (
                <div key={step.num} className="mm-process-pop-card">
                  <TiltCard3D maxTilt={6}>
                    <div className="panel" style={{ height: '100%' }}>
                      <div className="num">{step.num}</div>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                  </TiltCard3D>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
