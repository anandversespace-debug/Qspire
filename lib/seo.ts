import type { Metadata } from "next";
import { SITE_META } from "@/lib/content/site";

export const seoConfig = {
  siteName: SITE_META.companyName,
  shortName: SITE_META.shortName,
  defaultTitle: `${SITE_META.companyName} | ${SITE_META.tagline}`,
  defaultDescription:
    "Qspire Techno Solutions brings technology, education and career support together across Product Development, Trainings, Placements and HR Services.",
  url: SITE_META.url,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  defaultLocale: "en_IN",
} as const;

export function generateMetadataBase(baseUrl: string = seoConfig.url): URL {
  return new URL(baseUrl);
}

export function generateOpenGraph(
  title: string,
  description: string,
  path: string = "/",
  imageUrl: string = "/opengraph-image",
  type: "website" | "article" = "website"
) {
  return {
    type,
    locale: seoConfig.defaultLocale,
    url: path,
    siteName: seoConfig.siteName,
    title,
    description,
    images: [
      {
        url: imageUrl,
        width: seoConfig.ogImageWidth,
        height: seoConfig.ogImageHeight,
        alt: title,
      },
    ],
  };
}

export function generateTwitterCard(
  title: string,
  description: string,
  imageUrl: string = "/opengraph-image"
) {
  return {
    card: "summary_large_image" as const,
    title,
    description,
    images: [imageUrl],
  };
}

export function buildPageMetadata(params: {
  title: string;
  description: string;
  path: string;
  imageUrl?: string;
  type?: "website" | "article";
  noIndex?: boolean;
}): Metadata {
  const {
    title,
    description,
    path,
    imageUrl = "/opengraph-image",
    type = "website",
    noIndex = false,
  } = params;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: generateOpenGraph(title, description, path, imageUrl, type),
    twitter: generateTwitterCard(title, description, imageUrl),
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}
