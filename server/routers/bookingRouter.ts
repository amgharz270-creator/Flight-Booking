// server/routers/bookingRouter.ts
import { z } from "zod";
import { router, protectedProcedure } from "../_core/trpc";
import * as db from "../db/bookings";
import * as flightDb from "../db/flights";
import { TRPCError } from "@trpc/server";

const passengerSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(1),
  dateOfBirth: z.string(),
  passportNumber: z.string().optional(),
  seatNumber: z.string().optional(),
});

const createBookingSchema = z.object({
  flightId: z.number().int().positive(),
  passengers: z.array(passengerSchema).min(1).max(9),
  specialRequests: z.string().optional(),
});

const bookingIdSchema = z.object({
  id: z.number().int().positive(),
});

const bookingNumberSchema = z.object({
  bookingNumber: z.string(),
});

const listBookingsSchema = z.object({
  filter: z.enum(["upcoming", "past"]).optional(),
});

export const bookingRouter = router({
  // Protected - only authenticated users can create bookings
  create: protectedProcedure
    .input(createBookingSchema)
    .mutation(async ({ ctx, input }) => {
      // Log the authenticated user
      console.log(`User ${ctx.user.id} (${ctx.user.email}) creating booking`);

      // Check flight availability
      const flight = await flightDb.getFlightById(input.flightId);
      if (!flight) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Flight not found",
        });
      }

      if (flight.availableSeats < input.passengers.length) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Not enough available seats",
        });
      }

      // Calculate total price
      const totalPrice = Number(flight.price) * input.passengers.length;

      // Create booking with user ID from context
      const booking = await db.createBooking({
        userId: ctx.user.id,
        flightId: input.flightId,
        passengers: input.passengers,
        totalPrice,
        specialRequests: input.specialRequests,
      });

      // Update available seats
      await flightDb.updateFlightSeats(input.flightId, input.passengers.length);

      // Send confirmation email (optional)
      await sendBookingConfirmation(ctx.user.email, booking);

      return {
        bookingNumber: booking.bookingNumber,
        id: booking.id,
        totalPrice,
      };
    }),

  // Protected - users can only see their own bookings
  list: protectedProcedure
    .input(listBookingsSchema)
    .query(async ({ ctx, input }) => {
      console.log(`User ${ctx.user.id} fetching their bookings`);
      const bookings = await db.getBookingsByUserId(ctx.user.id, input.filter);
      return bookings;
    }),

  // Protected - users can only access their own bookings
  getById: protectedProcedure
    .input(bookingIdSchema)
    .query(async ({ ctx, input }) => {
      const booking = await db.getBookingById(input.id);
      
      if (!booking) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Booking not found",
        });
      }

      // Ensure user owns this booking (or is admin)
      if (booking.userId !== ctx.user.id && ctx.user.role !== "admin") {
        console.warn(`User ${ctx.user.id} attempted to access booking ${input.id} owned by ${booking.userId}`);
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You don't have permission to view this booking",
        });
      }

      return booking;
    }),

  // Protected - users can cancel their own bookings
  cancel: protectedProcedure
    .input(bookingIdSchema)
    .mutation(async ({ ctx, input }) => {
      const booking = await db.getBookingById(input.id);
      
      if (!booking) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Booking not found",
        });
      }

      // Ensure user owns this booking
      if (booking.userId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You don't have permission to cancel this booking",
        });
      }

      // Can only cancel confirmed or pending bookings
      if (booking.status !== "confirmed" && booking.status !== "pending") {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: `Cannot cancel booking with status: ${booking.status}`,
        });
      }

      await db.cancelBooking(input.id);
      
      // Send cancellation email
      await sendCancellationEmail(ctx.user.email, booking);

      return { success: true };
    }),
});

// Helper functions
async function sendBookingConfirmation(email: string, booking: any) {
  // Implémentez l'envoi d'email ici
  console.log(`Sending confirmation email to ${email} for booking ${booking.bookingNumber}`);
}

async function sendCancellationEmail(email: string, booking: any) {
  console.log(`Sending cancellation email to ${email} for booking ${booking.bookingNumber}`);
}