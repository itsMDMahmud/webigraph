"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Icon, ArrowRight } from "./Icon";
import { formatPostDate, type BlogPost } from "../data/blog";

export function BlogArticle({ blog }: { blog: BlogPost }) {
  return (
    <main className="bg-white pb-24 md:pb-32">
      {/* ── EDITORIAL HEADER ── */}
      <section className="border-b border-neutral-border bg-white pt-36 pb-12 md:pt-44 md:pb-16">
        <div className="container-wide">
          <Link
            href="/blog"
            className="mb-10 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-neutral-muted no-underline transition-colors hover:text-brand-ocean"
          >
            <span className="rotate-180">
              <Icon name="arrow" size={14} strokeWidth={2.2} />
            </span>
            Back to Journal
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <span className="eyebrow">{formatPostDate(blog.createdAt)}</span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-muted">
                Webigraph
              </span>
            </div>
            <h1 className="h1-text max-w-4xl">{blog.title}</h1>
          </motion.div>
        </div>
      </section>

      {/* ── SHARP FULL-BLEED ARTICLE IMAGE ── */}
      {blog.imageUrl && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="pt-10 pb-14 md:pt-12 md:pb-20"
        >
          <div className="container-wide">
            <div className="relative h-[clamp(260px,46vw,540px)] overflow-hidden border border-neutral-border bg-neutral-light">
              <Image
                src={blog.imageUrl}
                alt={blog.title}
                fill
                loading="eager"
                sizes="(min-width: 1280px) 1240px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </motion.section>
      )}

      {/* ── EDITORIAL READING COLUMN ── */}
      <section className={blog.imageUrl ? "" : "pt-16"}>
        <div className="container-wide flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="w-full max-w-[720px]"
          >
            <div className="article-body" dangerouslySetInnerHTML={{ __html: blog.content }} />

            <hr className="my-16 border-neutral-border" />

            {/* Clean Deep Navy Closing Block */}
            <div className="flex flex-col items-start justify-between gap-6 border border-brand-slate/30 bg-brand-navy p-8 md:flex-row md:items-center md:p-10">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                  Enjoyed this article?
                </h2>
                <p className="mt-2 text-sm text-white/70">
                  Let&apos;s build something extraordinary together.
                </p>
              </div>
              <Link href="/contact" className="btn btn-on-dark shrink-0">
                Start a Project
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
