import { NextResponse } from "next/server";

export function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? null;
  return request.headers.get("x-real-ip");
}

/**
 * Rejects cross-site form posts. Browsers send an Origin header on fetch
 * requests; a mismatch means the request did not originate from this site.
 */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser client; rate limiting still applies.
  try {
    const target = new URL(origin);
    const host = request.headers.get("host");
    if (!host) return false;
    return target.host === host;
  } catch {
    return false;
  }
}

export function jsonError(message: string, status = 400, extra?: Record<string, unknown>) {
  return NextResponse.json({ ok: false, error: message, ...extra }, { status });
}

export function jsonOk(data: Record<string, unknown> = {}, status = 200) {
  return NextResponse.json({ ok: true, ...data }, { status });
}

/** Honeypot field must stay empty and the form must not be submitted instantly. */
export function looksLikeSpam(honeypot: unknown, startedAt: unknown) {
  if (typeof honeypot === "string" && honeypot.trim().length > 0) return true;
  if (startedAt != null) {
    const started = Number(startedAt);
    if (Number.isFinite(started)) {
      const elapsed = Date.now() - started;
      if (elapsed >= 0 && elapsed < 2500) return true;
    }
  }
  return false;
}

export function tooManyRequests(retryAfterSeconds: number) {
  return NextResponse.json(
    {
      ok: false,
      error: "Too many submissions from this connection. Please try again later.",
    },
    {
      status: 429,
      headers: { "Retry-After": String(retryAfterSeconds) },
    },
  );
}
