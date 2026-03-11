// server/routers/flightRouter.ts
import { z } from "zod";
import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import * as db from "../db/flights";
import { TRPCError } from "@trpc/server";

const searchFlightsSchema = z.object({
  fromCode: z.string().length(3),
  toCode: z.string().length(3),
  departureDate: z.date(),
  returnDate: z.date().optional(),
  passengers: z.number().int().min(1).max(9).default(1),
  maxPrice: z.number().positive().optional(),
  airlines: z.array(z.string()).optional(),
  stops: z.array(z.number().int().min(0).max(3)).optional(),
  sortBy: z.enum(["price", "duration", "departure"]).default("price"),
  sortOrder: z.enum(["asc", "desc"]).default("asc"),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(50).default(20),
});

const flightDetailsSchema = z.object({
  id: z.number().int().positive(),
});

export const flightRouter = router({
  // Public - anyone can search flights
  search: publicProcedure
    .input(searchFlightsSchema)
    .query(async ({ input }) => {
      const { page, limit, ...searchParams } = input;
      const offset = (page - 1) * limit;

      const result = await db.searchFlights({
        ...searchParams,
        limit,
        offset,
      });

      return {
        flights: result.flights,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(result.total / limit),
          totalItems: result.total,
          itemsPerPage: limit,
        },
      };
    }),

  // Public - anyone can view flight details
  getById: publicProcedure
    .input(flightDetailsSchema)
    .query(async ({ input }) => {
      const flight = await db.getFlightById(input.id);
      if (!flight) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Flight not found",
        });
      }
      return flight;
    }),

  // Protected - only authenticated users can save favorite flights
  toggleFavorite: protectedProcedure
    .input(z.object({ flightId: z.number().int().positive() }))
    .mutation(async ({ ctx, input }) => {
      // Save to user's favorites
      await db.toggleFavoriteFlight(ctx.user.id, input.flightId);
      return { success: true };
    }),

  // Protected - get user's favorite flights
  getFavorites: protectedProcedure
    .query(async ({ ctx }) => {
      return await db.getUserFavoriteFlights(ctx.user.id);
    }),
});