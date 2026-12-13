"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "./Icon";

export type TocItem = {
  id: string;
  num: string;
  title: string;
};

export function LegalToc({
  items,
  siblingLink,
}: {
  items: TocItem[];
  siblingLink: { label: string; href: string };
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollingRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const visibleIds = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        }

        if (scrollingRef.current) return;

        if (visibleIds.size > 0) {
          const firstVisible = items.find((item) => visibleIds.has(item.id));
          if (firstVisible) {
            setActiveId(firstVisible.id);
            return;
          }
        }

        // Fallback when between sections: pick the last section above the reading line
        const readingLine = 140;
        let current = items[0].id;
        for (const el of elements) {
          if (el.getBoundingClientRect().top <= readingLine) {
            current = el.id;
          } else {
            break;
          }
        }
        setActiveId(current);
      },
      {
        rootMargin: "-112px 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));

    // Handle edge cases at the very top or bottom of the document
    const onScrollEdge = () => {
      if (scrollingRef.current) return;
      if (window.scrollY < 100) {
        setActiveId(items[0].id);
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveId(items[items.length - 1].id);
      }
    };

    window.addEventListener("scroll", onScrollEdge, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollEdge);
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, [items]);

  const handleSelect = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    setActiveId(id);
    setMobileOpen(false);
    scrollingRef.current = true;
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      scrollingRef.current = false;
    }, 700);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });

    if (window.history?.replaceState) {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const activeItem = items[activeIndex] ?? items[0];
  const progressPct = items.length > 0 ? ((activeIndex + 1) / items.length) * 100 : 0;

  return (
    <>
      {/* ── MOBILE / TABLET STICKY SECTION JUMP BAR ── */}
      <div className="sticky top-[84px] z-30 -mx-6 mb-8 border-y border-white/10 bg-ink/85 backdrop-blur-md md:-mx-12 lg:hidden">
        <div className="px-6 md:px-12">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-legal-toc"
            className="flex w-full items-center justify-between gap-4 py-3.5 text-left"
          >
            <span className="flex min-w-0 items-baseline gap-3">
              <span className="font-display text-[14px] font-semibold uppercase tracking-[0.14em] text-lavender">
                {activeItem?.num}
              </span>
              <span className="truncate font-display text-sm font-semibold text-txt">
                {activeItem?.title}
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-2 font-display text-[14px] font-semibold uppercase tracking-[0.12em] text-txt/60">
              Contents
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`transition-transform duration-200 ${mobileOpen ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </button>

          {/* Thin progress indicator */}
          <div className="h-[2px] w-full bg-white/[0.05]">
            <div
              className="h-full bg-violet transition-[width] duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-legal-toc"
            aria-label="Table of contents"
            className="max-h-[60vh] overflow-y-auto border-t border-white/10 bg-white/[0.03] px-6 py-3 md:px-12"
          >
            <ol className="flex flex-col gap-0.5">
              {items.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={(e) => handleSelect(e, item.id)}
                      className={`flex items-baseline gap-3 border-l-2 py-2.5 pl-3.5 pr-3 text-sm no-underline transition-colors ${
                        isActive
                          ? "border-lavender bg-violet/20 font-semibold text-white"
                          : "border-transparent text-txt/75 hover:border-lavender hover:text-lavender"
                      }`}
                    >
                      <span
                        className={`font-display text-[14px] font-semibold tracking-wider ${
                          isActive ? "text-lavender" : "text-lavender"
                        }`}
                      >
                        {item.num}
                      </span>
                      <span>{item.title}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        )}
      </div>

      {/* ── DESKTOP STICKY SIDEBAR ── */}
      <aside className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
        <nav
          aria-label="Table of contents"
          className="border border-white/10 bg-white/[0.03]"
        >
          {/* Header + Progress Bar */}
          <div className="border-b border-white/10 px-6 py-4">
            <div className="flex items-center justify-between">
              <p className="font-display text-[14px] font-semibold uppercase tracking-[0.16em] text-lavender">
                On This Page
              </p>
              <span className="font-display text-[14px] font-medium tracking-wider text-txt/60">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
            </div>
            <div className="mt-3 h-[2px] w-full bg-white/10">
              <div
                className="h-full bg-violet transition-[width] duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <ol className="flex flex-col p-3">
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => handleSelect(e, item.id)}
                    className={`group flex items-baseline gap-3 border-l-2 py-2.5 pl-3.5 pr-3 text-[14px] leading-snug no-underline transition-all duration-200 ${
                      isActive
                        ? "border-lavender bg-violet/20 font-semibold text-white"
                        : "border-transparent text-txt/75 hover:border-lavender hover:bg-white/10 hover:text-txt"
                    }`}
                  >
                    <span
                      className={`font-display text-[14px] font-semibold tracking-wider transition-colors ${
                        isActive
                          ? "text-lavender"
                          : "text-lavender group-hover:text-lavender"
                      }`}
                    >
                      {item.num}
                    </span>
                    <span>{item.title}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <p className="font-display text-[14px] font-semibold uppercase tracking-[0.14em] text-txt/60">
            Related Document
          </p>
          <Link href={siblingLink.href} prefetch={false} className="link-arrow mt-2">
            {siblingLink.label}
            <ArrowRight size={14} />
          </Link>
        </div>
      </aside>
    </>
  );
}
