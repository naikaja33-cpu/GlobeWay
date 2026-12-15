"use client";

import Link from "next/link";
import { useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, BadgePercent, Building2, CalendarDays, CircleDollarSign, LayoutDashboard, Plane, Settings, ShieldCheck, Ticket, UsersRound } from "lucide-react";
import { categories, destinations, formatMoney, products } from "@/lib/catalog";
import { BOOKINGS_KEY, writeBooking, type DemoBooking } from "@/lib/demo-store";
import { useDemoStorage } from "@/lib/use-demo-storage";

const sections = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "bookings", label: "Bookings", icon: Ticket },
  { id: "customers", label: "Customers", icon: UsersRound },
  { id: "inventory", label: "Travel inventory", icon: Building2 },
  { id: "promotions", label: "Promotions", icon: BadgePercent },
  { id: "settings", label: "Settings", icon: Settings },
];

const customers = [
  { name: "Avery Bennett", email: "avery.b@example.test", bookings: 4, joined: "2026-10-12" },
  { name: "Samira Patel", email: "samira.p@example.test", bookings: 2, joined: "2026-11-03" },
  { name: "Leo Fischer", email: "leo.f@example.test", bookings: 3, joined: "2026-11-21" },
  { name: "Nina Okafor", email: "nina.o@example.test", bookings: 1, joined: "2026-12-01" },
];

const promotions = [
  { code: "WANDER15", description: "15% off selected sample stays", status: "Active demo", uses: 142 },
  { code: "FIRSTTRIP", description: "$25 sample credit on first journey", status: "Active demo", uses: 87 },
  { code: "SLOWTRAVEL", description: "10% off featured sample packages", status: "Scheduled demo", uses: 0 },
];

export function AdminDashboard({ section }: { section: string }) {
  const activeSection = section === "admin" ? "overview" : section;
  const [notice, setNotice] = useState("");
  const bookingValue = useDemoStorage(BOOKINGS_KEY, "[]");
  const bookings = JSON.parse(bookingValue) as DemoBooking[];

  const changeStatus = (booking: DemoBooking, status: DemoBooking["status"]) => {
    const updated = { ...booking, status };
    writeBooking(updated);
    setNotice("Demo booking status updated locally in this browser.");
  };

  const renderBody = () => {
    if (activeSection === "bookings") return <section className="surface overflow-hidden"><div className="border-b border-line p-5"><h2 className="m-0 text-lg font-extrabold">Booking status management</h2><p className="mb-0 mt-1 text-xs text-muted">Local demo bookings only · status changes do not contact suppliers.</p></div>{bookings.length ? <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead className="bg-[#f6f9fa] text-xs uppercase text-muted"><tr><th className="px-5 py-3">Reference / traveller</th><th className="px-4 py-3">Product</th><th className="px-4 py-3">Demo total</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Update status</th></tr></thead><tbody>{bookings.map((booking) => <tr key={booking.reference} className="border-t border-line"><td className="px-5 py-4"><strong>{booking.reference}</strong><p className="mb-0 mt-1 text-xs text-muted">{booking.guestName}</p></td><td className="px-4 py-4">{booking.productName}</td><td className="px-4 py-4">{formatMoney(booking.total, booking.currency)}</td><td className="px-4 py-4"><span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-bold text-brand">{booking.status.replace("_", " ")}</span></td><td className="px-4 py-4"><select aria-label={`Set status for ${booking.reference}`} value={booking.status} onChange={(event) => changeStatus(booking, event.target.value as DemoBooking["status"])} className="rounded-lg border border-line px-2 py-2 text-xs"><option value="awaiting_payment">Awaiting demo payment</option><option value="demo_confirmed">Demo confirmed</option><option value="cancel_request">Demo cancel requested</option></select></td></tr>)}</tbody></table></div> : <div className="p-8 text-center text-sm text-muted">No demo bookings have been created in this browser.</div>}</section>;

    if (activeSection === "customers") return <section className="surface overflow-hidden"><div className="border-b border-line p-5"><h2 className="m-0 text-lg font-extrabold">Sample customers</h2><p className="mb-0 mt-1 text-xs text-muted">Entirely fictional administrator preview data.</p></div><div className="overflow-x-auto"><table className="w-full min-w-[580px] text-left text-sm"><thead className="bg-[#f6f9fa] text-xs uppercase text-muted"><tr><th className="px-5 py-3">Customer</th><th className="px-4 py-3">Sample bookings</th><th className="px-4 py-3">Joined</th></tr></thead><tbody>{customers.map((customer) => <tr className="border-t border-line" key={customer.email}><td className="px-5 py-4"><strong>{customer.name}</strong><p className="mb-0 mt-1 text-xs text-muted">{customer.email}</p></td><td className="px-4 py-4">{customer.bookings}</td><td className="px-4 py-4">{customer.joined}</td></tr>)}</tbody></table></div></section>;

    if (activeSection === "inventory") return <section className="grid gap-5"><div className="surface p-5"><h2 className="mb-1 mt-0 text-lg font-extrabold">Sample inventory</h2><p className="mb-4 text-xs text-muted">Fictional products for the interface demo. No live suppliers or stock.</p><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category) => <div className="rounded-xl border border-line p-4" key={category.id}><p className="mb-1 mt-0 text-xs font-bold text-muted">{category.label}</p><p className="m-0 text-2xl font-black">{products.filter((product) => product.category === category.id).length}</p><p className="mb-0 mt-1 text-xs text-muted">sample listings</p></div>)}</div></div><div className="surface p-5"><h2 className="mb-4 mt-0 text-lg font-extrabold">Destination catalogue</h2><div className="flex flex-wrap gap-2">{destinations.map((destination) => <span className="rounded-full bg-[#f3f7f8] px-3 py-2 text-xs font-bold text-[#516977]" key={destination.name}>{destination.name}, {destination.country}</span>)}</div></div></section>;

    if (activeSection === "promotions") return <section className="surface overflow-hidden"><div className="border-b border-line p-5"><h2 className="m-0 text-lg font-extrabold">Promotions & coupons</h2><p className="mb-0 mt-1 text-xs text-muted">Sample coupon data; codes do not apply to a real purchase.</p></div><div className="grid gap-3 p-5">{promotions.map((promotion) => <article className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-4" key={promotion.code}><div><p className="mb-1 mt-0 font-extrabold">{promotion.code} <span className="ml-2 rounded-full bg-[#e6f5f2] px-2 py-1 text-[0.65rem] text-[#087a6d]">{promotion.status}</span></p><p className="m-0 text-sm text-muted">{promotion.description}</p></div><span className="text-xs font-bold text-muted">{promotion.uses} sample uses</span></article>)}</div></section>;

    if (activeSection === "settings") return <section className="surface p-5 sm:p-7"><h2 className="mb-2 mt-0 text-lg font-extrabold">Prototype settings</h2><p className="mb-5 text-sm text-muted">This interface is a local-only preview and does not have operational settings.</p><div className="grid gap-3 sm:grid-cols-2">{[["Environment", "Local demo"], ["Booking mode", "Simulated only"], ["Data storage", "Browser localStorage"], ["Supplier integrations", "Not connected"], ["Payment integrations", "Not connected"], ["Currencies", "INR · USD · EUR · GBP · AED · SGD"]].map(([label, value]) => <div className="rounded-xl bg-[#f5f8fa] p-4" key={label}><p className="mb-1 text-xs font-bold uppercase tracking-wide text-muted">{label}</p><p className="m-0 text-sm font-extrabold">{value}</p></div>)}</div></section>;

    return <div className="grid gap-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Demo gross value", value: formatMoney(bookings.reduce((sum, booking) => sum + booking.total, 0), "USD"), change: "Local bookings only", icon: CircleDollarSign, up: true },
          { label: "Demo bookings", value: String(bookings.length), change: "Saved in this browser", icon: Ticket, up: true },
          { label: "Sample customers", value: String(customers.length), change: "Fictional preview records", icon: UsersRound, up: false },
          { label: "Sample inventory", value: String(products.length), change: "Across 7 travel categories", icon: Activity, up: true },
        ].map(({ label, value, change, icon: Icon, up }) => <article className="surface p-4" key={label}><div className="flex items-start justify-between"><span className="text-xs font-bold text-muted">{label}</span><Icon size={18} className="text-brand" /></div><p className="mb-1 mt-3 text-2xl font-black">{value}</p><p className={`m-0 flex items-center gap-1 text-[0.68rem] ${up ? "text-teal" : "text-muted"}`}>{up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{change}</p></article>)}
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.4fr_.8fr]">
        <section className="surface p-5"><div className="mb-4 flex items-center justify-between"><div><h2 className="mb-1 mt-0 text-lg font-extrabold">Sample booking activity</h2><p className="m-0 text-xs text-muted">Illustrative monthly values · not revenue</p></div><CalendarDays size={18} className="text-muted" /></div><div className="flex h-[210px] items-end gap-3 border-b border-line pb-2">{[38, 55, 42, 69, 58, 83, 64, 91, 73, 100, 79, 88].map((height, index) => <div className="flex h-full flex-1 flex-col items-center justify-end gap-2" key={index}><div className="w-full max-w-[32px] rounded-t-md bg-gradient-to-t from-[#1769e0] to-[#35beb0]" style={{ height: `${height}%` }} title={`Illustrative ${height} units`} /><span className="text-[0.6rem] text-muted">{["J","F","M","A","M","J","J","A","S","O","N","D"][index]}</span></div>)}</div><p className="mb-0 mt-3 text-[0.68rem] text-muted">All chart values are fictional placeholders for layout only.</p></section>
        <section className="surface p-5"><div className="mb-4 flex items-center justify-between"><div><h2 className="mb-1 mt-0 text-lg font-extrabold">Product mix</h2><p className="m-0 text-xs text-muted">Static sample catalogue</p></div><Plane size={18} className="text-brand" /></div>{categories.map((category) => { const count = products.filter((product) => product.category === category.id).length; return <div className="mb-3 last:mb-0" key={category.id}><div className="mb-1 flex justify-between text-xs"><span className="font-bold">{category.label}</span><span className="text-muted">{count} listings</span></div><div className="h-2 overflow-hidden rounded-full bg-[#edf2f4]"><div className="h-full rounded-full bg-brand" style={{ width: `${(count / 4) * 100}%` }} /></div></div>; })}</section>
      </div>
      <section className="surface p-5"><div className="mb-4 flex items-center justify-between"><div><h2 className="mb-1 mt-0 text-lg font-extrabold">Recent demo bookings</h2><p className="m-0 text-xs text-muted">Saved locally during this browser session</p></div><Link href="/admin?section=bookings" className="text-xs font-extrabold text-brand no-underline">Manage</Link></div>{bookings.length ? bookings.slice(0, 5).map((booking) => <div className="flex flex-wrap justify-between gap-2 border-t border-line py-3 text-sm" key={booking.reference}><span className="font-bold">{booking.productName}<small className="ml-2 text-muted">{booking.reference}</small></span><span className="text-muted">{booking.status.replace("_", " ")} · {formatMoney(booking.total, booking.currency)}</span></div>) : <p className="text-sm text-muted">Complete any demo journey to see a local entry here.</p>}</section>
      <p className="mb-0 flex items-center gap-2 text-xs text-muted"><ShieldCheck size={14} className="text-teal" />Admin dashboard data is fictional. Booking changes apply to local demo entries only.</p>
    </div>;
  };

  const allowed = sections.some((item) => item.id === activeSection);
  if (!allowed) return <div className="surface p-8 text-center"><h2 className="mt-0 font-extrabold">Admin section not found</h2><Link href="/admin" className="text-brand">Return to dashboard</Link></div>;

  return <div className="min-h-[65vh] bg-[#f5f8fa] py-7 sm:py-10">
    <div className="page-width">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="eyebrow">GlobeWay operations · demo</p><h1 className="mb-0 mt-2 text-3xl font-black">Admin dashboard</h1></div><span className="rounded-full border border-[#f1dfaa] bg-[#fff9e8] px-3 py-2 text-xs font-extrabold text-[#725619]">SAMPLE DATA ONLY</span></div>
      {notice && <p role="status" className="mb-4 rounded-lg bg-[#edf8f5] p-3 text-sm font-bold text-[#087a6d]">{notice}</p>}
      <div className="grid items-start gap-5 lg:grid-cols-[220px_1fr]">
        <aside className="surface p-3"><div className="mb-3 flex items-center gap-2 rounded-xl bg-[#10283a] p-3 text-white"><span className="grid size-9 place-items-center rounded-lg bg-[#1769e0]"><ShieldCheck size={17} /></span><span><strong className="block text-sm">GlobeWay</strong><small className="text-[0.65rem] text-white/65">Admin demo</small></span></div><nav className="grid gap-1" aria-label="Admin navigation">{sections.map(({ id, label, icon: Icon }) => <Link key={id} href={id === "overview" ? "/admin" : `/admin?section=${id}`} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold no-underline ${activeSection === id ? "bg-blue-50 text-brand" : "text-[#516977] hover:bg-[#f5f8fa]"}`}><Icon size={16} />{label}</Link>)}</nav></aside>
        <section className="min-w-0">{renderBody()}</section>
      </div>
    </div>
  </div>;
}
