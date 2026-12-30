'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, ThumbsUp, X } from 'lucide-react';
import { getLenis } from '@/lib/motion/lenis';
import { recommendations } from '@/lib/recommendations';
import LinkedInMark from './LinkedInMark';
import styles from './RecommendationCarousel.module.css';

const last = recommendations.length - 1;

function Recommendation({ index }: { index: number }) {
  const { name, role, quote } = recommendations[index];

  return (
    <>
      <div className={styles.author}>
        <span className={styles.avatar} data-tone={index % 4} aria-hidden="true">
          {name.split(' ').map(part => part[0]).join('').slice(0, 2)}
          <LinkedInMark />
        </span>
        <div>
          <h3>{name}</h3>
          <p>{role}</p>
        </div>
        <span className={styles.badge}><ThumbsUp size={15} aria-hidden /> Recommended</span>
      </div>
      <blockquote>{quote}</blockquote>
    </>
  );
}

export default function RecommendationCarousel({ profileUrl }: { profileUrl: string }) {
  const section = useRef<HTMLElement>(null);
  const stops = useRef<HTMLDivElement>(null);
  const reader = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const target = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [overflowing, setOverflowing] = useState<boolean[]>([]);

  function goTo(index: number) {
    const stop = stops.current?.children[index] as HTMLElement | undefined;
    if (!stop) return;
    const aligned = Math.abs(stop.getBoundingClientRect().top - parseFloat(getComputedStyle(stop).scrollMarginTop)) <= 1;
    target.current = aligned ? null : index;
    setActive(index);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(stop, { duration: .48, immediate: reduced });
    } else {
      stop.scrollIntoView({ block: 'start', behavior: reduced ? 'instant' : 'smooth' });
    }
  }

  useEffect(() => {
    const root = section.current!;
    const viewport = reader.current!;
    const firstStop = stops.current!.firstElementChild as HTMLElement;
    const cards = Array.from(viewport.querySelectorAll('article'));
    let stride: number;
    let navHeight: number;
    let lastWheelTime = -Infinity;
    let wheelDirection = 0;

    const position = () => (navHeight - root.getBoundingClientRect().top) / stride;

    // Follow the scrollbar and native swipes. Skip intermediate cards when a
    // dot or arrow is already moving the page to a specific recommendation.
    function sync() {
      const offset = position();
      if (target.current !== null) {
        if (Math.abs(offset - target.current) * stride > 1) return;
        target.current = null;
      }
      setActive(Math.max(0, Math.min(last, Math.round(offset))));
    }

    function settle() {
      target.current = null;
      sync();
    }

    function measure() {
      stride = firstStop.getBoundingClientRect().height;
      navHeight = parseFloat(getComputedStyle(root).scrollMarginTop);
      setOverflowing(cards.map(card => card.offsetHeight > viewport.clientHeight + 1));
      settle();
    }

    function nextStop(direction: number) {
      const offset = position();
      if (offset < -.01 || offset > last + .01) return null;
      const next = (target.current ?? Math.round(offset)) + direction;
      return next < 0 || next > last ? null : next;
    }

    function onWheel(event: WheelEvent) {
      if (dialog.current?.open || !event.cancelable || event.ctrlKey || event.metaKey ||
          event.shiftKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      // A trackpad flick emits many events. A reversal starts a new gesture.
      const direction = Math.sign(event.deltaY);
      const continuing = direction === wheelDirection && event.timeStamp - lastWheelTime < 160;
      const next = nextStop(direction);
      if (!continuing && next === null) return;
      event.preventDefault();
      // Lenis listens on the window. Keep it from applying this gesture twice.
      event.stopPropagation();
      wheelDirection = direction;
      lastWheelTime = event.timeStamp;
      if (!continuing && next !== null) goTo(next);
    }

    // Keep one finger swipe on one card, including short swipes. Leave zoom,
    // horizontal gestures and scrolling beyond the first/last card native.
    let touchStart: Touch | null = null;
    let swiped = false;
    function onTouchStart(event: TouchEvent) {
      touchStart = event.touches.length === 1 && !dialog.current?.open ? event.touches[0] : null;
      swiped = false;
    }
    function onTouchMove(event: TouchEvent) {
      if (!touchStart || !event.cancelable || event.touches.length !== 1) return;
      if (swiped) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      const dy = touchStart.clientY - event.touches[0].clientY;
      const dx = touchStart.clientX - event.touches[0].clientX;
      if (Math.abs(dy) <= Math.abs(dx)) return;
      const next = nextStop(Math.sign(dy));
      if (next === null) return;
      event.preventDefault();
      event.stopPropagation();
      if (Math.abs(dy) < 28) return;
      swiped = true;
      goTo(next);
    }

    measure();
    // The pinned work showcase adds height above us after hydration.
    if (window.location.hash === '#recommendations') root.scrollIntoView({ behavior: 'instant' });

    const resize = new ResizeObserver(measure);
    [firstStop, viewport, ...cards].forEach(item => resize.observe(item));
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('scrollend', settle);
    root.addEventListener('wheel', onWheel, { passive: false });
    root.addEventListener('touchstart', onTouchStart, { passive: true });
    root.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => {
      resize.disconnect();
      root.removeEventListener('wheel', onWheel);
      root.removeEventListener('touchstart', onTouchStart);
      root.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('scroll', sync);
      window.removeEventListener('scrollend', settle);
    };
  }, []);

  return (
    <section id="recommendations" ref={section} className={styles.section}
      aria-label="LinkedIn recommendations" aria-roledescription="carousel"
      onKeyDown={event => {
        if (dialog.current?.open || event.altKey || event.ctrlKey || event.metaKey) return;
        const step = ['ArrowLeft', 'ArrowUp', 'PageUp'].includes(event.key) ? -1 :
          ['ArrowRight', 'ArrowDown', 'PageDown'].includes(event.key) ? 1 : 0;
        if (!step || active + step < 0 || active + step > last) return;
        event.preventDefault();
        goTo(active + step);
      }}>
      <div ref={stops} className={styles.stops} aria-hidden="true">
        {recommendations.map(rec => <div key={rec.name} />)}
      </div>
      <div className={styles.scene}>
        <div className={styles.panel}>
          <header className={styles.header}>
            <h2 aria-label="LinkedIn Recommendations">
              <span aria-hidden="true" className={styles.wordmark}>Linked<LinkedInMark /></span>
              Recommendations
            </h2>
            {profileUrl && (
              <a href={profileUrl} target="_blank" rel="noopener noreferrer">
                View LinkedIn Profile <ArrowUpRight size={16} aria-hidden />
              </a>
            )}
          </header>
          <div className={styles.reader} ref={reader}>
            {recommendations.map(({ name, quote }, index) => (
              <div key={name} className={styles.slide} aria-hidden={index !== active}
                data-position={Math.sign(index - active)}>
                <article className={styles.card} data-length={quote.length > 500 ? 'long' : 'short'}>
                  <Recommendation index={index} />
                </article>
              </div>
            ))}
            {overflowing[active] && (
              <div className={styles.expand}>
                <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
                  Read full recommendation
                </button>
              </div>
            )}
          </div>
          <div className={styles.controls}>
            <button type="button" className={styles.arrow} aria-label="Previous recommendation"
              disabled={!active} onClick={() => goTo(active - 1)}><ChevronLeft aria-hidden /></button>
            <div className={styles.dots}>
              {recommendations.map((rec, index) => (
                <button key={rec.name} type="button" aria-label={`Recommendation from ${rec.name}`}
                  aria-current={index === active ? 'true' : undefined} onClick={() => goTo(index)} />
              ))}
            </div>
            <span aria-live="polite" aria-atomic="true" className={styles.count}>
              <b>{String(active + 1).padStart(2, '0')}</b> / {String(recommendations.length).padStart(2, '0')}
            </span>
            <button type="button" className={styles.arrow} aria-label="Next recommendation"
              disabled={active === last} onClick={() => goTo(active + 1)}>
              <ChevronRight aria-hidden />
            </button>
          </div>
          <dialog ref={dialog} data-lenis-prevent="" className={styles.dialog} aria-label={`Recommendation from ${recommendations[active].name}`}
            onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
            <div>
              <button type="button" aria-label="Close recommendation" onClick={() => dialog.current?.close()}>
                <X size={20} aria-hidden />
              </button>
              <Recommendation index={active} />
            </div>
          </dialog>
        </div>
      </div>
    </section>
  );
}
