import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import { RouteFallback } from "@/components/route-fallback";
import { getProduct } from "@/lib/catalog";

type PageProps = { params: Promise<{ category: string; id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export default function DetailPage({ params, searchParams }: PageProps) {
  return <Suspense fallback={<RouteFallback />}><DetailContent params={params} searchParams={searchParams} /></Suspense>;
}

async function DetailContent({ params, searchParams }: PageProps) {
  const [{ category, id }, query] = await Promise.all([params, searchParams]);
  const product = getProduct(id);
  if (!product || product.category !== category) notFound();
  const details = new URLSearchParams();
  for (const key of ["from", "to", "depart", "return", "adults", "children", "infants", "rooms", "class", "trip", "mode", "time", "leg2from", "leg2to", "leg2date", "leg3from", "leg3to", "leg3date"]) {
    const value = query[key];
    if (typeof value === "string" && value) details.set(key, value);
  }
  return <ProductDetail key={product.id} product={product} searchContext={details.toString()} />;
}
