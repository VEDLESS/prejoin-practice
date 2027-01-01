/**
 * Day 15 Coding Warm-Up: LRU Cache
 * O(1) get and put operations using Map insertion order.
 */

export class LRUCache {
  private readonly capacity: number;
  private readonly cache = new Map<number, number>();

  constructor(capacity: number) {
    if (capacity <= 0) {
      throw new RangeError("capacity must be positive");
    }
    this.capacity = capacity;
  }

  get(key: number): number {
    const value = this.cache.get(key);
    if (value === undefined) {
      return -1;
    }
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  put(key: number, value: number): void {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      const lruKey = this.cache.keys().next().value as number;
      this.cache.delete(lruKey);
    }
    this.cache.set(key, value);
  }
}
