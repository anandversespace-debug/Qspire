import type { Metadata } from "next";
import { POLICY_PAGES } from "@/lib/content/pages";
import { PolicyPage } from "@/components/sections/PolicyPage";

export const metadata: Metadata = {
  title: POLICY_PAGES.privacy.title,
  alternates: { canonical: POLICY_PAGES.privacy.slug },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title={POLICY_PAGES.privacy.title}
      slug={POLICY_PAGES.privacy.slug}
      body={POLICY_PAGES.privacy.body}
    />
  );
}
