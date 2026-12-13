import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Web Development, Next.js & UI/UX Journal",
    template: "%s | Webigraph",
  },
  description:
    "Engineering guides and design perspectives from Webigraph on Next.js, React Server Components, UI/UX design systems, technical SEO, Core Web Vitals, and SaaS web applications.",
  keywords: [
    "web development blog",
    "Next.js engineering guides",
    "React Server Components",
    "UI/UX design systems",
    "technical SEO Next.js",
    "Core Web Vitals optimization",
    "SaaS web application architecture",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Web Development, Next.js & UI/UX Journal | Webigraph",
    description:
      "In-depth guides on Next.js architecture, conversion-focused UI/UX design, technical SEO, and modern web engineering.",
    url: "https://webigraph.com/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development, Next.js & UI/UX Journal | Webigraph",
    description:
      "In-depth guides on Next.js architecture, conversion-focused UI/UX design, technical SEO, and modern web engineering.",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
