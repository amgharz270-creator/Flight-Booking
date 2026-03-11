// server/db/searches.ts
import { eq, desc } from "drizzle-orm";
import { getDb } from "../_core/db";
import { searches, type InsertSearch } from "../../drizzle/schema";

export async function saveSearch(search: InsertSearch): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(searches).values(search);
  return Number(result.insertId);
}

export async function getRecentSearches(userId: number, limit: number = 5): Promise<InsertSearch[]> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db
    .select()
    .from(searches)
    .where(eq(searches.userId, userId))
    .orderBy(desc(searches.createdAt))
    .limit(limit);
}