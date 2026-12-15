"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Globe2,
  Menu,
  Plane,
  ShieldCheck,
  UserRound,
  WalletCards,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { CURRENCY_KEY } from "@/lib/demo-store";
import { currencies, type Currency } from "@/lib/catalog";
import { useDemoStorage, writeDemoStorage } from "@/lib/use-demo-storage";

const primaryLinks = [
  ["Flights", "/search?category=flight"],
  ["Hotels", "/search?category=hotel"],
  ["Trains", "/search?category=train"],
  ["Bus", "/search?category=bus"],
  ["Cabs", "/search?category=cab"],
  ["Holidays", "/search?category=holiday"],
  ["Activities", "/search?category=activity"],
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [language, setLanguage] = useState("English");
  const savedCurrency = useDemoStorage(CURRENCY_KEY, "USD");
  const currency: Currency = savedCurrency in currencies ? savedCurrency as Currency : "USD";

  const changeCurrency = (next: Currency) => {
    writeDemoStorage(CURRENCY_KEY, next);
  };

  return (
    <>
      <div className="bg-[#f0f7ff] px-4 py-2 text-center text-xs font-semibold text-[#355a78]">
        <span className="inline-flex items-center gap-2">
          <ShieldCheck size={14} className="text-teal" />
          GlobeWay is a demo travel experience. Every listing, fare and booking is simulated.
        </span>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="page-width flex h-[76px] items-center justify-between gap-5">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 text-ink no-underline" aria-label="GlobeWay home">
            <span className="grid size-10 place-items-center rounded-[14px] bg-brand text-white shadow-sm">
              <Plane size={21} fill="white" strokeWidth={1.8} />
            </span>
            <span className="leading-tight">
              <span className="block text-[1.28rem] font-black tracking-[-0.06em]">globe<span className="text-brand">way</span></span>
              <span className="block text-[0.61rem] font-semibold tracking-[0.12em] text-muted">GO A LITTLE FURTHER</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 xl:flex" aria-label="Travel categories">
            {primaryLinks.map(([label, href]) => (
              <Link className="text-sm font-bold text-[#526877] no-underline transition-colors hover:text-brand" href={href} key={label}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <label className="flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-2 text-xs font-bold text-ink">
              <Globe2 size={15} className="text-muted" />
              <span className="sr-only">Currency</span>
              <select aria-label="Currency" value={currency} onChange={(event) => changeCurrency(event.target.value as Currency)} className="max-w-[84px] border-0 bg-transparent outline-none">
                {Object.keys(currencies).map((code) => <option value={code} key={code}>{code}</option>)}
              </select>
            </label>
            <label className="flex items-center gap-1 rounded-lg border border-line px-2.5 py-2 text-xs font-bold text-ink">
              <span className="sr-only">Language</span>
              <select aria-label="Language" value={language} onChange={(event) => setLanguage(event.target.value)} className="max-w-[108px] border-0 bg-transparent outline-none">
                {["English", "Español · preview", "Français · preview", "हिन्दी · preview"].map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <Link href="/account?mode=login" className="btn-secondary !min-h-10 !px-3 !text-xs">
              <UserRound size={15} /> Sign in
            </Link>
            <Link href="/account?mode=register" className="btn-primary !min-h-10 !px-3 !text-xs">Join free</Link>
          </div>

          <button type="button" className="grid size-10 place-items-center rounded-lg border border-line text-ink xl:hidden" aria-label={mobileOpen ? "Close menu" : "Open menu"} onClick={() => setMobileOpen((open) => !open)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {mobileOpen && (
          <div className="border-t border-line bg-white px-5 py-3 xl:hidden">
            <div className="mb-2 flex gap-2">
              <label className="flex flex-1 items-center justify-between rounded-lg border border-line px-3 py-2 text-xs font-bold">Currency<select aria-label="Mobile currency" value={currency} onChange={(event) => changeCurrency(event.target.value as Currency)} className="border-0 bg-transparent font-bold outline-none">{Object.keys(currencies).map((code) => <option value={code} key={code}>{code}</option>)}</select></label>
              <label className="flex flex-1 items-center justify-between rounded-lg border border-line px-3 py-2 text-xs font-bold">Language<select aria-label="Mobile language" value={language} onChange={(event) => setLanguage(event.target.value)} className="max-w-[110px] border-0 bg-transparent font-bold outline-none">{["English", "Español · preview", "Français · preview", "हिन्दी · preview"].map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
            </div>
            <nav className="grid grid-cols-2 gap-1" aria-label="Mobile travel categories">
              {primaryLinks.map(([label, href]) => <Link className="rounded-lg px-3 py-2.5 text-sm font-bold text-ink no-underline hover:bg-cream" href={href} key={label} onClick={() => setMobileOpen(false)}>{label}</Link>)}
              <Link className="rounded-lg px-3 py-2.5 text-sm font-bold text-ink no-underline hover:bg-cream" href="/account?mode=login">Sign in / Register</Link>
            </nav>
          </div>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <Footer />
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-white/95 px-2 py-2 shadow-[0_-8px_24px_rgba(27,52,68,.08)] backdrop-blur md:hidden" aria-label="Quick links">
        <Link className="flex flex-col items-center gap-1 text-[0.65rem] font-bold text-muted no-underline" href="/"><Plane size={18} />Explore</Link>
        <Link className="flex flex-col items-center gap-1 text-[0.65rem] font-bold text-muted no-underline" href="/account?mode=bookings"><WalletCards size={18} />Bookings</Link>
        <Link className="flex flex-col items-center gap-1 text-[0.65rem] font-bold text-muted no-underline" href="/#offers"><ArrowUpRight size={18} />Offers</Link>
        <Link className="flex flex-col items-center gap-1 text-[0.65rem] font-bold text-muted no-underline" href="/account?mode=dashboard"><UserRound size={18} />Account</Link>
      </nav>
    </>
  );
}

function Footer() {
  return (
    <footer className="bg-[#10283a] pb-20 pt-14 text-white md:pb-10">
      <div className="page-width">
        <div className="grid gap-10 border-b border-white/15 pb-10 md:grid-cols-[1.4fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-xl font-black tracking-tight text-white no-underline">
              <span className="grid size-9 place-items-center rounded-xl bg-[#2c82ed]"><Plane size={18} fill="white" /></span>
              globe<span className="text-[#63d5c7]">way</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">Thoughtful travel starts with a little inspiration. Explore your next trip in our sample booking experience.</p>
            <p className="mt-4 text-xs font-bold text-[#9ce7de]">DEMO MODE · NO REAL BOOKINGS OR PAYMENTS</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {[
              { title: "Explore", links: [["Flights", "/search?category=flight"], ["Hotels", "/search?category=hotel"], ["Trains", "/search?category=train"], ["Bus", "/search?category=bus"]] },
              { title: "Discover", links: [["Holidays", "/search?category=holiday"], ["Activities", "/search?category=activity"], ["Cabs", "/search?category=cab"], ["Destinations", "/#destinations"]] },
              { title: "Your GlobeWay", links: [["My bookings", "/account?mode=bookings"], ["Profile", "/account?mode=profile"], ["Wishlist", "/account?mode=wishlist"], ["Admin demo", "/admin"]] },
              { title: "Need help?", links: [["FAQs", "/#faq"], ["About GlobeWay", "/#why-us"], ["Privacy", "/#footer"], ["Contact", "mailto:hello@globeway.example"]] },
            ].map((column) => <div key={column.title}><h3 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-white/55">{column.title}</h3><div className="grid gap-3">{column.links.map(([label, href]) => <Link className="text-sm text-white/85 no-underline hover:text-[#80e1d5]" href={href} key={label}>{label}</Link>)}</div></div>)}
          </div>
        </div>
        <div id="footer" className="flex flex-col justify-between gap-3 pt-6 text-xs text-white/50 sm:flex-row">
          <span>© 2026 GlobeWay Demo. Fictional sample content.</span>
          <span>Built for exploration, not real-world reservations.</span>
        </div>
      </div>
    </footer>
  );
}
