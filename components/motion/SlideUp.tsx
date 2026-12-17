'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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
  y = 110,
  delay = 0,
  duration = 1.2,
  staggerChildren = false,
}: SlideUpProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('mm-ready');
      return;
    }

    const ctx = gsap.context(() => {
      const targets = staggerChildren ? Array.from(el.children) : [el];
      gsap.set(targets, { y, opacity: 0, skewY: 3 });
      el.classList.add('mm-ready');

      gsap.to(targets, {
        y: 0,
        opacity: 1,
        skewY: 0,
        duration,
        delay,
        stagger: staggerChildren ? 0.14 : 0,
        ease: 'expo.out',
        force3D: true,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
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
