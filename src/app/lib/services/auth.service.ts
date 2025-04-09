import { redis } from "../redis";

export async function saveTokenToRedis(userId: string, token: string) {
  const key = `token:${userId}`;
  await redis.set(key, token, { ex: 60 * 60 * 24 }); // TTL: 24h
}
