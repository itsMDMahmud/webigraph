import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio | Webigraph",
  description: "View our selected work and case studies. See how we build digital experiences that convert and scale.",
  openGraph: {
    title: "Webigraph Portfolio",
    description: "View our selected work and case studies.",
  },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
