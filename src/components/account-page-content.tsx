"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MockAccount } from "@/components/mock-account";

const modes = ["login", "register", "forgot-password", "dashboard", "bookings", "profile", "travellers", "wishlist"];

export function AccountPageContent() {
  const searchParams = useSearchParams();
  const requestedMode = searchParams.get("mode") ?? "dashboard";

  if (!modes.includes(requestedMode)) {
    return (
      <div className="page-width py-16">
        <div className="surface mx-auto max-w-xl p-8 text-center">
          <h1 className="mt-0 text-2xl font-black">Account page not found</h1>
          <Link className="btn-primary mt-3" href="/account">Return to your demo account</Link>
        </div>
      </div>
    );
  }

  return <MockAccount initialMode={requestedMode} />;
}
