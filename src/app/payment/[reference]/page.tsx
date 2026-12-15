import { Suspense } from "react";
import { DemoPayment } from "@/components/demo-payment";
import { RouteFallback } from "@/components/route-fallback";

type PageProps = { params: Promise<{ reference: string }> };

export default function PaymentPage({ params }: PageProps) {
  return <Suspense fallback={<RouteFallback />}><PaymentContent params={params} /></Suspense>;
}

async function PaymentContent({ params }: PageProps) {
  const { reference } = await params;
  return <DemoPayment reference={reference} />;
}
