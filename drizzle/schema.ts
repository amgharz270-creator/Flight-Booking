// drizzle/schema.ts
import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, json, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Add your tables here
export const flights = mysqlTable("flights", {
  id: int("id").autoincrement().primaryKey(),
  airline: varchar("airline", { length: 100 }).notNull(),
  flightNumber: varchar("flightNumber", { length: 20 }).notNull().unique(),
  departureCode: varchar("departureCode", { length: 3 }).notNull(),
  departureCity: varchar("departureCity", { length: 100 }).notNull(),
  departureTime: timestamp("departureTime").notNull(),
  arrivalCode: varchar("arrivalCode", { length: 3 }).notNull(),
  arrivalCity: varchar("arrivalCity", { length: 100 }).notNull(),
  arrivalTime: timestamp("arrivalTime").notNull(),
  duration: int("duration").notNull(), // in minutes
  stops: int("stops").default(0).notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default("USD").notNull(),
  availableSeats: int("availableSeats").notNull(),
  aircraft: varchar("aircraft", { length: 50 }),
  baggageAllowance: json("baggageAllowance").$type<{
    carryOn: number;
    checked: number;
    weightLimit: number;
  }>(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Flight = typeof flights.$inferSelect;
export type InsertFlight = typeof flights.$inferInsert;

export const bookings = mysqlTable("bookings", {
  id: int("id").autoincrement().primaryKey(),
  bookingNumber: varchar("bookingNumber", { length: 20 }).notNull().unique(),
  userId: int("userId").notNull(),
  flightId: int("flightId").notNull(),
  status: mysqlEnum("status", ["confirmed", "cancelled", "completed", "pending"]).default("confirmed").notNull(),
  passengers: json("passengers").$type<Array<{
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    passportNumber?: string;
    seatNumber?: string;
  }>>().notNull(),
  totalPrice: decimal("totalPrice", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default("USD").notNull(),
  paymentMethod: varchar("paymentMethod", { length: 50 }),
  paymentId: varchar("paymentId", { length: 100 }),
  specialRequests: text("specialRequests"),
  checkInTime: timestamp("checkInTime"),
  cancelledAt: timestamp("cancelledAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = typeof bookings.$inferInsert;

export const searches = mysqlTable("searches", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  fromCode: varchar("fromCode", { length: 3 }).notNull(),
  toCode: varchar("toCode", { length: 3 }).notNull(),
  fromCity: varchar("fromCity", { length: 100 }).notNull(),
  toCity: varchar("toCity", { length: 100 }).notNull(),
  departureDate: timestamp("departureDate").notNull(),
  returnDate: timestamp("returnDate"),
  passengers: int("passengers").default(1).notNull(),
  tripType: mysqlEnum("tripType", ["oneway", "roundtrip"]).default("oneway").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Search = typeof searches.$inferSelect;
export type InsertSearch = typeof searches.$inferInsert;

export const payments = mysqlTable("payments", {
  id: int("id").autoincrement().primaryKey(),
  bookingId: int("bookingId").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default("USD").notNull(),
  status: mysqlEnum("status", ["pending", "completed", "failed", "refunded"]).default("pending").notNull(),
  paymentMethod: varchar("paymentMethod", { length: 50 }).notNull(),
  paymentIntentId: varchar("paymentIntentId", { length: 100 }),
  receiptUrl: varchar("receiptUrl", { length: 500 }),
  errorMessage: text("errorMessage"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = typeof payments.$inferInsert;