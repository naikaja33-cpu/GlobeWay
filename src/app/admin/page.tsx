import { Suspense } from "react";
import { AdminPageContent } from "@/components/admin-page-content";
import { RouteFallback } from "@/components/route-fallback";

export default function AdminPage() {
  return <Suspense fallback={<RouteFallback />}><AdminPageContent /></Suspense>;
}
