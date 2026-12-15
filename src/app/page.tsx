import Link from "next/link";
import { ArrowRight, BadgeCheck, Compass, CreditCard, Headphones, ShieldCheck, Sparkles, Star } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { SearchForm } from "@/components/search-form";
import { destinations, domesticDestinations, getProducts } from "@/lib/catalog";

const faqs = [
  ["Are these real flights, hotel rooms or tickets?", "No. GlobeWay is a front-end demonstration. All inventory, prices, availability and bookings shown here are fictional sample data."],
  ["Will a payment be charged?", "No. The payment step is simulated in your browser. No payment gateway or real card processing is connected."],
  ["Can I keep a demo booking?", "Yes. A sample booking can be saved in this browser's local storage and displayed in the demo account dashboard."],
  ["Can I change the display currency?", "Yes. Choose INR, USD, EUR, GBP, AED or SGD in the header. Fixed demo exchange rates are used and are not live financial rates."],
];

export default function Home() {
  const featuredHotels = getProducts("hotel");
  const featuredHolidays = getProducts("holiday");
  const trending = [getProducts("flight")[0], getProducts("cab")[0], getProducts("activity")[0]];

  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(115deg,#103650_0%,#155f9c_54%,#148e91_100%)] pb-12 pt-10 text-white sm:pb-16 sm:pt-16">
        <div className="pointer-events-none absolute -right-36 -top-32 size-[520px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-12 -top-4 size-[360px] rounded-full border border-white/10" />
        <div className="page-width relative z-10">
          <div className="mx-auto max-w-[760px] text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-extrabold tracking-wide text-[#d7fff7]"><Sparkles size={14} />YOUR NEXT CHAPTER STARTS HERE</span>
            <h1 className="mx-auto mb-4 max-w-3xl text-4xl font-black leading-[1.05] tracking-[-0.045em] sm:text-6xl">Go a little further.<br /><span className="text-[#85e4d7]">Feel a lot more.</span></h1>
            <p className="mx-auto mb-8 max-w-xl text-sm leading-6 text-white/75 sm:text-base">Find your way to the moments that stay with you. Explore a world of flights, stays, journeys and little discoveries.</p>
          </div>
          <div className="mx-auto max-w-[1020px]">
            <SearchForm />
            <p className="mt-3 text-center text-[0.7rem] font-semibold text-white/70">Demo searches use sample inventory only. No real-time supplier availability.</p>
          </div>
          <div className="mx-auto mt-8 flex max-w-[1020px] flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs font-bold text-white/85">
            <span className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-[#9ce7de]" />Explore with confidence</span>
            <span className="inline-flex items-center gap-2"><BadgeCheck size={15} className="text-[#9ce7de]" />Thoughtful details</span>
            <span className="inline-flex items-center gap-2"><Headphones size={15} className="text-[#9ce7de]" />Here when you need us</span>
          </div>
        </div>
      </section>

      <section id="offers" className="page-width -mt-1 py-7">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: "A change of scenery", text: "Save 15% on selected city stays", tag: "STAY A LITTLE LONGER", icon: "🏙️", color: "from-[#f1f8ff] to-[#e5f1ff]" },
            { title: "Your next great escape", text: "Curated journeys from $620 per person", tag: "TAKE THE SCENIC ROUTE", icon: "⛰️", color: "from-[#effaf6] to-[#e1f4ed]" },
            { title: "Make the miles memorable", text: "Discover handpicked experiences", tag: "SMALL MOMENTS, BIG STORIES", icon: "🎟️", color: "from-[#fff8ed] to-[#fff0d9]" },
          ].map((offer) => <article className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${offer.color} p-5`} key={offer.title}>
            <div className="absolute -right-2 -top-3 text-6xl opacity-30">{offer.icon}</div>
            <p className="eyebrow !text-[0.62rem]">{offer.tag}</p>
            <h2 className="mb-1 mt-3 text-lg font-extrabold">{offer.title}</h2>
            <p className="m-0 text-sm text-muted">{offer.text}</p>
          </article>)}
        </div>
      </section>

      <section id="destinations" className="section-space bg-[#f7fafb]">
        <div className="page-width">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div><p className="eyebrow">A world of possibility</p><h2 className="mb-0 mt-2 text-3xl font-black tracking-tight">Places worth the journey</h2><p className="mb-0 mt-2 text-sm text-muted">A few inspiring places to start dreaming.</p></div>
            <Link href="/search?category=holiday" className="inline-flex items-center gap-2 text-sm font-extrabold text-brand no-underline">Explore destinations <ArrowRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {destinations.map((destination, index) => <Link href={`/search?category=holiday&from=${encodeURIComponent(destination.name)}`} key={destination.name} className={`group relative min-h-[190px] overflow-hidden rounded-2xl text-white no-underline sm:min-h-[240px] ${index === 0 || index === 5 ? "sm:col-span-2" : ""}`}>
              <div className="photo absolute inset-0 transition duration-500 group-hover:scale-105" style={{ backgroundImage: `linear-gradient(0deg,rgba(8,28,44,.78),transparent 65%),url("${destination.image}")` }} />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5"><p className="mb-1 text-[0.65rem] font-extrabold uppercase tracking-wider text-white/75">{destination.style}</p><h3 className="mb-0 text-xl font-black sm:text-2xl">{destination.name}</h3><p className="mb-0 mt-1 text-xs text-white/80">{destination.country}</p></div>
            </Link>)}
          </div>
        </div>
      </section>

      <section className="page-width py-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="eyebrow">From close to far away</p><h2 className="mb-0 mt-2 text-2xl font-black tracking-tight">Explore India, at your pace</h2></div><Link href="/search?category=holiday" className="text-sm font-extrabold text-brand no-underline">More places <ArrowRight size={15} className="inline" /></Link></div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">{domesticDestinations.map((destination) => <Link className="group relative min-h-[145px] overflow-hidden rounded-xl text-white no-underline" href={`/search?category=holiday&from=${encodeURIComponent(destination.name)}`} key={destination.name}><div className="photo absolute inset-0 transition duration-300 group-hover:scale-105" style={{ backgroundImage: `linear-gradient(0deg,rgba(8,28,44,.78),transparent 75%),url("${destination.image}")` }} /><div className="absolute inset-x-0 bottom-0 p-3"><p className="mb-1 text-[0.6rem] font-bold text-white/75">{destination.style}</p><h3 className="mb-0 text-base font-black">{destination.name}</h3></div></Link>)}</div>
      </section>

      <section className="section-space bg-[#f7fafb]">
        <div className="page-width">
          <div className="mb-7"><p className="eyebrow">A few ideas for right now</p><h2 className="mb-0 mt-2 text-3xl font-black tracking-tight">Trending travel ideas</h2><p className="mb-0 mt-2 text-sm text-muted">Fictional sample offers and itineraries to explore.</p></div>
          <div className="grid gap-4 lg:grid-cols-3">{trending.map((product) => <ProductCard key={product.id} product={product} compact />)}</div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-width">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div><p className="eyebrow">Stay somewhere special</p><h2 className="mb-0 mt-2 text-3xl font-black tracking-tight">Stays with a story</h2><p className="mb-0 mt-2 text-sm text-muted">Sample stays selected for the kind of trip you have in mind.</p></div>
            <Link href="/search?category=hotel" className="inline-flex items-center gap-2 text-sm font-extrabold text-brand no-underline">See all stays <ArrowRight size={16} /></Link>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">{featuredHotels.map((product) => <ProductCard key={product.id} product={product} compact />)}</div>
        </div>
      </section>

      <section className="section-space bg-[#f7fafb]">
        <div className="page-width">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div><p className="eyebrow">Made for getting away</p><h2 className="mb-0 mt-2 text-3xl font-black tracking-tight">A little more somewhere</h2><p className="mb-0 mt-2 text-sm text-muted">Sample journeys for the curious, the slow and the spontaneous.</p></div>
            <Link href="/search?category=holiday" className="inline-flex items-center gap-2 text-sm font-extrabold text-brand no-underline">All journeys <ArrowRight size={16} /></Link>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">{featuredHolidays.map((product) => <ProductCard key={product.id} product={product} compact />)}</div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-width">
          <div className="mb-8 text-center"><p className="eyebrow">The GlobeWay difference</p><h2 id="why-us" className="mb-0 mt-2 text-3xl font-black tracking-tight">Good journeys start with good details</h2></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Compass, title: "Ideas that travel", text: "Thoughtful inspiration to help you find a trip that feels like yours." },
              { icon: ShieldCheck, title: "Clear at every step", text: "Straightforward details and no surprises in this sample journey." },
              { icon: CreditCard, title: "Demo-safe checkout", text: "Try a complete booking flow without entering payment details." },
              { icon: Headphones, title: "Human-minded help", text: "Helpful travel information is part of every experience we design." },
            ].map(({ icon: Icon, title, text }) => <article className="rounded-2xl border border-line p-5" key={title}><span className="mb-4 grid size-11 place-items-center rounded-xl bg-blue-50 text-brand"><Icon size={21} /></span><h3 className="mb-2 mt-0 text-base font-extrabold">{title}</h3><p className="m-0 text-sm leading-6 text-muted">{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-[#f7fafb] py-14">
        <div className="page-width grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="eyebrow">Kind words</p><h2 className="mb-3 mt-2 text-3xl font-black tracking-tight">Travel stories, shared</h2><p className="text-sm leading-6 text-muted">Fictional testimonials shown as sample content for the prototype.</p><div className="mt-7 flex items-center gap-1 text-[#e9a629]"><Star size={17} fill="currentColor" /><Star size={17} fill="currentColor" /><Star size={17} fill="currentColor" /><Star size={17} fill="currentColor" /><Star size={17} fill="currentColor" /><span className="ml-2 text-xs font-bold text-muted">Example reviews</span></div></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[["Maya R.", "The little details made planning feel calm. I found an itinerary that suited our pace, not just our dates."], ["Ethan & Noor", "The sample journey made it easy to compare options. Loved being able to see the full trip at a glance."]].map(([name, text]) => <figure className="m-0 rounded-2xl border border-line bg-white p-5" key={name}><blockquote className="m-0 text-sm leading-6 text-[#405969]">“{text}”</blockquote><figcaption className="mt-4 text-xs font-extrabold text-ink">{name} <span className="font-normal text-muted">· Fictional sample traveller</span></figcaption></figure>)}
          </div>
        </div>
      </section>

      <section id="faq" className="section-space">
        <div className="page-width max-w-3xl">
          <div className="mb-7 text-center"><p className="eyebrow">A few helpful answers</p><h2 className="mb-0 mt-2 text-3xl font-black tracking-tight">Frequently asked questions</h2></div>
          <div className="grid gap-3">{faqs.map(([question, answer]) => <details className="group rounded-xl border border-line bg-white p-4 open:bg-[#f9fbfc]" key={question}><summary className="cursor-pointer list-none pr-6 text-sm font-extrabold marker:hidden">{question}<span className="float-right text-brand transition group-open:rotate-45">＋</span></summary><p className="mb-0 mt-3 text-sm leading-6 text-muted">{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="bg-[#eaf4fb] py-11">
        <div className="page-width flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div><p className="eyebrow">A note from GlobeWay</p><h2 className="mb-1 mt-2 text-2xl font-black">A little inspiration, now and then</h2><p className="m-0 text-sm text-muted">Newsletter UI preview only; nothing is sent or stored.</p></div>
          <form className="flex w-full max-w-[460px] gap-2" action="/account?mode=register"><input className="min-w-0 flex-1 rounded-xl border border-line bg-white px-4 text-sm outline-none focus:border-brand" type="email" placeholder="Your email address" aria-label="Your email address" /><button className="btn-primary shrink-0 !px-4 !text-sm" type="submit">Join us <ArrowRight size={15} /></button></form>
        </div>
      </section>
    </>
  );
}
