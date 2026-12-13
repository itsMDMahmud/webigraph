import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async headers() {
    return [
      // Prevent Hostinger Edge CDN (hcdn) & Cloudflare from cross-caching HTML vs RSC payloads
      // (since hcdn ignores `Vary: rsc`) or serving stale HTML pointing to old JS chunk hashes.
      {
        source: "/((?!_next/static|_next/image|images|favicon\\.ico).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "private, no-cache, no-store, max-age=0, must-revalidate",
          },
          {
            key: "CDN-Cache-Control",
            value: "no-store",
          },
          {
            key: "Cloudflare-CDN-Cache-Control",
            value: "no-store",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Updated Next.js 14 article -> updated Next.js 16 & React 19 canonical slug
      {
        source: "/blog/3-mastering-next-js-14-server-actions",
        destination: "/blog/3-mastering-nextjs-server-actions-and-react-19-forms",
        permanent: true,
      },
      // Removed off-topic / redundant articles -> closest relevant pillar article
      {
        source: "/blog/:slug(5-.*)",
        destination: "/blog/16-the-shift-to-server-first-frontend-frameworks",
        permanent: true,
      },
      {
        source: "/blog/:slug(7-.*)",
        destination: "/blog/20-architecting-multi-tenant-saas-interfaces-in-react-and-nextjs",
        permanent: true,
      },
      {
        source: "/blog/:slug(9-.*)",
        destination: "/blog/3-mastering-nextjs-server-actions-and-react-19-forms",
        permanent: true,
      },
      {
        source: "/blog/:slug(10-.*)",
        destination: "/blog/16-the-shift-to-server-first-frontend-frameworks",
        permanent: true,
      },
      {
        source: "/blog/:slug(13-.*)",
        destination: "/blog/12-optimizing-core-web-vitals-for-modern-saas",
        permanent: true,
      },
      {
        source: "/blog/:slug(14-.*)",
        destination: "/blog/22-practical-workflow-automation-for-high-growth-web-platforms",
        permanent: true,
      },
      {
        source: "/blog/:slug(15-.*)",
        destination: "/blog/22-practical-workflow-automation-for-high-growth-web-platforms",
        permanent: true,
      },
      {
        source: "/blog/:slug(17-.*)",
        destination: "/blog/3-mastering-nextjs-server-actions-and-react-19-forms",
        permanent: true,
      },
      {
        source: "/blog/:slug(18-.*)",
        destination: "/blog/21-building-scalable-design-systems-from-figma-tokens-to-tailwind-css",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
