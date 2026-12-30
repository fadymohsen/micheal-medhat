'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { BrandIconCloud } from '@/components/ui/interactive-icon-cloud';
import SplitText from './SplitText';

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
 * Full-100dvh Open 3D Brand Cloud Stage:
 * No categorization tabs or boxed container — all 16 real brand marks orbit
 * cleanly in a spacious, unclipped 3D sphere across the full 100dvh viewport.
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
  const allBrands = useMemo(() => groups.flatMap((g) => g.brands), [groups]);

  return (
    <section className="section mm-brands-full" id="brands" data-home-animated="1">
      <div className="container mm-brands-full-inner">
        <div className="section-head mm-brands-full-head">
          <div>
            <div className="eyebrow">{eyebrow}</div>
            <h2>
              <SplitText text={titleLine1} mode="type" />{' '}
              <span className="accent">
                <SplitText text={titleAccent} mode="type" delay={0.18} />
              </span>
            </h2>
          </div>
          <p>{intro}</p>
        </div>

        <div className="mm-brands-full-stage">
          <BrandIconCloud brands={allBrands} cloudKey="all-16" />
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
