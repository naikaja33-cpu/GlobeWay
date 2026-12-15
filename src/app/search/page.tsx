import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SearchResults } from "@/components/search-results";
import { RouteFallback } from "@/components/route-fallback";
import { categories, type Category } from "@/lib/catalog";

type SearchParams = Record<string, string | string[] | undefined>;
type PageProps = { searchParams: Promise<SearchParams> };

export default function SearchPage({ searchParams }: PageProps) {
  return <Suspense fallback={<RouteFallback />}><SearchContent searchParams={searchParams} /></Suspense>;
}

async function SearchContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const rawCategory = Array.isArray(params.category) ? params.category[0] : params.category;
  if (!categories.some((category) => category.id === rawCategory)) notFound();

  const first = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;
  const details = new URLSearchParams();
  for (const key of ["from", "to", "depart", "return", "adults", "children", "infants", "rooms", "class", "trip", "mode", "time", "leg2from", "leg2to", "leg2date", "leg3from", "leg3to", "leg3date"]) {
    const value = first(params[key]);
    if (value) details.set(key, value);
  }
  return <SearchResults category={rawCategory as Category} from={first(params.from) ?? first(params.from_display)} to={first(params.to) ?? first(params.to_display)} depart={first(params.depart)} adults={first(params.adults)} mode={first(params.mode)} detailQuery={details.toString()} />;
}
