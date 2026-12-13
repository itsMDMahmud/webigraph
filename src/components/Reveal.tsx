"use client";

import React, { useEffect, useRef } from "react";

/**
 * Progressively-enhanced scroll-triggered fade + rise.
 * - Ships 100% visible in SSR HTML (never locks content at `opacity: 0` if JS/CDN lags).
 * - Above-the-fold elements stay immediately visible without flash.
 * - Below-the-fold elements smoothly animate into view via IntersectionObserver.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const vh = window.innerHeight || document.documentElement.clientHeight;
    const rect = el.getBoundingClientRect();
    // Already in or above the viewport -> keep visible immediately
    if (rect.top < vh * 0.94) {
      return;
    }

    el.dataset.reveal = "hidden";

    const show = () => {
      // Force layout before switching state so the browser triggers the CSS transition
      void el.offsetHeight;
      el.dataset.reveal = "shown";
    };

    const onEnd = (e: TransitionEvent) => {
      if (e.target === el) {
        delete el.dataset.reveal;
      }
    };
    el.addEventListener("transitionend", onEnd);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const currentVh = window.innerHeight || document.documentElement.clientHeight;
          if (entry.isIntersecting || entry.boundingClientRect.top < currentVh) {
            show();
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -24px 0px", threshold: 0.01 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      el.removeEventListener("transitionend", onEnd);
      delete el.dataset.reveal;
    };
  }, []);

  return (
    <div
      ref={ref}
      style={
        {
          "--reveal-y": `${y}px`,
          "--reveal-delay": `${delay}s`,
        } as React.CSSProperties
      }
      className={`reveal ${className}`}
    >
      {children}
    </div>
  );
}

/** Wipes an image/frame into view the first time it scrolls on screen. */
export function ImageReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const vh = window.innerHeight || document.documentElement.clientHeight;
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.94) {
      return;
    }

    el.dataset.reveal = "hidden";

    const show = () => {
      void el.offsetHeight;
      el.dataset.reveal = "shown";
    };

    const onEnd = (e: TransitionEvent) => {
      if (e.target === el) {
        delete el.dataset.reveal;
      }
    };
    el.addEventListener("transitionend", onEnd);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const currentVh = window.innerHeight || document.documentElement.clientHeight;
          if (entry.isIntersecting || entry.boundingClientRect.top < currentVh) {
            show();
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -24px 0px", threshold: 0.01 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      el.removeEventListener("transitionend", onEnd);
      delete el.dataset.reveal;
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ "--reveal-delay": `${delay}s` } as React.CSSProperties}
      className={`img-reveal ${className}`}
    >
      {children}
    </div>
  );
}
