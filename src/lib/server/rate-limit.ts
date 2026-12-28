import "server-only";

const MAX_TRACKED = 5000;

/** Counts events per key in memory. Nothing is stored, and each server instance keeps its own count. */
export function createLimiter(max: number, windowMs: number) {
  const entries = new Map<string, { count: number; resetAt: number }>();

  function current(key: string) {
    const entry = entries.get(key);
    if (entry && entry.resetAt > Date.now()) return entry;
    entries.delete(key);
    return undefined;
  }

  return {
    isFull: (key: string) => (current(key)?.count ?? 0) >= max,
    add(key: string) {
      const entry = current(key);
      if (entry) {
        entry.count += 1;
        return;
      }
      if (entries.size >= MAX_TRACKED) {
        const now = Date.now();
        for (const [k, { resetAt }] of entries) if (resetAt <= now) entries.delete(k);
        if (entries.size >= MAX_TRACKED) entries.clear();
      }
      entries.set(key, { count: 1, resetAt: Date.now() + windowMs });
    },
  };
}

export function clientIp(request: Request) {
  return request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}
