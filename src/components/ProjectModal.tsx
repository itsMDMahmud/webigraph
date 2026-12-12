"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Icon, ArrowRight } from "./Icon";
import type { Project } from "../data/portfolio";

/** Accessible architectural detail dialog for a portfolio project. */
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
      className="fixed inset-0 z-[200] flex items-end justify-center bg-brand-midnight/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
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
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-sm border border-neutral-border bg-white shadow-modal"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-sm border border-neutral-border bg-white text-brand-midnight transition-colors hover:border-brand-navy hover:bg-neutral-off"
        >
          <Icon name="close" size={18} />
        </button>

        <div className="relative aspect-[16/9] border-b border-neutral-border bg-neutral-light">
          <Image src={project.img} alt={project.title} fill sizes="768px" className="object-cover" />
        </div>

        <div className="p-7 md:p-10">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="meta-tag">{project.tag}</span>
            <span className="font-display text-xs font-medium tracking-wider text-neutral-muted">
              {project.year}
            </span>
          </div>
          <h2 id="project-dialog-title" className="h3-text text-[clamp(26px,3vw,36px)]">
            {project.title}
          </h2>
          <p className="body-text mt-4">{project.desc}</p>

          {project.metrics.length > 0 && (
            <ul className="mt-8 grid border-y border-neutral-border sm:grid-cols-3 sm:divide-x sm:divide-neutral-border">
              {project.metrics.map((m) => (
                <li
                  key={m}
                  className="py-4 text-[14px] font-semibold text-brand-navy sm:px-5 sm:first:pl-0"
                >
                  <span className="mb-1.5 block h-0.5 w-5 bg-brand-steel" aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
          )}

          <Link href="/contact" className="btn btn-primary mt-9" onClick={onClose}>
            Start a Project
            <ArrowRight />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
