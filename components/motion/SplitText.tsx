'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION_EASE, prefersReducedMotion } from '@/lib/motion/config';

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
    if (!pieces.length || prefersReducedMotion()) {
      el.classList.add('mm-ready');
      return;
    }

    const ctx = gsap.context(() => {
      const typing = mode === 'type';
      gsap.set(
        pieces,
        typing
          ? { opacity: 0 }
          : { yPercent: 100, skewY: mode === 'chars' ? 4 : 2.5, opacity: 0 }
      );
      el.classList.add('mm-ready');

      gsap.to(pieces, {
        yPercent: 0,
        skewY: 0,
        opacity: 1,
        duration: typing ? 0.01 : 1.0,
        stagger: stagger ?? (typing ? 0.04 : mode === 'chars' ? 0.032 : 0.09),
        delay,
        ease: typing ? 'none' : MOTION_EASE.expo,
        force3D: true,
        clearProps: 'transform,opacity',
        scrollTrigger: triggerOnScroll ? { trigger: el, start: 'top 88%', once: true } : undefined,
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
