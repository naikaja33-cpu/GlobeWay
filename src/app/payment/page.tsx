import { Suspense } from "react";
import { DemoPayment } from "@/components/demo-payment";
import { RouteFallback } from "@/components/route-fallback";

export default function PaymentPage() {
  return <Suspense fallback={<RouteFallback />}><DemoPayment /></Suspense>;
}
