import { Reveal } from "../Reveal";
import { GlassCard } from "../GlassCard";
import { AmbientGlow } from "../AmbientGlow";
import { PROCESS_STEPS } from "../../data/home";

export function ProcessSection() {
  return (
    <section className="section relative overflow-hidden">
      <AmbientGlow className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" size={900} tone="violet" opacity={0.18} />
      <div className="container-wide relative">
        <Reveal className="mb-16 max-w-2xl">
          <span className="eyebrow mb-5">Creative Process</span>
          <h2 className="h2-text">
            From Strategy <span className="text-violet-gradient">to Launch.</span>
          </h2>
          <p className="body-lg mt-5">
            Engineering excellence through a transparent, high-precision methodology designed for modern web systems.
          </p>
        </Reveal>

        <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* connecting line (desktop) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[52px] hidden h-px bg-gradient-to-r from-transparent via-lavender/40 to-transparent lg:block"
          />
          {PROCESS_STEPS.map((s, i) => (
            <li key={s.phase}>
              <Reveal delay={i * 0.1} className="h-full">
                <GlassCard interactive glow={i === 0 || i === 3} className="h-full p-7">
                  <span className="mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-lavender/40 bg-violet/20 font-display text-[16px] font-semibold text-white shadow-[0_0_30px_-4px_rgba(139,92,246,0.7)]">
                    {s.phase}
                  </span>
                  <h3 className="font-display text-[24px] font-semibold tracking-[-0.03em] text-txt">{s.title}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-txt/72">{s.desc}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li key={t} className="meta-tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

