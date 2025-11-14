interface CacheItem<T> {
  data: T;
  timestamp: number;
  ttl: number; // Time to live in milliseconds
}

class Cache {
  private cache = new Map<string, CacheItem<any>>();

  set<T>(key: string, data: T, ttl: number = 5 * 60 * 1000): void {
    // Default TTL: 5 minutes
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl,
    });
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    if (!item) return null;

    const isExpired = Date.now() - item.timestamp > item.ttl;
    if (isExpired) {
      this.cache.delete(key);
      return null;
    }

    return item.data;
  }

  has(key: string): boolean {
    return this.cache.has(key);
  }

  delete(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  // Get cache statistics
  getStats() {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys()),
    };
  }
}

// Create a singleton instance
export const cache = new Cache();

// Cache keys for POS module
export const CACHE_KEYS = {
  POS_DEVICES: "pos-devices",
  POS_DEVICE: "pos-device",
  POS_DEVICE_TRANSACTIONS: "pos-device-transactions",
  UNASSIGNED_POS_DEVICES: "unassigned-pos-devices",
  ASSIGNED_POS_DEVICES: "assigned-pos-devices",
  POS_REQUESTS: "pos-requests",
} as const;

// Cache TTL values (in milliseconds)
export const CACHE_TTL = {
  POS_DEVICES: 2 * 60 * 1000, // 2 minutes
  POS_DEVICE: 5 * 60 * 1000, // 5 minutes
  POS_DEVICE_TRANSACTIONS: 1 * 60 * 1000, // 1 minute
} as const; 