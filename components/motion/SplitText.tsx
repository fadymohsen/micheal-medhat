'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  text: string;
  mode?: 'chars' | 'words' | 'type';
  className?: string;
  delay?: number;
  stagger?: number;
  triggerOnScroll?: boolean;
}

export default function SplitText({
  text,
  mode = 'words',
  className = '',
  delay = 0,
  stagger,
  triggerOnScroll = true,
}: SplitTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const pieces = el.querySelectorAll<HTMLElement>('.mm-split-inner');
    if (!pieces.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('mm-ready');
      return;
    }

    const ctx = gsap.context(() => {
      // Set the hidden state inline first, then drop the CSS pre-hide: no flash.
      const typing = mode === 'type';
      gsap.set(pieces, typing ? { opacity: 0 } : { yPercent: 118, rotate: mode === 'chars' ? 8 : 4, opacity: 0 });
      el.classList.add('mm-ready');

      gsap.to(pieces, {
        yPercent: 0,
        rotate: 0,
        opacity: 1,
        duration: typing ? 0.01 : mode === 'chars' ? 1.0 : 1.05,
        stagger: stagger ?? (typing ? 0.04 : mode === 'chars' ? 0.03 : 0.08),
        delay,
        ease: typing ? 'none' : 'expo.out',
        force3D: true,
        clearProps: 'transform,opacity',
        scrollTrigger: triggerOnScroll ? { trigger: el, start: 'top 90%', once: true } : undefined,
      });
    }, el);

    return () => ctx.revert();
  }, [text, mode, delay, stagger, triggerOnScroll]);

  const words = text.split(/\s+/).filter(Boolean);

  return (
    <span ref={ref} className={`mm-split-root ${className}`} data-home-animated="1" aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden="true">
          <span className="mm-split-word">
            {mode !== 'words' ? (
              Array.from(word).map((ch, ci) => (
                <span key={ci} className="mm-split-inner">
                  {ch}
                </span>
              ))
            ) : (
              <span className="mm-split-inner">{word}</span>
            )}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  );
}
