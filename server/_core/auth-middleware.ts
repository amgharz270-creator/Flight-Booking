// server/_core/auth-middleware.ts
import { TRPCError } from "@trpc/server";
import { middleware } from "./trpc";

// Vérifier si l'utilisateur a un email vérifié
export const requireVerifiedEmail = middleware(async ({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }

  if (!ctx.user.email) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Email verification required",
    });
  }

  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
    },
  });
});

// Vérifier si l'utilisateur a un certain âge (exemple)
export const requireMinimumAge = (minAge: number) => 
  middleware(async ({ ctx, next }) => {
    if (!ctx.user) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }

    // Calculer l'âge à partir de la date de naissance (si stockée)
    // Cette logique dépend de comment vous stockez les dates de naissance
    const userAge = await getUserAge(ctx.user.id);
    
    if (userAge < minAge) {
      throw new TRPCError({
        code: "FORBIDDEN",
        message: `You must be at least ${minAge} years old`,
      });
    }

    return next({
      ctx: {
        ...ctx,
        user: ctx.user,
      },
    });
  });

// Logger les actions des utilisateurs
export const logUserAction = middleware(async ({ ctx, next, path, type, input }) => {
  const start = Date.now();
  
  const result = await next({
    ctx: {
      ...ctx,
      user: ctx.user,
    },
  });

  const duration = Date.now() - start;
  
  console.log({
    user: ctx.user?.id || 'anonymous',
    path,
    type,
    duration,
    success: !(result instanceof Error),
  });

  return result;
});