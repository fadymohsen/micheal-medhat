export const MOTION_EASE = {
  expo: 'expo.out',
  strong: 'power3.out',
  curtain: 'power3.inOut',
  smooth: 'power2.out',
} as const;

export const MOTION_BP = {
  desktop: '(min-width: 1024px)',
  wide: '(min-width: 960px)',
  finePointer: '(hover: hover) and (pointer: fine)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
} as const;

export function isFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(MOTION_BP.finePointer).matches;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(MOTION_BP.reducedMotion).matches;
}
