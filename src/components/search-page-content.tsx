"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SearchResults } from "@/components/search-results";
import { categories } from "@/lib/catalog";

const detailKeys = ["from", "to", "depart", "return", "adults", "children", "infants", "rooms", "class", "trip", "mode", "time", "leg2from", "leg2to", "leg2date", "leg3from", "leg3to", "leg3date"];

export function SearchPageContent() {
  const searchParams = useSearchParams();
  const category = categories.find((item) => item.id === searchParams.get("category"));

  if (!category) {
    return <div className="page-width py-16"><div className="surface mx-auto max-w-xl p-8 text-center"><h1 className="mt-0 text-2xl font-black">Choose a travel category</h1><p className="text-sm text-muted">Select a category from the homepage to see its sample listings.</p><Link className="btn-primary mt-3" href="/">Return home</Link></div></div>;
  }

  const details = new URLSearchParams();
  for (const key of detailKeys) {
    const value = searchParams.get(key);
    if (value) details.set(key, value);
  }

  return <SearchResults category={category.id} from={searchParams.get("from") ?? searchParams.get("from_display") ?? undefined} to={searchParams.get("to") ?? searchParams.get("to_display") ?? undefined} depart={searchParams.get("depart") ?? undefined} adults={searchParams.get("adults") ?? undefined} mode={searchParams.get("mode") ?? undefined} detailQuery={details.toString()} />;
}
