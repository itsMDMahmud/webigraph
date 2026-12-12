import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Webigraph",
  description: "Explore our premium digital services including Web Development, UI/UX Design, SaaS Development, and Automation.",
  openGraph: {
    title: "Webigraph Services",
    description: "Explore our premium digital services.",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
