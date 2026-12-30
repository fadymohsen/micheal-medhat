'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BrandLogo from '@/components/BrandLogo';
import SplitText from './SplitText';

gsap.registerPlugin(ScrollTrigger);

export interface BrandItem {
  name: string;
  domain: string;
  logoUrl?: string;
  wide?: boolean;
}

export interface CategorizedBrandGroup {
  label: string;
  brands: BrandItem[];
}

interface CategorizedBrandShowcaseProps {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  intro: string;
  caption: string;
  ctaLabel: string;
  groups: CategorizedBrandGroup[];
}

/**
 * Categorized Kinetic Brand Showcase:
 * Preserves every industry category while animating each category as a live,
 * alternating-direction auto-flowing ribbon (never pauses on hover) + interactive
 * category filter tabs to focus a single sector or view all.
 */
export default function CategorizedBrandShowcase({
  eyebrow,
  titleLine1,
  titleAccent,
  intro,
  caption,
  ctaLabel,
  groups,
}: CategorizedBrandShowcaseProps) {
  const [activeSector, setActiveSector] = useState<string>('ALL');
  const rootRef = useRef<HTMLElement>(null);

  const visibleGroups =
    activeSector === 'ALL' ? groups : groups.filter((g) => g.label === activeSector);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      const tracks = gsap.utils.toArray<HTMLElement>('.mm-brand-lane-track', root);
      const tweens = tracks.map((track, idx) => {
        const reverse = idx % 2 === 1;
        const dur = 24 + (idx % 3) * 4;
        return gsap.fromTo(
          track,
          { xPercent: reverse ? -50 : 0 },
          {
            xPercent: reverse ? 0 : -50,
            duration: dur,
            ease: 'none',
            repeat: -1,
            force3D: true,
          }
        );
      });

      const speed = { v: 1 };
      const tick = () => {
        tweens.forEach((tw) => tw.timeScale(speed.v));
      };
      gsap.ticker.add(tick);
      cleanups.push(() => gsap.ticker.remove(tick));

      ScrollTrigger.create({
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const boost = gsap.utils.clamp(1, 4.5, 1 + Math.abs(self.getVelocity()) / 420);
          speed.v = boost;
          gsap.to(speed, { v: 1, duration: 1.1, ease: 'power3.out', overwrite: true });
        },
      });
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [activeSector]);

  return (
    <section ref={rootRef} className="section mm-vh-section mm-brands-showcase" data-home-animated="1">
      <div className="container">
        <div className="section-head mm-brands-head">
          <div>
            <div className="eyebrow">{eyebrow}</div>
            <h2>
              <SplitText text={titleLine1} mode="type" />
              <br />
              <span className="accent">
                <SplitText text={titleAccent} mode="type" delay={0.18} />
              </span>
            </h2>
          </div>
          <p>{intro}</p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mm-brand-tabs" role="tablist" aria-label="Filter brands by industry">
          <button
            type="button"
            role="tab"
            aria-selected={activeSector === 'ALL'}
            className={`mm-brand-tab${activeSector === 'ALL' ? ' is-active' : ''}`}
            onClick={() => setActiveSector('ALL')}
          >
            ALL SECTORS
          </button>
          {groups.map((g) => (
            <button
              key={g.label}
              type="button"
              role="tab"
              aria-selected={activeSector === g.label}
              className={`mm-brand-tab${activeSector === g.label ? ' is-active' : ''}`}
              onClick={() => setActiveSector(g.label)}
            >
              {g.label}
              <span className="mm-brand-tab-count">{g.brands.length}</span>
            </button>
          ))}
        </div>

        {/* Categorized Auto-Flowing Brand Lanes */}
        <div className="mm-brand-lanes">
          {visibleGroups.map((group) => {
            // Repeat enough copies inside each half so even 2-brand categories fill ultra-wide screens seamlessly
            const minPerHalf = Math.max(1, Math.ceil(6 / Math.max(1, group.brands.length)));
            const halfItems = Array.from({ length: minPerHalf }, () => group.brands).flat();

            return (
              <div key={group.label} className="mm-brand-lane">
                <div className="mm-brand-lane-header">
                  <span className="mm-brand-lane-label">{group.label}</span>
                  <span className="mm-brand-lane-line" aria-hidden="true" />
                  <span className="mm-brand-lane-count">
                    {String(group.brands.length).padStart(2, '0')} BRANDS
                  </span>
                </div>

                <div className="mm-brand-lane-viewport">
                  <div className="mm-brand-lane-track">
                    {[0, 1].map((dup) => (
                      <div key={dup} className="mm-brand-lane-set" aria-hidden={dup === 1}>
                        {halfItems.map((b, bi) => (
                          <div key={`${group.label}-${dup}-${bi}`} className="mm-brand-lane-tile">
                            <BrandLogo
                              name={b.name}
                              domain={b.domain}
                              logoUrl={b.logoUrl}
                              wide={b.wide}
                              altSuffix="official-site brand mark"
                            />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mm-brands-foot">
          <p className="brands-caption">{caption}</p>
          <Link href="/brands" className="btn ghost">
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
