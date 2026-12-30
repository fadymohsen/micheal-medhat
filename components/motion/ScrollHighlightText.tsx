'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollHighlightTextProps {
  text: string;
  className?: string;
  as?: 'span' | 'p';
}

/**
 * Scroll-scrubbed word-by-word illumination.
 * Each word starts dimmed (opacity 0.18) and lights up crisply as you scroll.
 */
export default function ScrollHighlightText({
  text,
  className = '',
  as = 'span',
}: ScrollHighlightTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const words = el.querySelectorAll<HTMLElement>('.mm-scrub-word');
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.18, y: 10 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.06,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            end: 'bottom 45%',
            scrub: 0.35,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text]);

  const tokens = text.split(/(\s+)/);
  const content = tokens.map((token, idx) =>
    /^\s+$/.test(token) ? (
      <span key={idx}>{' '}</span>
    ) : (
      <span key={idx} className="mm-scrub-word">
        {token}
      </span>
    )
  );

  if (as === 'p') {
    return (
      <p ref={ref as React.RefObject<HTMLParagraphElement>} className={className} data-home-animated="1">
        {content}
      </p>
    );
  }

  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>} className={className} data-home-animated="1">
      {content}
    </span>
  );
}
