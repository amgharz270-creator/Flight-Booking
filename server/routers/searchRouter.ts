// server/routers/searchRouter.ts
import { z } from "zod";
import { router, protectedProcedure, publicProcedure } from "../_core/trpc";
import * as db from "../db/searches";

const saveSearchSchema = z.object({
  fromCode: z.string().length(3),
  toCode: z.string().length(3),
  fromCity: z.string(),
  toCity: z.string(),
  departureDate: z.date(),
  returnDate: z.date().optional(),
  passengers: z.number().int().min(1).default(1),
  tripType: z.enum(["oneway", "roundtrip"]).default("oneway"),
});

export const searchRouter = router({
  // Protected - save search for authenticated users
  save: protectedProcedure
    .input(saveSearchSchema)
    .mutation(async ({ ctx, input }) => {
      const searchId = await db.saveSearch({
        userId: ctx.user.id,
        ...input,
      });
      return { id: searchId };
    }),

  // Protected - get user's recent searches
  recent: protectedProcedure
    .query(async ({ ctx }) => {
      const searches = await db.getRecentSearches(ctx.user.id);
      return searches;
    }),

  // Public - save anonymous search (no user ID)
  saveAnonymous: publicProcedure
    .input(saveSearchSchema)
    .mutation(async ({ input }) => {
      const searchId = await db.saveSearch({
        userId: null,
        ...input,
      });
      return { id: searchId };
    }),
});