import { Suspense } from "react";
import { DemoConfirmation } from "@/components/demo-confirmation";
import { RouteFallback } from "@/components/route-fallback";

type PageProps = { params: Promise<{ reference: string }> };

export default function ConfirmationPage({ params }: PageProps) {
  return <Suspense fallback={<RouteFallback />}><ConfirmationContent params={params} /></Suspense>;
}

async function ConfirmationContent({ params }: PageProps) {
  const { reference } = await params;
  return <DemoConfirmation reference={reference} />;
}
