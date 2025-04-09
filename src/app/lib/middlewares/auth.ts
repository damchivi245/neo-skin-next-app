import jwt from "jsonwebtoken";
import { redis } from "../redis";

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET!;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET!;

export function generateAccessToken(userId: string) {
  return jwt.sign({ userId }, ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
}

export function generateRefreshToken(userId: string) {
  return jwt.sign({ userId }, REFRESH_TOKEN_SECRET, { expiresIn: "7d" });
}

export async function saveRefreshToken(userId: string, token: string) {
  const key = `refresh:${userId}`;
  await redis.set(key, token, { ex: 60 * 60 * 24 * 7 }); // 7 ngày
}

export async function verifyRefreshToken(userId: string, token: string) {
  const key = `refresh:${userId}`;
  const savedToken = await redis.get<string>(key);
  if (!savedToken || savedToken !== token)
    throw new Error("Token không hợp lệ");

  const decoded = jwt.verify(token, REFRESH_TOKEN_SECRET) as { userId: string };
  return decoded;
}
