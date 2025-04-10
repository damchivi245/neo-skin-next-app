// import prisma from "@/app/lib/db";
// import { comparePassword } from "@/app/lib/helpers/bcrypt";
// import {
//   generateAccessToken,
//   generateRefreshToken,
//   saveRefreshToken,
// } from "@/app/lib/middlewares/auth";
// import { serialize } from "cookie";
// import { NextRequest, NextResponse } from "next/server";

// // 📌POST: api/auth/login
// export async function POST(req: NextRequest) {
//   const body = await req.json();
//   const { email, password } = body;

//   const user = await prisma.user.findUnique({
//     where: { email },
//   });

//   if (!user) {
//     return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
//   }

//   const isPasswordValid = await comparePassword(password, user.password);

//   if (!isPasswordValid) {
//     return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
//   }

//   const accessToken = generateAccessToken(user.id, user.role);
//   const refreshToken = generateRefreshToken(user.id);

//   await saveRefreshToken(user.id, refreshToken);

//   // Set refresh token vào HTTP-only cookie
//   const cookie = serialize("refreshToken", refreshToken, {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === "production",
//     sameSite: "strict",
//     path: "/",
//     maxAge: 7 * 24 * 60 * 60, // 7 ngày
//   });

//   const response = NextResponse.json({ accessToken });

//   // Gắn cookie vào header
//   response.headers.set("Set-Cookie", cookie);

//   return response;
// }
