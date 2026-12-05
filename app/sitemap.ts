import type { MetadataRoute } from "next";
import { getBlogPosts, getSiteSettings } from "@/lib/cms/store";
import { getAllServiceRoutes } from "@/lib/content/service-navigation";
import { getAllAboutRoutes } from "@/lib/content/about-navigation";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, posts] = await Promise.all([
    getSiteSettings(),
    getBlogPosts(true),
  ]);

  const staticRoutes = [
    "",
    ...getAllAboutRoutes(),
    "/services",
    ...getAllServiceRoutes(),
    "/careers",
    "/contact",
    "/events",
    "/register/candidate",
    "/register/employer",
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

  const eventEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${settings.url}/events/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...baseEntries, ...eventEntries];
}
