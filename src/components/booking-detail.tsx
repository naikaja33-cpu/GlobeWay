"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, MapPin, ShieldCheck } from "lucide-react";
import { categoryLabels, formatDate, formatMoney, getProduct } from "@/lib/catalog";
import { BOOKINGS_KEY, type DemoBooking } from "@/lib/demo-store";
import { useDemoStorage } from "@/lib/use-demo-storage";

export function BookingDetail() {
  const reference = useSearchParams().get("ref") ?? "";
  const bookingValue = useDemoStorage(BOOKINGS_KEY, "[]");
  const bookings = JSON.parse(bookingValue) as DemoBooking[];
  const booking = bookings.find((item) => item.reference === reference) ?? null;
  if (!booking) return <div className="page-width py-12"><div className="surface mx-auto max-w-xl p-8 text-center"><h1 className="mt-0 text-2xl font-black">Local demo booking not found</h1><Link className="btn-primary mt-3" href="/account?mode=bookings">Back to bookings</Link></div></div>;
  const product = getProduct(booking.productId);
  return <div className="page-width py-10"><Link href="/account?mode=bookings" className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-muted no-underline"><ArrowLeft size={16} />All demo bookings</Link><div className="surface mx-auto max-w-2xl overflow-hidden"><div className="photo h-52" style={{ backgroundImage: product ? `url("${product.image}")` : undefined }} /><div className="p-6"><p className="eyebrow">DEMO BOOKING</p><h1 className="mb-2 mt-2 text-2xl font-black">{booking.productName}</h1><p className="mb-5 text-sm text-muted">{categoryLabels[booking.category]} · Reference {booking.reference}</p><div className="grid gap-4 sm:grid-cols-2"><div><p className="mb-1 text-xs text-muted">Traveller</p><p className="m-0 font-bold">{booking.guestName}</p></div><div><p className="mb-1 text-xs text-muted">Email</p><p className="m-0 font-bold">{booking.guestEmail}</p></div><div><p className="mb-1 text-xs text-muted">Date</p><p className="m-0 font-bold">{formatDate(booking.date)}{booking.returnDate ? ` – ${formatDate(booking.returnDate)}` : ""}</p></div><div><p className="mb-1 text-xs text-muted">Demo amount</p><p className="m-0 font-bold">{formatMoney(booking.total, booking.currency)}</p></div></div>{booking.itemOption && <p className="mt-4 text-sm font-bold">{booking.itemOption}</p>}<p className="mt-5 flex items-center gap-2 rounded-xl bg-[#f5f8fa] p-3 text-sm"><MapPin size={15} className="text-brand" />{booking.location}</p><p className="flex items-start gap-2 text-xs leading-5 text-muted"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-teal" />Status: {booking.status}. This is local demo data, not a supplier-confirmed reservation.</p><Link className="btn-primary mt-2" href={`/confirmation?ref=${encodeURIComponent(booking.reference)}`}>View demo confirmation</Link></div></div></div>;
}
