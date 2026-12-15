export const categories = [
  { id: "flight", label: "Flights", icon: "Plane", placeholder: "City or airport" },
  { id: "hotel", label: "Hotels", icon: "Hotel", placeholder: "City, area or hotel" },
  { id: "train", label: "Trains", icon: "TrainFront", placeholder: "Station or city" },
  { id: "bus", label: "Bus", icon: "BusFront", placeholder: "City or bus stop" },
  { id: "cab", label: "Cabs", icon: "CarFront", placeholder: "Pickup location" },
  { id: "holiday", label: "Holidays", icon: "Palmtree", placeholder: "Where do you want to go?" },
  { id: "activity", label: "Activities", icon: "Ticket", placeholder: "City or experience" },
] as const;

export type Category = (typeof categories)[number]["id"];
export type SortMode = "recommended" | "cheapest" | "fastest" | "top-rated";

export interface Product {
  id: string;
  category: Category;
  name: string;
  subtitle: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge: string;
  tags: string[];
  duration: string;
  provider: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  stops: number;
  baggage: string;
  stars: number;
  amenities: string[];
  policies: string[];
  itinerary: string[];
  inclusions: string[];
  exclusions: string[];
  capacity: string;
  vehicleType: string;
  boarding: string;
  dropping: string;
  seatCount: number;
}

const photos = {
  coast: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
  city: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85",
  hills: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
  hotel: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85",
  oldTown: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=85",
  desert: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=85",
  forest: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85",
  lake: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
  food: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85",
  rail: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=85",
  road: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=85",
  museum: "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=1200&q=85",
};

const createProduct = (
  item: Omit<Product, "amenities" | "policies" | "itinerary" | "inclusions" | "exclusions" | "capacity" | "vehicleType" | "boarding" | "dropping" | "seatCount" | "baggage" | "stops" | "stars" | "from" | "to" | "departure" | "arrival"> &
    Partial<Pick<Product, "amenities" | "policies" | "itinerary" | "inclusions" | "exclusions" | "capacity" | "vehicleType" | "boarding" | "dropping" | "seatCount" | "baggage" | "stops" | "stars" | "from" | "to" | "departure" | "arrival">>,
): Product => ({
  ...item,
  amenities: item.amenities ?? ["Flexible dates", "Instant confirmation"],
  policies: item.policies ?? ["Demo cancellation policy: review before continuing."],
  itinerary: item.itinerary ?? ["Day 1 · Arrive and explore at your own pace.", "Day 2 · Enjoy a locally inspired experience."],
  inclusions: item.inclusions ?? ["Sample itinerary", "Local support"],
  exclusions: item.exclusions ?? ["Personal expenses", "Optional upgrades"],
  capacity: item.capacity ?? "1–3 guests",
  vehicleType: item.vehicleType ?? "Standard",
  boarding: item.boarding ?? "Central pickup point",
  dropping: item.dropping ?? "City centre",
  seatCount: item.seatCount ?? 12,
  baggage: item.baggage ?? "1 cabin bag",
  stops: item.stops ?? 0,
  stars: item.stars ?? 0,
  from: item.from ?? item.location,
  to: item.to ?? item.location,
  departure: item.departure ?? "08:30",
  arrival: item.arrival ?? "11:15",
});

export const products: Product[] = [
  createProduct({ id: "flt-aurora", category: "flight", name: "Aurora Air · GW 204", subtitle: "Comfortable nonstop connection", location: "New York → London", price: 428, rating: 4.7, reviewCount: 1284, image: photos.city, badge: "Best value", tags: ["Nonstop", "Morning", "Aurora Air", "International"], duration: "7h 05m", provider: "Aurora Air", from: "New York (JFK)", to: "London (LHR)", departure: "09:10", arrival: "21:15", baggage: "23 kg checked + cabin bag", amenities: ["Carry-on included", "Seat selection", "In-flight meals"] }),
  createProduct({ id: "flt-skyline", category: "flight", name: "Skyline Airways · GW 618", subtitle: "A relaxed one-stop journey", location: "Singapore → Tokyo", price: 364, rating: 4.5, reviewCount: 842, image: photos.coast, badge: "Popular", tags: ["1 stop", "Evening", "Skyline Airways"], duration: "9h 40m", provider: "Skyline Airways", from: "Singapore (SIN)", to: "Tokyo (HND)", departure: "18:20", arrival: "05:00", stops: 1, baggage: "20 kg checked + cabin bag", amenities: ["Carry-on included", "USB power", "Meal included"] }),
  createProduct({ id: "flt-northstar", category: "flight", name: "Northstar Air · GW 091", subtitle: "Early arrival, extra legroom", location: "Delhi → Dubai", price: 289, rating: 4.4, reviewCount: 614, image: photos.desert, badge: "Early bird", tags: ["Nonstop", "Morning", "Northstar Air"], duration: "3h 35m", provider: "Northstar Air", from: "Delhi (DEL)", to: "Dubai (DXB)", departure: "06:45", arrival: "09:50", baggage: "25 kg checked + cabin bag", amenities: ["Carry-on included", "Refreshment", "In-seat power"] }),
  createProduct({ id: "htl-bluehaven", category: "hotel", name: "Bluehaven House", subtitle: "Oceanfront boutique stay", location: "Lisbon, Portugal", price: 164, rating: 4.9, reviewCount: 326, image: photos.coast, badge: "Guest favourite", tags: ["5 star", "Pool", "Breakfast", "Free cancellation"], duration: "per night", provider: "GlobeWay Stays", stars: 5, amenities: ["Ocean-view pool", "Breakfast included", "Free Wi-Fi", "Airport shuttle"], policies: ["Free cancellation until 48 hours before arrival.", "Check-in from 15:00 · Check-out by 11:00."], capacity: "2 guests · 1 king bed" }),
  createProduct({ id: "htl-cedar", category: "hotel", name: "Cedar & Stone Retreat", subtitle: "A quiet hideaway among the hills", location: "Queenstown, New Zealand", price: 212, rating: 4.8, reviewCount: 212, image: photos.hills, badge: "Nature escape", tags: ["4 star", "Mountain view", "Spa", "Pet friendly"], duration: "per night", provider: "GlobeWay Stays", stars: 4, amenities: ["Mountain views", "Spa", "Fireplace lounge", "Free parking"], capacity: "2 guests · 1 queen bed" }),
  createProduct({ id: "htl-courtyard", category: "hotel", name: "The Courtyard Edit", subtitle: "Design-led stay in the heart of the city", location: "Jaipur, India", price: 96, rating: 4.6, reviewCount: 541, image: photos.oldTown, badge: "City favourite", tags: ["4 star", "City centre", "Restaurant", "Free cancellation"], duration: "per night", provider: "GlobeWay Stays", stars: 4, amenities: ["Rooftop restaurant", "Courtyard pool", "Free Wi-Fi", "Family rooms"], capacity: "2 guests · 1 king bed" }),
  createProduct({ id: "trn-coastal", category: "train", name: "Coastal Express · GW 7402", subtitle: "Scenic intercity rail", location: "Mumbai → Goa", price: 34, rating: 4.6, reviewCount: 316, image: photos.rail, badge: "Popular route", tags: ["AC", "Sleeper", "Window views"], duration: "9h 25m", provider: "GlobeRail Demo", from: "Mumbai Central", to: "Madgaon", departure: "06:15", arrival: "15:40", amenities: ["AC chair car", "Sleeper", "Pantry service"], baggage: "Standard passenger luggage" }),
  createProduct({ id: "trn-highland", category: "train", name: "Highland Limited · GW 1820", subtitle: "Comfortable overnight service", location: "London → Edinburgh", price: 48, rating: 4.7, reviewCount: 482, image: photos.hills, badge: "Great schedule", tags: ["Standard", "First class", "Direct"], duration: "4h 32m", provider: "GlobeRail Demo", from: "London King's Cross", to: "Edinburgh Waverley", departure: "08:00", arrival: "12:32", amenities: ["Wi-Fi", "Cafe car", "Power outlets"], baggage: "2 bags included" }),
  createProduct({ id: "trn-desert", category: "train", name: "Desert Star · GW 310", subtitle: "A relaxed cross-country journey", location: "Delhi → Jaipur", price: 19, rating: 4.3, reviewCount: 206, image: photos.desert, badge: "Value fare", tags: ["AC", "Sleeper", "Morning"], duration: "4h 18m", provider: "GlobeRail Demo", from: "New Delhi", to: "Jaipur Junction", departure: "07:05", arrival: "11:23", amenities: ["AC coach", "Seat reservation", "Refreshments"], baggage: "Standard passenger luggage" }),
  createProduct({ id: "bus-suntrail", category: "bus", name: "Suntrail Coaches", subtitle: "Modern overnight sleeper", location: "Bengaluru → Goa", price: 27, rating: 4.7, reviewCount: 638, image: photos.road, badge: "Top rated", tags: ["AC", "Sleeper", "Wi-Fi"], duration: "11h 20m", provider: "GlobeBus Demo", from: "Bengaluru Central", to: "Panaji Bus Terminal", departure: "20:30", arrival: "07:50", vehicleType: "AC sleeper", boarding: "Majestic Bus Stand · 20:10", dropping: "Panaji Terminal · 07:50", capacity: "Sleeper · 2 seats left", seatCount: 18 }),
  createProduct({ id: "bus-citylink", category: "bus", name: "Citylink Express", subtitle: "Air-conditioned reclining seats", location: "Pune → Mumbai", price: 12, rating: 4.5, reviewCount: 394, image: photos.city, badge: "Frequent service", tags: ["AC", "Seater", "Direct"], duration: "3h 45m", provider: "GlobeBus Demo", from: "Pune Station", to: "Mumbai Dadar", departure: "09:00", arrival: "12:45", vehicleType: "AC seater", boarding: "Shivajinagar Stop · 08:40", dropping: "Dadar Circle · 12:45", capacity: "Seater · 8 seats left", seatCount: 30 }),
  createProduct({ id: "bus-meadow", category: "bus", name: "Meadowline Travels", subtitle: "Comfortable non-AC sleeper", location: "Delhi → Jaipur", price: 16, rating: 4.2, reviewCount: 257, image: photos.oldTown, badge: "Budget pick", tags: ["Non-AC", "Sleeper", "Evening"], duration: "5h 10m", provider: "GlobeBus Demo", from: "Delhi ISBT", to: "Jaipur Bus Stand", departure: "22:15", arrival: "03:25", vehicleType: "Non-AC sleeper", boarding: "Kashmere Gate ISBT · 21:55", dropping: "Sindhi Camp · 03:25", capacity: "Sleeper · 5 seats left", seatCount: 22 }),
  createProduct({ id: "cab-electric", category: "cab", name: "Electric comfort", subtitle: "Quiet, zero-tailpipe-emission ride", location: "Airport transfer · Singapore", price: 38, rating: 4.8, reviewCount: 188, image: photos.city, badge: "Low emission", tags: ["Electric", "Airport", "3 seats"], duration: "45 min estimate", provider: "GlobeWay Mobility", vehicleType: "Electric sedan", capacity: "3 passengers · 2 bags", amenities: ["Meet-and-greet", "Flight tracking", "Bottled water"] }),
  createProduct({ id: "cab-comfort", category: "cab", name: "Premium comfort van", subtitle: "Room for family and luggage", location: "Airport transfer · Dubai", price: 54, rating: 4.7, reviewCount: 219, image: photos.desert, badge: "Family pick", tags: ["Van", "Airport", "6 seats"], duration: "35 min estimate", provider: "GlobeWay Mobility", vehicleType: "Premium van", capacity: "6 passengers · 5 bags", amenities: ["Child seat on request", "Meet-and-greet", "Flight tracking"] }),
  createProduct({ id: "cab-city", category: "cab", name: "City day explorer", subtitle: "Flexible 8-hour local rental", location: "Local rental · Mumbai", price: 72, rating: 4.6, reviewCount: 352, image: photos.oldTown, badge: "Flexible", tags: ["Local rental", "8 hours", "Sedan"], duration: "8 hours · 80 km", provider: "GlobeWay Mobility", vehicleType: "Comfort sedan", capacity: "4 passengers · 2 bags", amenities: ["English-speaking driver", "Air conditioning", "Flexible stops"] }),
  createProduct({ id: "cab-outstation", category: "cab", name: "Outstation one-way", subtitle: "A private ride between two cities", location: "Delhi → Jaipur", price: 88, rating: 4.6, reviewCount: 143, image: photos.road, badge: "One-way fare", tags: ["Outstation one-way", "Sedan", "Private ride"], duration: "5h 10m estimate", provider: "GlobeWay Mobility", from: "Delhi city", to: "Jaipur city", vehicleType: "Comfort sedan", capacity: "3 passengers · 2 bags", amenities: ["Door-to-door pickup", "Air conditioning", "Driver allowance included"] }),
  createProduct({ id: "cab-roundtrip", category: "cab", name: "Outstation round-trip", subtitle: "A flexible return journey", location: "Mumbai → Pune", price: 128, rating: 4.5, reviewCount: 126, image: photos.road, badge: "Return journey", tags: ["Outstation round-trip", "SUV", "Flexible return"], duration: "2 days · sample", provider: "GlobeWay Mobility", from: "Mumbai city", to: "Pune city", vehicleType: "Comfort SUV", capacity: "5 passengers · 4 bags", amenities: ["Round-trip allowance", "Air conditioning", "Flexible stops"] }),
  createProduct({ id: "hol-bali", category: "holiday", name: "Bali, beyond the beach", subtitle: "Temples, rice terraces and island time", location: "Bali, Indonesia", price: 980, rating: 4.9, reviewCount: 156, image: photos.coast, badge: "5 days · 4 nights", tags: ["Island", "Culture", "Breakfast"], duration: "5 days · 4 nights", provider: "GlobeWay Journeys", itinerary: ["Day 1 · Welcome and sunset by the coast.", "Day 2 · Ubud market and rice terrace visit.", "Day 3 · Temple trail and local cooking session.", "Day 4 · Choose an island or spa day.", "Day 5 · Breakfast and departure."], inclusions: ["4 nights in a boutique stay", "Daily breakfast", "Airport transfers", "Two guided experiences"], exclusions: ["International flights", "Travel insurance", "Personal expenses"] }),
  createProduct({ id: "hol-alpine", category: "holiday", name: "Alpine lakes & slow mornings", subtitle: "A scenic escape with a little adventure", location: "Lucerne, Switzerland", price: 1460, rating: 4.8, reviewCount: 98, image: photos.lake, badge: "6 days · 5 nights", tags: ["Mountains", "Lake", "Rail pass"], duration: "6 days · 5 nights", provider: "GlobeWay Journeys", itinerary: ["Day 1 · Arrive in Lucerne.", "Day 2 · Old town and lakeside walk.", "Day 3 · Mountain railway excursion.", "Day 4 · Lake cruise and free time.", "Day 5 · Choose a village day trip.", "Day 6 · Breakfast and departure."], inclusions: ["5 nights in a central hotel", "Breakfast", "Regional rail pass", "Lake cruise"], exclusions: ["Flights", "Lunch and dinner", "Optional mountain activities"] }),
  createProduct({ id: "hol-rajasthan", category: "holiday", name: "Colours of Rajasthan", subtitle: "Forts, crafts and desert skies", location: "Jaipur & Jodhpur, India", price: 620, rating: 4.7, reviewCount: 221, image: photos.desert, badge: "7 days · 6 nights", tags: ["Culture", "Heritage", "Private transfer"], duration: "7 days · 6 nights", provider: "GlobeWay Journeys", itinerary: ["Day 1 · Arrive in Jaipur.", "Day 2 · Forts and pink-city lanes.", "Day 3 · Drive to Jodhpur.", "Day 4 · Blue city and local crafts.", "Day 5 · Desert village experience.", "Day 6 · Open day for a guided add-on.", "Day 7 · Departure."], inclusions: ["6 nights in heritage stays", "Breakfast", "Intercity transfers", "Local guide on two days"], exclusions: ["Flights", "Entry tickets", "Meals not listed"] }),
  createProduct({ id: "act-food", category: "activity", name: "Market-to-table food walk", subtitle: "A small-group taste of local life", location: "Lisbon, Portugal", price: 42, rating: 4.9, reviewCount: 84, image: photos.food, badge: "Local favourite", tags: ["Food", "Small group", "3 hours"], duration: "3 hours", provider: "GlobeWay Experiences", itinerary: ["Meet your local host.", "Visit a neighbourhood market.", "Taste regional dishes and finish with coffee."], inclusions: ["Local host", "Tastings", "Market walk"], exclusions: ["Hotel pickup", "Additional purchases"] }),
  createProduct({ id: "act-museum", category: "activity", name: "Architecture after-hours", subtitle: "An intimate guided museum visit", location: "London, United Kingdom", price: 56, rating: 4.8, reviewCount: 112, image: photos.museum, badge: "Limited group", tags: ["Culture", "Guided tour", "2 hours"], duration: "2 hours", provider: "GlobeWay Experiences", itinerary: ["Meet at the main entrance.", "Explore selected galleries with a local guide.", "Finish with a short Q&A."], inclusions: ["Timed entry", "Expert guide", "Audio support"], exclusions: ["Transport", "Food and drink"] }),
  createProduct({ id: "act-coast", category: "activity", name: "Coastal trail & hidden coves", subtitle: "A gentle guided walk above the sea", location: "Madeira, Portugal", price: 35, rating: 4.7, reviewCount: 76, image: photos.coast, badge: "Small group", tags: ["Outdoors", "Coastal", "4 hours"], duration: "4 hours", provider: "GlobeWay Experiences", itinerary: ["Meet your guide at the trailhead.", "Walk a coastal route with scenic pauses.", "Finish at a quiet cove."], inclusions: ["Local guide", "Trail briefing", "Water refill"], exclusions: ["Transport to meeting point", "Meals"] }),
];

export const destinations = [
  { name: "Lisbon", country: "Portugal", image: photos.oldTown, style: "Europe · Culture" },
  { name: "Kyoto", country: "Japan", image: photos.city, style: "Asia · Culture" },
  { name: "Bali", country: "Indonesia", image: photos.coast, style: "Asia · Island life" },
  { name: "Queenstown", country: "New Zealand", image: photos.hills, style: "Oceania · Outdoors" },
  { name: "Dubai", country: "United Arab Emirates", image: photos.desert, style: "Middle East · City breaks" },
  { name: "Jaipur", country: "India", image: photos.oldTown, style: "India · Heritage" },
  { name: "Lucerne", country: "Switzerland", image: photos.lake, style: "Europe · Mountains" },
  { name: "Vancouver", country: "Canada", image: photos.forest, style: "Americas · Nature" },
];

export const domesticDestinations = [
  { name: "Mumbai", country: "India", image: photos.city, style: "Coastal city" },
  { name: "Goa", country: "India", image: photos.coast, style: "Beach break" },
  { name: "Jaipur", country: "India", image: photos.oldTown, style: "Heritage" },
  { name: "Manali", country: "India", image: photos.hills, style: "Mountain air" },
  { name: "Kochi", country: "India", image: photos.lake, style: "Culture & coast" },
  { name: "Delhi", country: "India", image: photos.city, style: "Capital stories" },
];

export const categoryLabels: Record<Category, string> = {
  flight: "Flights",
  hotel: "Hotels",
  train: "Trains",
  bus: "Bus",
  cab: "Cabs",
  holiday: "Holidays",
  activity: "Activities",
};

export const categoryPath = (category: Category) => `/search?category=${category}`;

export const getProduct = (id: string) => products.find((product) => product.id === id);

export const getProducts = (category: Category) =>
  products.filter((product) => product.category === category);

export const currencies = {
  INR: { symbol: "₹", label: "INR", rate: 83 },
  USD: { symbol: "$", label: "USD", rate: 1 },
  EUR: { symbol: "€", label: "EUR", rate: 0.92 },
  GBP: { symbol: "£", label: "GBP", rate: 0.79 },
  AED: { symbol: "د.إ", label: "AED", rate: 3.67 },
  SGD: { symbol: "S$", label: "SGD", rate: 1.35 },
} as const;

export type Currency = keyof typeof currencies;

export const formatMoney = (amount: number, currency: Currency = "USD") => {
  const { symbol, rate } = currencies[currency];
  const converted = Math.round(amount * rate);
  return `${symbol}${converted.toLocaleString("en-US")}`;
};

export const formatDate = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return value;
  return new Intl.DateTimeFormat(undefined, { year: "numeric", month: "short", day: "numeric" }).format(new Date(year, month - 1, day));
};

export const getStayNights = (checkIn: string, checkOut: string) => {
  const start = Date.parse(`${checkIn}T00:00:00Z`);
  const end = Date.parse(`${checkOut}T00:00:00Z`);
  const nights = Math.round((end - start) / 86_400_000);
  return Number.isFinite(nights) && nights > 0 ? nights : 2;
};

