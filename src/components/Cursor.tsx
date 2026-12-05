import { useEffect, useRef } from "react";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * Lime dot that trails the mouse and grows over links.
 * Always rendered (so prerendered HTML matches), but CSS hides it on touch
 * screens and for reduced motion, and the effect only runs where it shows.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;
    if (!window.matchMedia(FINE_POINTER).matches || window.matchMedia(REDUCED_MOTION).matches) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let currentX = x;
    let currentY = y;
    let frame = 0;

    const onMove = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
    };
    const onOver = (event: MouseEvent) => {
      const target = event.target as Element | null;
      dot.dataset.big = String(Boolean(target?.closest("a, button")));
    };
    const loop = () => {
      currentX += (x - currentX) * 0.18;
      currentY += (y - currentY) * 0.18;
      dot.style.transform = `translate(${currentX}px, ${currentY}px)`;
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden mix-blend-difference pointer-fine:block motion-reduce:hidden"
      style={{ transform: "translate(-100px, -100px)" }}
    >
      <div className="-ml-[7px] -mt-[7px] size-3.5 rounded-full bg-lime transition-all duration-300 ease-out-expo in-data-[big=true]:-ml-8 in-data-[big=true]:-mt-8 in-data-[big=true]:size-16" />
    </div>
  );
}
