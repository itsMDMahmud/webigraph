"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Layers, Monitor, Gem } from "lucide-react";
import { GlassCard } from "./GlassCard";
import { Reveal } from "./Reveal";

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
    points: [
      "Server-side rendering & static generation",
      "Custom CMS integrations",
      "Core Web Vitals performance",
    ],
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
 * Signature composition: three overlapping liquid-glass service cards.
 * - Desktop: dominant elevated centre card with two perspective-angled wing cards tucked
 *   cleanly behind its edges. Asymmetric overlap-compensated padding ensures all icons,
 *   numbers (01/02/03), headings, copy, bullets, and buttons stay 100% visible with
 *   balanced margins — and hovering/focusing any card smoothly promotes it to the front.
 * - Mobile/tablet: clean vertical stack where nothing overlaps.
 */
export function OverlapServiceCards() {
  const desktop = useIsDesktop();
  const reduce = useReducedMotion();
  const tilt = desktop && !reduce;
  const [activeId, setActiveId] = useState<string | null>(null);

  const ordered = [...SERVICES].sort((a, b) => a.slot - b.slot);
  // Mobile/tablet reading order puts the primary service (01) first.
  const list = desktop ? ordered : SERVICES;

  return (
    <div
      className="mx-auto flex max-w-lg flex-col gap-6 md:max-w-xl lg:max-w-none lg:flex-row lg:items-center lg:justify-center lg:gap-0 lg:py-10"
      style={tilt ? { perspective: 1500 } : undefined}
    >
      {list.map((s, i) => {
        const center = s.slot === 0;
        const isLeft = s.slot < 0;
        const isRight = s.slot > 0;
        const isHovered = activeId === s.id;
        const anotherSideHovered = activeId !== null && activeId !== s.id && !center;

        // Z-index hierarchy: hovered card rises to front (z-40), centre defaults to z-30, wings z-10.
        const zClass = isHovered ? "z-40" : center ? "z-30" : "z-10";

        // Controlled 20px (lg) / 28px (xl) glass-edge overlap paired with matching
        // extra inner padding (44px lg / 56px xl) so visible inner margins stay ~24–28px clear.
        const layoutClass = center
          ? "lg:w-[360px] xl:w-[432px] lg:shrink-0"
          : isLeft
            ? "lg:flex-1 lg:min-w-0 lg:max-w-[388px] xl:w-[396px] lg:-mr-5 xl:-mr-7"
            : "lg:flex-1 lg:min-w-0 lg:max-w-[388px] xl:w-[396px] lg:-ml-5 xl:-ml-7";

        const paddingClass = center
          ? "min-h-[440px] p-8 lg:min-h-[520px] lg:p-9 xl:p-10"
          : isLeft
            ? "min-h-[390px] p-7 lg:min-h-[456px] lg:py-8 lg:pl-6 lg:pr-11 xl:pl-8 xl:pr-14"
            : "min-h-[390px] p-7 lg:min-h-[456px] lg:py-8 lg:pl-11 lg:pr-6 xl:pl-14 xl:pr-8";

        const surfaceClass = center
          ? "!border-lavender/30 !bg-[linear-gradient(165deg,rgba(25,30,56,0.94)_0%,rgba(10,14,28,0.97)_100%)] shadow-[0_36px_90px_-20px_rgba(0,0,0,0.92),0_18px_56px_-22px_rgba(139,92,246,0.45),inset_0_1px_0_rgba(255,255,255,0.22)]"
          : isHovered
            ? "!border-lavender/45 !bg-[linear-gradient(165deg,rgba(25,30,56,0.95)_0%,rgba(11,15,30,0.97)_100%)] shadow-[0_34px_84px_-20px_rgba(0,0,0,0.92),0_16px_50px_-20px_rgba(139,92,246,0.44),inset_0_1px_0_rgba(255,255,255,0.2)]"
            : "!border-white/15 !bg-[linear-gradient(165deg,rgba(19,24,44,0.86)_0%,rgba(9,13,26,0.92)_100%)]";

        const transformOrigin = isLeft
          ? "left center"
          : isRight
            ? "right center"
            : "center center";

        return (
          <Reveal
            key={s.id}
            y={28}
            delay={i * 0.08}
            className={`relative transition-[z-index] duration-150 ${zClass} ${layoutClass}`}
          >
            <motion.div
              onHoverStart={() => desktop && setActiveId(s.id)}
              onHoverEnd={() => desktop && setActiveId((prev) => (prev === s.id ? null : prev))}
              onFocusCapture={() => desktop && setActiveId(s.id)}
              onBlurCapture={(e) => {
                if (desktop && !e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setActiveId((prev) => (prev === s.id ? null : prev));
                }
              }}
              animate={
                tilt
                  ? {
                      rotateY: center ? 0 : isHovered ? 0 : isLeft ? 5.5 : -5.5,
                      y: center
                        ? isHovered
                          ? -24
                          : -16
                        : isHovered
                          ? -6
                          : 16,
                      x: !center && isHovered ? (isLeft ? -8 : 8) : 0,
                      scale: isHovered ? 1.015 : anotherSideHovered ? 0.99 : 1,
                    }
                  : desktop
                    ? { y: center ? -14 : 12 }
                    : undefined
              }
              transition={{ type: "spring", stiffness: 190, damping: 22, mass: 0.8 }}
              style={tilt ? { transformStyle: "preserve-3d", transformOrigin } : undefined}
              className="relative h-full"
            >
              <GlassCard
                as="article"
                glow
                interactive={!desktop}
                className={`flex flex-col [&>div]:flex [&>div]:flex-1 [&>div]:flex-col transition-[border-color,box-shadow,background] duration-300 ${paddingClass} ${surfaceClass}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`flex items-center justify-center rounded-2xl border text-lavender shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] ${
                      center
                        ? "h-14 w-14 border-lavender/30 bg-violet/15"
                        : "h-12 w-12 border-white/15 bg-white/[0.08]"
                    }`}
                  >
                    <s.Icon size={center ? 26 : 23} aria-hidden />
                  </span>
                  <span className="font-display text-[15px] font-medium tracking-[0.08em] text-lavender/85">
                    {s.num}
                  </span>
                </div>

                <h3
                  className={`mt-7 font-display font-semibold leading-[1.16] tracking-[-0.03em] text-txt ${
                    center ? "text-[27px] xl:text-[32px]" : "text-[22px] xl:text-[25px]"
                  }`}
                >
                  {s.title}
                </h3>
                <p className="mt-3.5 text-[15.5px] leading-[1.68] text-txt/75">{s.desc}</p>

                <ul className="mt-6 flex flex-col gap-2.5">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-[14.5px] leading-snug text-txt/82"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet shadow-[0_0_10px_rgba(139,92,246,0.95)]" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Link
                    href="/services"
                    prefetch={false}
                    className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.09] px-5 py-2.5 font-display text-[14px] font-semibold text-white no-underline backdrop-blur-md transition-all duration-200 hover:border-lavender/65 hover:bg-violet/25"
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
          </Reveal>
        );
      })}
    </div>
  );
}
