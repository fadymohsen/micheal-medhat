'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollHighlightTextProps {
  text: string;
  className?: string;
}

/**
 * Apple / Linear-style scroll-scrubbed word-by-word illumination.
 * Each word starts dimmed (opacity 0.16) and lights up crisply as you scroll.
 */
export default function ScrollHighlightText({
  text,
  className = '',
}: ScrollHighlightTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const words = el.querySelectorAll<HTMLElement>('.mm-scrub-word');
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.16, y: 12 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            end: 'bottom 48%',
            scrub: 0.25,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text]);

  const tokens = text.split(/(\s+)/);

  return (
    <span ref={ref} className={className} data-home-animated="1">
      {tokens.map((token, idx) =>
        /^\s+$/.test(token) ? (
          <span key={idx}>{' '}</span>
        ) : (
          <span key={idx} className="mm-scrub-word">
            {token}
          </span>
        )
      )}
    </span>
  );
}
