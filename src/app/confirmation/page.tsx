import { Suspense } from "react";
import { DemoConfirmation } from "@/components/demo-confirmation";
import { RouteFallback } from "@/components/route-fallback";

export default function ConfirmationPage() {
  return <Suspense fallback={<RouteFallback />}><DemoConfirmation /></Suspense>;
}
