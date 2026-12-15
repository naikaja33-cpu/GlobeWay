import { Suspense } from "react";
import { DetailPageContent } from "@/components/detail-page-content";
import { RouteFallback } from "@/components/route-fallback";

export default function DetailPage() {
  return <Suspense fallback={<RouteFallback />}><DetailPageContent /></Suspense>;
}
