import { ensureDatabase, getSql } from "@/lib/db";

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const CLEANUP_INTERVAL_MS = 60 * 60 * 1000;
let lastCleanup = 0;

/**
 * Fixed-window rate limiter backed by Postgres. A shared table is used instead
 * of process memory so the limit holds across Vercel's serverless instances.
 *
 * The limiter fails open: if the database is unavailable, requests are allowed
 * through rather than locking the whole site out. Authentication and validation
 * still run in that case.
 */
export async function consumeRateLimit(
  bucket: string,
  limit: number,
  windowSeconds: number,
): Promise<RateLimitResult> {
  try {
    await ensureDatabase();
    const sql = getSql();

    const rows = await sql<
      { count: number; window_start: Date | string }[]
    >`
      INSERT INTO gsvista_rate_limits ("key", count, window_start)
      VALUES (${bucket}, 1, NOW())
      ON CONFLICT ("key") DO UPDATE SET
        count = CASE
          WHEN gsvista_rate_limits.window_start <
            NOW() - (${windowSeconds} * INTERVAL '1 second')
          THEN 1
          ELSE gsvista_rate_limits.count + 1
        END,
        window_start = CASE
          WHEN gsvista_rate_limits.window_start <
            NOW() - (${windowSeconds} * INTERVAL '1 second')
          THEN NOW()
          ELSE gsvista_rate_limits.window_start
        END
      RETURNING count, window_start
    `;

    const row = rows[0];
    const count = Number(row?.count ?? 1);
    const windowStart = row?.window_start
      ? new Date(row.window_start).getTime()
      : Date.now();
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((windowStart + windowSeconds * 1000 - Date.now()) / 1000),
    );

    // Occasionally prune buckets that have been idle for more than a day.
    if (
      Math.random() < 0.02 &&
      Date.now() - lastCleanup > CLEANUP_INTERVAL_MS
    ) {
      lastCleanup = Date.now();
      await sql`
        DELETE FROM gsvista_rate_limits
        WHERE window_start < NOW() - INTERVAL '1 day'
      `;
    }

    return {
      allowed: count <= limit,
      remaining: Math.max(0, limit - count),
      retryAfterSeconds,
    };
  } catch (error) {
    console.warn("Rate limiter unavailable; allowing request:", error);
    return { allowed: true, remaining: limit, retryAfterSeconds: 0 };
  }
}
