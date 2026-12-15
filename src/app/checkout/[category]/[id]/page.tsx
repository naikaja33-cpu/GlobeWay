import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CheckoutForm } from "@/components/checkout-form";
import { RouteFallback } from "@/components/route-fallback";
import { getProduct } from "@/lib/catalog";

type PageProps = { params: Promise<{ category: string; id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export default function CheckoutPage({ params, searchParams }: PageProps) {
  return <Suspense fallback={<RouteFallback />}><CheckoutContent params={params} searchParams={searchParams} /></Suspense>;
}

async function CheckoutContent({ params, searchParams }: PageProps) {
  const [{ category, id }, query] = await Promise.all([params, searchParams]);
  const product = getProduct(id);
  if (!product || product.category !== category) notFound();
  const first = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;
  const number = (value: string | string[] | undefined, defaultValue: number) => {
    const parsed = Number(first(value));
    return Number.isFinite(parsed) && parsed >= 0 ? Math.min(parsed, 6) : defaultValue;
  };
  const seats = (first(query.seats) ?? "").split(",").filter(Boolean);
  return <CheckoutForm product={product} date={first(query.date) ?? ""} returnDate={first(query.return) ?? ""} adults={number(query.adults, 1)} childCount={number(query.children, 0)} infants={number(query.infants, 0)} rooms={number(query.rooms, 1)} roomType={first(query.room) === "suite" ? "suite" : "classic"} seats={seats} />;
}
