import Redis from "ioredis";
import { env } from "./env.js";

let redisClient = null;
const memoryStore = new Map();

export function getRedis() {
  if (!env.REDIS_URL) return null;

  if (!redisClient) {
    redisClient = new Redis(env.REDIS_URL, {
      maxRetriesPerRequest: 3,
      lazyConnect: true,
    });

    redisClient.on("error", (err) => {
      console.error("Redis error:", err.message);
    });
  }

  return redisClient;
}

export async function cacheSet(key, value, ttlSeconds) {
  const redis = getRedis();

  if (redis) {
    await redis.set(key, value, "EX", ttlSeconds);
    return;
  }

  memoryStore.set(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 });
}

export async function cacheGet(key) {
  const redis = getRedis();

  if (redis) {
    return redis.get(key);
  }

  const entry = memoryStore.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    memoryStore.delete(key);
    return null;
  }
  return entry.value;
}

export async function cacheDel(key) {
  const redis = getRedis();
  if (redis) {
    await redis.del(key);
    return;
  }
  memoryStore.delete(key);
}
