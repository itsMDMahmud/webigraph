import { MetadataRoute } from "next";
import { blogPosts, getPostHref } from "../data/blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://webigraph.com";

  // Static routes
  const staticRoutes = [
    "",
    "/services",
    "/portfolio",
    "/about",
    "/blog",
    "/contact",
    "/privacy-policy",
    "/terms-of-use",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const postRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}${getPostHref(post)}`,
    lastModified: new Date(post.updatedAt || post.createdAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...postRoutes];
}
