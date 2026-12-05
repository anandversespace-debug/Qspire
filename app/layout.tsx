import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PublicShell } from "@/components/layout/PublicShell";
import { JsonLd } from "@/components/shared/JsonLd";
import { getSiteSettings } from "@/lib/cms/store";
import { SITE_META } from "@/lib/content/site";
import {
  generateMetadataBase,
  generateOpenGraph,
  generateTwitterCard,
  seoConfig,
} from "@/lib/seo";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#19006C",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteName = settings.shortName || SITE_META.shortName;
  const title = `${siteName} | ${settings.tagline}`;
  const description = seoConfig.defaultDescription;

  return {
    metadataBase: generateMetadataBase(settings.url || SITE_META.url),
    title: {
      default: title,
      template: `%s | ${siteName}`,
    },
    description,
    keywords: [
      "Qspire Techno Solutions",
      "Product Development",
      "Software Trainings",
      "IT Placements",
      "HR Services",
      "Tirupati",
    ],
    alternates: {
      canonical: "/",
    },
    openGraph: generateOpenGraph(title, description, "/"),
    twitter: generateTwitterCard(title, description),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const baseUrl = (settings.url || SITE_META.url).replace(/\/+$/, "");

  const organizationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: settings.companyName,
        alternateName: settings.shortName || SITE_META.shortName,
        url: baseUrl,
        email: settings.email,
        telephone: settings.phone,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/qspire-logo.svg`,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: settings.address,
          addressLocality: "Tirupati",
          addressRegion: "Andhra Pradesh",
          postalCode: "517501",
          addressCountry: "IN",
        },
        areaServed: {
          "@type": "Place",
          name: "Tirupati, Andhra Pradesh, India",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          email: settings.email,
          telephone: settings.phone,
          availableLanguage: ["English"],
        },
        knowsAbout: [
          "Product Development",
          "Custom Software Development",
          "Web and Mobile Application Development",
          "Technical and Skill-Based Trainings",
          "IT and Non-IT Placement Support",
          "HR Services, Recruitment, Staffing, and Payroll",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: settings.shortName || SITE_META.shortName,
        description: seoConfig.defaultDescription,
        inLanguage: "en-IN",
        publisher: {
          "@id": `${baseUrl}/#organization`,
        },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://static.cloudflareinsights.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://www.google.com" />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLMs.txt"
        />
      </head>
      <body className={`${geist.variable} ${mono.variable} antialiased`}>
        <JsonLd data={organizationSchema} />
        <PublicShell settings={settings}>{children}</PublicShell>
      </body>
    </html>
  );
}
