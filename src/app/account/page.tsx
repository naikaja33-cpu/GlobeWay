import { Suspense } from "react";
import { AccountPageContent } from "@/components/account-page-content";
import { RouteFallback } from "@/components/route-fallback";

export default function AccountPage() {
  return <Suspense fallback={<RouteFallback />}><AccountPageContent /></Suspense>;
}
