'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxMediaProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  as?: 'div' | 'figure';
}

/** Scrubbed clip-path "curtain" reveal + deep image parallax inside the frame. */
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
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('mm-ready');
      return;
    }

    const img = el.querySelector('img');
    const ctx = gsap.context(() => {
      el.classList.add('mm-ready');

      if (img) {
        gsap.fromTo(
          img,
          { yPercent: -speed, scale: 1.18 },
          {
            yPercent: speed,
            scale: 1.06,
            ease: 'none',
            force3D: true,
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.3 },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [speed]);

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
