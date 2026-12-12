"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal, SectionHeading, CtaBanner } from "../components/ui";
import { ArrowRight } from "../components/Icon";

const SERVICES = [
  {
    num: "01",
    name: "Web Development",
    desc: "High-performance Next.js and React architectures built for scale.",
  },
  {
    num: "02",
    name: "UI/UX Design",
    desc: "Conversion-focused design systems rooted in behavioral psychology.",
  },
  {
    num: "03",
    name: "SaaS Development",
    desc: "End-to-end SaaS platforms with robust APIs and clean codebases.",
  },
];

const STATS = [
  { value: "50+", label: "Projects Launched" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "2 wk", label: "Avg. Delivery" },
  { value: "5★", label: "Average Rating" },
];

const CLIENTS = [
  "Lumina Capital",
  "Nexus Engine",
  "Orion Labs",
  "Sola Health",
  "Crest Media",
  "Prism Finance",
];

const PROJECTS = [
  {
    num: "01",
    title: "Lumina Capital",
    tag: "Fintech SaaS",
    desc: "A next-gen investment platform with real-time data visualization and institutional-grade security.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDiv6cX6fXbNmaE0vR6M0GUXDC-kHWMsiVFEy9jMkWumbjk9irJ2IcfF-K_GQGL_IqLIxT2gzPxR0BG-p0Ih6yMBjojLUtl24WVOEtMOlu5RQ8NS-WrB1kPmqyWXXBDkN_hADRTfH0oNgKM5WyeE2LhUZU5JgNSHuCDpfZZD7SjpQVPtovZB06YXUlijyQzalHidEzMyqo6GK6kMLEG0lYUrka9d4PKmaTGjyZA9MRDELgKk-YuAARefJrbAU6J0VuFxT7qARQIvXe1",
    year: "2024",
  },
  {
    num: "02",
    title: "Nexus Engine",
    tag: "Enterprise Platform",
    desc: "A B2B workflow automation platform that reduced operational overhead by 60% for 200+ enterprise clients.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_Nq5f_0wEzkvKDhlYDKIv70YNCyEJAE0SKucTuHFm-XkN-70DvFlYUwUfxk9Tl4Nqwc3RCRiQN1V2fB7uyZ--G8gb6t7uYpeT6nUk5XfLja9UVm4tO__mSiJRCqdJ9qhkrc596jWNbSVUdpHSLtX8vLk0nd_nFbSSOswjOHDuQDeiMO6kvPCHh7eiHH0Gdbzdf_aejk-RgWC0CieeS0n0gzgssrQWNsA8gz86Aew2e2Gtub7MSH7-7N2HkRopmmHPT5Z4uVcJK93k",
    year: "2024",
  },
];

export default function HomePage() {
  const lead = PROJECTS[0];

  return (
    <main className="bg-white">
      {/* ── HERO (Editorial Asymmetric Spread) ── */}
      <section className="bg-white pt-32 pb-16 md:pt-44 md:pb-24">
        <div className="container-wide">
          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left — Editorial Headline & Actions */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
              className="lg:col-span-7"
            >
              <motion.div
                variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                className="mb-8"
              >
                <span className="eyebrow">Available for Projects — 2025</span>
              </motion.div>

              <motion.h1
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                className="display-text mb-8"
              >
                We Build
                <br />
                Digital <span className="text-editorial-accent">Experiences</span>
                <br />
                That Convert
              </motion.h1>

              <motion.p
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                className="body-lg mb-10 max-w-xl"
              >
                A boutique digital agency crafting premium websites, SaaS platforms, and digital products for brands that refuse to be ordinary.
              </motion.p>

              <motion.div
                variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                className="flex flex-wrap items-center gap-4"
              >
                <Link href="/contact" className="btn btn-primary btn-lg">
                  Start a Project
                  <ArrowRight />
                </Link>
                <Link href="/portfolio" className="btn btn-secondary btn-lg">
                  View Our Work
                </Link>
              </motion.div>
            </motion.div>

            {/* Right — Architectural Framed Photograph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <Link
                href="/portfolio"
                className="group block border border-neutral-border bg-white no-underline transition-colors hover:border-brand-steel"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-light">
                  <Image
                    src={lead.img}
                    alt={`${lead.title} — ${lead.tag} project`}
                    fill
                    loading="eager"
                    sizes="(min-width: 1024px) 520px, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-neutral-border px-5 py-4">
                  <div>
                    <p className="font-display text-sm font-semibold text-brand-midnight">
                      {lead.title}
                    </p>
                    <p className="text-xs text-neutral-muted">
                      {lead.tag} · {lead.year}
                    </p>
                  </div>
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-brand-ocean">
                    Featured →
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── METRICS LEDGER (Architectural 4-Column Hairline Band) ── */}
      <section aria-label="Key metrics" className="border-y border-neutral-border bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-2 divide-y divide-neutral-border md:grid-cols-4 md:divide-x md:divide-y-0">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="py-8 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0">
                  <div className="font-display text-[clamp(34px,3.8vw,52px)] font-bold leading-none tracking-[-0.03em] text-brand-midnight">
                    {s.value}
                  </div>
                  <div className="mt-2.5 text-xs font-medium uppercase tracking-[0.12em] text-neutral-muted">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUSTED BY (Quiet Editorial Strip) ── */}
      <section aria-label="Trusted by" className="border-b border-neutral-border bg-neutral-off py-8">
        <div className="container-wide">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-muted">
              Trusted By
            </span>
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-3">
              {CLIENTS.map((c) => (
                <li
                  key={c}
                  className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-brand-slate/75 transition-colors hover:text-brand-midnight"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW (Numbered Editorial Directory) ── */}
      <section className="section bg-white">
        <div className="container-wide">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="What We Do"
              title={
                <>
                  Precision-crafted
                  <br />
                  <span className="text-editorial-accent">digital services</span>
                </>
              }
            />
            <Link href="/services" className="btn btn-secondary w-fit">
              All Services
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="border-t border-neutral-border">
            {SERVICES.map((s, i) => (
              <Reveal key={s.num} delay={i * 0.06}>
                <Link
                  href="/services"
                  className="group grid items-center gap-4 border-b border-neutral-border py-8 no-underline transition-colors hover:bg-neutral-off md:grid-cols-[88px_1fr_1.2fr_auto] md:gap-8 md:px-4 md:py-10"
                >
                  <span className="font-display text-sm font-semibold tracking-[0.12em] text-brand-steel">
                    {s.num}
                  </span>
                  <h3 className="h3-text transition-colors group-hover:text-brand-ocean">
                    {s.name}
                  </h3>
                  <p className="body-text text-[15.5px]">{s.desc}</p>
                  <span className="link-arrow md:justify-self-end">
                    Explore
                    <ArrowRight size={15} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SELECTED WORK (Asymmetric Editorial Showcase) ── */}
      <section className="section border-t border-neutral-border bg-neutral-off">
        <div className="container-wide">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Selected Work"
              title={
                <>
                  Projects that{" "}
                  <span className="text-editorial-accent">set the standard</span>
                </>
              }
            />
            <Link href="/portfolio" className="btn btn-secondary w-fit">
              View Portfolio
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="flex flex-col gap-16 md:gap-24">
            {PROJECTS.map((p, i) => {
              const reversed = i % 2 === 1;
              return (
                <Reveal key={p.title} delay={i * 0.08}>
                  <Link
                    href="/portfolio"
                    className="group grid items-stretch border border-neutral-border bg-white no-underline transition-colors hover:border-brand-steel lg:grid-cols-12"
                  >
                    {/* Sharp Architectural Image */}
                    <div
                      className={`relative aspect-[16/10] overflow-hidden bg-neutral-light lg:col-span-7 lg:aspect-auto lg:min-h-[420px] ${
                        reversed ? "lg:order-2 lg:border-l" : "lg:border-r"
                      } border-neutral-border`}
                    >
                      <Image
                        src={p.img}
                        alt={`${p.title} — ${p.tag} project`}
                        fill
                        sizes="(min-width: 1024px) 760px, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    {/* Editorial Copy Column */}
                    <div
                      className={`flex flex-col justify-between p-8 md:p-12 lg:col-span-5 ${
                        reversed ? "lg:order-1" : ""
                      }`}
                    >
                      <div>
                        <div className="mb-8 flex items-center justify-between border-b border-neutral-border pb-4">
                          <span className="font-display text-xs font-semibold tracking-[0.14em] text-brand-steel">
                            {p.num}
                          </span>
                          <span className="meta-tag">
                            {p.tag} · {p.year}
                          </span>
                        </div>
                        <h3 className="font-display text-[clamp(26px,2.8vw,38px)] font-bold leading-tight tracking-[-0.03em] text-brand-midnight">
                          {p.title}
                        </h3>
                        <p className="body-text mt-4">{p.desc}</p>
                      </div>

                      <div className="mt-10 pt-6">
                        <span className="link-arrow">
                          View Case Study
                          <ArrowRight size={15} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER (Full-Width Deep Navy Contrast Band) ── */}
      <CtaBanner
        eyebrow="Get Started"
        title={
          <>
            Ready to build something{" "}
            <span className="text-brand-sky">extraordinary?</span>
          </>
        }
        text="Join 50+ ambitious brands that chose Webigraph to build their digital presence. Let's talk about your project."
        cta="Start Your Project Today"
      />
    </main>
  );
}
