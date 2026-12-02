import type { Metadata } from "next";
import { POLICY_PAGES } from "@/lib/content/pages";
import { PolicyPage } from "@/components/sections/PolicyPage";

export const metadata: Metadata = {
  title: POLICY_PAGES.refund.title,
  alternates: { canonical: POLICY_PAGES.refund.slug },
};

export default function RefundPolicyPage() {
  return (
    <PolicyPage
      title={POLICY_PAGES.refund.title}
      slug={POLICY_PAGES.refund.slug}
      body={POLICY_PAGES.refund.body}
    />
  );
}
