import type { Metadata } from "next";
import { POLICY_PAGES } from "@/lib/content/pages";
import { PolicyPage } from "@/components/sections/PolicyPage";

export const metadata: Metadata = {
  title: POLICY_PAGES.cookie.title,
  description: POLICY_PAGES.cookie.subtitle,
  alternates: { canonical: POLICY_PAGES.cookie.slug },
};

export default function CookiePolicyPage() {
  return <PolicyPage doc={POLICY_PAGES.cookie} />;
}
