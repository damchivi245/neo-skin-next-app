import {
  generateAccessToken,
  verifyRefreshToken,
} from "@/app/lib/middlewares/auth";
import { NextRequest, NextResponse } from "next/server";

// 📌POST: api/auth/refresh
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { refreshToken, userId } = body;

  try {
    await verifyRefreshToken(userId, refreshToken);
    const newAccessToken = generateAccessToken(userId);

    return NextResponse.json({ accessToken: newAccessToken });
  } catch {
    return NextResponse.json(
      { error: "Invalid refresh token" },
      { status: 403 }
    );
  }
}
