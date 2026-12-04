import * as React from "react";
import { ServiceLayout } from "@/components/services/ServiceLayout";

export default function HrServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ServiceLayout category="hr-services">{children}</ServiceLayout>;
}
