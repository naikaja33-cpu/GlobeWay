"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, BadgeCheck, CalendarDays, MapPin, ShieldCheck } from "lucide-react";
import { formatDate, formatMoney } from "@/lib/catalog";
import { BOOKINGS_KEY, type DemoBooking } from "@/lib/demo-store";
import { useDemoStorage } from "@/lib/use-demo-storage";

export function DemoConfirmation() {
  const reference = useSearchParams().get("ref") ?? "";
  const bookingValue = useDemoStorage(BOOKINGS_KEY, "[]");
  const bookings = JSON.parse(bookingValue) as DemoBooking[];
  const booking = bookings.find((item) => item.reference === reference) ?? null;

  if (!booking) return <div className="page-width py-16"><div className="surface mx-auto max-w-xl p-8 text-center"><h1 className="mt-0 text-2xl font-black">Demo booking not found</h1><p className="text-sm text-muted">This local reference is unavailable in this browser.</p><Link className="btn-primary mt-3" href="/">Return home</Link></div></div>;
  const confirmed = booking.status === "demo_confirmed";
  return (
    <div className="page-width py-10 sm:py-16">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_20px_60px_rgba(22,57,77,.1)]">
        <div className="bg-[linear-gradient(120deg,#14599b,#16a396)] px-6 py-10 text-center text-white">
          <span className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-white/15">{confirmed ? <BadgeCheck size={30} /> : <CalendarDays size={28} />}</span>
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[.15em] text-white/75">Demo booking status</p>
          <h1 className="mb-2 mt-0 text-3xl font-black">{confirmed ? "Your demo journey is ready" : "Payment not simulated yet"}</h1>
          <p className="m-0 text-sm text-white/80">{confirmed ? "This is a local prototype confirmation, not a real-world reservation." : "This sample booking is still awaiting the demo payment step."}</p>
        </div>
        <div className="p-6 sm:p-8">
          <div className="demo-notice mb-5 text-center"><strong>DEMO BOOKING</strong> · No ticket, room, seat or vehicle has been reserved.</div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><p className="mb-1 text-[0.68rem] font-bold uppercase tracking-wide text-muted">Demo reference</p><p className="m-0 font-extrabold">{booking.reference}</p></div>
            <div><p className="mb-1 text-[0.68rem] font-bold uppercase tracking-wide text-muted">Status</p><p className="m-0 font-extrabold text-teal">{confirmed ? "Demo confirmed" : "Awaiting simulation"}</p></div>
            <div><p className="mb-1 text-[0.68rem] font-bold uppercase tracking-wide text-muted">Product</p><p className="m-0 font-extrabold">{booking.productName}</p></div>
            <div><p className="mb-1 text-[0.68rem] font-bold uppercase tracking-wide text-muted">Travel date</p><p className="m-0 font-extrabold">{formatDate(booking.date)}{booking.returnDate ? ` – ${formatDate(booking.returnDate)}` : ""}</p></div>
            <div><p className="mb-1 text-[0.68rem] font-bold uppercase tracking-wide text-muted">Traveller</p><p className="m-0 font-extrabold">{booking.guestName}</p></div>
            <div><p className="mb-1 text-[0.68rem] font-bold uppercase tracking-wide text-muted">Demo total</p><p className="m-0 font-extrabold">{formatMoney(booking.total, booking.currency)}</p></div>
          </div>
          <div className="mt-5 flex items-start gap-2 rounded-xl bg-[#f5f8fa] p-4 text-xs leading-5 text-muted"><MapPin size={15} className="mt-0.5 shrink-0 text-brand" />{booking.location}</div>
          <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-muted"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal" />Stored only in this browser&apos;s local storage. Clearing browser data removes this demo entry. It cannot be used to travel.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row"><Link className="btn-primary" href="/account?mode=bookings">View demo bookings <ArrowRight size={16} /></Link><Link className="btn-secondary" href="/">Explore more</Link></div>
        </div>
      </div>
    </div>
  );
}
