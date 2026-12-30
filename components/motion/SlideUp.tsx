'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION_EASE, prefersReducedMotion } from '@/lib/motion/config';

gsap.registerPlugin(ScrollTrigger);

interface SlideUpProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  duration?: number;
  staggerChildren?: boolean;
}

export default function SlideUp({
  children,
  className = '',
  y = 36,
  delay = 0,
  duration = 0.9,
  staggerChildren = false,
}: SlideUpProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.classList.add('mm-ready');
      return;
    }

    const ctx = gsap.context(() => {
      const targets = staggerChildren ? Array.from(el.children) : [el];
      gsap.set(targets, { y: Math.min(y, 48), opacity: 0, skewY: 2.5 });
      el.classList.add('mm-ready');

      gsap.to(targets, {
        y: 0,
        opacity: 1,
        skewY: 0,
        duration,
        delay,
        stagger: staggerChildren ? 0.07 : 0,
        ease: MOTION_EASE.expo,
        force3D: true,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [y, delay, duration, staggerChildren]);

  return (
    <div ref={ref} className={`mm-slide ${className}`} data-home-animated="1">
      {children}
    </div>
  );
}
