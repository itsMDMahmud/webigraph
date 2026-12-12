import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Insights | Webigraph",
  description: "Thoughts on software architecture, UI/UX design trends, and building scalable digital products.",
  openGraph: {
    title: "Webigraph Blog",
    description: "Thoughts on software architecture and UI/UX design trends.",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
