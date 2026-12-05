type LogoTone = "default" | "onLime";

// "b" and "d" stroke colours per background.
const TONES: Record<LogoTone, { b: string; d: string }> = {
  default: { b: "var(--color-lime)", d: "var(--color-paper)" },
  onLime: { b: "var(--color-ink)", d: "#5E7218" },
};

interface LogoProps {
  tone?: LogoTone;
  className?: string;
}

/** The "bd" mark: the "b" ring sits in front of the "d". Same drawing as src/assets/logo.svg. */
export function Logo({ tone = "default", className = "" }: LogoProps) {
  const { b, d } = TONES[tone];

  return (
    <svg
      viewBox="20 24 540 462"
      fill="none"
      strokeWidth={74}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <g stroke={d} className="transition-[stroke] duration-500">
        <path d="M517 67V330" />
        <circle cx="404" cy="330" r="112" />
      </g>
      <g stroke={b} className="transition-[stroke] duration-500">
        <path d="M63 67V330" />
        <circle cx="176" cy="330" r="112" />
      </g>
    </svg>
  );
}
