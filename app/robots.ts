import type { MetadataRoute } from "next";
import { SITE_META } from "@/lib/content/site";

export const dynamic = "force-static";

const BASE_URL = SITE_META.url.replace(/\/+$/, "");

/**
 * Private, internal, and non-indexable routes.
 * These rules are crawler directives, not security controls.
 */
const PRIVATE_ROUTES: string[] = [
  "/api",
  "/api/",
  "/admin",
  "/admin/",
  "/setup",
  "/setup/",
];

/**
 * Public resources accessible to search engines
 * and AI-powered discovery platforms.
 */
const PUBLIC_ROUTES: string[] = [
  "/",
  "/llms.txt",
  "/llms-full.txt",
  "/sitemap.xml",
  "/robots.txt",
  "/_next/static/",
  "/_next/image",
];

/**
 * Traditional search engine crawlers.
 */
const SEARCH_ENGINE_BOTS: string[] = [
  "Googlebot",
  "Googlebot-Image",
  "Googlebot-Video",
  "Googlebot-News",
  "Bingbot",
  "Applebot",
  "DuckDuckBot",
  "YandexBot",
  "Baiduspider",
  "Slurp",
];

/**
 * AI search and answer engine crawlers.
 */
const AI_SEARCH_BOTS: string[] = [
  "OAI-SearchBot",
  "Claude-SearchBot",
  "PerplexityBot",
];

/**
 * User-initiated AI browsing agents.
 */
const AI_USER_AGENTS: string[] = [
  "ChatGPT-User",
  "Claude-User",
  "Perplexity-User",
];

/**
 * AI training and content usage crawlers.
 */
const AI_TRAINING_BOTS: string[] = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Amazonbot",
  "Meta-ExternalAgent",
];

/**
 * Social media and link preview crawlers.
 */
const SOCIAL_MEDIA_BOTS: string[] = [
  "facebookexternalhit",
  "Facebot",
  "Twitterbot",
  "LinkedInBot",
  "Pinterestbot",
  "Discordbot",
  "Slackbot",
  "WhatsApp",
  "TelegramBot",
];

/**
 * Optional SEO analysis and commercial crawlers.
 */
const SEO_ANALYSIS_BOTS: string[] = [
  "AhrefsBot",
  "SemrushBot",
  "MJ12bot",
  "DotBot",
  "BLEXBot",
  "DataForSeoBot",
  "PetalBot",
];

/**
 * Centralized crawler policy configuration.
 */
const CRAWLER_POLICY = {
  allowAISearch: true,
  allowAIUserAgents: true,
  allowAITraining: true,
  allowSocialMedia: true,
  allowSEOAnalysis: true,
} as const;

type RobotsRule = {
  userAgent: string | string[];
  allow?: string | string[];
  disallow?: string | string[];
};

/**
 * Generate consistent crawler rules.
 */
function createRule(
  userAgent: string | string[],
  enabled: boolean = true,
): RobotsRule {
  if (!enabled) {
    return {
      userAgent,
      disallow: "/",
    };
  }

  return {
    userAgent,
    allow: PUBLIC_ROUTES,
    disallow: PRIVATE_ROUTES,
  };
}

export default function robots(): MetadataRoute.Robots {
  /**
   * Prevent indexing of Vercel preview deployments
   * and explicitly configured non-public environments.
   */
  const isPreview = process.env.VERCEL_ENV === "preview";

  const isIndexingDisabled =
    process.env.DISABLE_INDEXING === "true";

  if (isPreview || isIndexingDisabled) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      // Default crawler policy
      createRule("*"),

      // Traditional search engines
      createRule(SEARCH_ENGINE_BOTS),

      // AI-powered search engines
      createRule(
        AI_SEARCH_BOTS,
        CRAWLER_POLICY.allowAISearch,
      ),

      // User-initiated AI browsing
      createRule(
        AI_USER_AGENTS,
        CRAWLER_POLICY.allowAIUserAgents,
      ),

      // AI model training
      createRule(
        AI_TRAINING_BOTS,
        CRAWLER_POLICY.allowAITraining,
      ),

      // Social media previews
      createRule(
        SOCIAL_MEDIA_BOTS,
        CRAWLER_POLICY.allowSocialMedia,
      ),

      // SEO auditing tools
      createRule(
        SEO_ANALYSIS_BOTS,
        CRAWLER_POLICY.allowSEOAnalysis,
      ),
    ],

    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}