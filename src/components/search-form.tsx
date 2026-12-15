"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeftRight,
  BusFront,
  CalendarDays,
  CarFront,
  Hotel,
  MapPin,
  Palmtree,
  Plane,
  Search,
  Ticket,
  TrainFront,
  UsersRound,
} from "lucide-react";
import { categories, destinations, domesticDestinations, products, type Category } from "@/lib/catalog";

const icons = { flight: Plane, hotel: Hotel, train: TrainFront, bus: BusFront, cab: CarFront, holiday: Palmtree, activity: Ticket };
const placeSuggestions = [...new Set([
  ...destinations.map(({ name, country }) => `${name}, ${country}`),
  ...domesticDestinations.map(({ name, country }) => `${name}, ${country}`),
  ...products.flatMap(({ from, to }) => [from, to]),
])].filter(Boolean).sort();
const today = new Date();
const dateValue = (offset: number) => {
  const date = new Date(today);
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const textField = "min-w-0 rounded-xl border border-[#dbe6ed] bg-white px-3.5 py-3.5 outline-none transition focus:border-brand focus:ring-4 focus:ring-blue-100";

export function SearchForm({ initialCategory = "flight" }: { initialCategory?: Category }) {
  const router = useRouter();
  const [category, setCategory] = useState<Category>(initialCategory);
  const [tripType, setTripType] = useState<"round" | "oneway" | "multi">("round");
  const [cabMode, setCabMode] = useState("Airport transfer");
  const [from, setFrom] = useState(category === "flight" ? "New York" : "");
  const [to, setTo] = useState(category === "flight" ? "London" : "");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [rooms, setRooms] = useState(1);

  const chooseCategory = (next: Category) => {
    setCategory(next);
    setFrom("");
    setTo("");
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const params = new URLSearchParams();
    params.set("category", category);
    for (const [key, value] of formData.entries()) if (typeof value === "string" && value.trim()) params.set(key, value.trim());
    params.set("adults", String(adults));
    params.set("children", String(children));
    params.set("infants", String(infants));
    params.set("rooms", String(rooms));
    if (category === "flight") params.set("trip", tripType);
    if (category === "cab") params.set("mode", cabMode);
    router.push(`/search?${params.toString()}`);
  };

  const fromLabel = category === "hotel" ? "Destination" : category === "holiday" || category === "activity" ? "Discover" : category === "cab" ? "Pickup" : "From";
  const toLabel = category === "cab" ? "Drop-off" : "To";
  const hasRoute = !["hotel", "holiday", "activity"].includes(category);

  return (
    <div className="overflow-hidden rounded-[24px] bg-white shadow-[0_24px_70px_rgba(12,46,75,.22)]">
      <div className="flex gap-1 overflow-x-auto border-b border-line px-3 pt-3 sm:px-5">
        {categories.map((item) => {
          const Icon = icons[item.id];
          return <button key={item.id} type="button" onClick={() => chooseCategory(item.id)} className={`flex shrink-0 items-center gap-2 rounded-t-xl px-3 py-3 text-xs font-extrabold transition sm:px-4 sm:text-sm ${category === item.id ? "border-b-[3px] border-brand bg-blue-50 text-brand" : "text-muted hover:bg-cream hover:text-ink"}`}>
            <Icon size={17} />{item.label}
          </button>;
        })}
      </div>
      {category === "flight" && <div className="flex items-center gap-2 px-4 pt-4 sm:px-6">
        {(["round", "oneway", "multi"] as const).map((value) => <button key={value} type="button" onClick={() => setTripType(value)} className={`rounded-full px-3.5 py-2 text-xs font-bold ${tripType === value ? "bg-blue-50 text-brand" : "text-muted hover:bg-cream"}`}>{value === "round" ? "Round trip" : value === "oneway" ? "One way" : "Multicity"}</button>)}
      </div>}
      {category === "cab" && <div className="flex flex-wrap gap-2 px-4 pt-4 sm:px-6">
        {["Airport transfer", "Local rental", "Outstation one-way", "Outstation round-trip"].map((mode) => <button key={mode} type="button" onClick={() => setCabMode(mode)} className={`rounded-full px-3.5 py-2 text-xs font-bold ${cabMode === mode ? "bg-blue-50 text-brand" : "text-muted hover:bg-cream"}`}>{mode}</button>)}
      </div>}
      <form className="grid gap-3 p-4 sm:p-6" onSubmit={onSubmit}>
        <input type="hidden" name="from" value={from} />
        <input type="hidden" name="to" value={to} />
        <div className={`grid gap-3 ${hasRoute ? "md:grid-cols-[1fr_auto_1fr]" : "md:grid-cols-1"}`}>
          <label className="field">
            <span className="mb-1.5 flex items-center gap-1.5 text-[0.72rem] font-extrabold uppercase tracking-wide text-muted"><MapPin size={14} />{fromLabel}</span>
            <input aria-label={fromLabel} autoComplete="off" list="globeway-places" className={textField} name="from_display" placeholder={category === "flight" ? "New York (JFK)" : categories.find((item) => item.id === category)?.placeholder} value={from} onChange={(event) => setFrom(event.target.value)} required />
          </label>
          {hasRoute && <div className="hidden items-end justify-center pb-1 md:flex"><button type="button" onClick={swap} aria-label="Swap route" className="grid size-10 place-items-center rounded-full border border-line bg-white text-brand hover:bg-blue-50"><ArrowLeftRight size={17} /></button></div>}
          {hasRoute && <label className="field">
            <span className="mb-1.5 flex items-center gap-1.5 text-[0.72rem] font-extrabold uppercase tracking-wide text-muted"><MapPin size={14} />{toLabel}</span>
            <input aria-label={toLabel} autoComplete="off" list="globeway-places" className={textField} name="to_display" placeholder={category === "flight" ? "London (LHR)" : "Destination city"} value={to} onChange={(event) => setTo(event.target.value)} required />
          </label>}
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <label className="field">
            <span className="mb-1.5 flex items-center gap-1.5 text-[0.72rem] font-extrabold uppercase tracking-wide text-muted"><CalendarDays size={14} />{category === "hotel" ? "Check-in" : "Departure"}</span>
            <input className={textField} aria-label={category === "hotel" ? "Check-in date" : "Departure date"} type="date" name="depart" defaultValue={dateValue(14)} min={dateValue(0)} required />
          </label>
          {(category === "flight" && tripType === "round" || category === "hotel" || category === "cab" && cabMode === "Outstation round-trip") && <label className="field">
            <span className="mb-1.5 flex items-center gap-1.5 text-[0.72rem] font-extrabold uppercase tracking-wide text-muted"><CalendarDays size={14} />{category === "hotel" ? "Check-out" : "Return"}</span>
            <input className={textField} aria-label={category === "hotel" ? "Check-out date" : "Return date"} type="date" name="return" defaultValue={dateValue(17)} min={dateValue(1)} required />
          </label>}
          {category === "cab" && <label className="field">
            <span className="mb-1.5 flex items-center gap-1.5 text-[0.72rem] font-extrabold uppercase tracking-wide text-muted"><CalendarDays size={14} />Pickup time</span>
            <input className={textField} aria-label="Pickup time" type="time" name="time" defaultValue="09:00" required />
          </label>}
          <label className="field">
            <span className="mb-1.5 flex items-center gap-1.5 text-[0.72rem] font-extrabold uppercase tracking-wide text-muted"><UsersRound size={14} />{category === "hotel" ? "Guests & rooms" : "Travellers"}</span>
            <span className="flex min-h-[50px] items-center gap-2 rounded-xl border border-[#dbe6ed] px-3">
              <input aria-label={category === "hotel" ? "Guests" : "Adults"} type="number" name="adults" min={1} max={9} value={adults} onChange={(event) => setAdults(Number(event.target.value))} className="w-12 border-0 bg-transparent text-sm outline-none" />
              <span className="text-xs text-muted">{category === "hotel" ? "guests" : "adults"}</span>
              {category === "hotel" && <>
                <span className="h-5 border-l border-line" />
                <input aria-label="Rooms" type="number" min={1} max={6} value={rooms} onChange={(event) => setRooms(Number(event.target.value))} className="w-9 border-0 bg-transparent text-sm outline-none" />
                <span className="text-xs text-muted">rooms</span>
              </>}
            </span>
          </label>
          {(category === "flight" || category === "train" || category === "bus") && <label className="field">
            <span className="mb-1.5 block text-[0.72rem] font-extrabold uppercase tracking-wide text-muted">Class / preference</span>
            <select className={textField} name="class" defaultValue={category === "flight" ? "Economy" : "Standard"}>
              {(category === "flight" ? ["Economy", "Premium Economy", "Business", "First Class"] : category === "train" ? ["Standard", "AC", "Sleeper", "First class"] : ["Any bus", "AC", "Non-AC", "Sleeper", "Seater"]).map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>}
        </div>
        {category === "flight" && <details className="rounded-xl border border-line bg-[#fbfcfd] px-4 py-3">
          <summary className="cursor-pointer text-xs font-extrabold text-[#496070]">Add children or infants</summary>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:max-w-[360px]">
            <label className="field"><span>Children (2–11)</span><input aria-label="Children" className={textField} type="number" name="children" min={0} max={8} value={children} onChange={(event) => setChildren(Number(event.target.value))} /></label>
            <label className="field"><span>Infants (under 2)</span><input aria-label="Infants" className={textField} type="number" name="infants" min={0} max={4} value={infants} onChange={(event) => setInfants(Number(event.target.value))} /></label>
          </div>
        </details>}
        {category === "flight" && tripType === "multi" && <div className="grid gap-3 rounded-xl bg-blue-50 p-4 sm:grid-cols-2">
          {[2, 3].map((leg) => <div className="grid gap-2 sm:grid-cols-2" key={leg}>
            <label className="field"><span>Leg {leg} origin</span><input aria-label={`Leg ${leg} origin`} list="globeway-places" className={textField} name={`leg${leg}from`} placeholder={leg === 2 ? "London" : "Next city"} /></label>
            <label className="field"><span>Leg {leg} destination</span><input aria-label={`Leg ${leg} destination`} list="globeway-places" className={textField} name={`leg${leg}to`} placeholder={leg === 2 ? "Paris" : "Final city"} /></label>
            <label className="field sm:col-span-2"><span>Leg {leg} date</span><input aria-label={`Leg ${leg} date`} className={textField} type="date" name={`leg${leg}date`} min={dateValue(0)} defaultValue={dateValue(17 + leg)} /></label>
          </div>)}
          <p className="m-0 self-end text-xs leading-5 text-blue-800 sm:col-span-2">Multicity routes are kept in the search summary; sample inventory illustrates the first leg only.</p>
        </div>}
        <datalist id="globeway-places">{placeSuggestions.map((place) => <option value={place} key={place} />)}</datalist>
        <div className="mt-1 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <p className="m-0 text-xs leading-5 text-muted">Flexible dates? Sample search results are available for demonstration.</p>
          <button className="btn-primary w-full sm:w-auto" type="submit"><Search size={18} />Search {categories.find((item) => item.id === category)?.label}</button>
        </div>
      </form>
    </div>
  );
}
