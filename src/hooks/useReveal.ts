import { useEffect, useRef, useState } from 'react';

/** Shared classes for elements that fade and slide in when scrolled into view. */
export const REVEAL_BASE = 'transition-[opacity,transform,color,background-color] duration-1000 ease-out-expo';

export function revealState(isVisible: boolean): string {
  return isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0';
}

/**
 * Marks an element visible once it scrolls into the viewport (once only).
 * Starts hidden on the server and the client so prerendered HTML hydrates cleanly;
 * with reduced motion the global CSS removes the transition, so it just appears.
 */
export function useReveal<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || isVisible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [isVisible, threshold]);

  return { ref, isVisible };
}
