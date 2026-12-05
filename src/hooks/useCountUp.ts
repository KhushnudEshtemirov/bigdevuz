import { useEffect, useState } from 'react';

import { prefersReducedMotion } from './prefersReducedMotion';

/**
 * Counts from 0 to `target` with an ease-out curve once `start` becomes true.
 * With reduced motion it jumps straight to the target.
 */
export function useCountUp(target: number, start: boolean, duration = 1400): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    const total = prefersReducedMotion() ? 0 : duration;
    let frame = 0;
    const startedAt = performance.now();

    const tick = (now: number) => {
      const t = total === 0 ? 1 : Math.min(1, (now - startedAt) / total);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target, duration]);

  return value;
}
