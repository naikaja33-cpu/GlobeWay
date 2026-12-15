"use client";

import { useSearchParams } from "next/navigation";
import { AdminDashboard } from "@/components/admin-dashboard";

export function AdminPageContent() {
  const searchParams = useSearchParams();
  return <AdminDashboard section={searchParams.get("section") ?? "overview"} />;
}
