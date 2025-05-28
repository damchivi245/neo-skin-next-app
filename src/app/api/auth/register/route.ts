import { NextRequest, NextResponse } from "next/server";
import { hashPassword } from "@/app/lib/helpers/bcrypt";
import { prisma } from "@/app/lib/db";

// 📌POST: api/auth/register
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, password } = body;

  // Mã hóa mật khẩu trước khi lưu vào cơ sở dữ liệu
  const hashedPassword = await hashPassword(password);

  // Kiểm tra nếu người dùng đã tồn tại
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return NextResponse.json(
      { error: "Email already in use" },
      { status: 400 }
    );
  }

  // Tạo người dùng mới trong cơ sở dữ liệu
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
    },
  });

  return NextResponse.json({
    message: "User registered successfully",
    data: user,
  });
}
