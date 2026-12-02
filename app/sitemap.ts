import type { MetadataRoute } from "next";
import { SITE_META } from "@/lib/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/services/product-development",
    "/services/trainings",
    "/services/placements",
    "/services/hr-services",
    "/careers",
    "/contact",
    "/resources",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
    "/cookie-policy",
  ];

  return routes.map((route) => ({
    url: `${SITE_META.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.8 : 0.7,
  }));
}
