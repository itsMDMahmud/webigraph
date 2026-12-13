import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { BlogArticle } from "../../../components/BlogArticle";
import {
  blogPosts,
  getPostBySlug,
  getPostHref,
  getPostSlug,
  getRelatedPosts,
} from "../../../data/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: getPostSlug(post) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const canonicalPath = getPostHref(post);
  const canonicalUrl = `https://webigraph.com${canonicalPath}`;
  const ogImages = post.imageUrl
    ? [
        {
          url: post.imageUrl,
          alt: post.imageAlt || post.title,
        },
      ]
    : undefined;

  return {
    title: post.seoTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    authors: [{ name: "Webigraph", url: "https://webigraph.com/about" }],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      title: `${post.seoTitle} | Webigraph`,
      description: post.metaDescription,
      url: canonicalUrl,
      siteName: "Webigraph",
      publishedTime: post.createdAt,
      modifiedTime: post.updatedAt,
      authors: ["Webigraph"],
      section: post.category,
      tags: post.keywords,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.seoTitle} | Webigraph`,
      description: post.metaDescription,
      images: post.imageUrl ? [post.imageUrl] : undefined,
    },
  };
}

export default async function BlogDetailsPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const canonicalSlug = getPostSlug(post);
  if (slug !== canonicalSlug) {
    permanentRedirect(getPostHref(post));
  }

  const canonicalUrl = `https://webigraph.com${getPostHref(post)}`;
  const imageUrl = post.imageUrl?.startsWith("/")
    ? `https://webigraph.com${post.imageUrl}`
    : post.imageUrl;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      alternativeHeadline: post.seoTitle,
      description: post.metaDescription,
      image: imageUrl ? [imageUrl] : undefined,
      datePublished: post.createdAt,
      dateModified: post.updatedAt,
      articleSection: post.category,
      keywords: post.keywords.join(", "),
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonicalUrl,
      },
      author: {
        "@type": "Organization",
        name: "Webigraph",
        url: "https://webigraph.com",
      },
      publisher: {
        "@type": "Organization",
        name: "Webigraph",
        url: "https://webigraph.com",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://webigraph.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Journal",
          item: "https://webigraph.com/blog",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: canonicalUrl,
        },
      ],
    },
  ];

  const relatedPosts = getRelatedPosts(post, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogArticle blog={post} relatedPosts={relatedPosts} />
    </>
  );
}
