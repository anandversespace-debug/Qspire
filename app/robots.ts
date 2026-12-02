import type { MetadataRoute } from "next";
import { SITE_META } from "@/lib/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin", "/setup"],
      },
    ],
    sitemap: `${SITE_META.url}/sitemap.xml`,
  };
}
