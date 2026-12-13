import { Reveal } from "../Reveal";
import { GlassCard } from "../GlassCard";
import { AmbientGlow } from "../AmbientGlow";
import { WHY_POINTS } from "../../data/home";

export function WhySection() {
  return (
    <section className="section relative overflow-hidden border-y border-white/10 bg-ink-2">
      <AmbientGlow className="-right-56 top-0" size={620} tone="navy" opacity={1} animate={false} />
      <div className="container-wide relative">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:sticky lg:top-32 lg:col-span-5">
            <span className="eyebrow mb-5">Why Webigraph</span>
            <h2 className="h2-text mb-6">
              Built different, <span className="text-violet-gradient">on purpose</span>
            </h2>
            <p className="body-lg">
              Most agencies will sell you templates dressed up as custom work. We don&apos;t. Every project starts
              from a blank canvas — informed by deep research, strategic thinking, and a genuine obsession with
              quality.
            </p>
            <p className="body-lg mt-5">
              We&apos;re small by design. This means the same senior team that pitches your project is the one that
              builds it — no hand-offs to junior staff, no communication gaps.
            </p>
          </Reveal>

          <div className="flex flex-col gap-5 lg:col-span-7">
            {WHY_POINTS.map((p, i) => (
              <Reveal key={p.num} delay={i * 0.1} className={i === 1 ? "lg:ml-12" : i === 2 ? "lg:ml-4" : ""}>
                <GlassCard interactive className="p-7 md:p-9">
                  <div className="flex gap-6">
                    <span className="font-display text-[15px] font-medium tracking-wider text-lavender">{p.num}</span>
                    <div>
                      <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-txt">{p.title}</h3>
                      <p className="mt-3 text-[16px] leading-relaxed text-txt/72">{p.desc}</p>
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

