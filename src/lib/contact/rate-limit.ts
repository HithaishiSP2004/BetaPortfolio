const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 8;

const buckets = new Map<string, number[]>();

export function checkContactRateLimit(ip: string): boolean {
  const now = Date.now();
  const prev = buckets.get(ip) ?? [];
  const fresh = prev.filter((t) => now - t < WINDOW_MS);
  if (fresh.length >= MAX_PER_WINDOW) return false;
  fresh.push(now);
  buckets.set(ip, fresh);
  if (buckets.size > 5000) {
    for (const [key, times] of buckets) {
      if (times.every((t) => now - t >= WINDOW_MS)) buckets.delete(key);
    }
  }
  return true;
}
