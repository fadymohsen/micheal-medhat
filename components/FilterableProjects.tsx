'use client';

import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { CaseStudy, ArchiveItem } from '@/lib/types';
import { DEFAULT_WORK, type WorkPageContent } from '@/lib/site-defaults';
import { assetSrc } from '@/lib/data';
import { MOTION_EASE, prefersReducedMotion } from '@/lib/motion/config';
import ProjectCard from './ProjectCard';

gsap.registerPlugin(Flip, ScrollTrigger);

const DEFAULT_CATEGORIES = [
  'All',
  'Art Direction',
  'Automotive',
  'Branding',
  'Consumer',
  'Experiential',
  'FMCG',
  'Healthcare',
  'Tourism',
];

interface FilterableProjectsProps {
  caseStudies: CaseStudy[];
  archive: ArchiveItem[];
  content?: WorkPageContent;
}

export default function FilterableProjects({
  caseStudies,
  archive,
  content = DEFAULT_WORK,
}: FilterableProjectsProps) {
  const [query, setQuery] = useState('');
  const [sector, setSector] = useState('All');

  const rootRef = useRef<HTMLDivElement>(null);
  const filterBarRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>(DEFAULT_CATEGORIES);
    caseStudies.forEach((s) => s.sector && set.add(s.sector));
    archive.forEach((a) => a.category && set.add(a.category));
    return ['All', ...Array.from(set).filter((c) => c !== 'All').sort()];
  }, [caseStudies, archive]);

  const filteredStudies = useMemo(() => {
    const q = query.toLocaleLowerCase().trim();
    return caseStudies.filter((s) => {
      const matchSector = sector === 'All' || s.sector === sector;
      const matchText =
        !q ||
        `${s.title} ${s.brand} ${s.sector}  ${s.status}`
          .toLocaleLowerCase()
          .includes(q);
      return matchSector && matchText;
    });
  }, [caseStudies, query, sector]);

  const filteredArchive = useMemo(() => {
    const q = query.toLocaleLowerCase().trim();
    return archive.filter((a) => {
      const matchSector = sector === 'All' || a.category === sector;
      const matchText =
        !q ||
        `${a.title} ${a.client} ${a.category} ${a.summary} ${a.status}`
          .toLocaleLowerCase()
          .includes(q);
      return matchSector && matchText;
    });
  }, [archive, query, sector]);

  const total = filteredStudies.length + filteredArchive.length;

  // Position sliding active filter indicator pill
  const syncIndicator = useCallback((immediate = false) => {
    const bar = filterBarRef.current;
    const ind = indicatorRef.current;
    if (!bar || !ind) return;

    const activeBtn = bar.querySelector<HTMLButtonElement>('.filter-chip[aria-pressed="true"]');
    if (!activeBtn) return;

    const barRect = bar.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const x = btnRect.left - barRect.left + bar.scrollLeft;
    const y = btnRect.top - barRect.top + bar.scrollTop;

    if (immediate || prefersReducedMotion()) {
      gsap.set(ind, { x, y, width: btnRect.width, height: btnRect.height, opacity: 1 });
    } else {
      gsap.to(ind, {
        x,
        y,
        width: btnRect.width,
        height: btnRect.height,
        opacity: 1,
        duration: 0.35,
        ease: MOTION_EASE.expo,
        overwrite: 'auto',
      });
    }
  }, []);

  useEffect(() => {
    syncIndicator(true);
    const onResize = () => syncIndicator(true);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [syncIndicator]);

  useEffect(() => {
    syncIndicator(false);
  }, [sector, syncIndicator]);

  // Run GSAP Flip transition after category filter DOM update
  useEffect(() => {
    const state = flipStateRef.current;
    if (!state) return;
    flipStateRef.current = null;

    if (prefersReducedMotion()) {
      ScrollTrigger.refresh();
      return;
    }

    const id = requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.55,
        ease: MOTION_EASE.curtain,
        stagger: 0.02,
        absolute: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 0.4, ease: MOTION_EASE.expo }
          ),
        onLeave: (els) =>
          gsap.to(els, { opacity: 0, scale: 0.95, duration: 0.25, ease: 'power2.in' }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    });

    return () => cancelAnimationFrame(id);
  }, [sector]);

  const handleCategoryClick = (nextCategory: string) => {
    if (nextCategory === sector) return;
    if (rootRef.current && !prefersReducedMotion()) {
      const cards = gsap.utils.toArray<HTMLElement>('[data-project-card]', rootRef.current);
      if (cards.length) {
        flipStateRef.current = Flip.getState(cards);
      }
    }
    setSector(nextCategory);
  };

  return (
    <div ref={rootRef}>
      {/* 01 / FEATURED */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{content.featuredEyebrow}</div>
              <h2>{content.featuredTitle}</h2>
            </div>
            <p>{content.featuredIntro}</p>
          </div>
          <div className="grid mm-work-featured-grid">
            {filteredStudies.map((s) => (
              <ProjectCard
                key={s.slug}
                href={`/case-studies/${s.slug}`}
                title={s.title}
                brand={s.brand}
                year={s.year}
                status={s.status}
                sector={s.sector}
                subtitle={s.subtitle}
                hero={s.hero}
                heroAlt={s.cardHeroAlt}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 02 / PROJECT LIBRARY */}
      <section className="section" style={{ background: 'var(--bg2)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{content.archiveEyebrow}</div>
              <h2>
                {content.archiveTitleLine1}<br />
                <span className="accent">{content.archiveTitleAccent}</span>
              </h2>
            </div>
            <p>{content.archiveIntro}</p>
          </div>

          <div ref={filterBarRef} className="filterbar mm-filterbar-sliding">
            <span ref={indicatorRef} className="mm-filter-indicator" aria-hidden="true" />
            <input
              aria-label="Search all projects"
              className="input"
              data-project-search=""
              placeholder={content.searchPlaceholder}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className="filter-chip"
                data-category={c}
                aria-pressed={sector === c ? 'true' : 'false'}
                onClick={() => handleCategoryClick(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <p className="project-count" data-result-count="">
            {total} projects shown
          </p>

          <div className="archive-grid">
            {filteredArchive.map((a) => (
              <article
                key={a.id}
                className="card archive-card"
                data-project-card=""
                data-search={`${a.title} ${a.client} ${a.category} ${a.summary} ${a.status}`}
                data-sector={a.category}
              >
                <Link
                  href={`/archive/${a.id}`}
                  className="card-media"
                  aria-label={`View ${a.title} case study`}
                >
                  {a.image ? (
                    <img
                      src={assetSrc(a.image)}
                      alt={a.cardAlt ?? `${a.title} — ${a.client} creative artwork`}
                      loading="lazy"
                      onError={(e) => {
                        const img = e.currentTarget as HTMLImageElement;
                        if (!img.src.endsWith('/assets/creative.webp')) {
                          img.src = '/assets/creative.webp';
                        }
                      }}
                    />
                  ) : (
                    <span className="media-pending">
                      PROJECT IMAGE / SOURCE MEDIA NOT AVAILABLE
                    </span>
                  )}
                  <span className="card-badge">{a.status}</span>
                </Link>
                <div className="card-body">
                  <div className="card-meta">
                    {a.client} · {a.year}
                  </div>
                  <h3>
                    <Link href={`/archive/${a.id}`}>{a.title}</Link>
                  </h3>
                  <p>{a.summary}</p>
                  <Link href={`/archive/${a.id}`} className="readmore">
                    VIEW PROJECT ↗
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div
            className="empty"
            data-empty=""
            style={{ display: total === 0 ? 'block' : 'none' }}
          >
            No projects match your search. Try another category.
          </div>
        </div>
      </section>
    </div>
  );
}
