import * as React from "react";
import { ServiceLayout } from "@/components/services/ServiceLayout";

export default function PlacementsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ServiceLayout category="placements">{children}</ServiceLayout>;
}
