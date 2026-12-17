'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Two giant rows drifting in opposite directions; scroll velocity whips them faster. */
export default function ScrollMarquee({ items }: { items: string[] }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tracks = gsap.utils.toArray<HTMLElement>('.mm-marquee-track', root);
      const tweens = tracks.map((t, i) =>
        gsap.fromTo(
          t,
          { xPercent: i % 2 ? -50 : 0 },
          { xPercent: i % 2 ? 0 : -50, duration: 38, ease: 'none', repeat: -1 }
        )
      );

      const speed = { v: 1 };
      const tick = () => tweens.forEach((tw) => tw.timeScale(speed.v));
      gsap.ticker.add(tick);

      ScrollTrigger.create({
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => tweens.forEach((tw) => (self.isActive ? tw.resume() : tw.pause())),
        onUpdate: (self) => {
          speed.v = gsap.utils.clamp(1, 9, 1 + Math.abs(self.getVelocity()) / 220);
          gsap.to(speed, { v: 1, duration: 1.4, ease: 'power3.out', overwrite: true });
        },
      });

      return () => gsap.ticker.remove(tick);
    }, root);

    return () => ctx.revert();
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
