const QUERY = '(prefers-reduced-motion: reduce)';

/** Safe to call during prerendering (returns false when there is no window). */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(QUERY).matches;
}
