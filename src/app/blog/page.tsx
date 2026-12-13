"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import { Reveal, PageHero } from "../../components/ui";
import { GlassCard } from "../../components/GlassCard";
import {
  BLOG_CATEGORIES,
  blogPosts as blogs,
  getPostHref,
  getExcerpt,
  formatPostDate,
  DEFAULT_POST_IMAGE,
  type BlogPost,
} from "../../data/blog";

type CardVariant = "grid" | "featured" | "compact";

function PostCard({
  blog,
  variant,
}: {
  blog: BlogPost;
  variant: CardVariant;
}) {
  const image = (
    <Image
      src={blog.imageUrl || DEFAULT_POST_IMAGE}
      alt={blog.imageAlt || blog.title}
      fill
      loading={variant === "featured" ? "eager" : "lazy"}
      sizes={
        variant === "featured"
          ? "(min-width: 1024px) 680px, 100vw"
          : variant === "compact"
          ? "(min-width: 640px) 180px, 100vw"
          : "(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw"
      }
      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
    />
  );

  if (variant === "compact") {
    return (
      <Link
        href={getPostHref(blog)}
        prefetch={false}
        className="group grid flex-1 items-stretch border-b border-white/10 py-6 no-underline transition-colors first:pt-0 last:border-b-0 sm:grid-cols-[172px_1fr] sm:gap-6"
      >
        <span className="relative mb-4 block aspect-[16/10] overflow-hidden rounded-2xl border border-white/12 bg-white/[0.05] sm:mb-0 sm:aspect-auto sm:min-h-[128px]">
          {image}
        </span>
        <span className="flex flex-col justify-between">
          <span>
            <span className="flex flex-wrap items-center gap-2 text-[14px] font-medium text-lavender">
              <span>{blog.category}</span>
              <span className="text-txt/45">·</span>
              <span className="text-txt/60">{blog.readingTime}</span>
            </span>
            <h3 className="mt-2 font-display text-[19px] font-semibold leading-snug tracking-[-0.02em] text-txt transition-colors group-hover:text-lavender">
              {blog.title}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-[14.5px] leading-relaxed text-txt/72">
              {getExcerpt(blog, 145)}
            </p>
          </span>
          <span className="link-arrow mt-3 text-[14px]">
            Read Article <ArrowRight size={15} className="btn-arrow" aria-hidden="true" />
          </span>
        </span>
      </Link>
    );
  }

  const big = variant === "featured";
  return (
    <GlassCard
      as="article"
      glow={big}
      interactive
      className="h-full overflow-hidden"
    >
      <Link href={getPostHref(blog)} prefetch={false} className="group flex h-full flex-col no-underline">
        <div
          className={`relative w-full overflow-hidden border-b border-white/10 bg-white/[0.05] ${
            big ? "h-[280px] md:h-[380px]" : "h-[220px]"
          }`}
        >
          {image}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
        </div>
        <div className={`flex flex-1 flex-col ${big ? "p-7 md:p-9" : "p-6"}`}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="meta-tag">{blog.category}</span>
            <span className="text-[14px] text-txt/60">
              {formatPostDate(blog.updatedAt || blog.createdAt)} · {blog.readingTime}
            </span>
          </div>
          <h3
            className={`font-display font-semibold leading-snug tracking-[-0.025em] text-txt transition-colors group-hover:text-lavender ${
              big ? "text-[clamp(24px,2.5vw,32px)]" : "text-[21px]"
            }`}
          >
            {blog.title}
          </h3>
          <p
            className={`mt-3 line-clamp-3 flex-1 leading-relaxed text-txt/72 ${
              big ? "text-[16px]" : "text-[15px]"
            }`}
          >
            {getExcerpt(blog)}
          </p>
          <span className="link-arrow mt-6 text-[14px]">
            Read Article <ArrowRight size={15} className="btn-arrow" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </GlassCard>
  );
}

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof BLOG_CATEGORIES)[number]>("All posts");
  const [visibleCount, setVisibleCount] = useState(6);

  const updateSearch = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(6);
  };
  const updateCategory = (value: (typeof BLOG_CATEGORIES)[number]) => {
    setSelectedCategory(value);
    setVisibleCount(6);
  };

  const query = searchQuery.trim().toLowerCase();
  const filteredBlogs = blogs.filter((blog) => {
    const categoryMatch =
      selectedCategory === "All posts" || blog.category === selectedCategory;
    if (!categoryMatch) return false;
    if (!query) return true;
    const haystack = [
      blog.title,
      blog.excerpt,
      blog.category,
      blog.keywords.join(" "),
      blog.content,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });

  const isFiltered = query !== "" || selectedCategory !== "All posts";

  const loadMore = (
    <div className="mt-14 flex justify-center">
      <button
        type="button"
        onClick={() => setVisibleCount((prev) => prev + 6)}
        className="btn btn-secondary btn-lg"
      >
        Load More Articles
      </button>
    </div>
  );

  return (
    <main className="bg-transparent">
      <PageHero
        eyebrow="Engineering & Design Journal"
        title={
          <>
            Insights on modern <span className="text-editorial-accent">web craft</span>
          </>
        }
        description="In-depth guides on Next.js architecture, conversion-focused UI/UX design, technical SEO, and building high-performance web applications."
      />

      {/* ── FILTER & SEARCH BAR ── */}
      <section className="sticky top-[84px] z-40 border-b border-white/10 bg-ink/85 py-3 backdrop-blur-xl">
        <div className="container-wide flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="Filter articles by topic"
            className="flex gap-6 overflow-x-auto"
          >
            {BLOG_CATEGORIES.map((cat) => (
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
          <div className="relative w-full md:max-w-[290px]">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search"
              type="search"
              placeholder="Search topics, Next.js, SEO..."
              value={searchQuery}
              onChange={(e) => updateSearch(e.target.value)}
              className="field !py-2.5 pr-10 text-[14px]"
            />
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-txt/60">
              <Search size={16} aria-hidden="true" />
            </span>
          </div>
        </div>
      </section>

      <div aria-live="polite">
        {filteredBlogs.length === 0 ? (
          <section className="bg-white/[0.02] py-28 text-center">
            <div className="container-wide">
              <GlassCard className="mx-auto max-w-lg p-12">
                <h2 className="h3-text">No matching articles found</h2>
                <p className="body-text mt-3">
                  Try another search keyword or switch back to all topics.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All posts");
                  }}
                  className="btn btn-secondary mt-7"
                >
                  Reset Filters
                </button>
              </GlassCard>
            </div>
          </section>
        ) : isFiltered ? (
          <section className="section bg-white/[0.02]">
            <div className="container-wide">
              <h2 className="h3-text mb-10">
                {selectedCategory === "All posts" ? "Search Results" : selectedCategory} (
                {filteredBlogs.length})
              </h2>
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {filteredBlogs.slice(0, visibleCount).map((blog) => (
                  <PostCard key={blog.id} blog={blog} variant="grid" />
                ))}
              </div>
              {filteredBlogs.length > visibleCount && loadMore}
            </div>
          </section>
        ) : (
          <>
            {/* ── FEATURED LEAD + EDITORIAL STACK ── */}
            <section className="section-sm border-b border-white/10 pt-16 md:pt-20">
              <div className="container-wide">
                <h2 className="h3-text mb-10">Featured Guides</h2>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  <Reveal className="lg:col-span-7">
                    <PostCard blog={filteredBlogs[0]} variant="featured" />
                  </Reveal>
                  {filteredBlogs.length > 1 && (
                    <div className="flex flex-col lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-10">
                      {filteredBlogs.slice(1, 4).map((blog, i) => (
                        <Reveal key={blog.id} delay={i * 0.06} className="flex flex-1">
                          <PostCard blog={blog} variant="compact" />
                        </Reveal>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* ── ALL ARTICLES ── */}
            <section className="section bg-white/[0.02]">
              <div className="container-wide">
                <h2 className="h3-text mb-10">All Articles</h2>
                <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {filteredBlogs.slice(4, 4 + visibleCount).map((blog, i) => (
                    <Reveal key={blog.id} delay={(i % 3) * 0.06} className="h-full">
                      <PostCard blog={blog} variant="grid" />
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
