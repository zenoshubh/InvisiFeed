import { cache } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";

/**
 * Memoized server session getter for the current React render pass.
 * Deduplicates getServerSession calls across layouts, pages, and DAL helpers.
 */
export const getCachedSession = cache(async () => {
  return getServerSession(authOptions);
});
