import type { Metadata } from "next";
import { POLICY_PAGES } from "@/lib/content/pages";
import { PolicyPage } from "@/components/sections/PolicyPage";

export const metadata: Metadata = {
  title: POLICY_PAGES.terms.title,
  description: POLICY_PAGES.terms.subtitle,
  alternates: { canonical: POLICY_PAGES.terms.slug },
};

export default function TermsPage() {
  return <PolicyPage doc={POLICY_PAGES.terms} />;
}
