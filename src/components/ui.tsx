import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { AmbientGlow } from "./AmbientGlow";

export { Reveal };

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
      <h2 className="h2-text">{title}</h2>
      {description && (
        <p className={`body-lg mt-5 ${align === "center" ? "mx-auto" : ""} max-w-xl`}>{description}</p>
      )}
    </Reveal>
  );
}

/** Inner-page masthead on the dark canvas with soft ambient lighting. */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
  visual,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  visual?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 pt-40 pb-16 md:pt-48 md:pb-20">
      <AmbientGlow className="-right-40 -top-56" size={640} tone="violet" opacity={0.55} />
      <AmbientGlow className="-left-48 top-24" size={420} tone="navy" opacity={0.9} animate={false} />
      <div className="container-wide relative">
        <div className={`grid items-end gap-12 ${visual ? "lg:grid-cols-[1.2fr_0.8fr]" : ""}`}>
          <div className="hero-enter">
            <span className="eyebrow mb-6">{eyebrow}</span>
            <h1 className="h1-text max-w-3xl">{title}</h1>
            {description && <p className="body-lg mt-6 max-w-xl">{description}</p>}
            {children && <div className="mt-9">{children}</div>}
          </div>
          {visual && (
            <div className="hero-enter-delay relative">
              {visual}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Closing call-to-action: a glass panel lit from below with violet light. */
export function CtaBanner({
  eyebrow,
  title,
  text,
  cta,
  href = "/contact",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  text?: React.ReactNode;
  cta: string;
  href?: string;
}) {
  return (
    <section className="relative py-20 md:py-28">
      <div className="container-wide relative">
        <Reveal>
          <div className="glass glow-bottom relative overflow-hidden px-7 py-16 text-center md:px-16 md:py-24">
            <AmbientGlow className="-top-64 left-1/2 -translate-x-1/2" size={640} tone="lavender" opacity={0.28} />
            <div className="relative z-10 mx-auto max-w-3xl">
              {eyebrow && <span className="eyebrow mb-6">{eyebrow}</span>}
              <h2 className="h2-text text-[clamp(32px,4.6vw,60px)]">{title}</h2>
              {text && <p className="body-lg mx-auto mt-5 max-w-xl">{text}</p>}
              <Link href={href} prefetch={false} className="btn btn-primary btn-lg mt-10">
                {cta}
                <ArrowRight size={18} aria-hidden="true" className="btn-arrow" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
