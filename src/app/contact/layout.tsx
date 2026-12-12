import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Webigraph",
  description: "Ready to build something great? Contact Webigraph today to discuss your next digital project.",
  openGraph: {
    title: "Contact Webigraph",
    description: "Contact Webigraph today to discuss your next digital project.",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
