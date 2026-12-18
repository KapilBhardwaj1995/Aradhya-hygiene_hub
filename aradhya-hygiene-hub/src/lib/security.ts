import { timingSafeEqual } from "node:crypto";

const buckets = new Map<string, { count: number; reset: number }>();
export function rateLimit(request: Request, scope: string, max = 10, windowMs = 60_000) {
  const key = `${scope}:${request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"}`;
  const now = Date.now();
  if (buckets.size > 5000) for (const [k, value] of buckets) if (value.reset < now) buckets.delete(k);
  const bucket = buckets.get(key);
  if (!bucket || bucket.reset < now) { buckets.set(key, { count: 1, reset: now + windowMs }); return true; }
  if (bucket.count >= max) return false;
  bucket.count += 1; return true;
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const host = new URL(origin).host;
    return host === new URL(request.url).host || host === request.headers.get("host") || host === request.headers.get("x-forwarded-host");
  } catch { return false; }
}
export function safeEqual(a: string, b: string) {
  const first = Buffer.from(a); const second = Buffer.from(b);
  return first.length === second.length && timingSafeEqual(first, second);
}
