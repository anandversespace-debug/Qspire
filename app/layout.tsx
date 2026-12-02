import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PublicShell } from "@/components/layout/PublicShell";
import { getSiteSettings } from "@/lib/cms/store";
import { SITE_META } from "@/lib/content/site";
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

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    metadataBase: new URL(settings.url || SITE_META.url),
    title: {
      default: `${settings.companyName} | ${settings.tagline}`,
      template: `%s | ${settings.shortName}`,
    },
    description:
      "Qspire Techno Solutions brings technology, education and career support together across Product Development, Trainings, Placements and HR Services.",
    alternates: {
      canonical: "/",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <html lang="en">
      <body className={`${geist.variable} ${mono.variable} antialiased`}>
        <PublicShell settings={settings}>{children}</PublicShell>
      </body>
    </html>
  );
}
