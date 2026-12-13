"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  /** Show the animated arrow */
  arrow?: boolean;
  className?: string;
};

/**
 * Capsule CTA that gently follows the pointer (fine pointers only).
 * Falls back to a plain link for touch devices and reduced-motion users.
 */
export function MagneticButton({
  href,
  children,
  variant = "primary",
  size = "lg",
  arrow = true,
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className="inline-block"
    >
      <Link
        href={href}
        prefetch={false}
        className={`btn ${variant === "primary" ? "btn-primary" : "btn-secondary"} ${
          size === "lg" ? "btn-lg" : ""
        } ${className}`}
      >
        {children}
        {arrow && <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />}
      </Link>
    </motion.div>
  );
}

