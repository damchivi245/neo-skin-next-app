import { redis } from "@/app/lib/redis";
import { NextRequest, NextResponse } from "next/server";

// 📌 POST: api/auth/logout
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { userId } = body;

  if (!userId) {
    return NextResponse.json({ error: "Missing userId" }, { status: 400 });
  }

  const key = `refresh:${userId}`;
  await redis.del(key);

  return NextResponse.json({ message: "Logout successful" });
}
