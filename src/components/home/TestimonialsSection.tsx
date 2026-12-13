import { Quote } from "lucide-react";
import { Reveal } from "../Reveal";
import { GlassCard } from "../GlassCard";
import { TESTIMONIALS } from "../../data/home";

/**
 * Renders only when real testimonials exist in `src/data/home.ts` (TESTIMONIALS).
 * No placeholder or invented quotes are ever shown.
 */
export function TestimonialsSection() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section className="section border-t border-white/10">
      <div className="container-wide">
        <Reveal className="mb-14 max-w-2xl">
          <span className="eyebrow mb-5">Client Testimonials</span>
          <h2 className="h2-text">
            What clients <span className="text-violet-gradient">say</span>
          </h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={`${t.name}-${i}`} delay={i * 0.08}>
              <GlassCard as="figure" interactive className="flex h-full flex-col p-8">
                <Quote size={26} aria-hidden="true" className="text-lavender" />
                <blockquote className="mt-5 flex-1 text-[17px] leading-relaxed text-txt/85">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-7 border-t border-white/10 pt-5">
                  <p className="font-display text-[16px] font-semibold text-txt">{t.name}</p>
                  <p className="text-[14px] text-txt/60">
                    {t.role}
                    {t.company ? `, ${t.company}` : ""}
                  </p>
                </figcaption>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

