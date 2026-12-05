import { useEffect, useState } from 'react';

/** True once the page has scrolled past `offset` pixels. */
export function useScrolled(offset = 20): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > offset);
    const frame = requestAnimationFrame(update);
    window.addEventListener('scroll', update, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
    };
  }, [offset]);

  return isScrolled;
}
