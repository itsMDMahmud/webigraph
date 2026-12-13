"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Layers, Monitor, Gem } from "lucide-react";
import { GlassCard } from "./GlassCard";

type Service = {
  id: string;
  num: string;
  title: string;
  desc: string;
  points: string[];
  Icon: React.ComponentType<{ size?: number; className?: string; "aria-hidden"?: boolean }>;
  /** Desktop position: -1 left, 0 center, 1 right */
  slot: -1 | 0 | 1;
};

const SERVICES: Service[] = [
  {
    id: "web",
    num: "01",
    title: "Web Design & Development",
    desc: "High-performance Next.js and React architectures built for scale.",
    points: ["Server-side rendering & static generation", "Custom CMS integrations", "Core Web Vitals performance"],
    Icon: Monitor,
    slot: 0,
  },
  {
    id: "brand",
    num: "02",
    title: "Digital Brand Design",
    desc: "Visual identities and design systems that give your brand a clear, consistent voice.",
    points: ["Visual identity", "Design systems"],
    Icon: Gem,
    slot: -1,
  },
  {
    id: "ux",
    num: "03",
    title: "UI/UX Design & Experiences",
    desc: "Conversion-focused design systems rooted in behavioral psychology.",
    points: ["User research & journey mapping", "Interactive prototypes"],
    Icon: Layers,
    slot: 1,
  },
];

const mq = "(min-width: 1024px)";
function subscribe(cb: () => void) {
  const m = window.matchMedia(mq);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}
const useIsDesktop = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(mq).matches,
    () => false
  );

/**
 * Signature composition: three overlapping glass cards.
 * Desktop: dominant elevated centre card with two perspective-tilted cards tucked behind it.
 * Mobile/tablet: a clean vertical stack where nothing overlaps or is hidden.
 */
export function OverlapServiceCards() {
  const desktop = useIsDesktop();
  const reduce = useReducedMotion();
  const tilt = desktop && !reduce;

  const ordered = [...SERVICES].sort((a, b) => a.slot - b.slot);
  // Mobile reading order: the featured service first.
  const list = desktop ? ordered : SERVICES;

  return (
    <div
      className="mx-auto flex max-w-md flex-col gap-6 lg:max-w-none lg:flex-row lg:items-center lg:justify-center lg:gap-0 lg:py-10"
      style={tilt ? { perspective: 1400 } : undefined}
    >
      {list.map((s, i) => {
        const center = s.slot === 0;
        const side = s.slot;
        return (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className={
              center
                ? "relative z-30 lg:w-[430px] lg:shrink-0"
                : "relative z-10 lg:w-[360px] lg:shrink-0 " +
                  (side < 0 ? "lg:-mr-14" : "lg:-ml-14")
            }
          >
            <motion.div
              animate={
                tilt
                  ? {
                      rotateY: center ? 0 : side < 0 ? 9 : -9,
                      scale: center ? 1.02 : 0.93,
                      y: center ? -14 : 26,
                    }
                  : undefined
              }
              whileHover={
                tilt
                  ? { y: center ? -26 : 8, rotateY: 0, scale: center ? 1.04 : 0.97, zIndex: 40 }
                  : undefined
              }
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              style={tilt ? { transformStyle: "preserve-3d" } : undefined}
              className="relative"
            >
              <GlassCard
                as="article"
                glow
                interactive={!tilt}
                className={`flex flex-col ${
                  center ? "min-h-[460px] p-8 lg:min-h-[520px] lg:p-10" : "min-h-[400px] p-7 lg:p-8"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-lavender shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
                    <s.Icon size={26} aria-hidden />
                  </span>
                  <span className="font-display text-[15px] font-medium tracking-wider text-lavender/80">
                    {s.num}
                  </span>
                </div>

                <h3
                  className={`mt-8 font-display font-semibold leading-tight tracking-[-0.03em] text-txt ${
                    center ? "text-[28px] lg:text-[32px]" : "text-[24px]"
                  }`}
                >
                  {s.title}
                </h3>
                <p className="mt-3 text-[16px] leading-relaxed text-txt/75">{s.desc}</p>

                <ul className="mt-6 flex flex-col gap-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[15px] leading-snug text-txt/80">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet shadow-[0_0_10px_rgba(139,92,246,0.9)]" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Link
                    href="/services"
                    className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 font-display text-[14px] font-semibold text-white no-underline backdrop-blur-md transition-colors hover:border-lavender/60 hover:bg-white/15"
                  >
                    Explore
                    <ArrowUpRight
                      size={17}
                      aria-hidden
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}

