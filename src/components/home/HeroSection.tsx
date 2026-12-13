"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Code2, Palette, Layers } from "lucide-react";
import { MagneticButton } from "../MagneticButton";
import { AmbientGlow } from "../AmbientGlow";
import type { WorkItem } from "../../data/home";

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } } };
const item = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

function FloatingChip({
  className,
  delay,
  Icon,
  label,
}: {
  className: string;
  delay: number;
  Icon: React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
  label: string;
}) {
  return (
    <div className={`absolute z-20 ${className}`}>
      <div
        className="glass float-y flex items-center gap-3 !rounded-full py-2.5 pl-3 pr-5"
        style={{ animationDelay: `${delay}s` }}
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet/30 text-lavender">
          <Icon size={18} aria-hidden />
        </span>
        <span className="relative z-10 font-display text-[14px] font-medium text-txt">{label}</span>
      </div>
    </div>
  );
}

export function HeroSection({ lead }: { lead: WorkItem }) {
  const reduce = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const parallax = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -36]);

  // Subtle pointer-driven 3D tilt (fine pointers only)
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 18 });
  const sry = useSpring(ry, { stiffness: 120, damping: 18 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !frameRef.current) return;
    const r = frameRef.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 6);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <section className="relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
      {/* Ambient lighting */}
      <AmbientGlow className="-right-40 -top-48" size={760} tone="violet" opacity={0.7} />
      <AmbientGlow className="-left-56 top-1/2" size={560} tone="navy" opacity={1} animate={false} />
      <AmbientGlow className="bottom-[-260px] left-1/3" size={520} tone="lavender" opacity={0.28} />

      <div className="container-wide relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <motion.div variants={container} initial="hidden" animate="visible">
            <motion.div variants={item} className="mb-8">
              <span className="glass inline-flex items-center gap-3 !rounded-full px-5 py-2.5 text-[14px] font-medium text-txt">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-lavender opacity-70 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lavender" />
                </span>
                <span className="relative z-10">Available for Projects — 2025</span>
              </span>
            </motion.div>

            <motion.h1 variants={item} className="display-text mb-7">
              We Build
              <br />
              Digital <span className="text-violet-gradient">Experiences</span>
              <br />
              That Convert
            </motion.h1>

            <motion.p variants={item} className="body-lg mb-11 max-w-lg">
              A boutique digital agency crafting premium websites, SaaS platforms, and digital products for brands
              that refuse to be ordinary.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap items-center gap-4">
              <MagneticButton href="/contact">Start a Project</MagneticButton>
              <MagneticButton href="/portfolio" variant="secondary" arrow={false}>
                View Our Work
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Visual composition */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: parallax }}
            className="relative mx-auto w-full max-w-[560px] lg:max-w-none"
          >
            <FloatingChip className="-left-2 top-8 sm:-left-8" delay={0} Icon={Code2} label="Web Development" />
            <FloatingChip className="-right-1 top-[42%] sm:-right-6" delay={-2.5} Icon={Palette} label="UI/UX Design" />
            <FloatingChip className="bottom-6 left-4 sm:left-10" delay={-4.5} Icon={Layers} label="SaaS Platforms" />

            {/* floating glass orb */}
            <div
              aria-hidden="true"
              className="float-y-slow absolute -right-6 -top-8 z-0 h-28 w-28 rounded-full sm:h-36 sm:w-36"
              style={{
                background:
                  "radial-gradient(circle at 30% 28%, rgba(255,255,255,0.55), rgba(183,148,246,0.35) 35%, rgba(139,92,246,0.5) 70%, rgba(13,36,64,0.6))",
                boxShadow: "0 30px 60px -20px rgba(139,92,246,0.7), inset 0 2px 6px rgba(255,255,255,0.4)",
              }}
            />

            <div style={{ perspective: 1200 }}>
              <motion.div
                ref={frameRef}
                onPointerMove={onMove}
                onPointerLeave={reset}
                style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
                className="glass glow-bottom overflow-hidden p-3"
              >
                <div className="relative z-10">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                    <Image
                      src={lead.img}
                      alt={`${lead.title} — ${lead.tag} project`}
                      fill
                      loading="eager"
                      sizes="(min-width: 1024px) 540px, 92vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                  </div>
                  <div className="flex items-center justify-between gap-4 px-3 pb-2 pt-4">
                    <div>
                      <p className="font-display text-[16px] font-semibold text-txt">{lead.title}</p>
                      <p className="text-[14px] text-txt/65">{lead.tag}</p>
                    </div>
                    <span className="meta-tag">{lead.year}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
