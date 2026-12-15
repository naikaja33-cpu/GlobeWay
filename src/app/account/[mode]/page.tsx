import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MockAccount } from "@/components/mock-account";
import { RouteFallback } from "@/components/route-fallback";

const modes = ["login", "register", "forgot-password", "dashboard", "bookings", "profile", "travellers", "wishlist"];
type PageProps = { params: Promise<{ mode: string }> };

export default function AccountModePage({ params }: PageProps) {
  return <Suspense fallback={<RouteFallback />}><AccountModeContent params={params} /></Suspense>;
}

async function AccountModeContent({ params }: PageProps) {
  const { mode } = await params;
  if (!modes.includes(mode)) notFound();
  return <MockAccount initialMode={mode} />;
}
