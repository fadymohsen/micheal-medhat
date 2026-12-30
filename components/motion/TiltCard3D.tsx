'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { isFinePointer, MOTION_EASE, prefersReducedMotion } from '@/lib/motion/config';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

export default function TiltCard3D({
  children,
  className = '',
  maxTilt = 7,
  glare = true,
}: TiltCard3DProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;

    const clampedTilt = Math.min(maxTilt, 7);
    gsap.set(el, { transformPerspective: 950 });

    const rotXTo = gsap.quickTo(el, 'rotateX', { duration: 0.42, ease: MOTION_EASE.strong });
    const rotYTo = gsap.quickTo(el, 'rotateY', { duration: 0.42, ease: MOTION_EASE.strong });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.42, ease: MOTION_EASE.strong });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      rotYTo((px - 0.5) * clampedTilt * 2);
      rotXTo((0.5 - py) * clampedTilt * 2);
      yTo(-5);

      if (glareRef.current) {
        glareRef.current.style.opacity = '1';
        glareRef.current.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        glareRef.current.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      }
    };

    const onLeave = () => {
      rotXTo(0);
      rotYTo(0);
      yTo(0);
      if (glareRef.current) glareRef.current.style.opacity = '0';
    };

    el.addEventListener('mousemove', onMove, { passive: true });
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [maxTilt]);

  return (
    <div ref={wrapRef} className={`mm-tilt-wrap ${className}`} data-home-animated="1">
      {children}
      {glare && <div ref={glareRef} className="mm-tilt-glare" aria-hidden="true" />}
    </div>
  );
}
