import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { getBlogPostBySlug, getSiteSettings } from "@/lib/cms/store";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { JsonLd } from "@/components/shared/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { generateOpenGraph, generateTwitterCard } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post || !post.published) {
    return { title: "Article Not Found", robots: { index: false, follow: false } };
  }

  const path = `/blog/${post.slug}`;
  const ogImage = `/blog/${post.slug}/opengraph-image`;
  const description = post.excerpt.slice(0, 160);

  return {
    title: post.title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...generateOpenGraph(post.title, description, path, ogImage, "article"),
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
    },
    twitter: generateTwitterCard(post.title, description, ogImage),
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, settings] = await Promise.all([
    getBlogPostBySlug(slug),
    getSiteSettings(),
  ]);

  if (!post || !post.published) {
    notFound();
  }

  const paragraphs = post.content.split(/\n\n+/).filter(Boolean);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: settings.companyName,
      url: settings.url,
    },
    mainEntityOfPage: `${settings.url}/blog/${post.slug}`,
  };

  return (
    <article className="site-section bg-[var(--background)]">
      <JsonLd data={articleSchema} />
      <div className="site-container max-w-[760px] space-y-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title, href: `/blog/${post.slug}` },
          ]}
        />

        <header className="space-y-4 border-b border-[var(--border)] pb-8">
          <Badge>{post.category}</Badge>
          <h1 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-[var(--foreground)] sm:text-[44px]">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--muted-foreground)]">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4" aria-hidden="true" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {post.publishedAt}
            </span>
          </div>
        </header>

        <div className="space-y-5 text-base leading-relaxed text-[var(--foreground)]">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="border-t border-[var(--border)] pt-8">
          <Button asChild variant="secondary">
            <Link href="/blog" className="inline-flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to all articles</span>
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
