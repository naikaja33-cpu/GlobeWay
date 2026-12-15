import { Suspense } from "react";
import { SearchPageContent } from "@/components/search-page-content";
import { RouteFallback } from "@/components/route-fallback";

export default function SearchPage() {
  return <Suspense fallback={<RouteFallback />}><SearchPageContent /></Suspense>;
}
