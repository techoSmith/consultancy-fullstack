/**
 * Lightweight in-process rate limiting.
 *
 * This protects against casual form spam and brute-force login attempts on a
 * single server instance. For multi-instance deployments, replace the store
 * with Redis or a database-backed counter.
 */

type Entry = { count: number; resetAt: number };

const store = new Map<string, Entry>();
let lastSweep = Date.now();

function sweep(now: number) {
  if (now - lastSweep < 60_000) return;
  lastSweep = now;
  for (const [key, entry] of store) {
    if (entry.resetAt <= now) store.delete(key);
  }
}

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const now = Date.now();
  sweep(now);

  const existing = store.get(key);
  if (!existing || existing.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0 };
  }

  existing.count += 1;

  if (existing.count > limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  return {
    allowed: true,
    remaining: limit - existing.count,
    retryAfterSeconds: 0,
  };
}

export const RATE_LIMITS = {
  form: { limit: 6, windowMs: 10 * 60 * 1000 },
  login: { limit: 8, windowMs: 15 * 60 * 1000 },
  upload: { limit: 4, windowMs: 15 * 60 * 1000 },
} as const;
