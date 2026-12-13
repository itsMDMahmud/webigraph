type Props = {
  /** Tailwind positioning classes, e.g. "-top-40 right-0" */
  className?: string;
  /** Diameter in px */
  size?: number;
  tone?: "violet" | "lavender" | "navy";
  /** Slow breathing animation (disabled for reduced-motion) */
  animate?: boolean;
  opacity?: number;
};

const TONES = {
  violet: "rgba(139, 92, 246, 0.55)",
  lavender: "rgba(183, 148, 246, 0.4)",
  navy: "rgba(13, 36, 64, 0.9)",
};

/** Decorative blurred light source. Purely visual and hidden from assistive tech. */
export function AmbientGlow({
  className = "",
  size = 560,
  tone = "violet",
  animate = true,
  opacity = 1,
}: Props) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full ${animate ? "glow-pulse" : ""} ${className}`}
      style={{
        width: size,
        height: size,
        opacity,
        background: `radial-gradient(closest-side, ${TONES[tone]}, transparent 72%)`,
        filter: "blur(40px)",
      }}
    />
  );
}

