import type { Metadata } from "next";
import { POLICY_PAGES } from "@/lib/content/pages";
import { PolicyPage } from "@/components/sections/PolicyPage";

export const metadata: Metadata = {
  title: POLICY_PAGES.refund.title,
  description: POLICY_PAGES.refund.subtitle,
  alternates: { canonical: POLICY_PAGES.refund.slug },
};

export default function RefundPolicyPage() {
  return <PolicyPage doc={POLICY_PAGES.refund} />;
}
