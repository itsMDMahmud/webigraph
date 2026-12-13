import Link from "next/link";

/** Webigraph four-square mark + wordmark, tuned for the dark liquid-glass theme. */
export function Logo({
  className = "",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  return (
    <Link
      href="/"
      prefetch={false}
      aria-label="Webigraph home"
      className={`group inline-flex items-center gap-3 no-underline ${className}`}
    >
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="0" y="0" width="12" height="12" rx="3.5" fill="#B794F6" />
        <rect x="16" y="0" width="12" height="12" rx="3.5" fill="#8B5CF6" />
        <rect x="0" y="16" width="12" height="12" rx="3.5" fill="#8B5CF6" fillOpacity="0.55" />
        <rect x="16" y="16" width="12" height="12" rx="3.5" fill="#F4F2FF" />
      </svg>
      <span className="font-display text-[20px] font-semibold tracking-[-0.04em] text-txt">Webigraph</span>
    </Link>
  );
}
