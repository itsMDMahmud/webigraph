"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Reveal, PageHero } from "../../components/ui";
import { Icon, ArrowRight } from "../../components/Icon";
import {
  blogPosts as blogs,
  getPostHref,
  getExcerpt,
  formatPostDate,
  DEFAULT_POST_IMAGE,
  type BlogPost,
} from "../../data/blog";

const CATEGORIES = ["All posts", "Design", "Development", "SaaS", "Engineering"];

function matchesCategory(blog: BlogPost, category: string) {
  if (category === "All posts") return true;
  const text = (blog.title + " " + blog.content).toLowerCase();
  const has = (...words: string[]) => words.some((w) => text.includes(w));

  if (category === "Design") return has("design", "ui", "ux", "psychology");
  if (category === "Development")
    return has("next.js", "rust", "javascript", "coding", "development", "css", "html");
  if (category === "SaaS")
    return has("saas", "microservices", "architecture", "event-driven", "backend");
  if (category === "Engineering")
    return has(
      "security",
      "scaling",
      "jwt",
      "monorepo",
      "engineering",
      "edge",
      "database",
      "sqlite"
    );
  return false;
}

type CardVariant = "grid" | "featured" | "compact";

function PostCard({
  blog,
  variant,
  label,
}: {
  blog: BlogPost;
  variant: CardVariant;
  label: string;
}) {
  const image = (
    <Image
      src={blog.imageUrl || DEFAULT_POST_IMAGE}
      alt=""
      fill
      sizes={
        variant === "featured"
          ? "(min-width: 1024px) 680px, 100vw"
          : variant === "compact"
          ? "180px"
          : "(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw"
      }
      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
    />
  );

  if (variant === "compact") {
    return (
      <Link
        href={getPostHref(blog)}
        className="group grid flex-1 items-stretch border-b border-neutral-border bg-white py-6 no-underline transition-colors first:pt-0 last:border-b-0 sm:grid-cols-[164px_1fr] sm:gap-6"
      >
        <span className="relative mb-4 block aspect-[16/10] overflow-hidden border border-neutral-border bg-neutral-light sm:mb-0 sm:aspect-auto sm:min-h-[124px]">
          {image}
        </span>
        <span className="flex flex-col justify-between">
          <span>
            <span className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-steel">
              <span>{label}</span>
              <span className="text-neutral-muted">·</span>
              <span className="text-neutral-muted">{formatPostDate(blog.createdAt)}</span>
            </span>
            <span className="mt-2 block font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-brand-midnight transition-colors group-hover:text-brand-ocean">
              {blog.title}
            </span>
            <span className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-brand-slate">
              {getExcerpt(blog)}
            </span>
          </span>
          <span className="link-arrow mt-3 text-xs">
            Read More <ArrowRight size={14} />
          </span>
        </span>
      </Link>
    );
  }

  const big = variant === "featured";
  return (
    <Link
      href={getPostHref(blog)}
      className="panel panel-hover group flex h-full flex-col overflow-hidden no-underline"
    >
      <span
        className={`relative block w-full overflow-hidden border-b border-neutral-border bg-neutral-light ${
          big ? "h-[300px] md:h-[380px]" : "h-[220px]"
        }`}
      >
        {image}
      </span>
      <span className={`flex flex-1 flex-col bg-white ${big ? "p-8 md:p-9" : "p-6"}`}>
        <span className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="meta-tag">{label}</span>
          <span className="text-xs font-medium text-neutral-muted">
            {formatPostDate(blog.createdAt)}
          </span>
        </span>
        <span
          className={`font-display font-bold leading-snug tracking-[-0.025em] text-brand-midnight transition-colors group-hover:text-brand-ocean ${
            big ? "text-[clamp(24px,2.5vw,32px)]" : "text-xl"
          }`}
        >
          {blog.title}
        </span>
        <span
          className={`mt-3 line-clamp-2 flex-1 leading-relaxed text-brand-slate ${
            big ? "text-[15.5px]" : "text-[14.5px]"
          }`}
        >
          {getExcerpt(blog)}
        </span>
        <span className="link-arrow mt-6 text-xs">
          Read More <ArrowRight size={14} />
        </span>
      </span>
    </Link>
  );
}

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All posts");
  const [visibleCount, setVisibleCount] = useState(6);

  const updateSearch = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(6);
  };
  const updateCategory = (value: string) => {
    setSelectedCategory(value);
    setVisibleCount(6);
  };

  const query = searchQuery.toLowerCase();
  const filteredBlogs = blogs.filter(
    (blog) =>
      (blog.title.toLowerCase().includes(query) ||
        blog.content.toLowerCase().includes(query)) &&
      matchesCategory(blog, selectedCategory)
  );
  const isFiltered = searchQuery !== "" || selectedCategory !== "All posts";

  const loadMore = (
    <div className="mt-14 flex justify-center">
      <button
        type="button"
        onClick={() => setVisibleCount((prev) => prev + 6)}
        className="btn btn-secondary btn-lg"
      >
        Load More
      </button>
    </div>
  );

  return (
    <main className="bg-white">
      <PageHero
        eyebrow="Journal"
        title={
          <>
            Insights &amp; <span className="text-editorial-accent">Ideas</span>
          </>
        }
        description="Thoughts on software architecture, UI/UX design trends, and building scalable digital products for ambitious brands."
      />

      {/* ── EDITORIAL FILTER & SEARCH BAR ── */}
      <section className="sticky top-16 z-40 border-b border-neutral-border bg-white/95 py-3 backdrop-blur-md">
        <div className="container-wide flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="Filter posts by category"
            className="flex gap-7 overflow-x-auto"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => updateCategory(cat)}
                className={`filter-tab whitespace-nowrap ${
                  selectedCategory === cat ? "active" : ""
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:max-w-[280px]">
            <label htmlFor="blog-search" className="sr-only">
              Search posts
            </label>
            <input
              id="blog-search"
              type="search"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => updateSearch(e.target.value)}
              className="field !py-2.5 pr-10 text-sm"
            />
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-muted">
              <Icon name="search" size={16} />
            </span>
          </div>
        </div>
      </section>

      <div aria-live="polite">
        {filteredBlogs.length === 0 ? (
          <section className="bg-neutral-off py-28 text-center">
            <div className="container-wide">
              <div className="panel mx-auto max-w-lg p-12">
                <h2 className="h3-text">No matching posts found</h2>
                <p className="body-text mt-3">
                  Try adjusting your search query or switching categories.
                </p>
              </div>
            </div>
          </section>
        ) : isFiltered ? (
          /* ── FILTERED SEARCH RESULTS GRID ── */
          <section className="section bg-neutral-off">
            <div className="container-wide">
              <h2 className="h3-text mb-10">Search Results ({filteredBlogs.length})</h2>
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {filteredBlogs.slice(0, visibleCount).map((blog) => (
                  <PostCard
                    key={blog.id}
                    blog={blog}
                    variant="grid"
                    label="Insight • 4 min read"
                  />
                ))}
              </div>
              {filteredBlogs.length > visibleCount && loadMore}
            </div>
          </section>
        ) : (
          <>
            {/* ── LATEST BLOG POSTS (Editorial Magazine Lead + Ruled Stack) ── */}
            <section className="section-sm border-b border-neutral-border bg-white pt-16 md:pt-20">
              <div className="container-wide">
                <h2 className="h3-text mb-10">Latest Blog Posts</h2>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  <Reveal className="lg:col-span-7">
                    <PostCard
                      blog={filteredBlogs[0]}
                      variant="featured"
                      label="Featured • 5 min read"
                    />
                  </Reveal>
                  {filteredBlogs.length > 1 && (
                    <div className="flex flex-col lg:col-span-5 lg:border-l lg:border-neutral-border lg:pl-10">
                      {filteredBlogs.slice(1, 4).map((blog, i) => (
                        <Reveal key={blog.id} delay={i * 0.06} className="flex flex-1">
                          <PostCard
                            blog={blog}
                            variant="compact"
                            label="Engineering • 3 min read"
                          />
                        </Reveal>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* ── ALL BLOG ── */}
            <section className="section bg-neutral-off">
              <div className="container-wide">
                <h2 className="h3-text mb-10">All blog</h2>
                <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {filteredBlogs.slice(4, 4 + visibleCount).map((blog, i) => (
                    <Reveal key={blog.id} delay={(i % 3) * 0.06} className="h-full">
                      <PostCard blog={blog} variant="grid" label="Best • 4 min read" />
                    </Reveal>
                  ))}
                </div>
                {filteredBlogs.slice(4).length > visibleCount && loadMore}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
