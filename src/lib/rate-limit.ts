// Simple in-memory rate limiter for development and production
// For production, consider using Redis or Vercel KV

const inMemoryStore = new Map<string, { count: number; resetTime: number }>();

export async function checkRateLimit(
  ip: string,
  limit: number = 5,
  windowMs: number = 60000
): Promise<{ success: boolean; remaining: number }> {
  const now = Date.now();
  const record = inMemoryStore.get(ip);

  if (!record || now > record.resetTime) {
    inMemoryStore.set(ip, { count: 1, resetTime: now + windowMs });
    return { success: true, remaining: limit - 1 };
  }

  if (record.count >= limit) {
    return { success: false, remaining: 0 };
  }

  record.count += 1;
  return { success: true, remaining: limit - record.count };
}

// Cleanup old entries periodically
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, value] of inMemoryStore.entries()) {
      if (now > value.resetTime) {
        inMemoryStore.delete(key);
      }
    }
  }, 60000);
}
