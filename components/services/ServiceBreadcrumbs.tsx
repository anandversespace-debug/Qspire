import { Breadcrumb } from "@/components/shared/Breadcrumb";

export interface ServiceBreadcrumbItem {
  label: string;
  href: string;
}

export function ServiceBreadcrumbs({ items }: { items: ServiceBreadcrumbItem[] }) {
  return <Breadcrumb items={items} />;
}
