"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import type { Project } from "../data/portfolio";

/** Accessible detail dialog for a portfolio project (liquid-glass surface). */
export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-end justify-center bg-ink/75 p-0 backdrop-blur-md sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="glass relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto !bg-[#0e1426]/95 sm:!rounded-[28px]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ink/70 text-txt backdrop-blur-md transition-colors hover:border-lavender hover:bg-violet/40"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="relative z-10 aspect-[16/9] bg-white/5">
          <Image src={project.img} alt={project.title} fill sizes="768px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e1426] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 p-7 md:p-10">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="meta-tag">{project.tag}</span>
            <span className="font-display text-[14px] font-medium tracking-wider text-txt/60">{project.year}</span>
          </div>
          <h2 id="project-dialog-title" className="h3-text text-[clamp(26px,3vw,36px)]">
            {project.title}
          </h2>
          <p className="body-text mt-4">{project.desc}</p>

          {project.metrics.length > 0 && (
            <ul className="mt-8 grid border-y border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-white/10">
              {project.metrics.map((m) => (
                <li key={m} className="py-4 text-[15px] font-semibold text-txt sm:px-5 sm:first:pl-0">
                  <span className="mb-2 block h-0.5 w-6 bg-violet" aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
          )}

          <Link href="/contact" prefetch={false} className="btn btn-primary mt-9" onClick={onClose}>
            Start a Project
            <ArrowRight size={18} aria-hidden="true" className="btn-arrow" />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
