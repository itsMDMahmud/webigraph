"use client";

import React, { useCallback, useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { Reveal, PageHero } from "../../components/ui";
import { ArrowRight } from "../../components/Icon";
import { ProjectModal } from "../../components/ProjectModal";
import { projects, PORTFOLIO_FILTERS as FILTERS, type Project } from "../../data/portfolio";

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const filtered = projects.filter((p) => activeFilter === "All" || p.cat === activeFilter);
  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <main className="bg-white">
      <PageHero
        eyebrow="Our Work"
        title={
          <>
            Case studies that{" "}
            <span className="text-editorial-accent">speak volumes</span>
          </>
        }
      >
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-7 border-b border-neutral-border"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={activeFilter === f}
              className={`filter-tab ${activeFilter === f ? "active" : ""}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="section bg-neutral-off" aria-live="polite">
        <div className="container-wide">
          {filtered.length === 0 ? (
            <div className="panel px-6 py-20 text-center">
              <h2 className="h3-text">
                {projects.length === 0 ? "No projects yet" : "No projects in this category yet"}
              </h2>
              <p className="body-text mt-3">
                {projects.length === 0
                  ? "Check back soon for new case studies."
                  : "Try another category to see more of our work."}
              </p>
              {projects.length > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveFilter("All")}
                  className="btn btn-secondary mt-7"
                >
                  Show all projects
                </button>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-14">
              {/* ── FEATURED ARCHITECTURAL SPLIT ── */}
              {featured && (
                <Reveal key={featured.id}>
                  <article className="group grid border border-neutral-border bg-white transition-colors hover:border-brand-steel lg:grid-cols-12">
                    <button
                      type="button"
                      onClick={() => setSelected(featured)}
                      aria-label={`View details: ${featured.title}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden border-b border-neutral-border bg-neutral-light text-left lg:col-span-7 lg:aspect-auto lg:min-h-[440px] lg:border-b-0 lg:border-r"
                    >
                      <Image
                        src={featured.img}
                        alt={featured.title}
                        fill
                        loading="eager"
                        sizes="(min-width: 1024px) 800px, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="flex flex-col justify-between gap-8 p-8 md:p-12 lg:col-span-5">
                      <div>
                        <div className="mb-6 flex items-center justify-between border-b border-neutral-border pb-4">
                          <span className="meta-tag">{featured.tag}</span>
                          <span className="font-display text-xs font-medium tracking-wider text-neutral-muted">
                            {featured.year}
                          </span>
                        </div>
                        <h2 className="font-display text-[clamp(26px,2.8vw,36px)] font-bold leading-tight tracking-[-0.03em] text-brand-midnight">
                          {featured.title}
                        </h2>
                        <p className="body-text mt-4">{featured.desc}</p>
                      </div>

                      <div>
                        <ul className="mb-8 border-t border-neutral-border">
                          {featured.metrics?.map((m) => (
                            <li
                              key={m}
                              className="flex items-center gap-3 border-b border-neutral-border py-3 text-[14px] font-medium text-brand-navy"
                            >
                              <span
                                className="h-1.5 w-1.5 shrink-0 bg-brand-ocean"
                                aria-hidden="true"
                              />
                              {m}
                            </li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          onClick={() => setSelected(featured)}
                          className="btn btn-primary"
                        >
                          View Full Case Study
                          <ArrowRight size={15} />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )}

              {/* ── EDITORIAL 2-COLUMN GALLERY ── */}
              {rest.length > 0 && (
                <div className="grid gap-8 md:grid-cols-2">
                  {rest.map((p, i) => (
                    <Reveal key={p.id} delay={i * 0.08}>
                      <button
                        type="button"
                        onClick={() => setSelected(p)}
                        className="panel panel-hover group flex h-full w-full flex-col overflow-hidden text-left"
                      >
                        <span className="relative block aspect-[16/10] w-full overflow-hidden border-b border-neutral-border bg-neutral-light">
                          <Image
                            src={p.img}
                            alt={p.title}
                            fill
                            sizes="(min-width: 768px) 50vw, 100vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        </span>
                        <span className="flex flex-1 flex-col justify-between bg-white p-7 md:p-8">
                          <span>
                            <span className="mb-4 flex items-center justify-between">
                              <span className="meta-tag">{p.tag}</span>
                              <span className="font-display text-xs text-neutral-muted">
                                {p.year}
                              </span>
                            </span>
                            <span className="block font-display text-2xl font-bold tracking-[-0.025em] text-brand-midnight">
                              {p.title}
                            </span>
                            <span className="mt-3 block text-[15px] leading-relaxed text-brand-slate">
                              {p.desc}
                            </span>
                          </span>
                          <span className="link-arrow mt-7">
                            View Project
                            <ArrowRight size={15} />
                          </span>
                        </span>
                      </button>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selected && <ProjectModal key={selected.id} project={selected} onClose={closeModal} />}
      </AnimatePresence>
    </main>
  );
}
