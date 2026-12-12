"use client";

import React from "react";
import { Reveal, PageHero, SectionHeading, CtaBanner } from "../../components/ui";

const VALUES = [
  {
    num: "01",
    title: "Precision over speed",
    desc: "We move fast, but never at the cost of craft. Every decision is deliberate — from architecture choices to the last pixel in a design.",
  },
  {
    num: "02",
    title: "Radical transparency",
    desc: "No black boxes. You'll always know exactly where your project stands, what we're building, and why we're building it that way.",
  },
  {
    num: "03",
    title: "Systems thinking",
    desc: "We don't build features — we build systems. Everything is designed to scale, evolve, and grow alongside your business.",
  },
];

const STATS = [
  { value: "50+", label: "Products Shipped" },
  { value: "30+", label: "Happy Clients" },
  { value: "1.2M", label: "Lines of Code" },
  { value: "4 yrs", label: "In Operation" },
];

const TEAM = [
  { name: "Alex Carter", role: "Creative Director", init: "AC" },
  { name: "Jordan Lee", role: "Lead Engineer", init: "JL" },
  { name: "Priya Sharma", role: "UX Lead", init: "PS" },
  { name: "Marcus Webb", role: "Backend Architect", init: "MW" },
];

/** Architectural four-square geometric mark echoing Webigraph's identity. */
function HeroVisual() {
  return (
    <div
      className="ml-auto grid aspect-square w-full max-w-[260px] grid-cols-2 gap-2"
      aria-hidden="true"
    >
      <div className="bg-brand-ocean" />
      <div className="bg-brand-sky" />
      <div className="bg-brand-steel" />
      <div className="border border-neutral-border bg-neutral-off" />
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="bg-white">
      <PageHero
        eyebrow="About Webigraph"
        title={
          <>
            We are architects of the{" "}
            <span className="text-editorial-accent">digital era</span>
          </>
        }
        description="Founded in 2021, Webigraph is a boutique digital agency that combines surgical engineering precision with world-class design sensibility — for brands that refuse to be ordinary."
        visual={<HeroVisual />}
      />

      {/* ── HAIRLINE STATS LEDGER ── */}
      <section className="border-b border-neutral-border bg-neutral-off">
        <div className="container-wide">
          <div className="grid grid-cols-2 divide-y divide-neutral-border md:grid-cols-4 md:divide-x md:divide-y-0">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="py-10 md:px-8 md:first:pl-0 md:last:pr-0">
                  <div className="font-display text-[clamp(34px,4vw,54px)] font-bold leading-none tracking-[-0.03em] text-brand-midnight">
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

      {/* ── PHILOSOPHY (Sticky Narrative + Hairline-Ruled Values) ── */}
      <section className="section bg-white">
        <div className="container-wide">
          <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:sticky lg:top-32 lg:col-span-5">
              <span className="eyebrow mb-5">Our Philosophy</span>
              <h2 className="h2-text mb-6">
                Built different,{" "}
                <span className="text-editorial-accent">on purpose</span>
              </h2>
              <p className="body-lg">
                Most agencies will sell you templates dressed up as custom work. We don&apos;t. Every project starts from a blank canvas — informed by deep research, strategic thinking, and a genuine obsession with quality.
              </p>
              <p className="body-lg mt-5">
                We&apos;re small by design. This means the same senior team that pitches your project is the one that builds it — no hand-offs to junior staff, no communication gaps.
              </p>
            </Reveal>

            <div className="border-t border-neutral-border lg:col-span-7">
              {VALUES.map((v, i) => (
                <Reveal key={v.num} delay={i * 0.08}>
                  <div className="grid gap-4 border-b border-neutral-border py-10 sm:grid-cols-[72px_1fr]">
                    <span className="font-display text-sm font-semibold tracking-[0.14em] text-brand-steel">
                      {v.num}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-brand-midnight">
                        {v.title}
                      </h3>
                      <p className="mt-3 text-[15.5px] leading-relaxed text-brand-slate">
                        {v.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM DIRECTORY (Structured Architectural Grid) ── */}
      <section className="section border-t border-neutral-border bg-neutral-light">
        <div className="container-wide">
          <SectionHeading
            eyebrow="The Team"
            title={
              <>
                The people{" "}
                <span className="text-editorial-accent">behind the work</span>
              </>
            }
          />
          <div className="mt-14 grid grid-cols-1 border-l border-t border-neutral-border sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.06}>
                <div className="flex h-full flex-col justify-between gap-10 border-b border-r border-neutral-border bg-white p-8 transition-colors hover:bg-neutral-off">
                  <div
                    className="flex h-12 w-12 items-center justify-center bg-brand-navy font-display text-sm font-bold tracking-wider text-brand-sky"
                    aria-hidden="true"
                  >
                    {m.init}
                  </div>
                  <div>
                    <div className="font-display text-lg font-semibold text-brand-midnight">
                      {m.name}
                    </div>
                    <div className="mt-1 text-sm text-neutral-muted">{m.role}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Work With Us"
        title="Ready to work with a team that cares?"
        cta="Start a Conversation"
      />
    </main>
  );
}
