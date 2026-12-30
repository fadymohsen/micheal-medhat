'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { isFinePointer, MOTION_EASE } from '@/lib/motion/config';

type CursorMode = 'default' | 'link' | 'view' | 'zoom' | 'close';

export default function CustomCursor() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isFinePointer()) return;

    const wrap = wrapRef.current;
    const circle = circleRef.current;
    const label = labelRef.current;
    if (!wrap || !circle || !label) return;

    gsap.set(wrap, { xPercent: -50, yPercent: -50, opacity: 0 });
    gsap.set(circle, { scale: 1 });

    const xTo = gsap.quickTo(wrap, 'x', { duration: 0.32, ease: MOTION_EASE.strong });
    const yTo = gsap.quickTo(wrap, 'y', { duration: 0.32, ease: MOTION_EASE.strong });

    let visible = false;
    let currentMode: CursorMode = 'default';

    const applyMode = (mode: CursorMode) => {
      if (mode === currentMode) return;
      currentMode = mode;

      if (mode === 'view' || mode === 'zoom' || mode === 'close') {
        label.textContent = mode.toUpperCase();
        wrap.dataset.mode = mode;
        gsap.to(circle, { scale: 4.5, duration: 0.4, ease: MOTION_EASE.expo, overwrite: 'auto' });
        gsap.to(label, { opacity: 1, scale: 1, duration: 0.25, ease: MOTION_EASE.strong, overwrite: 'auto' });
      } else if (mode === 'link') {
        label.textContent = '';
        wrap.dataset.mode = 'link';
        gsap.to(circle, { scale: 2.2, duration: 0.4, ease: MOTION_EASE.expo, overwrite: 'auto' });
        gsap.to(label, { opacity: 0, scale: 0.8, duration: 0.18, overwrite: 'auto' });
      } else {
        label.textContent = '';
        wrap.dataset.mode = 'default';
        gsap.to(circle, { scale: 1, duration: 0.38, ease: MOTION_EASE.expo, overwrite: 'auto' });
        gsap.to(label, { opacity: 0, scale: 0.8, duration: 0.16, overwrite: 'auto' });
      }
    };

    const resolveMode = (target: EventTarget | null): CursorMode => {
      const el = target instanceof Element ? target : null;
      if (!el) return 'default';

      if (el.closest('.lightbox[aria-hidden="false"]')) return 'close';
      if (el.closest('[data-cursor="zoom"], .gallery-figure button, .case-photo')) return 'zoom';
      if (el.closest('[data-cursor="view"], [data-project-card], .card, .mm-tilt-wrap')) return 'view';
      if (el.closest('a, button, .btn, .filter-chip, .theme-pills button, .brandmark, .li-arrow, .li-dot')) {
        return 'link';
      }
      return 'default';
    };

    const onMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        gsap.set(wrap, { x: e.clientX, y: e.clientY });
        gsap.to(wrap, { opacity: 1, duration: 0.25, ease: 'power2.out' });
      } else {
        xTo(e.clientX);
        yTo(e.clientY);
      }
      applyMode(resolveMode(e.target));
    };

    const onOver = (e: MouseEvent) => {
      applyMode(resolveMode(e.target));
    };

    const onLeave = () => {
      visible = false;
      gsap.to(wrap, { opacity: 0, duration: 0.22, ease: 'power2.out' });
      applyMode('default');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      gsap.killTweensOf([wrap, circle, label]);
    };
  }, []);

  return (
    <div ref={wrapRef} className="mm-custom-cursor" aria-hidden="true">
      <div ref={circleRef} className="mm-custom-cursor-circle" />
      <span ref={labelRef} className="mm-custom-cursor-label" />
    </div>
  );
}
