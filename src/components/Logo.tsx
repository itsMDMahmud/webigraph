import Link from "next/link";

/** Webigraph geometric four-square brand mark + wordmark. */
export function Logo({
  className = "",
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  return (
    <Link
      href="/"
      aria-label="Webigraph home"
      className={`group inline-flex items-center gap-3 no-underline ${className}`}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <rect x="0" y="0" width="12" height="12" rx="1" fill="#1F5885" />
        <rect x="16" y="0" width="12" height="12" rx="1" fill="#67ABDA" />
        <rect x="0" y="16" width="12" height="12" rx="1" fill="#4A88BE" />
        <rect
          x="16"
          y="16"
          width="12"
          height="12"
          rx="1"
          fill={variant === "dark" ? "#67ABDA" : "#032241"}
        />
      </svg>
      <span
        className={`font-display text-[19px] font-bold tracking-[-0.03em] ${
          variant === "dark" ? "text-white" : "text-brand-midnight"
        }`}
      >
        Webigraph
      </span>
    </Link>
  );
}
