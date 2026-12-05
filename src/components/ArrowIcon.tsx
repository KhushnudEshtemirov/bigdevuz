interface ArrowIconProps {
  direction?: "right" | "down";
  size?: number;
  className?: string;
}

/** Thin stroked arrow, matching the design's hairline style. */
export function ArrowIcon({ direction = "right", size = 40, className = "" }: ArrowIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={direction === "down" ? 1.8 : 1.5}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d={direction === "down" ? "M12 4v16M5 13l7 7 7-7" : "M5 12h14M13 6l6 6-6 6"} />
    </svg>
  );
}
