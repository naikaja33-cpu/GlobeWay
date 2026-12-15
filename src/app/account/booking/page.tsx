import { Suspense } from "react";
import { BookingDetail } from "@/components/booking-detail";
import { RouteFallback } from "@/components/route-fallback";

export default function BookingDetailPage() {
  return <Suspense fallback={<RouteFallback />}><BookingDetail /></Suspense>;
}
