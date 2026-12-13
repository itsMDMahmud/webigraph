import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal, ImageReveal } from "../Reveal";
import { AmbientGlow } from "../AmbientGlow";
import { FEATURED_WORK } from "../../data/home";

/** Asymmetric, editorial portfolio layout with wiped-in project imagery. */
export function WorksSection() {
  const layout = [
    "lg:col-span-7",
    "lg:col-span-5 lg:mt-24",
    "lg:col-span-5",
    "lg:col-span-7 lg:mt-24",
  ];
  return (
    <section id="work" className="section relative overflow-hidden">
      <AmbientGlow className="-left-64 top-1/3" size={640} tone="violet" opacity={0.3} />
      <div className="container-wide relative">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <span className="eyebrow mb-5">Selected Work</span>
            <h2 className="h2-text">
              Projects that <span className="text-violet-gradient">set the standard</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/portfolio" prefetch={false} className="btn btn-secondary">
              View Portfolio
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
          {FEATURED_WORK.slice(0, 4).map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.1} className={layout[i]}>
              <Link href="/portfolio" prefetch={false} className="group block no-underline" aria-label={`${p.title} — ${p.tag}`}>
                <ImageReveal delay={0.05}>
                  <div className="glass glow-bottom overflow-hidden p-2.5 transition-transform duration-500 group-hover:-translate-y-2">
                    <div className="relative z-10 aspect-[16/11] overflow-hidden rounded-[20px]">
                      <Image
                        src={p.img}
                        alt={`${p.title} — ${p.tag} project`}
                        fill
                        loading="lazy"
                        sizes="(min-width: 1024px) 700px, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                      <span className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                        <ArrowUpRight size={20} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </ImageReveal>
                <div className="px-2 pt-6">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="meta-tag">{p.tag}</span>
                    {p.year && <span className="text-[14px] text-txt/55">{p.year}</span>}
                  </div>
                  <h3 className="h3-text transition-colors group-hover:text-lavender">{p.title}</h3>
                  <p className="body-text mt-3 max-w-lg">{p.desc}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

