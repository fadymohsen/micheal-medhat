'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION_EASE, prefersReducedMotion } from '@/lib/motion/config';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxMediaProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  as?: 'div' | 'figure';
}

/**
 * Editorial photo choreography:
 * - `.about-photo` (02 / BEHIND THE WORK): GPU-safe MinimalGoods circle-to-rectangle portal scrub.
 * - `.home-career-photo` & other frames: Darren Harroff curtain reveal + scrubbed inner parallax.
 */
export default function ParallaxMedia({
  children,
  className = '',
  speed = 12,
  as = 'div',
}: ParallaxMediaProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.classList.add('mm-ready');
      return;
    }

    const img = el.querySelector<HTMLElement>('img');
    const isCirclePortal = className.includes('about-photo');

    const ctx = gsap.context(() => {
      el.classList.add('mm-ready');

      if (isCirclePortal) {
        gsap.fromTo(
          el,
          { clipPath: 'circle(22% at 50% 50%)', scale: 1.06 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 12px)',
            scale: 1,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              end: 'center center',
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.08, yPercent: -6 },
            {
              scale: 1,
              yPercent: 6,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      } else {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.05,
            ease: MOTION_EASE.curtain,
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -speed, scale: 1.08 },
            {
              yPercent: speed,
              scale: 1,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      }
    }, el);

    return () => ctx.revert();
  }, [className, speed]);

  const props = { className: `mm-parallax-frame ${className}`, 'data-home-animated': '1' };
  if (as === 'figure') {
    return (
      <figure ref={ref as React.RefObject<HTMLElement>} {...props}>
        {children}
      </figure>
    );
  }
  return (
    <div ref={ref} {...props}>
      {children}
    </div>
  );
}
