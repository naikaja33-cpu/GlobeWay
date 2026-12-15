"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import { ArrowRight, Bookmark, CalendarDays, CircleUserRound, LayoutDashboard, LogOut, MapPin, ShieldCheck, Ticket, UserRound } from "lucide-react";
import { categories, categoryLabels, formatDate, formatMoney, getProduct } from "@/lib/catalog";
import { BOOKINGS_KEY, USER_KEY, WISHLIST_KEY, writeBooking, type DemoBooking, type DemoUser } from "@/lib/demo-store";
import { useDemoStorage, writeDemoStorage } from "@/lib/use-demo-storage";

const fieldClass = "w-full rounded-xl border border-[#dbe6ed] bg-white px-3.5 py-3 outline-none focus:border-brand focus:ring-4 focus:ring-blue-100";

const accountLinks = [
  { mode: "dashboard", label: "Overview", icon: LayoutDashboard },
  { mode: "bookings", label: "My demo bookings", icon: Ticket },
  { mode: "profile", label: "Profile", icon: UserRound },
  { mode: "travellers", label: "Travellers", icon: CircleUserRound },
  { mode: "wishlist", label: "Wishlist", icon: Bookmark },
];

export function MockAccount({ initialMode }: { initialMode: string }) {
  const router = useRouter();
  const mode = initialMode;
  const [message, setMessage] = useState("");
  const userValue = useDemoStorage(USER_KEY, "");
  const bookingValue = useDemoStorage(BOOKINGS_KEY, "[]");
  const wishlistValue = useDemoStorage(WISHLIST_KEY, "[]");
  const user = userValue ? JSON.parse(userValue) as DemoUser : null;
  const bookings = JSON.parse(bookingValue) as DemoBooking[];
  const wishlistIds = JSON.parse(wishlistValue) as string[];

  const wishlist = useMemo(() => wishlistIds.map(getProduct).filter((product) => product !== undefined), [wishlistIds]);

  const handleAuth = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const name = String(data.get("name") ?? "").trim() || email.split("@")[0] || "GlobeWay traveller";
    const password = String(data.get("password") ?? "");
    if (mode === "register" && password.length < 8) {
      setMessage("For this demo, enter at least 8 characters. Your password is not saved.");
      return;
    }
    const nextUser = { name, email, phone: String(data.get("phone") ?? "") };
    writeDemoStorage(USER_KEY, JSON.stringify(nextUser));
    setMessage("Demo account is ready in this browser. No real authentication occurred.");
    router.push("/account?mode=dashboard");
  };

  const logout = () => {
    writeDemoStorage(USER_KEY, "");
    window.localStorage.removeItem(USER_KEY);
    router.push("/account?mode=login");
  };

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nextUser = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      travellers: user?.travellers ?? [],
    };
    writeDemoStorage(USER_KEY, JSON.stringify(nextUser));
    setMessage("Profile saved to browser storage for this demo.");
  };

  const requestCancel = (booking: DemoBooking) => {
    const updated = { ...booking, status: "cancel_request" as const };
    writeBooking(updated);
    setMessage("Demo cancellation request recorded locally. No supplier was contacted.");
  };

  const addTraveller = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("travellerName") ?? "").trim();
    if (!name) return;
    const nextUser: DemoUser = { ...(user ?? { name: "Guest traveller", email: "", phone: "" }), travellers: [...(user?.travellers ?? []), name] };
    writeDemoStorage(USER_KEY, JSON.stringify(nextUser));
    event.currentTarget.reset();
    setMessage("Sample traveller saved to this browser.");
  };

  const removeTraveller = (name: string) => {
    const nextUser: DemoUser = { ...(user ?? { name: "Guest traveller", email: "", phone: "" }), travellers: (user?.travellers ?? []).filter((item) => item !== name) };
    writeDemoStorage(USER_KEY, JSON.stringify(nextUser));
    setMessage("Sample traveller removed from this browser.");
  };

  if (["login", "register", "forgot-password"].includes(mode)) {
    return (
      <div className="page-width grid min-h-[65vh] items-center gap-8 py-10 lg:grid-cols-2">
        <div className="hidden rounded-[28px] bg-[linear-gradient(145deg,#103650,#1769e0_58%,#18a79b)] p-10 text-white lg:block">
          <span className="grid size-12 place-items-center rounded-2xl bg-white/15"><Ticket size={24} /></span>
          <p className="mb-2 mt-8 text-xs font-extrabold uppercase tracking-[.15em] text-[#c5fff3]">Your travel, your way</p>
          <h1 className="mb-4 mt-0 text-4xl font-black leading-tight">A little space for all your journeys.</h1>
          <p className="max-w-sm text-sm leading-6 text-white/75">A demo account keeps sample bookings and profile details in this browser only.</p>
          <div className="mt-8 rounded-xl border border-white/20 bg-white/10 p-4 text-xs leading-5 text-white/80">No live authentication, account service, or password reset is connected.</div>
        </div>
        <div className="surface mx-auto w-full max-w-[470px] p-6 sm:p-8">
          <div className="mb-6"><p className="eyebrow">{mode === "register" ? "Join GlobeWay" : mode === "forgot-password" ? "Account help" : "Welcome back"}</p><h2 className="mb-2 mt-2 text-2xl font-black">{mode === "register" ? "Create your demo account" : mode === "forgot-password" ? "Forgot your password?" : "Sign in to your demo account"}</h2><p className="m-0 text-sm text-muted">{mode === "forgot-password" ? "Password reset is a visual placeholder; no email is sent." : "Use fictional details. This is simulated authentication only."}</p></div>
          {mode === "forgot-password" ? <form onSubmit={(event) => { event.preventDefault(); setMessage("Password reset is simulated. No email was sent."); }} className="grid gap-4">
            <label className="field"><span>Email address</span><input className={fieldClass} type="email" placeholder="you@example.com" required /></label><button className="btn-primary w-full" type="submit">Show demo message <ArrowRight size={16} /></button>
          </form> : <form onSubmit={handleAuth} className="grid gap-4">
            {mode === "register" && <label className="field"><span>Your name</span><input className={fieldClass} name="name" autoComplete="name" required minLength={2} placeholder="Alex Morgan" /></label>}
            <label className="field"><span>Email address</span><input className={fieldClass} type="email" name="email" autoComplete="email" required placeholder="you@example.com" /></label>
            {mode === "register" && <label className="field"><span>Phone (optional)</span><input className={fieldClass} name="phone" type="tel" autoComplete="tel" placeholder="+1 555 010 2040" /></label>}
            <label className="field"><span>Password (not stored)</span><input className={fieldClass} name="password" type="password" autoComplete={mode === "register" ? "new-password" : "current-password"} required minLength={mode === "register" ? 8 : 1} placeholder="Enter any demo value" /></label>
            <button className="btn-primary w-full" type="submit">{mode === "register" ? "Create demo account" : "Continue with demo"} <ArrowRight size={16} /></button>
          </form>}
          {message && <p role="status" className="mt-4 rounded-lg bg-[#edf8f5] p-3 text-xs font-bold text-[#087a6d]">{message}</p>}
          <div className="mt-5 grid gap-2 text-center text-sm font-bold">
            {mode !== "register" && mode !== "forgot-password" && <Link href="/account?mode=register" className="text-brand no-underline">New here? Create a demo account</Link>}
            {mode === "register" && <Link href="/account?mode=login" className="text-brand no-underline">Already have a demo profile? Sign in</Link>}
            {mode === "login" && <Link href="/account?mode=forgot-password" className="text-muted no-underline">Forgot password?</Link>}
            {mode === "forgot-password" && <Link href="/account?mode=login" className="text-brand no-underline">Back to sign in</Link>}
          </div>
          <p className="mb-0 mt-6 flex items-start gap-2 border-t border-line pt-4 text-[0.7rem] leading-5 text-muted"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-teal" />Demo only. Do not enter real passwords or sensitive personal information.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-width py-8 sm:py-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow">Your GlobeWay</p><h1 className="mb-1 mt-2 text-3xl font-black">{mode === "bookings" ? "My demo bookings" : mode === "wishlist" ? "Saved journeys" : mode === "profile" ? "Profile details" : mode === "travellers" ? "Traveller profiles" : "Your travel dashboard"}</h1><p className="m-0 text-sm text-muted">Everything here is simulated and saved locally in this browser.</p></div>
        {user ? <button className="btn-secondary !text-sm" onClick={logout} type="button"><LogOut size={15} />Sign out</button> : <Link className="btn-primary !text-sm" href="/account?mode=login"><UserRound size={15} />Sign in (demo)</Link>}
      </div>
      <div className="demo-notice mb-6">DEMO ACCOUNT · No real login, bookings, traveller records or cancellation requests are created.</div>
      <div className="grid items-start gap-5 lg:grid-cols-[235px_1fr]">
        <aside className="surface p-3">
          <div className="mb-3 rounded-xl bg-[#f4f8fa] p-4"><div className="grid size-10 place-items-center rounded-full bg-blue-100 text-brand"><UserRound size={19} /></div><p className="mb-0 mt-3 font-extrabold">{user?.name ?? "Guest traveller"}</p><p className="mb-0 mt-1 truncate text-xs text-muted">{user?.email ?? "Not signed in"}</p></div>
          <nav className="grid gap-1" aria-label="Account navigation">{accountLinks.map(({ mode: linkMode, label, icon: Icon }) => <Link className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold no-underline ${mode === linkMode ? "bg-blue-50 text-brand" : "text-[#516977] hover:bg-[#f5f8fa]"}`} href={`/account?mode=${linkMode}`} key={linkMode}><Icon size={16} />{label}</Link>)}</nav>
          <Link className="mt-3 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-muted no-underline hover:bg-[#f5f8fa]" href="/"><ArrowRight size={16} />Back to explore</Link>
        </aside>
        <section className="min-w-0">
          {message && <p role="status" className="mb-4 rounded-lg bg-[#edf8f5] p-3 text-sm font-bold text-[#087a6d]">{message}</p>}
          {mode === "profile" ? <div className="surface p-5 sm:p-7"><h2 className="mb-1 mt-0 text-xl font-extrabold">Edit sample profile</h2><p className="mb-5 text-sm text-muted">Saved to local browser storage only.</p><form className="grid gap-4 sm:grid-cols-2" onSubmit={saveProfile}><label className="field"><span>Name</span><input className={fieldClass} name="name" defaultValue={user?.name ?? ""} required minLength={2} /></label><label className="field"><span>Email</span><input className={fieldClass} name="email" type="email" defaultValue={user?.email ?? ""} required /></label><label className="field"><span>Phone</span><input className={fieldClass} name="phone" type="tel" defaultValue={user?.phone ?? ""} /></label><div className="sm:col-span-2"><button className="btn-primary" type="submit">Save demo profile</button></div></form></div> :
          mode === "travellers" ? <div className="surface p-5 sm:p-6"><h2 className="mb-1 mt-0 text-xl font-extrabold">Traveller list</h2><p className="mb-5 text-sm text-muted">Fictional names saved to your browser profile only. No documents or sensitive details are collected.</p><form className="mb-5 flex flex-col gap-2 sm:flex-row" onSubmit={addTraveller}><label className="field flex-1"><span className="sr-only">Traveller name</span><input className={fieldClass} name="travellerName" placeholder="Add a traveller name" minLength={2} required /></label><button className="btn-primary shrink-0" type="submit">Add traveller</button></form><div className="grid gap-2">{(user?.travellers ?? []).map((name, index) => <div className="flex items-center justify-between gap-3 rounded-xl border border-line p-3" key={`${name}-${index}`}><span className="flex items-center gap-2 text-sm font-bold"><CircleUserRound size={17} className="text-brand" />{name}</span><button className="text-xs font-bold text-red-700" type="button" onClick={() => removeTraveller(name)}>Remove</button></div>)}</div>{(user?.travellers ?? []).length === 0 && <p className="m-0 rounded-xl bg-[#f4f8fa] p-4 text-sm text-muted">No saved demo travellers yet.</p>}<div className="mt-5 rounded-xl bg-[#f4f8fa] p-4 text-sm"><strong>Primary contact</strong><p className="mb-0 mt-1 text-muted">{user?.name ?? "Guest traveller"} · {user?.email ?? "No demo account required"}</p></div></div> :
          mode === "wishlist" ? <div><h2 className="mb-4 mt-0 text-xl font-extrabold">{wishlist.length} saved sample option{wishlist.length === 1 ? "" : "s"}</h2>{wishlist.length ? <div className="grid gap-4">{wishlist.map((product) => <div key={product.id} className="surface flex flex-wrap items-center justify-between gap-3 p-4"><div><p className="mb-1 mt-0 font-extrabold">{product.name}</p><p className="m-0 text-sm text-muted">{product.location}</p></div><Link href={`/details?product=${encodeURIComponent(product.id)}&category=${encodeURIComponent(product.category)}`} className="btn-secondary !text-xs">View <ArrowRight size={14} /></Link></div>)}</div> : <div className="surface p-8 text-center"><Bookmark className="mx-auto text-brand" /><p className="mb-0 mt-3 text-sm text-muted">Tap the heart on any sample listing to save it here.</p><Link className="btn-primary mt-4" href="/">Explore options</Link></div>}</div> :
          mode === "bookings" ? <div><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 className="m-0 text-xl font-extrabold">Booking history</h2><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-brand">{bookings.length} local demo</span></div>{bookings.length ? <div className="grid gap-3">{bookings.map((booking) => <BookingRow key={booking.reference} booking={booking} onCancel={requestCancel} />)}</div> : <div className="surface p-8 text-center"><CalendarDays className="mx-auto text-brand" /><h3 className="mb-2 mt-3 font-extrabold">Your sample trips will show up here</h3><p className="text-sm text-muted">Try any category and complete the simulated checkout journey.</p><Link className="btn-primary mt-2" href="/">Explore trips</Link></div>}</div> :
          <div className="grid gap-4">
            <div className="grid gap-3 sm:grid-cols-3">
              {[["Demo bookings", String(bookings.length), Ticket], ["Saved ideas", String(wishlistIds.length), Bookmark], ["Status", user ? "Demo member" : "Guest", ShieldCheck]].map(([label, value, Icon]) => { const MetricIcon = Icon as typeof Ticket; return <div key={label as string} className="surface p-4"><MetricIcon size={18} className="text-brand" /><p className="mb-1 mt-3 text-xs text-muted">{label as string}</p><p className="m-0 text-lg font-black">{value as string}</p></div>; })}
            </div>
            <div className="surface p-5"><div className="mb-4 flex items-center justify-between"><div><h2 className="mb-1 mt-0 text-lg font-extrabold">Recent demo bookings</h2><p className="m-0 text-xs text-muted">Stored in this browser only</p></div><Link className="text-xs font-bold text-brand no-underline" href="/account?mode=bookings">View all</Link></div>{bookings.slice(0, 3).map((booking) => <BookingRow key={booking.reference} booking={booking} onCancel={requestCancel} />)}{bookings.length === 0 && <p className="text-sm text-muted">No demo bookings yet. Choose a sample trip to begin.</p>}</div>
            <div className="surface p-5"><div className="mb-4 flex items-center justify-between"><h2 className="m-0 text-lg font-extrabold">Start exploring</h2><MapPin size={18} className="text-brand" /></div><div className="flex flex-wrap gap-2">{categories.map((category) => <Link key={category.id} href={`/search?category=${category.id}`} className="rounded-full border border-line px-3 py-2 text-xs font-bold text-ink no-underline hover:border-brand hover:text-brand">{categoryLabels[category.id]}</Link>)}</div></div>
            <div className="surface flex flex-wrap items-center justify-between gap-4 p-5"><div><h2 className="mb-1 mt-0 text-lg font-extrabold">Manage your profile</h2><p className="m-0 text-sm text-muted">Update your demo contact information.</p></div><Link className="btn-secondary !text-sm" href="/account?mode=profile">Edit profile <ArrowRight size={14} /></Link></div>
          </div>}
        </section>
      </div>
      <span className="hidden">{BOOKINGS_KEY}{WISHLIST_KEY}</span>
    </div>
  );
}

function BookingRow({ booking, onCancel }: { booking: DemoBooking; onCancel: (booking: DemoBooking) => void }) {
  const product = getProduct(booking.productId);
  return   <article className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-4 last:mb-0">
  <div className="min-w-0 flex-1"><div className="mb-1 flex flex-wrap items-center gap-2"><h3 className="m-0 text-sm font-extrabold">{booking.productName}</h3><span className={`rounded-full px-2 py-1 text-[0.64rem] font-extrabold ${booking.status === "demo_confirmed" ? "bg-[#e6f5f2] text-[#087a6d]" : booking.status === "cancel_request" ? "bg-[#fff1e9] text-[#9a4f18]" : "bg-[#f3f5f6] text-muted"}`}>{booking.status === "demo_confirmed" ? "Demo confirmed" : booking.status === "cancel_request" ? "Demo cancel requested" : "Awaiting demo payment"}</span></div><p className="m-0 text-xs text-muted">{categoryLabels[booking.category]} · {booking.location} · {formatDate(booking.date)}{booking.returnDate ? ` – ${formatDate(booking.returnDate)}` : ""}</p>{booking.itemOption && <p className="mb-0 mt-1 text-[0.68rem] font-bold text-muted">{booking.itemOption}</p>}<p className="mb-0 mt-1 text-[0.68rem] text-muted">Reference {booking.reference} · {formatMoney(booking.total, booking.currency)}</p></div>
    <div className="flex gap-2"><Link className="btn-secondary !min-h-9 !px-3 !text-[0.68rem]" href={`/account/booking?ref=${encodeURIComponent(booking.reference)}`}>Details</Link>{booking.status === "demo_confirmed" && <button className="btn-secondary !min-h-9 !px-3 !text-[0.68rem]" type="button" onClick={() => onCancel(booking)}>Request cancel</button>}{product && booking.status === "awaiting_payment" && <Link className="btn-primary !min-h-9 !px-3 !text-[0.68rem]" href={`/payment?ref=${encodeURIComponent(booking.reference)}`}>Payment</Link>}</div>
  </article>;
}
