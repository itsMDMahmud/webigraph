"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "./Icon";

/** Subtle editorial fade + slight rise on scroll. Reduced motion handled by <MotionConfig>. */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
      <h2 className="h2-text">{title}</h2>
      {description && (
        <p className={`body-lg mt-5 ${align === "center" ? "mx-auto" : ""} max-w-xl`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}

/** Editorial inner-page masthead: crisp white canvas, hairline border, intentional negative space. */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
  visual,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  visual?: React.ReactNode;
}) {
  return (
    <section className="border-b border-neutral-border bg-white pt-36 pb-16 md:pt-44 md:pb-20">
      <div className="container-wide">
        <div
          className={`grid items-end gap-12 ${
            visual ? "lg:grid-cols-[1.2fr_0.8fr]" : ""
          }`}
        >
          <Reveal>
            <span className="eyebrow mb-6">{eyebrow}</span>
            <h1 className="h1-text max-w-3xl">{title}</h1>
            {description && <p className="body-lg mt-6 max-w-xl">{description}</p>}
            {children && <div className="mt-9">{children}</div>}
          </Reveal>
          {visual && (
            <Reveal delay={0.1} className="relative">
              {visual}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

/** Full-width architectural Deep Navy (#032241) CTA band with asymmetric 2-column alignment. */
export function CtaBanner({
  eyebrow,
  title,
  text,
  cta,
  href = "/contact",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  text?: React.ReactNode;
  cta: string;
  href?: string;
}) {
  return (
    <section className="border-t border-brand-slate/30 bg-brand-navy py-20 md:py-28">
      <div className="container-wide">
        <Reveal>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {eyebrow && <span className="eyebrow-dark mb-6">{eyebrow}</span>}
              <h2 className="font-display text-[clamp(30px,4vw,52px)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                {title}
              </h2>
            </div>
            <div className="flex flex-col items-start gap-7 lg:col-span-5 lg:border-l lg:border-white/12 lg:pl-12">
              {text && <p className="text-[16.5px] leading-relaxed text-white/75">{text}</p>}
              <Link href={href} className="btn btn-on-dark btn-lg">
                {cta}
                <ArrowRight />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
