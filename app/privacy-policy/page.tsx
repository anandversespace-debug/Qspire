import type { Metadata } from "next";
import { POLICY_PAGES } from "@/lib/content/pages";
import { PolicyPage } from "@/components/sections/PolicyPage";

export const metadata: Metadata = {
  title: POLICY_PAGES.privacy.title,
  description: POLICY_PAGES.privacy.subtitle,
  alternates: { canonical: POLICY_PAGES.privacy.slug },
};

export default function PrivacyPolicyPage() {
  return <PolicyPage doc={POLICY_PAGES.privacy} />;
}
