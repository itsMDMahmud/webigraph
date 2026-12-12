import posts from "./blog-posts.json";

export type BlogPost = {
  id: number;
  title: string;
  /** HTML body of the article. Edit in blog-posts.json. */
  content: string;
  imageUrl?: string;
  createdAt: string;
};

/** All posts, newest first. Content lives in `blog-posts.json`. */
export const blogPosts: BlogPost[] = [...(posts as BlogPost[])].sort(
  (a, b) => b.createdAt.localeCompare(a.createdAt) || b.id - a.id
);

export const createSlug = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

/** URL path segment for a post, e.g. "1-the-future-of-headless-architecture-in-2026". */
export const getPostSlug = (post: Pick<BlogPost, "id" | "title">) =>
  `${post.id}-${createSlug(post.title)}`;

export const getPostHref = (post: Pick<BlogPost, "id" | "title">) =>
  `/blog/${getPostSlug(post)}`;

/** Resolves a post from its URL slug (the numeric id prefix is what matters). */
export const getPostBySlug = (slug: string): BlogPost | undefined => {
  const id = Number(slug.split("-")[0]);
  return blogPosts.find((p) => p.id === id);
};


/** Plain-text preview of a post's HTML body (used on cards). */
export const getExcerpt = (post: Pick<BlogPost, "content">, maxLength = 180) => {
  const text = post.content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
};

export const formatPostDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** Fallback cover when a post has no image. */
export const DEFAULT_POST_IMAGE =
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
