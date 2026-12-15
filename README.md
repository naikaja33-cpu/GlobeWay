# GlobeWay travel prototype

GlobeWay is an independent, responsive online travel marketplace prototype. It is built with original GlobeWay branding and fictional sample inventory. It is not affiliated with any real travel company.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Useful commands

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Included prototype areas

- Homepage with travel search, category navigation, domestic and international destinations, sample offers, stay and package cards, testimonials, FAQs, and newsletter preview.
- Seven categories: flights, hotels, trains, bus, cabs, holidays, and activities.
- Search results with sample listings, text and price filters, hotel rating and flight-stop filters, and sorting.
- Product details for itinerary, times, fares, facilities, policies, sample reviews/rating summaries, vehicle/room/seat information, and booking dates.
- Guest detail, simulated payment, demo confirmation, account/profile, traveller, booking-history and wishlist views.
- A separate admin preview with fictional customers, sample inventory, local demo booking status updates, promotions, settings, and illustrative charts.
- Currency display options: INR, USD, EUR, GBP, AED, and SGD, using fixed sample rates. Language options are UI placeholders; only English content is implemented.
- Responsive layouts for mobile, tablet, and desktop.

## Prototype safety and limitations

- All availability, inventory, amounts, ratings, traveller data, customers, promotions, and dashboard metrics are examples only.
- No supplier, railway, airline, hotel, bus, cab, payment, email, SMS, social login, or real authentication service is connected.
- The “Simulate Payment” action only marks a local demo booking. It does not collect card details or charge money.
- Demo profile and booking entries are stored in this browser's `localStorage`; they are not secure account records and can be removed by clearing site storage.
- Do not enter real credentials, payment data, identity documents, or sensitive personal information.
- Images are referenced from Unsplash URLs and require an internet connection. If unavailable, colored image placeholders remain.
- Search, filtering, sorting, date selection, demo passenger entry, local wishlist, booking confirmation, and admin status controls are front-end prototype behavior.

## Application structure

```text
src/
  app/                 Next.js App Router pages
  components/          Reusable page and journey components
  lib/                 Typed fictional catalog and browser demo storage
analysis/               Public website inspection report
```

The inspection report in `analysis/` describes the observed reference-site experience. It is research documentation and is separate from the GlobeWay implementation.
