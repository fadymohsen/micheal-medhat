'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { MOTION_EASE, prefersReducedMotion } from '@/lib/motion/config';

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || pathname.startsWith('/admin') || prefersReducedMotion()) return;

    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: MOTION_EASE.expo,
        clearProps: 'transform,opacity',
      }
    );

    return () => {
      tween.kill();
    };
  }, [pathname]);

  return (
    <div ref={ref} className="mm-page-transition">
      {children}
    </div>
  );
}
