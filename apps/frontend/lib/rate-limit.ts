interface RateLimitRecord {
  timestamps: number[]
}

const tracker = new Map<string, RateLimitRecord>()
let lastCleanup = 0

function pruneStaleEntries(now: number, windowMs: number) {
  if (now - lastCleanup < 5 * 60 * 1000 && tracker.size < 1000) {
    return
  }
  lastCleanup = now
  for (const [key, record] of tracker.entries()) {
    record.timestamps = record.timestamps.filter(ts => now - ts < windowMs)
    if (record.timestamps.length === 0) {
      tracker.delete(key)
    }
  }
}

export function checkRateLimit(
  identifier: string,
  limit: number = 100,
  windowMs: number = 60000
): { allowed: boolean; remaining: number; reset: number } {
  const now = Date.now()
  pruneStaleEntries(now, windowMs)
  let record = tracker.get(identifier)

  if (!record) {
    record = { timestamps: [] }
    tracker.set(identifier, record)
  }

  // Filter out timestamps outside the sliding window
  record.timestamps = record.timestamps.filter(ts => now - ts < windowMs)

  if (record.timestamps.length >= limit) {
    const oldest = record.timestamps[0]
    const reset = Math.ceil((oldest + windowMs - now) / 1000)
    return {
      allowed: false,
      remaining: 0,
      reset: reset > 0 ? reset : 1,
    }
  }

  record.timestamps.push(now)
  const remaining = limit - record.timestamps.length
  const reset = Math.ceil(windowMs / 1000)

  return {
    allowed: true,
    remaining,
    reset,
  }
}
