import * as React from "react";
import { ServiceLayout } from "@/components/services/ServiceLayout";

export default function ProductDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ServiceLayout category="product-development">{children}</ServiceLayout>;
}
