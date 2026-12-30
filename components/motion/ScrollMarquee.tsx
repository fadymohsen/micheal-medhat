'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isFinePointer, MOTION_EASE, prefersReducedMotion } from '@/lib/motion/config';

gsap.registerPlugin(ScrollTrigger);

/** Dual-row infinite ticker + subtle scroll-velocity boost & desktop mouse nudge. */
export default function ScrollMarquee({ items }: { items: string[] }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      const tracks = gsap.utils.toArray<HTMLElement>('.mm-marquee-track', root);
      const rows = gsap.utils.toArray<HTMLElement>('.mm-marquee-row', root);

      const tweens = tracks.map((t, i) =>
        gsap.fromTo(
          t,
          { xPercent: i % 2 ? -50 : 0 },
          { xPercent: i % 2 ? 0 : -50, duration: 32, ease: 'none', repeat: -1 }
        )
      );

      const speed = { v: 1 };
      const tick = () => tweens.forEach((tw) => tw.timeScale(speed.v));
      gsap.ticker.add(tick);
      cleanups.push(() => gsap.ticker.remove(tick));

      ScrollTrigger.create({
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => tweens.forEach((tw) => (self.isActive ? tw.resume() : tw.pause())),
        onUpdate: (self) => {
          speed.v = gsap.utils.clamp(1, 7, 1 + Math.abs(self.getVelocity()) / 240);
          gsap.to(speed, { v: 1, duration: 1.3, ease: MOTION_EASE.strong, overwrite: true });
        },
      });

      // Desktop subtle ±18px horizontal mouse nudge (Darren Harroff)
      if (isFinePointer() && rows.length) {
        const nudges = rows.map((r) => gsap.quickTo(r, 'x', { duration: 0.6, ease: MOTION_EASE.strong }));
        const onMove = (e: MouseEvent) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
          nudges.forEach((fn, i) => fn(nx * (i % 2 === 0 ? 18 : -18)));
        };
        window.addEventListener('mousemove', onMove, { passive: true });
        cleanups.push(() => window.removeEventListener('mousemove', onMove));
      }
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  const row = (key: string) => (
    <div className="mm-marquee-track" aria-hidden="true">
      {[0, 1].map((c) => (
        <div key={c} className="mm-marquee-set">
          {items.map((it, i) => (
            <span key={`${key}-${c}-${i}`} className="mm-marquee-item">
              {it}
              <i className="mm-marquee-dot" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <section ref={rootRef} className="mm-marquee" aria-hidden="true">
      <div className="mm-marquee-row">{row('a')}</div>
      <div className="mm-marquee-row outline">{row('b')}</div>
    </section>
  );
}
