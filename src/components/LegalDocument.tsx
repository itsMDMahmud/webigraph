import React from "react";
import Link from "next/link";
import { ArrowRight } from "./Icon";
import { LegalToc } from "./LegalToc";
import { CONTACT_EMAIL } from "../data/site";

export type LegalSection = {
  id: string;
  num: string;
  title: string;
  content: React.ReactNode;
};

export function LegalDocument({
  title,
  summary,
  lastUpdated,
  sections,
  siblingLink,
}: {
  title: string;
  summary: string;
  lastUpdated: string;
  sections: LegalSection[];
  siblingLink: { label: string; href: string };
}) {
  return (
    <main className="bg-white pb-24 md:pb-32">
      {/* ── EDITORIAL MASTHEAD ── */}
      <section className="border-b border-neutral-border bg-white pt-36 pb-14 md:pt-44 md:pb-16">
        <div className="container-wide">
          <span className="eyebrow mb-6">Legal</span>
          <h1 className="h1-text max-w-3xl">{title}</h1>
          <p className="body-lg mt-6 max-w-2xl">{summary}</p>

          <dl className="mt-10 grid max-w-3xl grid-cols-1 border-t border-neutral-border pt-6 text-sm sm:grid-cols-3 sm:gap-8">
            <div className="py-2 sm:py-0">
              <dt className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-muted">
                Last Updated
              </dt>
              <dd className="mt-1 font-medium text-brand-midnight">{lastUpdated}</dd>
            </div>
            <div className="py-2 sm:py-0">
              <dt className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-muted">
                Applies To
              </dt>
              <dd className="mt-1 font-medium text-brand-midnight">webigraph.com</dd>
            </div>
            <div className="py-2 sm:py-0">
              <dt className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-muted">
                Contact
              </dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-brand-ocean no-underline hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ── BODY: STICKY INTERACTIVE TOC + STRUCTURED SECTIONS ── */}
      <section className="pt-8 md:pt-14 lg:pt-20">
        <div className="container-wide">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-16">
            <LegalToc
              items={sections.map(({ id, num, title: sectionTitle }) => ({
                id,
                num,
                title: sectionTitle,
              }))}
              siblingLink={siblingLink}
            />

            {/* Legal Sections */}
            <div className="lg:col-span-8">
              <div className="mb-12 border-l-2 border-brand-ocean bg-neutral-off px-6 py-4 text-sm leading-relaxed text-brand-slate">
                <strong className="font-semibold text-brand-midnight">Notice:</strong> Bracketed
                fields (such as <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">[Legal Entity Name]</code>) indicate
                business-specific details to be confirmed with qualified legal counsel prior to
                formal publication.
              </div>

              <div className="divide-y divide-neutral-border border-t border-neutral-border">
                {sections.map((s) => (
                  <article
                    key={s.id}
                    id={s.id}
                    className="scroll-mt-36 py-10 first:pt-8 md:py-12 lg:scroll-mt-28"
                  >
                    <div className="mb-4 flex items-baseline gap-4">
                      <span className="font-display text-xs font-semibold tracking-[0.16em] text-brand-steel">
                        {s.num}
                      </span>
                      <h2 className="font-display text-[clamp(22px,2.2vw,28px)] font-bold tracking-[-0.025em] text-brand-midnight">
                        {s.title}
                      </h2>
                    </div>
                    <div className="space-y-4 text-[16px] leading-[1.8] text-brand-slate sm:pl-10">
                      {s.content}
                    </div>
                  </article>
                ))}
              </div>

              {/* Questions Band */}
              <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-brand-slate/30 bg-brand-navy p-8 md:flex-row md:items-center md:p-10">
                <div>
                  <h2 className="font-display text-xl font-bold tracking-tight text-white">
                    Questions about this document?
                  </h2>
                  <p className="mt-1.5 text-sm text-white/70">
                    Reach our team directly at{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-brand-sky underline underline-offset-4"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                </div>
                <Link href="/contact" className="btn btn-on-dark shrink-0">
                  Contact Us
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

