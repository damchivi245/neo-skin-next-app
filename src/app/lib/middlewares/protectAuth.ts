// import { NextRequest, NextResponse } from "next/server";
// import jwt from "jsonwebtoken";

// // Định nghĩa các route cần bảo vệ
// const PROTECTED_ROUTES = ["/api/products", "/api/admin"]; // Các route yêu cầu bảo mật

// export function middleware(req: NextRequest) {
//   const { pathname } = req.nextUrl;

//   if (!PROTECTED_ROUTES.some((path) => pathname.startsWith(path))) {
//     return NextResponse.next(); // Không cần bảo vệ nếu không phải route bảo vệ
//   }

//   const token = req.headers.get("authorization")?.replace("Bearer ", "");
//   if (!token) {
//     return NextResponse.json({ error: "Missing token" }, { status: 401 });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!) as {
//       userId: string;
//       role: "admin" | "user";
//     };

//     // Gắn userId và role vào headers để có thể tái sử dụng trong các route sau
//     const requestHeaders = new Headers(req.headers);
//     requestHeaders.set("x-user-id", decoded.userId);
//     requestHeaders.set("x-user-role", decoded.role);

//     return NextResponse.next({ request: { headers: requestHeaders } });
//   } catch (err) {
//     return NextResponse.json({ error: "Invalid token", err }, { status: 401 });
//   }
// }
