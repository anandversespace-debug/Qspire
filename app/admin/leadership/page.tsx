import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/cms/auth";

export const dynamic = "force-dynamic";

export default async function AdminLeadershipRedirectPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  if (session.role !== "admin") {
    redirect("/admin/blog");
  }
  redirect("/admin/pages#about-leadership");
}
