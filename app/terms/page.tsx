import type { Metadata } from "next";
import { POLICY_PAGES } from "@/lib/content/pages";
import { PolicyPage } from "@/components/sections/PolicyPage";

export const metadata: Metadata = {
  title: POLICY_PAGES.terms.title,
  alternates: { canonical: POLICY_PAGES.terms.slug },
};

export default function TermsPage() {
  return (
    <PolicyPage
      title={POLICY_PAGES.terms.title}
      slug={POLICY_PAGES.terms.slug}
      body={POLICY_PAGES.terms.body}
    />
  );
}
