/**
 * Day 15 System Design Building Blocks:
 * Token Bucket Rate Limiter and TTL + LRU Cache with injectable clock.
 */

export class TokenBucketRateLimiter {
  private readonly capacity: number;
  private readonly refillPerSecond: number;
  private readonly nowFn: () => number;
  private readonly buckets = new Map<
    string,
    { tokens: number; lastRefillMs: number }
  >();

  constructor(options: {
    readonly capacity: number;
    readonly refillPerSecond: number;
    readonly nowFn?: () => number;
  }) {
    if (options.capacity <= 0 || options.refillPerSecond <= 0) {
      throw new RangeError("capacity and refillPerSecond must be positive");
    }
    this.capacity = options.capacity;
    this.refillPerSecond = options.refillPerSecond;
    this.nowFn = options.nowFn ?? Date.now;
  }

  allowRequest(clientKey: string, cost = 1): boolean {
    if (cost <= 0) {
      throw new RangeError("cost must be positive");
    }

    const nowMs = this.nowFn();
    const existing = this.buckets.get(clientKey) ?? {
      tokens: this.capacity,
      lastRefillMs: nowMs,
    };

    const elapsedSeconds = Math.max(0, (nowMs - existing.lastRefillMs) / 1000);
    const replenished = Math.min(
      this.capacity,
      existing.tokens + elapsedSeconds * this.refillPerSecond
    );

    if (replenished < cost) {
      this.buckets.set(clientKey, { tokens: replenished, lastRefillMs: nowMs });
      return false;
    }

    this.buckets.set(clientKey, {
      tokens: replenished - cost,
      lastRefillMs: nowMs,
    });
    return true;
  }
}

export class TtlLruCache<K, V> {
  private readonly capacity: number;
  private readonly ttlMs: number;
  private readonly nowFn: () => number;
  private readonly entries = new Map<K, { value: V; expiresAtMs: number }>();

  constructor(options: {
    readonly capacity: number;
    readonly ttlMs: number;
    readonly nowFn?: () => number;
  }) {
    if (options.capacity <= 0 || options.ttlMs <= 0) {
      throw new RangeError("capacity and ttlMs must be positive");
    }
    this.capacity = options.capacity;
    this.ttlMs = options.ttlMs;
    this.nowFn = options.nowFn ?? Date.now;
  }

  get(key: K): V | undefined {
    const entry = this.entries.get(key);
    if (!entry) return undefined;

    if (this.nowFn() >= entry.expiresAtMs) {
      this.entries.delete(key);
      return undefined;
    }

    this.entries.delete(key);
    this.entries.set(key, entry);
    return entry.value;
  }

  set(key: K, value: V): void {
    if (this.entries.has(key)) {
      this.entries.delete(key);
    } else if (this.entries.size >= this.capacity) {
      const oldestKey = this.entries.keys().next().value as K;
      this.entries.delete(oldestKey);
    }

    this.entries.set(key, {
      value,
      expiresAtMs: this.nowFn() + this.ttlMs,
    });
  }
}
