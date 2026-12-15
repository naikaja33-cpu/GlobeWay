"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckoutForm } from "@/components/checkout-form";
import { getProduct } from "@/lib/catalog";

export function CheckoutPageContent() {
  const searchParams = useSearchParams();
  const product = getProduct(searchParams.get("product") ?? "");
  const category = searchParams.get("category");
  const number = (key: string, defaultValue: number) => {
    const parsed = Number(searchParams.get(key));
    return Number.isFinite(parsed) && parsed >= 0 ? Math.min(parsed, 6) : defaultValue;
  };
  const seats = (searchParams.get("seats") ?? "").split(",").filter(Boolean);

  if (!product || (category && product.category !== category)) {
    return (
      <div className="page-width py-16">
        <div className="surface mx-auto max-w-xl p-8 text-center">
          <h1 className="mt-0 text-2xl font-black">Sample option not found</h1>
          <p className="text-sm text-muted">Choose an option from the sample search results before continuing.</p>
          <Link className="btn-primary mt-3" href="/search">Explore sample options</Link>
        </div>
      </div>
    );
  }

  return <CheckoutForm product={product} date={searchParams.get("date") ?? ""} returnDate={searchParams.get("return") ?? ""} adults={number("adults", 1)} childCount={number("children", 0)} infants={number("infants", 0)} rooms={number("rooms", 1)} roomType={searchParams.get("room") === "suite" ? "suite" : "classic"} seats={seats} />;
}
