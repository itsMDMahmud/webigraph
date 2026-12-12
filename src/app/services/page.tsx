"use client";

import React from "react";
import Link from "next/link";
import { Reveal, PageHero, CtaBanner } from "../../components/ui";
import { Icon, ArrowRight, type IconName } from "../../components/Icon";
import { BLUE_ACCENTS, type BlueAccentName } from "../../components/tones";

const SERVICES: {
  num: string;
  name: string;
  icon: IconName;
  accent: BlueAccentName;
  tags: string[];
  desc: string;
  bullets: string[];
}[] = [
  {
    num: "01",
    name: "Web Development",
    icon: "code",
    accent: "ocean",
    tags: ["React", "Next.js", "TypeScript", "Node.js"],
    desc: "We craft high-performance web applications that load in milliseconds and scale to millions of users. Our architecture decisions are driven by your business model, not by trends.",
    bullets: [
      "Server-side rendering & static generation",
      "Custom CMS integrations",
      "Performance optimization (Core Web Vitals)",
      "End-to-end testing & CI/CD pipelines",
    ],
  },
  {
    num: "02",
    name: "UI/UX Design",
    icon: "design",
    accent: "steel",
    tags: ["Figma", "Design Systems", "Prototyping", "User Research"],
    desc: "Design that converts. We create meticulous design systems grounded in behavioral psychology and visual hierarchy — every element earns its place.",
    bullets: [
      "Comprehensive design system creation",
      "User research & journey mapping",
      "Interactive Figma prototypes",
      "Accessibility-first implementation (WCAG 2.1)",
    ],
  },
  {
    num: "03",
    name: "SaaS Development",
    icon: "saas",
    accent: "sky",
    tags: ["Multi-tenant", "Stripe", "Auth", "Analytics"],
    desc: "From zero to production-ready SaaS. We handle the full stack — authentication, billing, team management, analytics, and the scalable infrastructure beneath it all.",
    bullets: [
      "Multi-tenant architecture",
      "Stripe billing & subscription management",
      "Role-based access control (RBAC)",
      "Real-time dashboards & analytics",
    ],
  },
  {
    num: "04",
    name: "Automation",
    icon: "automation",
    accent: "navy",
    tags: ["Make.com", "Zapier", "Python", "APIs"],
    desc: "We identify, design, and implement automation workflows that eliminate repetitive work and free your team to focus on what actually drives growth.",
    bullets: [
      "Business process analysis & mapping",
      "Custom API integrations",
      "Webhook-driven event automation",
      "Reporting & monitoring pipelines",
    ],
  },
];

const TECH = [
  "Next.js", "React", "TypeScript", "Node.js", "Python", "PostgreSQL",
  "Redis", "Stripe", "Vercel", "AWS", "Figma", "Tailwind CSS",
  "GraphQL", "Docker", "Kubernetes", "Supabase",
];

function HeroVisual() {
  return (
    <div
      className="grid grid-cols-2 border-l border-t border-neutral-border"
      aria-hidden="true"
    >
      {SERVICES.map((s) => (
        <div
          key={s.num}
          className="flex flex-col justify-between border-b border-r border-neutral-border bg-neutral-off p-5"
        >
          <span className="font-display text-xs font-semibold tracking-[0.14em] text-brand-steel">
            {s.num}
          </span>
          <span className="mt-6 font-display text-sm font-semibold text-brand-midnight">
            {s.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <main className="bg-white">
      <PageHero
        eyebrow="Our Services"
        title={
          <>
            The full stack,{" "}
            <span className="text-editorial-accent">expertly handled</span>
          </>
        }
        description="We don't offer generic retainers. Every engagement is scoped, structured, and delivered with surgical precision — from first brief to final deployment."
        visual={<HeroVisual />}
      />

      {/* ── ARCHITECTURAL SERVICE ROWS ── */}
      <section className="bg-white">
        <div className="container-wide">
          {SERVICES.map((s, i) => {
            const a = BLUE_ACCENTS[s.accent];
            const isAlt = i % 2 === 1;
            return (
              <Reveal key={s.name}>
                <article className="grid border-b border-neutral-border py-14 md:py-20 lg:grid-cols-12 lg:gap-12">
                  {/* Left: Index + Title + Tags + CTA */}
                  <div
                    className={`flex flex-col justify-between gap-6 lg:col-span-5 ${
                      isAlt ? "lg:order-2 lg:border-l lg:border-neutral-border lg:pl-12" : "lg:border-r lg:border-neutral-border lg:pr-12"
                    }`}
                  >
                    <div>
                      <div className="mb-6 flex items-center justify-between">
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded-sm ${a.iconBox}`}
                        >
                          <Icon name={s.icon} size={20} />
                        </span>
                        <span className="font-display text-xs font-semibold tracking-[0.16em] text-neutral-muted">
                          {s.num}
                        </span>
                      </div>
                      <h2 className="font-display text-[clamp(26px,2.8vw,36px)] font-bold tracking-[-0.03em] text-brand-midnight">
                        {s.name}
                      </h2>
                      <ul
                        className="mt-5 flex flex-wrap gap-2"
                        aria-label={`${s.name} technologies`}
                      >
                        {s.tags.map((tag) => (
                          <li key={tag} className="meta-tag">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4">
                      <Link href="/contact" className="btn btn-primary">
                        Get a Quote
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>

                  {/* Right: Editorial Description + Structured Deliverables */}
                  <div
                    className={`mt-10 flex flex-col justify-center gap-8 lg:col-span-7 lg:mt-0 ${
                      isAlt ? "lg:order-1" : ""
                    }`}
                  >
                    <p className="body-lg">{s.desc}</p>
                    <ul className="grid border-t border-neutral-border sm:grid-cols-2">
                      {s.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 border-b border-neutral-border py-4 pr-4 text-[14.5px] leading-snug text-brand-slate"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand-ocean"
                            aria-hidden="true"
                          />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── TECH STACK MATRIX ── */}
      <section className="section bg-neutral-off">
        <div className="container-wide">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <span className="eyebrow">Tech Stack</span>
              <p className="text-sm text-neutral-muted">
                Production-proven technologies across frontend, cloud, and automation.
              </p>
            </div>
            <ul className="grid grid-cols-2 border-l border-t border-neutral-border sm:grid-cols-4">
              {TECH.map((tech) => (
                <li
                  key={tech}
                  className="border-b border-r border-neutral-border bg-white px-5 py-5 font-display text-sm font-semibold text-brand-navy transition-colors hover:bg-neutral-light hover:text-brand-ocean"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <CtaBanner
        title={
          <>
            Ready to build <span className="text-brand-sky">with us?</span>
          </>
        }
        text="Tell us about your project and we'll get back to you within 24 hours with a tailored plan."
        cta="Start a Conversation"
      />
    </main>
  );
}
