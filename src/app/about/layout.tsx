import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Webigraph",
  description: "Learn about Webigraph, a boutique digital agency combining surgical engineering precision with world-class design sensibility.",
  openGraph: {
    title: "About Webigraph",
    description: "Learn about Webigraph, a boutique digital agency combining surgical engineering precision with world-class design.",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
