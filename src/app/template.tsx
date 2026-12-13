import React from "react";

/**
 * Re-mounts on every navigation, giving each page a gentle CSS fade-in
 * without ever rendering inline `opacity: 0` in SSR HTML.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
