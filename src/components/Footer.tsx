import Link from "next/link";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { CONTACT_INFO, FOOTER_COLUMNS, SOCIALS } from "../data/site";

export function Footer() {
  return (
    <footer className="border-t border-brand-slate/40 bg-brand-navy">
      <div className="container-wide">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.3fr] lg:py-20">
          {/* Brand */}
          <div className="md:col-span-2 lg:col-span-1">
            <Logo variant="dark" />
            <p className="mt-5 max-w-xs text-[14.5px] leading-relaxed text-white/65">
              We build digital experiences that convert and scale. Premium agency for ambitious brands.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Social media">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Webigraph on ${s.label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 bg-brand-midnight/40 font-display text-xs font-semibold text-white/75 no-underline transition-colors hover:border-brand-sky hover:bg-brand-sky hover:text-brand-midnight"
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
              <p className="mb-5 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-sky">
                {col.title}
              </p>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[14.5px] text-[#ffffffa6] no-underline transition-colors hover:text-white"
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
            <p className="mb-5 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-sky">
              Contact
            </p>
            <ul className="flex flex-col gap-4">
              {CONTACT_INFO.map((c) => (
                <li key={c.label} className="flex items-start gap-3 text-[14.5px] text-[#ffffffa6]">
                  <span className="mt-0.5 text-brand-sky">
                    <Icon name={c.icon} size={16} />
                  </span>
                  {c.href ? (
                    <a
                      href={c.href}
                      className="text-[#ffffffa6] no-underline transition-colors hover:text-white"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <span>{c.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-7 text-xs tracking-wide text-white/45 md:flex-row">
          <p>© {new Date().getFullYear()} Webigraph. All rights reserved.</p>
          <p className="font-display uppercase tracking-[0.14em] text-brand-sky/80">
            Engineered for Excellence
          </p>
        </div>
      </div>
    </footer>
  );
}
