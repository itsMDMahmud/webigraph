import { projects as portfolioProjects } from "./portfolio";

export type WorkItem = {
  title: string;
  tag: string;
  desc: string;
  img: string;
  year?: string;
};

/** Featured projects shown on the homepage. Combines the original homepage case studies with the portfolio data. */
export const FEATURED_WORK: WorkItem[] = [
  {
    title: "Lumina Capital",
    tag: "Fintech SaaS",
    desc: "A next-gen investment platform with real-time data visualization and institutional-grade security.",
    year: "2024",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDiv6cX6fXbNmaE0vR6M0GUXDC-kHWMsiVFEy9jMkWumbjk9irJ2IcfF-K_GQGL_IqLIxT2gzPxR0BG-p0Ih6yMBjojLUtl24WVOEtMOlu5RQ8NS-WrB1kPmqyWXXBDkN_hADRTfH0oNgKM5WyeE2LhUZU5JgNSHuCDpfZZD7SjpQVPtovZB06YXUlijyQzalHidEzMyqo6GK6kMLEG0lYUrka9d4PKmaTGjyZA9MRDELgKk-YuAARefJrbAU6J0VuFxT7qARQIvXe1",
  },
  {
    title: "Nexus Engine",
    tag: "Enterprise Platform",
    desc: "A B2B workflow automation platform that reduced operational overhead by 60% for 200+ enterprise clients.",
    year: "2024",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_Nq5f_0wEzkvKDhlYDKIv70YNCyEJAE0SKucTuHFm-XkN-70DvFlYUwUfxk9Tl4Nqwc3RCRiQN1V2fB7uyZ--G8gb6t7uYpeT6nUk5XfLja9UVm4tO__mSiJRCqdJ9qhkrc596jWNbSVUdpHSLtX8vLk0nd_nFbSSOswjOHDuQDeiMO6kvPCHh7eiHH0Gdbzdf_aejk-RgWC0CieeS0n0gzgssrQWNsA8gz86Aew2e2Gtub7MSH7-7N2HkRopmmHPT5Z4uVcJK93k",
  },
  ...portfolioProjects.map((p) => ({
    title: p.title,
    tag: p.tag,
    desc: p.desc,
    img: p.img,
    year: p.year,
  })),
];

export const PROCESS_STEPS = [
  {
    phase: "01",
    title: "Strategy",
    desc: "We define the architectural roadmap, analyzing market technicality and user psychology to align business goals with engineering logic.",
    tags: ["Discovery", "Roadmap"],
  },
  {
    phase: "02",
    title: "Design",
    desc: "High-fidelity prototypes built on a foundation of structural clarity and sophisticated utility. We design for clarity and conversion.",
    tags: ["UX Systems", "Visual ID"],
  },
  {
    phase: "03",
    title: "Development",
    desc: "Clean code tailored for performance. We leverage modern tech stacks to build resilient, scalable applications that load instantly.",
    tags: ["Clean Architecture", "Performance"],
  },
  {
    phase: "04",
    title: "Launch",
    desc: "Final deployment and continuous optimization. We ensure your digital product thrives long after the initial go-live date.",
    tags: ["Deployment", "Optimization"],
  },
];

export const WHY_POINTS = [
  {
    num: "01",
    title: "Precision over speed",
    desc: "We move fast, but never at the cost of craft. Every decision is deliberate — from architecture choices to the last pixel in a design.",
  },
  {
    num: "02",
    title: "Radical transparency",
    desc: "No black boxes. You'll always know exactly where your project stands, what we're building, and why we're building it that way.",
  },
  {
    num: "03",
    title: "Systems thinking",
    desc: "We don't build features — we build systems. Everything is designed to scale, evolve, and grow alongside your business.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company?: string;
};

/**
 * Add real client testimonials here (with the client's permission).
 * The homepage "Client Testimonials" section renders automatically once this list has entries.
 */
export const TESTIMONIALS: Testimonial[] = [];

