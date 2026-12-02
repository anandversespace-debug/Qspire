import type { MetadataRoute } from "next";
import { getBlogPosts, getSiteSettings } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, posts] = await Promise.all([
    getSiteSettings(),
    getBlogPosts(true),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/services/product-development",
    "/services/trainings",
    "/services/placements",
    "/services/hr-services",
    "/careers",
    "/contact",
    "/blog",
    "/resources",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
    "/cookie-policy",
  ];

  const baseEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${settings.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.8 : 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${settings.url}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...baseEntries, ...blogEntries];
}
