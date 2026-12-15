import { Suspense } from "react";
import { AdminDashboard } from "@/components/admin-dashboard";
import { RouteFallback } from "@/components/route-fallback";

type PageProps = { params: Promise<{ section: string }> };

export default function AdminSectionPage({ params }: PageProps) {
  return <Suspense fallback={<RouteFallback />}><AdminSectionContent params={params} /></Suspense>;
}

async function AdminSectionContent({ params }: PageProps) {
  const { section } = await params;
  return <AdminDashboard section={section} />;
}
