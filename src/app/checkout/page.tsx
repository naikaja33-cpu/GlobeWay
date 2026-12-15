import { Suspense } from "react";
import { CheckoutPageContent } from "@/components/checkout-page-content";
import { RouteFallback } from "@/components/route-fallback";

export default function CheckoutPage() {
  return <Suspense fallback={<RouteFallback />}><CheckoutPageContent /></Suspense>;
}
