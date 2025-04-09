import prisma from "@/app/lib/db";
import { comparePassword } from "@/app/lib/helpers/bcrypt";
import {
  generateAccessToken,
  generateRefreshToken,
  saveRefreshToken,
} from "@/app/lib/middlewares/auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { email, password } = body;

  // Tìm người dùng từ cơ sở dữ liệu
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  // So sánh mật khẩu đã nhập với mật khẩu trong cơ sở dữ liệu
  const isPasswordValid = await comparePassword(password, user.password);

  if (!isPasswordValid) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  // Tạo access token và refresh token
  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);

  // Lưu refresh token vào Redis
  await saveRefreshToken(user.id, refreshToken);

  // Trả về tokens
  return NextResponse.json({ accessToken, refreshToken });
}
