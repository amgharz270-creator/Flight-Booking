// tests/auth.integration.test.ts
import { describe, expect, it } from "vitest";
import { appRouter } from "../server/routers";
import { createContext } from "../server/_core/context";

describe("Authentication Integration", () => {
  it("should allow public access to flight search", async () => {
    const ctx = await createContext({ req: {} as any, res: {} as any });
    const caller = appRouter.createCaller(ctx);
    
    const result = await caller.flights.search({
      fromCode: "JFK",
      toCode: "LAX",
      departureDate: new Date(),
    });
    
    expect(result.flights).toBeDefined();
  });

  it("should reject booking creation without auth", async () => {
    const ctx = await createContext({ req: {} as any, res: {} as any });
    const caller = appRouter.createCaller(ctx);
    
    await expect(
      caller.bookings.create({
        flightId: 1,
        passengers: [],
      })
    ).rejects.toThrow("UNAUTHORIZED");
  });
});