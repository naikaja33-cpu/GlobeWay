"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowDownUp, ArrowLeft, ChevronDown, Filter, RotateCcw, Search } from "lucide-react";
import { categoryLabels, formatDate, getProducts, type Category, type Product, type SortMode } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";

const durationInMinutes = (duration: string) => {
  const text = duration.toLowerCase();
  const days = Number(text.match(/(\d+)\s*d/)?.[1] ?? 0);
  const hours = Number(text.match(/(\d+)\s*h/)?.[1] ?? 0);
  const minutes = Number(text.match(/(\d+)\s*m(?:in)?/)?.[1] ?? 0);
  const plainHours = Number(text.match(/(\d+)\s*hours?/)?.[1] ?? 0);
  return days * 1440 + (hours + plainHours) * 60 + minutes;
};

export function SearchResults({ category, from, to, depart, adults, mode, detailQuery = "" }: { category: Category; from?: string; to?: string; depart?: string; adults?: string; mode?: string; detailQuery?: string }) {
  const allProducts = getProducts(category);
  const travellerCount = Math.max(1, Number(adults) || 1);
  const [sort, setSort] = useState<SortMode>("recommended");
  const [maximumPrice, setMaximumPrice] = useState(2000);
  const [minimumStars, setMinimumStars] = useState(0);
  const [nonstop, setNonstop] = useState(false);
  const [airline, setAirline] = useState("Any airline");
  const [departurePeriod, setDeparturePeriod] = useState("Any time");
  const [query, setQuery] = useState("");

  const visibleProducts = useMemo(() => {
    let result = allProducts.filter((product) => product.price <= maximumPrice && product.stars >= minimumStars);
    if (category === "cab" && mode) {
      const modeTag: Record<string, string> = {
        "Airport transfer": "Airport",
        "Local rental": "Local rental",
        "Outstation one-way": "Outstation one-way",
        "Outstation round-trip": "Outstation round-trip",
      };
      const selectedTag = modeTag[mode];
      if (selectedTag) result = result.filter((product) => product.tags.includes(selectedTag));
    }
    if (nonstop && category === "flight") result = result.filter((product) => product.stops === 0);
    if (airline !== "Any airline") result = result.filter((product) => product.provider === airline);
    if (departurePeriod !== "Any time") {
      result = result.filter((product) => {
        const hour = Number(product.departure.split(":")[0]);
        return departurePeriod === "Morning" ? hour >= 5 && hour < 12 : hour >= 12 && hour < 20;
      });
    }
    if (query.trim()) {
      const needle = query.trim().toLowerCase();
      result = result.filter((product) => `${product.name} ${product.location} ${product.tags.join(" ")}`.toLowerCase().includes(needle));
    }
    if (sort === "cheapest") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "fastest") result = [...result].sort((a, b) => durationInMinutes(a.duration) - durationInMinutes(b.duration));
    if (sort === "top-rated") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [airline, allProducts, category, departurePeriod, maximumPrice, minimumStars, mode, nonstop, query, sort]);

  const label = categoryLabels[category];
  const destination = from || allProducts[0]?.from || "Your destination";
  const origin = to || allProducts[0]?.to || "Everywhere";

  return (
    <div className="page-width py-8 sm:py-12">
      <Link href="/" className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-muted no-underline hover:text-brand"><ArrowLeft size={16} />Back to explore</Link>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow">Sample inventory · {label}</p><h1 className="mb-1 mt-2 text-3xl font-black tracking-tight">{category === "hotel" ? `Stays in ${destination}` : category === "holiday" || category === "activity" ? `Discover ${destination}` : `${destination} to ${origin}`}</h1><p className="m-0 text-sm text-muted">{depart ? `Travel date ${formatDate(depart)}` : "Flexible dates"} · {travellerCount} traveller{travellerCount === 1 ? "" : "s"} · {visibleProducts.length} sample options{mode ? ` · ${mode}` : ""}</p></div>
        <Link href={`/?category=${category}`} className="btn-secondary !text-sm"><Search size={16} />Edit search</Link>
      </div>
      <div className="demo-notice mb-6"><strong>Sample inventory only:</strong> These listings, prices, ratings and availability are fictional. Nothing here can be reserved with a supplier.</div>
      <div className="grid items-start gap-5 lg:grid-cols-[245px_1fr]">
        <aside className="surface p-5">
          <div className="mb-4 flex items-center justify-between"><h2 className="m-0 flex items-center gap-2 text-base font-extrabold"><Filter size={17} />Filters</h2><button className="inline-flex items-center gap-1 border-0 bg-transparent text-xs font-bold text-brand" type="button" onClick={() => { setMaximumPrice(2000); setMinimumStars(0); setNonstop(false); setAirline("Any airline"); setDeparturePeriod("Any time"); setQuery(""); }}>Reset <RotateCcw size={12} /></button></div>
          <label className="field mb-5 block"><span className="mb-2 block text-xs font-bold text-muted">Search listings</span><input aria-label="Filter results" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, city or feature" /></label>
          <div className="mb-5 border-t border-line pt-4">
            <label className="flex items-center justify-between text-xs font-extrabold"><span>Maximum price</span><span className="text-brand">${maximumPrice.toLocaleString()}</span></label>
            <input aria-label="Maximum price" className="mt-3 w-full accent-[#1769e0]" type="range" min="50" max="2000" step="25" value={maximumPrice} onChange={(event) => setMaximumPrice(Number(event.target.value))} />
            <div className="mt-1 flex justify-between text-[0.68rem] text-muted"><span>$50</span><span>$2,000+</span></div>
          </div>
          {category === "hotel" && <fieldset className="mb-5 border-0 border-t border-line p-0 pt-4">
            <legend className="mb-3 text-xs font-extrabold">Guest rating</legend>
            {[0, 3, 4, 5].map((stars) => <label className="mb-2 flex items-center gap-2 text-xs text-[#526877]" key={stars}><input type="radio" name="stars" checked={minimumStars === stars} onChange={() => setMinimumStars(stars)} />{stars === 0 ? "Any rating" : `${stars}+ stars`}</label>)}
          </fieldset>}
          {category === "flight" && <fieldset className="mb-5 border-0 border-t border-line p-0 pt-4">
            <legend className="mb-3 text-xs font-extrabold">Stops</legend>
            <label className="flex items-center gap-2 text-xs text-[#526877]"><input type="checkbox" checked={nonstop} onChange={(event) => setNonstop(event.target.checked)} />Nonstop only</label>
          </fieldset>}
          {category === "flight" && <>
            <label className="field mb-5 block border-t border-line pt-4"><span className="mb-2 block text-xs font-extrabold text-ink">Airline</span><select aria-label="Filter by airline" value={airline} onChange={(event) => setAirline(event.target.value)}><option>Any airline</option>{[...new Set(allProducts.map((product) => product.provider))].map((provider) => <option key={provider}>{provider}</option>)}</select></label>
            <label className="field mb-5 block border-t border-line pt-4"><span className="mb-2 block text-xs font-extrabold text-ink">Departure time</span><select aria-label="Filter by departure time" value={departurePeriod} onChange={(event) => setDeparturePeriod(event.target.value)}><option>Any time</option><option>Morning</option><option>Evening</option></select></label>
          </>}
          <div className="border-t border-line pt-4">
            <h3 className="mb-3 mt-0 text-xs font-extrabold">Popular filters</h3>
            <div className="flex flex-wrap gap-2">{[...new Set(allProducts.flatMap((product) => product.tags))].slice(0, 8).map((tag) => <button type="button" key={tag} onClick={() => setQuery(tag)} className={`rounded-full border px-2.5 py-1 text-[0.68rem] font-bold ${query === tag ? "border-brand bg-blue-50 text-brand" : "border-line text-muted hover:border-brand"}`}>{tag}</button>)}</div>
          </div>
        </aside>
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="m-0 text-sm font-bold text-muted">Showing <span className="text-ink">{visibleProducts.length}</span> sample {visibleProducts.length === 1 ? "option" : "options"}</p>
            <label className="flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-xs font-bold"><ArrowDownUp size={14} className="text-brand" /><span>Sort by</span><select aria-label="Sort results" className="border-0 bg-transparent text-ink outline-none" value={sort} onChange={(event) => setSort(event.target.value as SortMode)}><option value="recommended">Recommended</option><option value="cheapest">Cheapest</option><option value="fastest">Fastest</option><option value="top-rated">Top rated</option></select><ChevronDown size={13} /></label>
          </div>
          {visibleProducts.length ? <div className="grid gap-4">{visibleProducts.map((product: Product) => <ProductCard key={product.id} product={product} detailQuery={detailQuery} />)}</div> : <div className="surface px-6 py-14 text-center"><div className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-blue-50 text-brand"><Search size={24} /></div><h2 className="mb-2 mt-0 text-xl font-extrabold">No sample options match</h2><p className="mb-5 text-sm text-muted">Try widening your price range or clearing a filter.</p><button className="btn-primary" type="button" onClick={() => { setMaximumPrice(2000); setMinimumStars(0); setNonstop(false); setAirline("Any airline"); setDeparturePeriod("Any time"); setQuery(""); }}>Clear filters</button></div>}
        </section>
      </div>
      <p className="mt-8 text-center text-xs text-muted">Availability and prices are for prototype illustration and are not live, bookable offers.</p>
    </div>
  );
}
