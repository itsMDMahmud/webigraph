import { HeroSection } from "../components/home/HeroSection";
import { OverlapServiceCards } from "../components/OverlapServiceCards";
import { WorksSection } from "../components/home/WorksSection";
import { WhySection } from "../components/home/WhySection";
import { ProcessSection } from "../components/home/ProcessSection";
import { TestimonialsSection } from "../components/home/TestimonialsSection";
import { AmbientGlow } from "../components/AmbientGlow";
import { Reveal } from "../components/Reveal";
import { CtaBanner } from "../components/ui";
import { FEATURED_WORK } from "../data/home";

export default function HomePage() {
  return (
    <main>
      <HeroSection lead={FEATURED_WORK[0]} />

      {/* ── SERVICES: signature overlapping glass cards ── */}
      <section className="section relative overflow-hidden pt-8 md:pt-12">
        <AmbientGlow className="left-1/2 top-[55%] -translate-x-1/2" size={900} tone="violet" opacity={0.3} />
        <div className="container-wide relative">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
            <span className="eyebrow mb-5">What We Do</span>
            <h2 className="h2-text">
              Precision-crafted <span className="text-violet-gradient">digital services</span>
            </h2>
          </Reveal>
          <OverlapServiceCards />
        </div>
      </section>

      <WorksSection />
      <WhySection />
      <ProcessSection />
      <TestimonialsSection />

      <CtaBanner
        eyebrow="Get Started"
        title={
          <>
            Ready to build something <span className="text-violet-gradient">extraordinary?</span>
          </>
        }
        text="Let's talk about your project."
        cta="Start Your Project Today"
      />
    </main>
  );
}
