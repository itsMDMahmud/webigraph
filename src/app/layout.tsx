import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Providers } from "../components/Providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://webigraph.com"),
  title: {
    default: "Webigraph — Premium Digital Agency",
    template: "%s | Webigraph",
  },
  description: "Webigraph is a boutique digital agency delivering world-class web development, UI/UX design, SaaS platforms, and automation solutions for ambitious brands.",
  keywords: ["digital agency", "web development", "UI/UX design", "SaaS development", "automation", "Next.js agency"],
  authors: [{ name: "Webigraph" }],
  creator: "Webigraph",
  publisher: "Webigraph",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Webigraph — Premium Digital Agency",
    description: "Webigraph is a boutique digital agency delivering world-class web development, UI/UX design, SaaS platforms, and automation solutions.",
    url: "https://webigraph.com",
    siteName: "Webigraph",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Webigraph Digital Agency",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Webigraph — Premium Digital Agency",
    description: "Premium digital agency delivering world-class web development, UI/UX design, and SaaS platforms.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Webigraph",
  image: "https://webigraph.com/og-image.jpg",
  description: "Webigraph is a boutique digital agency delivering world-class web development, UI/UX design, SaaS platforms, and automation solutions.",
  url: "https://webigraph.com",
  telephone: "+1-555-555-5555",
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Francisco",
    addressRegion: "CA",
    addressCountry: "US",
  },
  sameAs: [
    "https://twitter.com/webigraph",
    "https://linkedin.com/company/webigraph",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        <a href="#main" className="skip-link">Skip to content</a>
        <Providers>
          <Navbar />
          <div id="main">{children}</div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
