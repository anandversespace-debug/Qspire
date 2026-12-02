import type { Metadata } from "next";
import { POLICY_PAGES } from "@/lib/content/pages";
import { PolicyPage } from "@/components/sections/PolicyPage";

export const metadata: Metadata = {
  title: POLICY_PAGES.cookie.title,
  alternates: { canonical: POLICY_PAGES.cookie.slug },
};

export default function CookiePolicyPage() {
  return (
    <PolicyPage
      title={POLICY_PAGES.cookie.title}
      slug={POLICY_PAGES.cookie.slug}
      body={POLICY_PAGES.cookie.body}
    />
  );
}
