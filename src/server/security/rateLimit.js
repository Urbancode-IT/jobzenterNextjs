/**
 * Simple in-memory rate limiter for public API routes.
 * Note: state is per server instance (sufficient for single-node / P0).
 */

const buckets = new Map();

function pruneExpired(now) {
  if (buckets.size < 5000) return;
  for (const [key, entry] of buckets) {
    if (entry.resetAt <= now) buckets.delete(key);
  }
}

/**
 * @param {{ key: string, limit?: number, windowMs?: number }} opts
 * @returns {{ allowed: boolean, remaining: number, retryAfterSec: number }}
 */
export function checkRateLimit({ key, limit = 10, windowMs = 60_000 }) {
  const now = Date.now();
  pruneExpired(now);

  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfterSec: Math.ceil(windowMs / 1000) };
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - existing.count),
    retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
  };
}

export function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim() || "unknown";
  }
  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    "unknown"
  );
}

/**
 * Apply rate limit; returns a NextResponse when blocked, otherwise null.
 */
export function enforceRateLimit(request, { name, limit = 10, windowMs = 60_000 }) {
  const ip = getClientIp(request);
  const result = checkRateLimit({
    key: `${name}:${ip}`,
    limit,
    windowMs,
  });

  if (result.allowed) return null;

  return Response.json(
    {
      error: "Too many requests. Please wait a moment and try again.",
      retryAfterSec: result.retryAfterSec,
    },
    {
      status: 429,
      headers: {
        "Retry-After": String(result.retryAfterSec),
      },
    }
  );
}
