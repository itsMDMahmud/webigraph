"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { GlassCard } from "./GlassCard";
import { AmbientGlow } from "./AmbientGlow";
import {
  DEFAULT_POST_IMAGE,
  formatPostDate,
  getExcerpt,
  getPostHref,
  type BlogPost,
} from "../data/blog";

export function BlogArticle({
  blog,
  relatedPosts = [],
}: {
  blog: BlogPost;
  relatedPosts?: BlogPost[];
}) {
  return (
    <main className="relative overflow-hidden bg-transparent pb-24 md:pb-32">
      {/* ── EDITORIAL HEADER ── */}
      <section className="relative border-b border-white/10 pt-40 pb-12 md:pt-48 md:pb-16">
        <AmbientGlow className="-right-40 -top-52" size={620} tone="violet" opacity={0.5} />
        <AmbientGlow
          className="-left-48 top-20"
          size={420}
          tone="navy"
          opacity={0.85}
          animate={false}
        />

        <div className="container-wide relative">
          <nav aria-label="Breadcrumb" className="mb-10">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-display text-[14px] font-medium text-txt/70 no-underline transition-colors hover:text-lavender"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Journal
            </Link>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="meta-tag">{blog.category}</span>
              <span className="inline-flex items-center gap-1.5 text-[14px] text-txt/65">
                <Clock size={14} aria-hidden="true" className="text-lavender" />
                {blog.readingTime}
              </span>
              <span className="text-txt/35" aria-hidden="true">
                ·
              </span>
              <time
                dateTime={blog.updatedAt || blog.createdAt}
                className="text-[14px] text-txt/65"
              >
                Updated {formatPostDate(blog.updatedAt || blog.createdAt)}
              </time>
            </div>

            <h1 className="h1-text max-w-4xl">{blog.title}</h1>
            <p className="body-lg mt-5 max-w-3xl">{blog.excerpt}</p>
          </motion.div>
        </div>
      </section>

      {/* ── HERO IMAGE ── */}
      {blog.imageUrl && (
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="pt-10 pb-14 md:pt-12 md:pb-20"
        >
          <div className="container-wide">
            <div className="glass overflow-hidden p-2.5">
              <div className="relative z-10 h-[clamp(240px,44vw,520px)] overflow-hidden rounded-[20px] bg-white/[0.05]">
                <Image
                  src={blog.imageUrl}
                  alt={blog.imageAlt || blog.title}
                  fill
                  loading="eager"
                  sizes="(min-width: 1280px) 1240px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* ── ARTICLE BODY ── */}
      <section className={blog.imageUrl ? "" : "pt-16"}>
        <div className="container-wide flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="w-full max-w-[740px]"
          >
            <article
              className="article-body"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            {/* Topic keywords */}
            {blog.keywords.length > 0 && (
              <div className="mt-12 border-t border-white/10 pt-8">
                <p className="mb-3 font-display text-[14px] font-medium text-txt/60">
                  Topics covered
                </p>
                <ul className="flex flex-wrap gap-2" aria-label="Article topics">
                  {blog.keywords.map((kw) => (
                    <li
                      key={kw}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[14px] text-txt/75"
                    >
                      {kw}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Liquid-Glass Studio CTA */}
            <GlassCard glow className="mt-14 p-8 md:p-10">
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-md">
                  <h2 className="font-display text-[24px] font-semibold tracking-tight text-txt">
                    Planning a high-performance web project?
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-txt/72">
                    Partner with Webigraph for Next.js architecture, conversion-focused UI/UX, and
                    custom SaaS engineering.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="/contact" className="btn btn-primary">
                    Start a Project
                    <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
                  </Link>
                  <Link href="/services" className="btn btn-secondary">
                    Our Services
                  </Link>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* ── RELATED ARTICLES (Internal Linking Architecture) ── */}
      {relatedPosts.length > 0 && (
        <section
          aria-labelledby="related-articles-heading"
          className="mt-24 border-t border-white/10 pt-20"
        >
          <div className="container-wide">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="eyebrow mb-4">Continue Reading</span>
                <h2 id="related-articles-heading" className="h2-text text-[clamp(26px,3.2vw,40px)]">
                  Related engineering &amp; design guides
                </h2>
              </div>
              <Link href="/blog" className="link-arrow">
                View all articles
                <ArrowRight size={15} className="btn-arrow" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {relatedPosts.map((rel) => (
                <GlassCard key={rel.id} as="article" interactive className="h-full overflow-hidden">
                  <Link
                    href={getPostHref(rel)}
                    className="group flex h-full flex-col no-underline"
                  >
                    <div className="relative h-[196px] w-full overflow-hidden border-b border-white/10 bg-white/[0.05]">
                      <Image
                        src={rel.imageUrl || DEFAULT_POST_IMAGE}
                        alt={rel.imageAlt || rel.title}
                        fill
                        loading="lazy"
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="meta-tag">{rel.category}</span>
                        <span className="text-[14px] text-txt/60">{rel.readingTime}</span>
                      </div>
                      <h3 className="font-display text-[19px] font-semibold leading-snug tracking-[-0.02em] text-txt transition-colors group-hover:text-lavender">
                        {rel.title}
                      </h3>
                      <p className="mt-2.5 line-clamp-2 flex-1 text-[14.5px] leading-relaxed text-txt/70">
                        {getExcerpt(rel, 125)}
                      </p>
                      <span className="link-arrow mt-5 text-[14px]">
                        Read Article{" "}
                        <ArrowRight size={15} className="btn-arrow" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
