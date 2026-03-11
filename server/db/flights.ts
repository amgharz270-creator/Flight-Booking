// server/db/bookings.ts
import { and, eq, desc, sql, gte, lte } from "drizzle-orm";
import { getDb } from "../_core/db";
import { bookings, flights, users, type Booking, type InsertBooking, type Flight } from "../../drizzle/schema";

export interface CreateBookingParams {
  userId: number;
  flightId: number;
  passengers: InsertBooking["passengers"];
  totalPrice: number;
  specialRequests?: string;
}

export async function createBooking(params: CreateBookingParams): Promise<{ bookingNumber: string; id: number }> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Generate unique booking number
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  const bookingNumber = `FB${timestamp}${random}`;

  const result = await db.insert(bookings).values({
    bookingNumber,
    userId: params.userId,
    flightId: params.flightId,
    passengers: params.passengers,
    totalPrice: params.totalPrice,
    specialRequests: params.specialRequests,
    status: "confirmed",
  });

  return {
    bookingNumber,
    id: Number(result.insertId),
  };
}

export async function getBookingsByUserId(userId: number, filter?: "upcoming" | "past"): Promise<Booking[]> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const query = db
    .select()
    .from(bookings)
    .where(eq(bookings.userId, userId));

  if (filter === "upcoming") {
    // Join with flights to get departure time
    const now = new Date();
    query.where(
      and(
        eq(bookings.userId, userId),
        sql`EXISTS (
          SELECT 1 FROM flights WHERE flights.id = bookings.flightId
          AND flights.departureTime > ${now}
        )`
      )
    );
  } else if (filter === "past") {
    const now = new Date();
    query.where(
      and(
        eq(bookings.userId, userId),
        sql`EXISTS (
          SELECT 1 FROM flights WHERE flights.id = bookings.flightId
          AND flights.departureTime < ${now}
        )`
      )
    );
  }

  return query.orderBy(desc(bookings.createdAt));
}

export async function getBookingById(id: number): Promise<(Booking & { flight?: Flight }) | null> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select({
      booking: bookings,
      flight: flights,
    })
    .from(bookings)
    .leftJoin(flights, eq(bookings.flightId, flights.id))
    .where(eq(bookings.id, id))
    .limit(1);

  if (!result[0]) return null;

  return {
    ...result[0].booking,
    flight: result[0].flight,
  };
}

export async function getBookingByNumber(bookingNumber: string): Promise<(Booking & { flight?: Flight }) | null> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select({
      booking: bookings,
      flight: flights,
    })
    .from(bookings)
    .leftJoin(flights, eq(bookings.flightId, flights.id))
    .where(eq(bookings.bookingNumber, bookingNumber))
    .limit(1);

  if (!result[0]) return null;

  return {
    ...result[0].booking,
    flight: result[0].flight,
  };
}

export async function cancelBooking(id: number): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(bookings)
    .set({
      status: "cancelled",
      cancelledAt: new Date(),
    })
    .where(eq(bookings.id, id));
}

export async function updateBookingStatus(id: number, status: Booking["status"]): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(bookings)
    .set({ status })
    .where(eq(bookings.id, id));
}