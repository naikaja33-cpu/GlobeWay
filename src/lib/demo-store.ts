import type { Category, Currency } from "@/lib/catalog";
import { writeDemoStorage } from "@/lib/use-demo-storage";

export interface DemoBooking {
  reference: string;
  productId: string;
  category: Category;
  productName: string;
  itemOption?: string;
  rooms?: number;
  location: string;
  date: string;
  returnDate?: string;
  total: number;
  currency: Currency;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  status: "awaiting_payment" | "demo_confirmed" | "cancel_request";
  createdAt: string;
}

export interface DemoUser {
  name: string;
  email: string;
  phone: string;
  travellers?: string[];
}

export const BOOKINGS_KEY = "globeway.demo.bookings";
export const USER_KEY = "globeway.demo.user";
export const WISHLIST_KEY = "globeway.demo.wishlist";
export const CURRENCY_KEY = "globeway.demo.currency";

export const readBookings = (): DemoBooking[] => {
  const value = window.localStorage.getItem(BOOKINGS_KEY);
  return value ? (JSON.parse(value) as DemoBooking[]) : [];
};

export const writeBooking = (booking: DemoBooking) => {
  const bookings = readBookings();
  const next = [booking, ...bookings.filter((item) => item.reference !== booking.reference)];
  writeDemoStorage(BOOKINGS_KEY, JSON.stringify(next));
};

export const findBooking = (reference: string) =>
  readBookings().find((booking) => booking.reference === reference);

export const readUser = (): DemoUser | null => {
  const value = window.localStorage.getItem(USER_KEY);
  return value ? (JSON.parse(value) as DemoUser) : null;
};

export const readWishlist = (): string[] => {
  const value = window.localStorage.getItem(WISHLIST_KEY);
  return value ? (JSON.parse(value) as string[]) : [];
};
