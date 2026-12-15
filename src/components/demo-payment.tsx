"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, BadgeCheck, CreditCard, ShieldCheck, WalletCards } from "lucide-react";
import { formatMoney } from "@/lib/catalog";
import { BOOKINGS_KEY, writeBooking, type DemoBooking } from "@/lib/demo-store";
import { useDemoStorage } from "@/lib/use-demo-storage";

export function DemoPayment() {
  const router = useRouter();
  const reference = useSearchParams().get("ref") ?? "";
  const bookingValue = useDemoStorage(BOOKINGS_KEY, "[]");
  const bookings = JSON.parse(bookingValue) as DemoBooking[];
  const booking = bookings.find((item) => item.reference === reference) ?? null;
  const [error, setError] = useState("");
  const [method, setMethod] = useState("Demo card");

  const simulate = () => {
    if (!booking) {
      setError("Demo booking is missing from this browser.");
      return;
    }
    const confirmed: DemoBooking = { ...booking, status: "demo_confirmed" };
    writeBooking(confirmed);
    router.push(`/confirmation?ref=${encodeURIComponent(reference)}`);
  };

  if (!booking) return <div className="page-width py-16"><div className="surface mx-auto max-w-xl p-8 text-center"><h1 className="mt-0 text-2xl font-black">Demo booking not found</h1><p className="text-sm text-muted">This browser does not have a saved demo checkout for this reference.</p><Link className="btn-primary mt-3" href="/">Return home</Link></div></div>;
  if (booking.status !== "awaiting_payment") return <div className="page-width py-16"><div className="surface mx-auto max-w-xl p-8 text-center"><h1 className="mt-0 text-2xl font-black">This demo booking has already moved forward</h1><Link className="btn-primary mt-4" href={`/confirmation?ref=${encodeURIComponent(reference)}`}>View demo confirmation</Link></div></div>;

  return (
    <div className="page-width py-10 sm:py-16">
      <Link href={`/checkout?product=${encodeURIComponent(booking.productId)}&category=${encodeURIComponent(booking.category)}&date=${encodeURIComponent(booking.date)}`} className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-muted no-underline hover:text-brand"><ArrowLeft size={16} />Back to guest details</Link>
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 text-center"><p className="eyebrow">Demo booking · Step 2 of 2</p><h1 className="mb-2 mt-2 text-3xl font-black">Simulated payment</h1><p className="m-0 text-sm text-muted">Choose a sample payment option. No card data is accepted and nothing is charged.</p></div>
        <div className="demo-notice mb-5 text-center"><strong>SIMULATION ONLY</strong> · This button only updates the local demo booking status.</div>
        <div className="grid gap-5 md:grid-cols-[1fr_300px]">
          <section className="surface p-5 sm:p-6">
            <h2 className="mb-4 mt-0 text-lg font-extrabold">Select a demo method</h2>
            <div className="grid gap-3">
              {[["Demo card", CreditCard, "Sample card •••• 4242"], ["Demo wallet", WalletCards, "GlobeWay sample balance"]].map(([value, Icon, description]) => {
                const MethodIcon = Icon as typeof CreditCard;
                return <label key={value as string} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${method === value ? "border-brand bg-blue-50" : "border-line"}`}><input type="radio" name="payment-method" checked={method === value} onChange={() => setMethod(value as string)} /><span className="grid size-10 place-items-center rounded-lg bg-white text-brand"><MethodIcon size={19} /></span><span><strong className="block text-sm">{value as string}</strong><span className="text-xs text-muted">{description as string}</span></span></label>;
              })}
            </div>
            <p className="mb-0 mt-5 flex items-start gap-2 rounded-xl bg-[#f5f8fa] p-3 text-xs leading-5 text-muted"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal" />Do not enter real payment or identity information. The demo method is a visual placeholder and does not connect to a processor.</p>
          </section>
          <aside className="surface h-fit p-5">
            <p className="eyebrow">Demo booking summary</p><h2 className="mb-1 mt-2 text-base font-extrabold">{booking.productName}</h2><p className="mb-4 text-sm text-muted">{booking.location}<br />{booking.date}</p>
            <div className="flex justify-between border-t border-line py-4 text-sm"><span>Total (sample)</span><strong>{formatMoney(booking.total, booking.currency)}</strong></div>
            <p className="mb-4 mt-0 text-xs text-muted">Reference: {booking.reference}</p>
            {error && <p role="alert" className="mb-3 text-xs font-bold text-red-700">{error}</p>}
            <button className="btn-primary w-full" type="button" onClick={simulate}>Simulate Payment</button>
            <p className="mb-0 mt-3 text-center text-[0.68rem] text-muted">No real payment is made.</p>
          </aside>
        </div>
        <p className="mt-5 text-center text-xs text-muted"><BadgeCheck size={14} className="mr-1 inline text-brand" />No real reservation · Local demo data only</p>
      </div>
      {error && <span className="sr-only">{error}</span>}
    </div>
  );
}
