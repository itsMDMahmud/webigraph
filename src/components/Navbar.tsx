"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { NAV_LINKS } from "../data/site";

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

/** Floating liquid-glass navigation pill. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const pathname = usePathname();
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenPath(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-[100] px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <div
        className={`mx-auto flex max-w-[1180px] items-center justify-between rounded-full border px-4 py-2.5 pl-5 transition-all duration-300 sm:px-5 sm:pl-6 ${
          scrolled || mobileOpen
            ? "border-white/15 bg-[#0b1020]/70 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl"
            : "border-white/10 bg-white/[0.045] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        }`}
      >
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="nav-link"
              aria-current={isActive(pathname, href) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn btn-primary btn-sm hidden lg:inline-flex">
            Start a Project
            <ArrowRight size={16} aria-hidden="true" className="btn-arrow" />
          </Link>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-txt transition-colors hover:bg-white/15 lg:hidden"
            onClick={() => setOpenPath(mobileOpen ? null : pathname)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="glass mx-auto mt-3 max-w-[1180px] overflow-y-auto !rounded-[28px] bg-[#0b1020]/85 p-3 lg:hidden"
            style={{ maxHeight: "calc(100dvh - 96px)" }}
          >
            <nav aria-label="Mobile" className="relative z-10 flex flex-col">
              {NAV_LINKS.map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <Link
                    href={href}
                    aria-current={isActive(pathname, href) ? "page" : undefined}
                    className="flex items-center justify-between rounded-2xl px-5 py-4 font-display text-[20px] font-medium text-txt no-underline transition-colors hover:bg-white/10 aria-[current=page]:bg-violet/20 aria-[current=page]:text-white"
                  >
                    {label}
                    <ArrowRight size={18} aria-hidden="true" className="text-lavender" />
                  </Link>
                </motion.div>
              ))}
              <Link href="/contact" className="btn btn-primary btn-lg m-2 mt-3">
                Start a Project
                <ArrowRight size={18} aria-hidden="true" className="btn-arrow" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
