// server/routers/userRouter.ts
import { z } from "zod";
import { router, protectedProcedure, adminProcedure } from "../_core/trpc";
import * as db from "../db/users";
import { TRPCError } from "@trpc/server";

const updateProfileSchema = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
  preferences: z.object({
    preferredAirlines: z.array(z.string()).optional(),
    seatPreference: z.enum(["window", "aisle", "middle"]).optional(),
    mealPreference: z.string().optional(),
    notifications: z.boolean().optional(),
  }).optional(),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(6),
  newPassword: z.string().min(6),
});

export const userRouter = router({
  // Protected - get current user profile
  getProfile: protectedProcedure
    .query(async ({ ctx }) => {
      const user = await db.getUserById(ctx.user.id);
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        loginMethod: user.loginMethod,
        lastSignedIn: user.lastSignedIn,
        preferences: user.preferences || {},
      };
    }),

  // Protected - update user profile
  updateProfile: protectedProcedure
    .input(updateProfileSchema)
    .mutation(async ({ ctx, input }) => {
      await db.updateUser(ctx.user.id, input);
      return { success: true };
    }),

  // Protected - change password (if using email/password auth)
  changePassword: protectedProcedure
    .input(changePasswordSchema)
    .mutation(async ({ ctx, input }) => {
      // Verify current password
      const isValid = await db.verifyPassword(ctx.user.id, input.currentPassword);
      if (!isValid) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Current password is incorrect",
        });
      }

      // Update password
      await db.updatePassword(ctx.user.id, input.newPassword);
      return { success: true };
    }),

  // Protected - delete account
  deleteAccount: protectedProcedure
    .mutation(async ({ ctx }) => {
      // Check for active bookings
      const activeBookings = await db.getUserActiveBookings(ctx.user.id);
      if (activeBookings.length > 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Cannot delete account with active bookings",
        });
      }

      await db.deleteUser(ctx.user.id);
      
      // Clear session
      await ctx.res.clearCookie(COOKIE_NAME);
      
      return { success: true };
    }),

  // Admin only - get all users
  getAllUsers: adminProcedure
    .query(async () => {
      return await db.getAllUsers();
    }),

  // Admin only - update user role
  updateUserRole: adminProcedure
    .input(z.object({
      userId: z.number(),
      role: z.enum(["user", "admin"]),
    }))
    .mutation(async ({ input }) => {
      await db.updateUserRole(input.userId, input.role);
      return { success: true };
    }),
});