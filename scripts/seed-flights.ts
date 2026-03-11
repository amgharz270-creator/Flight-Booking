// scripts/seed-flights.ts
import "dotenv/config";
import { drizzle } from "drizzle-orm/mysql2";
import { flights } from "../drizzle/schema";

async function seedFlights() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required");
  }

  const db = drizzle(process.env.DATABASE_URL);

  const sampleFlights = [
    {
      airline: "SkyWings Airlines",
      flightNumber: "SW101",
      departureCode: "JFK",
      departureCity: "New York",
      departureTime: new Date("2026-04-15T08:00:00Z"),
      arrivalCode: "LAX",
      arrivalCity: "Los Angeles",
      arrivalTime: new Date("2026-04-15T13:30:00Z"),
      duration: 330,
      stops: 0,
      price: "245.00",
      availableSeats: 50,
      aircraft: "Boeing 737-800",
      baggageAllowance: JSON.stringify({ carryOn: 1, checked: 1, weightLimit: 23 }),
    },
    {
      airline: "BlueSky Express",
      flightNumber: "BS202",
      departureCode: "JFK",
      departureCity: "New York",
      departureTime: new Date("2026-04-15T10:15:00Z"),
      arrivalCode: "LAX",
      arrivalCity: "Los Angeles",
      arrivalTime: new Date("2026-04-15T15:45:00Z"),
      duration: 330,
      stops: 1,
      price: "189.00",
      availableSeats: 35,
      aircraft: "Airbus A320",
      baggageAllowance: JSON.stringify({ carryOn: 1, checked: 0, weightLimit: 0 }),
    },
    {
      airline: "AeroConnect",
      flightNumber: "AC303",
      departureCode: "JFK",
      departureCity: "New York",
      departureTime: new Date("2026-04-15T14:30:00Z"),
      arrivalCode: "LAX",
      arrivalCity: "Los Angeles",
      arrivalTime: new Date("2026-04-15T20:00:00Z"),
      duration: 330,
      stops: 0,
      price: "320.00",
      availableSeats: 42,
      aircraft: "Boeing 787 Dreamliner",
      baggageAllowance: JSON.stringify({ carryOn: 2, checked: 2, weightLimit: 32 }),
    },
    {
      airline: "GlobalAir",
      flightNumber: "GA404",
      departureCode: "JFK",
      departureCity: "New York",
      departureTime: new Date("2026-04-15T18:00:00Z"),
      arrivalCode: "LAX",
      arrivalCity: "Los Angeles",
      arrivalTime: new Date("2026-04-15T23:30:00Z"),
      duration: 330,
      stops: 2,
      price: "156.00",
      availableSeats: 28,
      aircraft: "Boeing 737 MAX",
      baggageAllowance: JSON.stringify({ carryOn: 1, checked: 0, weightLimit: 0 }),
    },
  ];

  console.log("Seeding flights...");
  
  for (const flight of sampleFlights) {
    await db.insert(flights).values(flight);
    console.log(`Added flight: ${flight.flightNumber}`);
  }

  console.log("Seeding complete!");
}

seedFlights().catch(console.error);