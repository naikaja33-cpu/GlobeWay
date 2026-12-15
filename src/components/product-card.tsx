"use client";

import Link from "next/link";
import { ArrowRight, Heart, MapPin, Star } from "lucide-react";
import { formatMoney, currencies, type Currency, type Product } from "@/lib/catalog";
import { CURRENCY_KEY, WISHLIST_KEY } from "@/lib/demo-store";
import { useDemoStorage, writeDemoStorage } from "@/lib/use-demo-storage";

export function ProductCard({ product, compact = false, detailQuery = "" }: { product: Product; compact?: boolean; detailQuery?: string }) {
  const currencyValue = useDemoStorage(CURRENCY_KEY, "USD");
  const currency: Currency = currencyValue in currencies ? currencyValue as Currency : "USD";
  const wishlistValue = useDemoStorage(WISHLIST_KEY, "[]");
  const wishlist = JSON.parse(wishlistValue) as string[];
  const saved = wishlist.includes(product.id);

  const toggleSaved = () => {
    const next = saved ? wishlist.filter((id) => id !== product.id) : [...wishlist, product.id];
    writeDemoStorage(WISHLIST_KEY, JSON.stringify(next));
  };
  const detailParams = new URLSearchParams(detailQuery);
  detailParams.set("product", product.id);
  detailParams.set("category", product.category);
  const detailHref = `/details?${detailParams.toString()}`;

  return (
    <article className={`group overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(22,57,77,.12)] ${compact ? "" : "flex flex-col sm:flex-row"}`}>
      <div className={`photo relative shrink-0 ${compact ? "h-48" : "h-48 sm:h-auto sm:w-[34%]"}`} style={{ backgroundImage: `url("${product.image}")` }}>
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[0.68rem] font-extrabold text-ink shadow-sm">{product.badge}</span>
        <button type="button" aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`} onClick={toggleSaved} className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/95 text-brand shadow-sm hover:bg-white">
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className={`flex min-w-0 flex-1 flex-col p-5 ${compact ? "" : "sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-6"}`}>
        <div className="min-w-0">
          <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-muted"><MapPin size={13} />{product.location}</div>
          <h3 className="mb-1 mt-2 text-lg font-extrabold leading-snug text-ink">{product.name}</h3>
          <p className="mb-3 text-sm text-muted">{product.subtitle}</p>
          {(product.category === "flight" || product.category === "train" || product.category === "bus") && <div className="mb-3 rounded-lg bg-[#f5f8fa] px-3 py-2 text-xs">
            <div className="flex items-center justify-between gap-2 font-extrabold text-ink"><span>{product.departure} · {product.from}</span><span className="font-normal text-muted">{product.duration}</span><span>{product.arrival} · {product.to}</span></div>
            <p className="mb-0 mt-1 text-[0.68rem] text-muted">{product.provider} · {product.baggage}{product.category === "flight" ? ` · ${product.stops === 0 ? "Nonstop" : `${product.stops} stop`}` : ""}</p>
          </div>}
          <div className="flex flex-wrap gap-1.5">
            {product.tags.slice(0, 3).map((tag) => <span className="rounded-full bg-[#f2f6f8] px-2.5 py-1 text-[0.68rem] font-bold text-[#567080]" key={tag}>{tag}</span>)}
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-muted">
            <span className="inline-flex items-center gap-1 rounded-md bg-[#e6f5f2] px-2 py-1 font-extrabold text-[#087a6d]"><Star size={12} fill="currentColor" />{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount.toLocaleString()} sample reviews)</span>
            {!compact && <><span className="mx-1">·</span><span>{product.duration}</span></>}
          </div>
        </div>
        <div className={`mt-5 flex items-end justify-between border-t border-line pt-4 ${compact ? "" : "sm:mt-0 sm:min-w-[155px] sm:flex-col sm:items-end sm:border-0 sm:pt-0"}`}>
          <div className="text-right">
            <p className="mb-0.5 text-[0.68rem] font-bold uppercase tracking-wide text-muted">Demo price</p>
            <p className="m-0 text-2xl font-black tracking-tight text-ink">{formatMoney(product.price, currency)}</p>
            <p className="m-0 text-[0.68rem] text-muted">{product.category === "hotel" ? "per night" : product.category === "holiday" ? "per person" : product.category === "activity" ? "per guest" : "per traveller"}</p>
          </div>
          <Link href={detailHref} className="btn-primary !min-h-10 !px-4 !text-xs">Explore <ArrowRight size={15} /></Link>
        </div>
      </div>
    </article>
  );
}
