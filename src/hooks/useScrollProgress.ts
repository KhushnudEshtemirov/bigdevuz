import { useEffect, useRef, useState } from 'react';

/**
 * 0 → 1 as the element passes the point 70% down the viewport.
 * Drives the experience timeline line.
 */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const element = ref.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const value = (window.innerHeight * 0.7 - rect.top) / rect.height;
      setProgress(Math.min(1, Math.max(0, value)));
    };

    const frame = requestAnimationFrame(update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return { ref, progress };
}
