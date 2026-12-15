"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, BadgeCheck, ShieldCheck, UsersRound } from "lucide-react";
import { currencies, formatDate, formatMoney, getStayNights, type Currency, type Product } from "@/lib/catalog";
import { writeBooking } from "@/lib/demo-store";
import { useDemoStorage } from "@/lib/use-demo-storage";

const fieldClass = "w-full rounded-xl border border-[#dbe6ed] bg-white px-3.5 py-3 outline-none focus:border-brand focus:ring-4 focus:ring-blue-100";
const demoPhonePattern = /^[+0-9][0-9 ()-]{6,19}$/;

export function CheckoutForm({ product, date, returnDate, adults, childCount, infants, rooms, roomType, seats }: { product: Product; date: string; returnDate: string; adults: number; childCount: number; infants: number; rooms: number; roomType: string; seats: string[] }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const currencyValue = useDemoStorage("globeway.demo.currency", "USD");
  const currency: Currency = currencyValue in currencies ? currencyValue as Currency : "USD";
  const travellers = Math.max(1, adults + childCount + infants);
  const nights = getStayNights(date, returnDate);
  const rawTotal = product.category === "hotel" ? (product.price + (roomType === "suite" ? 30 : 0)) * nights * rooms + 22 * rooms : product.category === "flight" ? Math.round(product.price * 1.12) * Math.max(1, adults + childCount) : product.category === "holiday" ? product.price * adults + product.price * childCount * 0.7 : product.category === "activity" ? product.price * travellers : product.category === "cab" ? product.price : product.price * Math.max(1, adults + childCount);
  const total = Math.round(rawTotal);
  const serviceAmount = product.category === "hotel" ? 22 * rooms : product.category === "flight" ? total - product.price * Math.max(1, adults + childCount) : 0;
  const baseAmount = total - serviceAmount;
  const passengerLabels = [
    ...Array.from({ length: Math.max(1, adults) }, (_, index) => `Adult ${index + 1}`),
    ...Array.from({ length: childCount }, (_, index) => `Child ${index + 1}`),
    ...Array.from({ length: infants }, (_, index) => `Infant ${index + 1}`),
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const guestName = String(data.get("guestName") ?? "").trim();
    const guestEmail = String(data.get("guestEmail") ?? "").trim();
    const guestPhone = String(data.get("guestPhone") ?? "").trim();
    if (!guestName || !guestEmail || !guestPhone) {
      setMessage("Please complete all required contact details.");
      return;
    }
    if (!demoPhonePattern.test(guestPhone)) {
      setMessage("Enter a demo phone number using 7 to 20 digits, spaces, plus, parentheses or hyphens.");
      return;
    }
    const reference = `GW-D-${Date.now().toString(36).toUpperCase()}`;
    writeBooking({
      reference,
      productId: product.id,
      category: product.category,
      productName: product.name,
      itemOption: product.category === "hotel" ? `${roomType === "suite" ? "View suite" : "Classic room"} · ${rooms} room${rooms === 1 ? "" : "s"}` : undefined,
      rooms: product.category === "hotel" ? rooms : undefined,
      location: product.location,
      date: date || new Date().toISOString().slice(0, 10),
      returnDate: returnDate || undefined,
      total,
      currency,
      guestName,
      guestEmail,
      guestPhone,
      status: "awaiting_payment",
      createdAt: new Date().toISOString(),
    });
    router.push(`/payment?ref=${encodeURIComponent(reference)}`);
  };

  return (
    <div className="page-width py-8 sm:py-12">
      <Link href={`/details?product=${encodeURIComponent(product.id)}&category=${encodeURIComponent(product.category)}`} className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-muted no-underline hover:text-brand"><ArrowLeft size={16} />Back to details</Link>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="mb-5"><p className="eyebrow">Demo booking · Step 1 of 2</p><h1 className="mb-2 mt-2 text-3xl font-black tracking-tight">Guest details</h1><p className="m-0 text-sm text-muted">Enter fictional traveller details to continue. This will not contact a supplier.</p></div>
          <div className="demo-notice mb-5"><strong>Sample booking flow:</strong> No real ticket, room, seat, vehicle, or activity will be reserved.</div>
          <form onSubmit={handleSubmit} className="grid gap-5">
            <section className="surface p-5 sm:p-6">
              <h2 className="mb-4 mt-0 flex items-center gap-2 text-lg font-extrabold"><UsersRound size={19} className="text-brand" />Contact person</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="field sm:col-span-2"><span>Full name</span><input className={fieldClass} name="guestName" autoComplete="name" placeholder="e.g. Alex Morgan" required minLength={2} /></label>
                <label className="field"><span>Email address</span><input className={fieldClass} name="guestEmail" type="email" autoComplete="email" placeholder="alex@example.com" required /></label>
                <label className="field"><span>Phone number</span><input className={fieldClass} name="guestPhone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+1 555 010 2040" required /></label>
              </div>
            </section>
            <section className="surface p-5 sm:p-6">
              <h2 className="mb-1 mt-0 text-lg font-extrabold">Traveller names</h2><p className="mb-4 text-xs text-muted">Sample entries only. Dates of birth and identity documents are not collected.</p>
              <div className="grid gap-3">{passengerLabels.map((label, index) => <label className="field" key={label}><span>{label} name</span><input className={fieldClass} name={`traveller-${index}`} placeholder={`Name for ${label.toLowerCase()}`} required /></label>)}</div>
            </section>
            {product.category === "hotel" && <section className="surface p-5 sm:p-6"><h2 className="mb-3 mt-0 text-lg font-extrabold">Stay preferences</h2><label className="field"><span>Special requests (optional)</span><textarea className={fieldClass} name="requests" rows={3} placeholder="Share a preference for this demo only" /></label></section>}
            {product.category === "bus" && <section className="surface p-5 sm:p-6"><h2 className="mb-2 mt-0 text-lg font-extrabold">Seat selection</h2><p className="m-0 text-sm text-muted">{seats.length ? `Selected demo seats: ${seats.join(", ")}` : "No seat was selected on the details page. Your demo seat choice will be assigned for display."}</p></section>}
            {message && <p role="alert" className="m-0 text-sm font-bold text-red-700">{message}</p>}
            <button type="submit" className="btn-primary w-full sm:w-auto">Continue to demo payment <ArrowRight size={17} /></button>
            <p className="m-0 text-xs text-muted">By continuing, you acknowledge this is a simulated booking experience.</p>
          </form>
        </div>
        <aside className="surface lg:sticky lg:top-28">
          <div className="photo h-40 rounded-t-[20px]" style={{ backgroundImage: `url("${product.image}")` }} />
          <div className="p-5">
            <p className="eyebrow">Sample itinerary</p><h2 className="mb-1 mt-2 text-lg font-extrabold">{product.name}</h2><p className="mb-4 text-sm text-muted">{product.location} · {date ? formatDate(date) : "Flexible demo date"}{returnDate ? ` – ${formatDate(returnDate)}` : ""}{product.category === "hotel" ? ` · ${roomType === "suite" ? "View suite" : "Classic room"}` : ""}</p>
            <div className="flex justify-between border-t border-line py-3 text-sm"><span className="text-muted">Sample subtotal</span><span className="font-bold">{formatMoney(baseAmount, currency)}</span></div>
            <div className="flex justify-between border-t border-line py-3 text-sm"><span className="text-muted">Sample taxes / service</span><span className="font-bold">{formatMoney(serviceAmount, currency)}</span></div>
            <div className="flex justify-between border-t border-line pt-4 text-base font-black"><span>Total demo amount</span><span>{formatMoney(total, currency)}</span></div>
            <div className="mt-4 rounded-xl bg-[#f2f7f8] p-3 text-xs leading-5 text-muted"><ShieldCheck size={14} className="mr-1 inline text-teal" />{travellers} traveller{travellers === 1 ? "" : "s"} · Amount uses fixed demo rates in {currency}. No payment is collected.</div>
            {product.category === "bus" && seats.length > 0 && <p className="mb-0 mt-3 text-xs font-bold text-brand">Seats: {seats.join(", ")}</p>}
          </div>
        </aside>
      </div>
      <div className="mt-7 flex flex-wrap gap-3 text-xs text-muted"><span className="inline-flex items-center gap-1"><BadgeCheck size={14} className="text-brand" />Demo booking reference</span><span>No real reservation or payment</span></div>
    </div>
  );
}
