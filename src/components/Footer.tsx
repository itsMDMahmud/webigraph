import Link from "next/link";
import { Mail, MapPin, Clock } from "lucide-react";
import { Logo } from "./Logo";
import { AmbientGlow } from "./AmbientGlow";
import { EmailLink } from "./EmailLink";
import { CONTACT_INFO, FOOTER_COLUMNS, SOCIALS } from "../data/site";

const ICONS = { mail: Mail, pin: MapPin, clock: Clock } as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-2">
      <AmbientGlow className="-bottom-72 left-1/2 -translate-x-1/2" size={900} tone="violet" opacity={0.35} />

      <div className="container-wide relative">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.3fr] lg:py-20">
          {/* Brand */}
          <div className="md:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-txt/70">
              We build digital experiences that convert and scale. Premium agency for ambitious brands.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Social media">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Webigraph on ${s.label}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] font-display text-[15px] font-semibold text-txt/80 no-underline backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-lavender/60 hover:bg-violet/30 hover:text-white"
                  >
                    {s.label[0]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="mb-5 font-display text-[14px] font-medium uppercase tracking-[0.1em] text-lavender">
                {col.title}
              </p>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      prefetch={false}
                      className="text-[15px] text-[#ffffffa6] no-underline transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact */}
          <div>
            <p className="mb-5 font-display text-[14px] font-medium uppercase tracking-[0.1em] text-lavender">
              Contact
            </p>
            <ul className="flex flex-col gap-4">
              {CONTACT_INFO.map((c) => {
                const I = ICONS[c.icon];
                return (
                  <li key={c.label} className="flex items-start gap-3 text-[15px] text-[#ffffffa6]">
                    <span className="mt-1 text-lavender">
                      <I size={17} aria-hidden="true" />
                    </span>
                    {c.icon === "mail" ? (
                      <EmailLink className="text-[#ffffffa6] no-underline transition-colors hover:text-white" />
                    ) : c.href ? (
                      <a href={c.href} className="text-[#ffffffa6] no-underline transition-colors hover:text-white">
                        {c.value}
                      </a>
                    ) : (
                      <span>{c.value}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-7 text-[14px] text-txt/55 md:flex-row">
          <p>© {new Date().getFullYear()} Webigraph. All rights reserved.</p>
          <p className="font-display uppercase tracking-[0.1em] text-lavender/80">Engineered for Excellence</p>
        </div>
      </div>
    </footer>
  );
}
