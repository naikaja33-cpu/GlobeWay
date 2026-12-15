import { Suspense } from "react";
import { BookingDetail } from "@/components/booking-detail";
import { RouteFallback } from "@/components/route-fallback";

type PageProps = { params: Promise<{ reference: string }> };

export default function BookingDetailPage({ params }: PageProps) {
  return <Suspense fallback={<RouteFallback />}><BookingDetailContent params={params} /></Suspense>;
}

async function BookingDetailContent({ params }: PageProps) {
  const { reference } = await params;
  return <BookingDetail reference={reference} />;
}
