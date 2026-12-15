# EaseMyTrip Public Website Inspection Report

**Inspection date:** 2026-12-15  
**Reference site:** https://www.easemytrip.com/  
**Inspection mode:** Public website observation only  
**Purpose:** Requirements and UX reference for an independent travel booking platform

## 1. Executive Summary

EaseMyTrip presents a mobile-first, content-rich travel marketplace organized around a persistent set of product tabs and route-specific search pages. The homepage combines transactional search, cross-product navigation, promotional placements, destination discovery, package promotions, trust/payment information, FAQs, and a dense footer.

The observed public experience has:

- Four primary booking tabs: Flights, Hotels, Trains, and Bus.
- Direct navigation entries for Holidays and Cabs.
- Additional products: Activities, Visa, Gift Card, Airport Services, Heritage, and corporate or membership services.
- Search forms optimized for compact and desktop layouts.
- Separate public booking areas for each transport or accommodation mode.
- Account access through a login/create-account panel and external booking-management area.
- Extensive SEO, destination, FAQ, and legal/footer content.

## 2. Inspection Scope and Limitations

### 2.1 Methods used

- Browser navigation to the homepage and public booking routes.
- Browser accessibility snapshots to identify visible headings, tabs, controls, links, and form fields.
- Screenshot capture of the homepage and public product pages.
- Direct route navigation for product pages.
- Public account-management route inspection.

### 2.2 Limitations

- The browser exposed a compact/mobile viewport for the main captures. The tablet viewport was not directly measured during this session.
- Some promotional and campaign images returned HTTP errors or aborted requests.
- Third-party analytics and marketing requests were aborted or blocked in the observation environment.
- Authentication, account data, live booking inventory, payment completion, OTP flows, and booking fulfillment were not exercised.
- A retained network capture was not available, so private or customer-specific API endpoints were not inferred or reported.
- Public HTML and accessibility observations suggest Angular-style application markup, but framework version and proprietary backend details were not established.
- Search result pages and final payment flows require live inventory and real bookings and were not entered beyond publicly visible search interfaces.

## 3. Page Inventory

| Page | Public URL observed | Observed purpose |
|---|---|---|
| Homepage | https://www.easemytrip.com/ | Search entry, product navigation, promotions, destinations, offers, and footer |
| Flights | https://www.easemytrip.com/ | One-way, round-trip, and multicity flight search |
| Hotels | https://www.easemytrip.com/hotels/ | Accommodation search by destination, dates, rooms, and guests |
| Trains | https://www.easemytrip.com/trains/ redirected to https://www.easemytrip.com/railways/ | Station-to-station train search and PNR information |
| Bus | https://www.easemytrip.com/bus/ | Route-based bus search and operator inventory |
| Holidays | https://www.easemytrip.com/holidays/ | Destination and holiday-package discovery |
| Cabs | https://www.easemytrip.com/cabs/ | Outstation, airport transfer, hourly/local cab search |
| Account/Profile | https://mybookings.easemytrip.com/MyBooking/profile | Login/create-account and guest reservation lookup |
| Refer and Earn | https://www.easemytrip.com/Refer/SignUp | Public referral signup entry |

## 4. Feature Inventory

### 4.1 Homepage

- Global tab navigation:
  - Flights
  - Hotels
  - Trains
  - Bus
- Secondary product links:
  - Holidays
  - Cabs
  - Activities
  - Visa
  - Gift Card
  - EasyDarshan
  - EasyEloped
  - Explore Bharat
  - Airport Services
  - Forex
- Promotional banner carousel.
- Package cards and destination cards.
- Offer cards, including app, airline, hotel, and seasonal promotions.
- Popular package sections.
- Popular domestic and international destination chips.
- Benefits and assurance sections.
- Multi-column informational footer.
- Mobile bottom navigation:
  - Home
  - Bookings
  - Offers
  - Wallet
  - Profile
- WhatsApp support entry.

### 4.2 Flights

Observed search modes:

- One Way
- Round Trip
- Multicity

Observed fields:

- From city/airport
- To city/airport
- Departure date
- Return date
- Traveller count
- Cabin/class
- Optional special fare category

Observed special fare categories:

- Defence Forces
- Students
- Senior Citizens
- Doctors/Nurses

Observed classes:

- Economy
- Premium Economy
- Business
- First Class

Primary action:

- Search Flights

Other visible flight products:

- Domestic flights
- International flights
- Lowest airfare calendar
- Flight offers
- Flight schedules
- Airline and airport directories

### 4.3 Hotels

Observed fields:

- City, location, or hotel name
- Check-in date
- Check-out date
- Guests and rooms
- Last-minute deals option
- Lowest-price guarantee option

Primary action:

- Search Hotels

Observed supporting content:

- Hotel offers
- Weekend getaways
- Wildlife, mountain, and beach categories
- Hotel cards by major destination
- Budget and luxury hotel sections
- Resort destinations
- Couple-friendly and popular-city hotel collections
- Booking, cancellation, and refund guidance
- FAQ section

### 4.4 Trains

The `/trains/` entry redirects to `/railways/`.

Observed fields:

- From station
- To station
- Departure date
- Quick date shortcuts

Primary action:

- Search Trains

Observed supporting features:

- IRCTC-authorized partner indication
- PNR status link or function
- Live train status
- Live station status
- Train classes and quotas
- Train booking FAQ content

### 4.5 Bus

Observed fields:

- Source city
- Destination city
- Journey date

Public content indicates support for:

- Real-time seat availability
- Fare comparison
- Boarding points
- Onboard amenities
- AC, non-AC, sleeper, semi-sleeper, and Volvo buses
- Operator ratings and route comparisons

### 4.6 Holidays

Observed:

- Destination search
- Holiday package discovery
- Package cards and seasonal promotions
- "Top Trending" package area
- Destination-led browsing
- Package FAQs
- AI/chat assistant entry named EVA
- Holiday package categories and price-led packages

### 4.7 Cabs

Observed booking modes:

- Outstation One Way
- Outstation Round Trip
- Hourly
- Airport Transfer

Observed airport transfer fields:

- Airport
- Pickup location
- Pickup date/time
- Passenger or transfer details, according to selected mode

Supporting content indicates:

- One-way and round-trip fares
- Multiple pickup/drop points
- Luggage considerations
- Cancellation/change information
- Local and airport taxi booking

### 4.8 Login and Registration

The public account route provides:

- "Login or Create an account"
- Email address or mobile number entry
- Disabled Continue button until an eligible value is entered
- Google login entry
- Facebook login entry
- Terms of use and privacy-policy links

The booking-management page also provides:

- Guest reservation lookup
- Reference ID/Booking ID field
- Email address field
- Submit action
- Registered-user and guest-user retrieval guidance

No registration data, OTP verification, or authenticated account area was entered.

## 5. Component Inventory

| Component | Observed behavior |
|---|---|
| Header | Compact brand/header, country or locale entry, navigation, support/menu entries |
| Product tab bar | Four core product tabs with active-state indication and direct routes |
| Search card | Large single-card transaction form with route/date/traveller fields |
| Location selector | Two-sided origin/destination layout with swap control for flights and trains |
| Date control | Text/date display with calendar interaction and quick-date shortcuts |
| Traveller/guest control | Compact summary that expands to guest, room, traveller, or passenger configuration |
| Class/option dropdown | Native or custom class and travel-option selection |
| Radio/segment control | Trip type, cab booking mode, and fare category selection |
| Special-fare control | Compact selectable fare categories |
| Search button | Product-specific strong primary action |
| Promotional carousel | Horizontal campaign and offer banners |
| Offer card | Image, title, discount/benefit, validity, and destination/action |
| Destination card | City or region link, destination imagery, and package or hotel content |
| Package card | Duration, destination, price, package label, and action |
| Bottom navigation | Mobile fixed navigation for common account and discovery actions |
| Chat assistant | Holiday-package chat entry and conversational assistant panel |
| FAQ accordion | Expandable question-and-answer sections |
| Footer directory | Multi-column product, information, country/site directory, and airline links |
| Login panel | Mobile number/email entry, OAuth alternatives, and legal agreement |
| Guest booking lookup | Booking/reference ID and email fields with submit action |

## 6. Observed Layout and Responsive Behavior

### 6.1 Compact/mobile viewport

The initial homepage and product captures showed:

- Top brand header, locale entry, menu, and account/support controls.
- Core products displayed in a two-row or horizontally compact navigation strip.
- Search fields arranged vertically or in compact two-column grids.
- A fixed bottom navigation bar on the homepage.
- Large tap targets for primary search actions.
- Promotional and package content in horizontal swipe/carousel patterns.
- Dense sections collapsed into one-column cards and expandable FAQ groups.

### 6.2 Desktop/expanded viewport

A desktop-width account page exposed:

- Full horizontal header navigation.
- Primary product links across the top.
- Support, country, and utility links.
- A larger central form container.
- Multi-column footer and directory content on the homepage.

### 6.3 Tablet

Tablet-specific CSS and breakpoint behavior could not be established conclusively in the current browser session. It should be inferred from a responsive implementation, not finalized as evidence until tablet screenshots and layout measurements are collected.

## 7. Technical Observations

### 7.1 Publicly observable technologies

- The public pages use rendered DOM, Angular-style `_ngcontent-*` attributes, responsive images, carousel libraries, and route-based navigation.
- The name "Swiper" appears in console warnings on hotel pages.
- Google Tag Manager, Google Analytics/Ads, Facebook OAuth/SDK, YouTube embeds, and cookie/consent integrations are visible.
- Public routes include mixed server-rendered and client-enhanced behavior; route transitions and product-specific pages are not uniform in URL structure.

### 7.2 Routing patterns

Observed route patterns:

- Homepage: `/`
- Flights: `/flights.html`
- Hotels: `/hotels/`
- Trains: `/trains/` redirects to `/railways/`
- Bus: `/bus/`
- Holidays: `/holidays/`
- Cabs: `/cabs/`
- Activities: `/activities/`
- Visa: `/visa-booking/`
- Account: `/MyBooking/profile` on a separate host

This is a hybrid of REST-style public routes, legacy HTML routes, and SPA-like client rendering.

### 7.3 Validation and interaction

Observed interaction patterns:

- Disabled login Continue button until text is entered.
- Calendar/date controls.
- Dropdown or custom option controls.
- Radio-like trip and fare-category controls.
- Horizontal destination/package carousels.
- Expandable FAQ questions.
- Route search and external booking-management navigation.
- Separate prompts for guest and registered users.

### 7.4 Loading, errors, and third-party behavior

Observed:

- Aborted third-party marketing and image requests.
- A 400-level resource failure.
- A 404 resource failure on a booking-management page.
- JavaScript errors on the account route caused by missing page elements or third-party assets.
- Cookie and storage-access restrictions.
- Fallback or delayed content when external scripts or images were unavailable.
- Incomplete image loads were visible in some snapshots.

These are observations of this public browser environment and do not establish backend availability or production reliability.

### 7.5 API observation boundary

No legitimate, stable public API contract was verified. Candidate endpoint domains or private request payloads were not collected or reverse-engineered. The independent platform should define its own backend API based on functional requirements rather than copying EaseMyTrip APIs.

## 8. User Journey Diagrams

### 8.1 Flight booking journey

```mermaid
flowchart TD
    A[Homepage] --> B[Select Flights]
    B --> C{Trip type}
    C --> C1[One Way]
    C --> C2[Round Trip]
    C --> C3[Multicity]
    C1 --> D[Enter origin]
    C2 --> D
    C3 --> D
    D --> E[Enter destination]
    E --> F[Select departure date]
    F --> G{Round trip?}
    G -->|Yes| H[Select return date]
    G -->|No| I[Select travellers]
    H --> I
    I --> J[Select cabin class]
    J --> K[Optional special fare]
    K --> L[Search Flights]
    L --> M[Compare flights, fares and itineraries]
    M --> N[Select flight]
    N --> O[Passenger details]
    O --> P[Add-ons and payment]
    P --> Q[Confirmation and booking management]
```

### 8.2 Hotel booking journey

```mermaid
flowchart TD
    A[Homepage or Hotels tab] --> B[Enter destination or hotel]
    B --> C[Select check-in date]
    C --> D[Select check-out date]
    D --> E[Configure rooms and guests]
    E --> F[Optional deal flags]
    F --> G[Search Hotels]
    G --> H[Filter by price, rating, location and amenities]
    H --> I[Open hotel detail]
    I --> J[Select room]
    J --> K[Guest details]
    K --> L[Payment]
    L --> M[Confirmation and cancellation management]
```

### 8.3 Train booking journey

```mermaid
flowchart TD
    A[Homepage or Trains tab] --> B[From station]
    B --> C[To station]
    C --> D[Departure date]
    D --> E[Search Trains]
    E --> F[Select train and class]
    F --> G[Passenger and quota details]
    G --> H[Payment]
    H --> I[Ticket confirmation]
```

### 8.4 Bus booking journey

```mermaid
flowchart TD
    A[Homepage or Bus tab] --> B[Source city]
    B --> C[Destination city]
    C --> D[Journey date]
    D --> E[Search buses]
    E --> F[Compare operators, seats and amenities]
    F --> G[Select boarding and dropping points]
    G --> H[Choose seats]
    H --> I[Passenger details]
    I --> J[Payment]
    J --> K[Ticket confirmation]
```

### 8.5 Holiday booking journey

```mermaid
flowchart TD
    A[Holidays landing page] --> B[Enter dream destination]
    B --> C[Browse or search packages]
    C --> D[Filter destination, duration or package type]
    D --> E[Open package]
    E --> F[Review itinerary and inclusions]
    F --> G[Customize travellers and dates]
    G --> H[Lead or checkout]
    H --> I[Payment or agent confirmation]
```

### 8.6 Cab booking journey

```mermaid
flowchart TD
    A[Cab landing page] --> B{Booking mode}
    B --> B1[Outstation one way]
    B --> B2[Outstation round trip]
    B --> B3[Hourly]
    B --> B4[Airport transfer]
    B1 --> C[Pickup and destination]
    B2 --> C
    B3 --> C
    B4 --> C
    C --> D[Pickup date and time]
    D --> E[Search available cabs]
    E --> F[Compare vehicle and fare]
    F --> G[Passenger details]
    G --> H[Payment]
    H --> I[Trip confirmation]
```

### 8.7 Login and guest booking journey

```mermaid
flowchart TD
    A[Profile or account entry] --> B{User type}
    B -->|Registered| C[Enter mobile or email]
    C --> D[Continue]
    D --> E[OTP or password verification]
    E --> F[Authenticated account]
    B -->|Guest| G[Enter booking/reference ID]
    G --> H[Enter booking email]
    H --> I[Submit]
    I --> J[Reservation retrieval]
    B -->|OAuth| K[Google or Facebook login]
    K --> F
```

## 9. Functional Requirements for an Independent Platform

### 9.1 Shared account and navigation

- Responsive top navigation and mobile bottom navigation.
- Persistent core product switcher.
- Login, logout, profile, wallet, and booking-history access.
- Guest booking lookup.
- Support and notifications.
- Locale and region selection.

### 9.2 Flights

- Search for one-way, round-trip, and multicity itineraries.
- Airport autocomplete and origin/destination swap.
- Cabin and traveller selection.
- Date validation and minimum/maximum booking-date rules.
- Special-fare categories.
- Filter and sort by price, duration, stops, airline, departure time, and baggage.
- Fare rules and cancellation/refund views.
- Add-ons, passenger forms, seat selection, and payment.
- Itinerary, ticket, cancellation, and rescheduling flows.

### 9.3 Hotels

- Destination, hotel, and landmark autocomplete.
- Check-in/check-out validation.
- Room and guest configuration.
- Hotel and room inventory search.
- Filters for price, rating, location, amenities, and hotel category.
- Property detail, room detail, map, cancellation policy, and review views.
- Coupon, tax, and final-price breakdown.
- Guest details and payment.
- Booking, cancellation, and refund management.

### 9.4 Trains

- Station autocomplete and route swap.
- Travel date and quick-date selection.
- Train list, schedule, duration, class, and quota selection.
- Passenger details and traveller management.
- PNR lookup and live status.
- Refund/cancellation rules and confirmation.

### 9.5 Bus

- City route search.
- Date selection.
- Operator, schedule, duration, type, and seat filters.
- Boarding/droping point selection.
- Seat map and fare selection.
- Passenger details and payment.

### 9.6 Holidays

- Destination and package search.
- Package duration, category, theme, and budget filters.
- Destination, itinerary, inclusion, exclusion, pricing, hotel, and transfer details.
- Traveller and date customization.
- Lead capture or booking checkout.
- Package enquiry and chat support.

### 9.7 Cabs

- Outstation one-way and round-trip search.
- Hourly/local and airport transfer modes.
- Pickup/drop location geocoding.
- Date and time selection.
- Vehicle category and fare comparison.
- Toll, tax, and inclusion breakdown.
- Pickup instructions and passenger details.

### 9.8 Cross-cutting

- Search validation and accessible error messages.
- Loading skeletons and timeout states.
- Empty, no-results, and retry states.
- Cancellation/refund and booking management.
- Multi-currency and region support if required.
- Analytics, consent, notifications, support, and auditability.
- Accessibility, keyboard operation, and screen-reader-friendly controls.

## 10. Recommended Technology Stack

### 10.1 Frontend

- Next.js or equivalent SSR/CSR application.
- React and TypeScript.
- Component library based on Radix UI or a similarly accessible headless foundation.
- Tailwind CSS or a comparable design-token implementation.
- React Query or equivalent for server-state caching.
- Zod or equivalent for form schemas.
- Internationalization and locale formatting support.
- PWA support if mobile app-like behavior is a product goal.

### 10.2 Backend

- Modular Node.js/NestJS, Java/Spring, or Go backend.
- REST APIs for web/mobile clients and/or GraphQL if strongly justified.
- Background workers for inventory sync, notifications, ticketing, and retries.
- Redis for caching, rate limits, and short-lived state.
- Message broker for asynchronous supplier operations.
- Idempotency keys for payments and booking submissions.

### 10.3 Data

- PostgreSQL for transactional booking and account data.
- Elasticsearch/OpenSearch for destination and supplier search if volume requires it.
- Object storage for user-independent generated documents and receipts.
- Cache/CDN for public content and static assets.
- Separate read models for search and listing results.

### 10.4 Infrastructure

- CDN and WAF.
- Containerized deployment.
- Managed secrets and environment configuration.
- Full observability: tracing, metrics, structured logs, and alerts.
- PCI-compliant payment handling through a provider; do not store raw card details.

## 11. Database Design Suggestions

The following entities are conceptual only.

| Entity | Key fields |
|---|---|
| User | id, phone, email, status, locale, created_at |
| IdentityProvider | id, user_id, provider, provider_subject |
| Traveler | id, user_id, name, dob, gender, identity_reference, phone, email |
| Booking | id, user_id, booking_type, status, supplier, supplier_ref, total, currency, created_at |
| BookingTraveller | booking_id, traveler_id, traveller_snapshot |
| FlightOption | supplier_id, route, carrier, flight_number, departure, arrival, fare_key |
| FlightSegment | flight_option_id, from, to, departure, arrival, sequence |
| HotelProperty | id, name, location, coordinates, rating, supplier_refs |
| HotelRoomInventory | property_id, room_type, date, quantity, price, cancellation_policy |
| TrainJourney | route, train_number, date, class, quota, supplier_ref |
| BusTrip | route_id, operator_id, departure, arrival, bus_type |
| SeatInventory | trip_id, seat_id, status, fare |
| HolidayPackage | id, title, destination, duration, base_price, itinerary_json |
| CabRoute | id, mode, origin, destination, pickup_latitude, pickup_longitude |
| CabFare | route_id, vehicle_type, date_range, fare, inclusions |
| Payment | id, booking_id, provider, provider_ref, amount, status, idempotency_key |
| Refund | id, payment_id, amount, reason, status, provider_ref |
| Address/Location | id, country, region, city, postal_code, latitude, longitude |
| Promotion | id, code, type, value, eligibility, validity, usage_limit |
| BookingEvent | id, booking_id, event_type, payload, created_at |

Important requirements:

- Store immutable booking snapshots where supplier data can change.
- Use optimistic locks or inventory reservation tokens.
- Store all monetary values in integer minor units or a decimal type.
- Separate current booking state from audit/event history.
- Prevent one-time payment or booking submission duplicate processing.

## 12. Third-Party API Requirements

Independent suppliers and providers would be required for:

- Flight GDS/NDC or airline inventory.
- Hotel bed-bank or hotel supplier APIs.
- IRCTC/rail-authorized integration or approved rail provider.
- Bus operator aggregation or approved bus inventory.
- Cab fleet or taxi aggregation.
- Holiday package inventory and tour operators.
- Geocoding and location search.
- Payment gateway and refund operations.
- OTP/SMS and email notification providers.
- Push notifications.
- Identity OAuth providers if required.
- Maps and route/distance providers.
- Analytics and consent management.
- Customer support and chat.
- Fraud, risk, tax, invoice, and regulatory integrations where applicable.

No direct EaseMyTrip API or proprietary integration should be reproduced.

## 13. Visual Evidence Captured

The browser session produced live screenshots of:

- EaseMyTrip homepage in compact/mobile presentation.
- Hotels public search page.
- Train public search page.
- Bus public search page.
- Holiday public search page.
- Cabs public search page.
- Account login and guest-reservation page.

The screenshot files were not persisted to disk in this inspection session; the report documents the visible sections and controls observed at capture time. If required, a future pass should save original screenshots with viewport dimensions and timestamps.

## 14. Recommended Independent Brand and UX Direction

Build from the general interaction patterns rather than recreating branding:

- Keep a focused four-to-six-product switcher.
- Use an accessible search-card hierarchy.
- Use clear origin/destination and date controls.
- Use a strong primary action.
- Separate optional preferences from required fields.
- Use destination/package cards for discovery.
- Preserve transparent price and policy details.
- Provide strong loading, empty, error, and timeout states.
- Use a consistent mobile and desktop component system.
- Avoid EaseMyTrip names, logos, marketing copy, promotional images, or proprietary visual assets.
