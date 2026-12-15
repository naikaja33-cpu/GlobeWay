"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import { getProduct } from "@/lib/catalog";

export function DetailPageContent() {
  const searchParams = useSearchParams();
  const product = getProduct(searchParams.get("product") ?? "");
  const category = searchParams.get("category");

  if (!product || (category && product.category !== category)) {
    return (
      <div className="page-width py-16">
        <div className="surface mx-auto max-w-xl p-8 text-center">
          <h1 className="mt-0 text-2xl font-black">Sample option not found</h1>
          <p className="text-sm text-muted">Choose an option from the sample search results to view its details.</p>
          <Link className="btn-primary mt-3" href="/search">Explore sample options</Link>
        </div>
      </div>
    );
  }

  return <ProductDetail key={product.id} product={product} />;
}
