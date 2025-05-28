import { prisma } from "@/app/lib/db";
import {
  generateAccessToken,
  verifyRefreshToken,
} from "@/app/lib/middlewares/auth";
import { NextRequest, NextResponse } from "next/server";

// 📌 POST: api/auth/refresh
export async function POST(req: NextRequest) {
  const refreshToken = req.cookies.get("refreshToken")?.value;

  if (!refreshToken) {
    return NextResponse.json({ error: "No refresh token" }, { status: 401 });
  }

  try {
    const { userId } = await verifyRefreshToken(refreshToken);
    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (!user) throw new Error();

    const accessToken = generateAccessToken(userId, user.role);
    return NextResponse.json({ accessToken });
  } catch {
    return NextResponse.json(
      { error: "Invalid refresh token" },
      { status: 403 }
    );
  }
}
