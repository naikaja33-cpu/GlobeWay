"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, BadgeCheck, CalendarDays, Check, Clock3, MapPin, ShieldCheck, Star, UsersRound } from "lucide-react";
import { formatDate, formatMoney, getStayNights, type Currency, type Product } from "@/lib/catalog";
import { CURRENCY_KEY } from "@/lib/demo-store";
import { useDemoStorage } from "@/lib/use-demo-storage";

export function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const currentSearch = useSearchParams();
  const currencyValue = useDemoStorage(CURRENCY_KEY, "USD");
  const currency: Currency = ["INR", "USD", "EUR", "GBP", "AED", "SGD"].includes(currencyValue) ? currencyValue as Currency : "USD";
  const search = new URLSearchParams(currentSearch.toString());
  const guests = Math.max(1, Math.min(9, Number(search.get("adults")) || 1));
  const childGuests = Math.max(0, Math.min(8, Number(search.get("children")) || 0));
  const roomCount = Math.max(1, Math.min(6, Number(search.get("rooms")) || 1));
  const [seats, setSeats] = useState<string[]>([]);
  const [date, setDate] = useState(() => search.get("depart") ?? "");
  const [returnDate, setReturnDate] = useState(() => search.get("return") ?? "");
  const [roomType, setRoomType] = useState(() => search.get("room") === "suite" ? "suite" : "classic");
  const [dateError, setDateError] = useState("");

  const toggleSeat = (seat: string) => setSeats((current) => current.includes(seat) ? current.filter((value) => value !== seat) : [...current, seat]);
  const nightlyRate = product.price + (roomType === "suite" ? 30 : 0);
  const nights = getStayNights(date, returnDate);
  const total = product.category === "hotel" ? (nightlyRate * nights + 22) * roomCount : product.category === "flight" ? Math.round(product.price * 1.12) * (guests + childGuests) : product.price;
  const checkout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!date) {
      setDateError("Choose a date to continue with the demo.");
      return;
    }
    if (product.category === "hotel" && (!returnDate || returnDate <= date)) {
      setDateError("Choose a check-out date after check-in.");
      return;
    }
    const query = new URLSearchParams(currentSearch.toString());
    query.set("date", date);
    if (returnDate) query.set("return", returnDate);
    query.set("room", roomType);
    query.set("rooms", String(roomCount));
    query.set("seats", seats.join(","));
    query.set("product", product.id);
    query.set("category", product.category);
    router.push(`/checkout?${query.toString()}`);
  };

  return (
    <div className="page-width py-8 sm:py-12">
      <Link href={`/search?category=${product.category}`} className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-muted no-underline hover:text-brand"><ArrowLeft size={16} />Back to {product.category === "holiday" ? "journeys" : product.category === "activity" ? "experiences" : "results"}</Link>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="photo relative min-h-[280px] overflow-hidden rounded-[24px] sm:min-h-[430px]" style={{ backgroundImage: `linear-gradient(0deg,rgba(8,28,44,.58),transparent 65%),url("${product.image}")` }}>
            <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-ink">{product.badge}</span>
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8"><p className="mb-2 inline-flex items-center gap-1 text-sm font-bold text-white/85"><MapPin size={15} />{product.location}</p><h1 className="mb-2 mt-0 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">{product.name}</h1><p className="m-0 text-base text-white/85">{product.subtitle}</p></div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Guest rating", value: `${product.rating.toFixed(1)} / 5`, icon: Star },
              { label: "Duration", value: product.duration, icon: Clock3 },
              { label: "Provider", value: product.provider, icon: BadgeCheck },
              { label: "Demo status", value: "Sample inventory", icon: ShieldCheck },
            ].map(({ label, value, icon: Icon }) => <div className="rounded-xl border border-line bg-white p-3" key={label}><Icon size={16} className="mb-2 text-brand" /><p className="mb-1 mt-0 text-[0.65rem] font-bold uppercase tracking-wide text-muted">{label}</p><p className="m-0 text-xs font-extrabold">{value}</p></div>)}
          </div>

          {(product.category === "flight" || product.category === "train" || product.category === "bus") && <section className="surface mt-5 p-5 sm:p-6">
            <h2 className="mb-5 mt-0 text-xl font-extrabold">Journey details</h2>
            {product.category === "flight" && <div className="mb-5 flex items-center gap-3 rounded-xl bg-[#f5f8fa] p-3"><span className="grid size-10 place-items-center rounded-lg bg-white text-xs font-black text-brand">{product.provider.split(" ").map((word) => word[0]).join("").slice(0, 2)}</span><span><strong className="block text-sm">{product.provider}</strong><span className="text-xs text-muted">Fictional airline · logo placeholder</span></span></div>}
            <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
              <div><p className="mb-1 mt-0 text-2xl font-black">{product.departure}</p><p className="mb-0 text-sm font-bold">{product.from}</p><p className="mb-0 mt-1 text-xs text-muted">{product.location.split(" → ")[0]}</p></div>
              <div className="text-center text-xs text-muted"><span className="mb-2 block">{product.duration}</span><div className="relative h-px w-full min-w-[90px] bg-[#c7d7e1]"><span className="absolute -right-0.5 -top-[4px] size-2 rounded-full bg-teal" /></div><span className="mt-2 block">{product.stops === 0 ? "Nonstop" : `${product.stops} stop`}</span></div>
              <div className="sm:text-right"><p className="mb-1 mt-0 text-2xl font-black">{product.arrival}</p><p className="mb-0 text-sm font-bold">{product.to}</p><p className="mb-0 mt-1 text-xs text-muted">{product.location.split(" → ")[1]}</p></div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">{product.amenities.map((amenity) => <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f2f7f8] px-3 py-1.5 text-xs font-bold text-[#516b79]" key={amenity}><Check size={13} className="text-teal" />{amenity}</span>)}</div>
            {(product.category === "train" || product.category === "bus") && <p className="mb-0 mt-4 text-xs font-bold text-teal">Sample availability: {product.capacity}</p>}
          </section>}

          {product.category === "hotel" && <section className="surface mt-5 p-5 sm:p-6">
            <h2 className="mb-2 mt-0 text-xl font-extrabold">Choose a room</h2>
            <p className="mb-4 text-sm text-muted">{guests + childGuests} guests · {roomCount} room{roomCount === 1 ? "" : "s"} · {nights} sample night{nights === 1 ? "" : "s"}</p>
            <div className="grid gap-3">
              <label className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-4 ${roomType === "classic" ? "border-brand bg-blue-50" : "border-line"}`}>
                <span className="flex gap-3"><input type="radio" name="room-type" value="classic" checked={roomType === "classic"} onChange={() => setRoomType("classic")} /><span><strong className="block text-sm">Classic room</strong><span className="text-xs text-muted">{product.capacity} · breakfast option</span></span></span>
                <strong className="text-sm">{formatMoney(product.price, currency)}<small className="font-normal text-muted"> / night</small></strong>
              </label>
              <label className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-4 ${roomType === "suite" ? "border-brand bg-blue-50" : "border-line"}`}>
                <span className="flex gap-3"><input type="radio" name="room-type" value="suite" checked={roomType === "suite"} onChange={() => setRoomType("suite")} /><span><strong className="block text-sm">View suite</strong><span className="text-xs text-muted">Extra space · sample upgrade</span></span></span>
                <strong className="text-sm">{formatMoney(product.price + 30, currency)}<small className="font-normal text-muted"> / night</small></strong>
              </label>
            </div>
            <p className="mb-0 mt-4 text-xs font-bold text-teal">Free cancellation shown as sample policy</p>
            <div className="mt-5 grid gap-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between"><span className="text-muted">{formatMoney(nightlyRate, currency)} × {nights} night{nights === 1 ? "" : "s"} × {roomCount} room{roomCount === 1 ? "" : "s"}</span><strong>{formatMoney(nightlyRate * nights * roomCount, currency)}</strong></div>
              <div className="flex justify-between"><span className="text-muted">Sample taxes and service</span><strong>{formatMoney(22 * roomCount, currency)}</strong></div>
              <div className="flex justify-between border-t border-line pt-3 font-extrabold"><span>Total demo stay</span><strong>{formatMoney(total, currency)}</strong></div>
            </div>
          </section>}

          {(product.category === "holiday" || product.category === "activity") && <section className="surface mt-5 p-5 sm:p-6"><h2 className="mb-4 mt-0 text-xl font-extrabold">Your sample itinerary</h2><div className="grid gap-3">{product.itinerary.map((item, index) => <div className="flex gap-3" key={item}><span className="grid size-7 shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-extrabold text-brand">{index + 1}</span><p className="m-0 pt-1 text-sm leading-6 text-[#4c6472]">{item}</p></div>)}</div><div className="mt-5 grid gap-5 border-t border-line pt-5 sm:grid-cols-2"><div><h3 className="mb-3 mt-0 text-sm font-extrabold">Included</h3>{product.inclusions.map((item) => <p className="mb-2 mt-0 flex gap-2 text-sm text-[#4c6472]" key={item}><Check size={15} className="shrink-0 text-teal" />{item}</p>)}</div><div><h3 className="mb-3 mt-0 text-sm font-extrabold">Not included</h3>{product.exclusions.map((item) => <p className="mb-2 mt-0 flex gap-2 text-sm text-[#4c6472]" key={item}><span className="text-muted">·</span>{item}</p>)}</div></div></section>}

          {product.category === "bus" && <section className="surface mt-5 p-5 sm:p-6"><h2 className="mb-2 mt-0 text-xl font-extrabold">Choose demo seats</h2><p className="mb-4 text-sm text-muted">Seat layout is illustrative; no real seat is held or reserved.</p><div className="grid max-w-[360px] grid-cols-4 gap-2">{Array.from({ length: 16 }, (_, index) => `A${index + 1}`).map((seat, index) => <button key={seat} type="button" disabled={index === 5 || index === 11} onClick={() => toggleSeat(seat)} className={`rounded-lg border py-2 text-xs font-bold disabled:cursor-not-allowed disabled:bg-[#f1f3f5] disabled:text-muted ${seats.includes(seat) ? "border-brand bg-blue-50 text-brand" : "border-line text-muted hover:border-brand"}`}>{seat}</button>)}</div></section>}

          {product.category === "cab" && <section className="surface mt-5 p-5 sm:p-6"><h2 className="mb-4 mt-0 text-xl font-extrabold">Vehicle details</h2><div className="grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-[#f6f9fa] p-4"><p className="mb-1 mt-0 text-xs font-bold uppercase tracking-wide text-muted">Vehicle</p><p className="m-0 font-extrabold">{product.vehicleType}</p></div><div className="rounded-xl bg-[#f6f9fa] p-4"><p className="mb-1 mt-0 text-xs font-bold uppercase tracking-wide text-muted">Capacity</p><p className="m-0 font-extrabold">{product.capacity}</p></div></div><div className="mt-4 flex flex-wrap gap-2">{product.amenities.map((item) => <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-brand" key={item}>{item}</span>)}</div></section>}

          {product.category === "bus" && <div className="surface mt-5 grid gap-3 p-5 sm:grid-cols-2"><div><p className="mb-1 text-xs font-bold uppercase tracking-wide text-muted">Boarding</p><p className="m-0 text-sm font-extrabold">{product.boarding}</p></div><div><p className="mb-1 text-xs font-bold uppercase tracking-wide text-muted">Dropping</p><p className="m-0 text-sm font-extrabold">{product.dropping}</p></div></div>}

          {product.category === "flight" && <section className="surface mt-5 p-5 sm:p-6"><h2 className="mb-3 mt-0 text-xl font-extrabold">Fare details</h2><div className="flex justify-between border-b border-line py-3 text-sm"><span className="text-muted">Demo fare · {product.baggage}</span><strong>{formatMoney(product.price, currency)}</strong></div><div className="flex justify-between border-b border-line py-3 text-sm"><span className="text-muted">Taxes and fees (sample)</span><strong>{formatMoney(Math.round(product.price * 0.12), currency)}</strong></div><div className="flex justify-between pt-3 text-sm font-extrabold"><span>Total demo fare</span><span>{formatMoney(Math.round(product.price * 1.12), currency)}</span></div><p className="mb-0 mt-3 text-xs text-muted">No airline or external reservation system is connected.</p></section>}

          <section className="surface mt-5 p-5 sm:p-6"><h2 className="mb-4 mt-0 text-xl font-extrabold">Good to know</h2>{product.policies.map((policy) => <p className="mb-2 mt-0 text-sm leading-6 text-[#4c6472]" key={policy}>{policy}</p>)}<p className="mb-0 mt-4 flex items-start gap-2 text-xs leading-5 text-muted"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal" />This page is part of the GlobeWay demonstration. Details and policies are sample content only.</p></section>
          {product.category === "hotel" && <section className="surface mt-5 p-5 sm:p-6"><div className="mb-4 flex items-end justify-between"><div><h2 className="mb-1 mt-0 text-xl font-extrabold">Guest notes</h2><p className="m-0 text-xs text-muted">Fictional sample reviews</p></div><span className="rounded-md bg-[#e6f5f2] px-2 py-1 text-xs font-extrabold text-[#087a6d]"><Star size={12} className="mr-1 inline" fill="currentColor" />{product.rating.toFixed(1)}</span></div><div className="grid gap-3 sm:grid-cols-2">{[["Riley M.", "A lovely base for exploring. The little details made the stay feel easy."], ["Jordan K.", "Warm welcome, thoughtful spaces and a great location for a relaxed trip."]].map(([name, text]) => <figure className="m-0 rounded-xl bg-[#f5f8fa] p-4" key={name}><blockquote className="m-0 text-sm leading-6 text-[#4c6472]">“{text}”</blockquote><figcaption className="mt-3 text-xs font-extrabold">{name} <span className="font-normal text-muted">· Fictional traveller</span></figcaption></figure>)}</div></section>}
        </div>

        <aside className="surface sticky top-[100px] p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between"><span className="rounded-md bg-[#e6f5f2] px-2 py-1 text-xs font-extrabold text-[#087a6d]"><Star size={12} className="mr-1 inline" fill="currentColor" />{product.rating.toFixed(1)}</span><span className="text-xs text-muted">{product.reviewCount} sample reviews</span></div>
          <p className="mb-1 text-xs font-bold uppercase tracking-wide text-muted">Demo price {product.category === "hotel" ? "from" : "per traveller"}</p>
          <p className="mb-1 mt-0 text-3xl font-black">{formatMoney(product.price, currency)}</p>
          <p className="mb-5 text-xs text-muted">{product.category === "hotel" ? "per room, per night · sample price" : product.category === "holiday" ? "per person · sample package" : product.category === "activity" ? "per guest · sample activity" : "sample fare · not bookable"}</p>
          {date && <p className="mb-3 text-xs font-bold text-muted">{product.category === "hotel" ? "Check-in" : "Selected date"} · {formatDate(date)}{product.category === "hotel" && returnDate ? ` – ${formatDate(returnDate)}` : ""}</p>}
          <form onSubmit={checkout}>
            <div className="field mb-4"><label htmlFor="trip-date" className="flex items-center gap-2"><CalendarDays size={14} />{product.category === "hotel" ? "Check-in date" : product.category === "holiday" ? "Preferred start date" : product.category === "activity" ? "Experience date" : "Travel date"}</label><input id="trip-date" type="date" min={new Date().toISOString().slice(0, 10)} value={date} onChange={(event) => { setDate(event.target.value); setDateError(""); }} required /></div>
            {product.category === "hotel" && <div className="field mb-4"><label htmlFor="return-date">Check-out date</label><input id="return-date" type="date" min={date || new Date().toISOString().slice(0, 10)} value={returnDate} onChange={(event) => { setReturnDate(event.target.value); setDateError(""); }} required /></div>}
            {dateError && <p role="alert" className="mb-3 text-xs font-bold text-red-700">{dateError}</p>}
            {product.category === "hotel" && <p className="mb-4 flex items-center gap-2 text-xs text-muted"><UsersRound size={14} />{guests + childGuests} guests · {roomCount} room{roomCount === 1 ? "" : "s"} · {roomType === "suite" ? "View suite" : "Classic room"}</p>}
          {product.category === "bus" && <p className="mb-4 text-xs text-muted">Selected seats: {seats.length ? seats.join(", ") : "Choose seats below (optional)"}</p>}
            <button type="submit" className="btn-primary w-full">Continue with demo <ArrowRight size={17} /></button>
          </form>
          <p className="mb-0 mt-4 text-center text-[0.68rem] leading-5 text-muted">No real purchase. You will be asked for demo traveller details only.</p>
        </aside>
      </div>
      <div className="mt-6 grid gap-3 rounded-2xl bg-[#f5f8fa] p-4 text-xs text-muted sm:grid-cols-3">
        <span className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-teal" />Fictional listing</span><span className="inline-flex items-center gap-2"><BadgeCheck size={15} className="text-brand" />No supplier connected</span><span className="inline-flex items-center gap-2"><CalendarDays size={15} className="text-brand" />Dates are for demo only</span>
      </div>
    </div>
  );
}
