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
 * Sticky 100dvh Process Stage (Desktop & Mobile):
 * - No top pill badges (removed per user screenshot).
 * - Exact original `.panel` design; each phase pops cleanly while previous fades to opacity: 0.
 * - Final scroll step shows ALL 4 phases side-by-side in the original `.flow` grid.
 */
export default function ProcessStackDeck({
  eyebrow,
  titleLine1,
  titleAccent,
  steps,
}: ProcessStackDeckProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const pinEl = pinRef.current;
    const stackEl = stackRef.current;
    if (!pinEl || !stackEl || steps.length === 0) return;

    const slides = gsap.utils.toArray<HTMLElement>('.mm-stack-card', stackEl);
    if (slides.length <= 1) return;

    const ctx = gsap.context(() => {
      slides.forEach((slide, i) => {
        gsap.set(slide, {
          yPercent: i === 0 ? 0 : 105,
          scale: 1,
          opacity: i === 0 ? 1 : 0,
          zIndex: i + 1,
          pointerEvents: i === 0 ? 'auto' : 'none',
        });
      });

      const count = slides.length - 1;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * Math.max(2.0, count * 0.8))}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
            }
            const idx = Math.min(slides.length - 1, Math.round(self.progress * count));
            setActiveIndex((prev) => (prev === idx ? prev : idx));
            slides.forEach((c, ci) => {
              c.style.pointerEvents = ci === idx ? 'auto' : 'none';
            });
          },
        },
      });

      for (let i = 1; i < slides.length; i++) {
        const at = i - 1;
        tl.to(
          slides[i - 1],
          {
            opacity: 0,
            scale: 0.96,
            yPercent: -6,
            duration: 0.55,
            ease: 'power2.inOut',
            force3D: true,
          },
          at
        );

        tl.fromTo(
          slides[i],
          { yPercent: 105, opacity: 0, scale: 1 },
          {
            yPercent: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            force3D: true,
          },
          at + 0.1
        );
      }
    }, pinEl);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [steps.length]);

  const isGridStep = activeIndex >= steps.length;
  const formattedIndex = isGridStep
    ? 'ALL'
    : String(activeIndex + 1).padStart(2, '0');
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
              {isGridStep ? 'ALL 4 PHASES' : 'SCROLL THROUGH PHASES ↓'}
            </span>
          </div>

          <div ref={stackRef} className="mm-stack-stage mm-orig-process-stage">
            {steps.map((step) => (
              <div key={step.num} className="mm-stack-card mm-orig-process-slot">
                <TiltCard3D maxTilt={6}>
                  <div className="panel mm-orig-process-panel">
                    <div className="num">{step.num}</div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </TiltCard3D>
              </div>
            ))}

            {/* Final Step: All 4 Phases Side-by-Side in Original .flow Grid */}
            <div className="mm-stack-card mm-finale-grid-slot">
              <div className="flow mm-process-finale-grid">
                {steps.map((step) => (
                  <div key={`grid-${step.num}`} className="panel">
                    <div className="num">{step.num}</div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
