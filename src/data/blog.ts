import posts from "./blog-posts.json";

export type BlogCategory =
  | "Next.js & React"
  | "UI/UX & Design"
  | "SEO & Performance"
  | "SaaS & Web Apps";

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: BlogCategory;
  readingTime: string;
  keywords: string[];
  /** HTML body of the article using semantic h2/h3 headings. */
  content: string;
  imageUrl?: string;
  imageAlt?: string;
  createdAt: string;
  updatedAt: string;
  relatedIds: number[];
};

export const BLOG_CATEGORIES: readonly ("All posts" | BlogCategory)[] = [
  "All posts",
  "Next.js & React",
  "UI/UX & Design",
  "SEO & Performance",
  "SaaS & Web Apps",
];

/** All curated posts, ordered newest first (by updatedAt then createdAt). */
export const blogPosts: BlogPost[] = [...(posts as BlogPost[])].sort(
  (a, b) =>
    (b.createdAt ?? "").localeCompare(a.createdAt ?? "") ||
    (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "") ||
    b.id - a.id
);

export const createSlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

/** Canonical URL path segment for a post. */
export const getPostSlug = (post: Pick<BlogPost, "id" | "title" | "slug">) =>
  post.slug || `${post.id}-${createSlug(post.title)}`;

export const getPostHref = (post: Pick<BlogPost, "id" | "title" | "slug">) =>
  `/blog/${getPostSlug(post)}`;

/** Resolves a post by exact slug first, falling back to its numeric ID prefix. */
export const getPostBySlug = (slug: string): BlogPost | undefined => {
  const exact = blogPosts.find((p) => p.slug === slug);
  if (exact) return exact;
  const idPart = slug.split("-")[0];
  if (!/^\d+$/.test(idPart)) return undefined;
  const id = Number(idPart);
  return blogPosts.find((p) => p.id === id);
};

export const getRelatedPosts = (post: BlogPost, limit = 3): BlogPost[] => {
  const explicit = post.relatedIds
    .map((id) => blogPosts.find((p) => p.id === id))
    .filter((p): p is BlogPost => p !== undefined && p.id !== post.id);
  if (explicit.length >= limit) return explicit.slice(0, limit);

  const sameCategory = blogPosts.filter(
    (p) => p.id !== post.id && !explicit.some((e) => e.id === p.id) && p.category === post.category
  );
  const others = blogPosts.filter(
    (p) =>
      p.id !== post.id &&
      !explicit.some((e) => e.id === p.id) &&
      !sameCategory.some((s) => s.id === p.id)
  );
  return [...explicit, ...sameCategory, ...others].slice(0, limit);
};

/** Plain-text preview of a post (prefers explicit excerpt, falls back to stripped HTML). */
export const getExcerpt = (
  post: Pick<BlogPost, "content"> & { excerpt?: string },
  maxLength = 175
) => {
  if (post.excerpt) {
    return post.excerpt.length > maxLength
      ? `${post.excerpt.slice(0, maxLength).trimEnd()}…`
      : post.excerpt;
  }
  const text = post.content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
};

export const formatPostDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

/** Fallback cover when a post has no image. */
export const DEFAULT_POST_IMAGE =
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
