/* eslint-disable @typescript-eslint/no-unsafe-function-type */
// /* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
// import jwt from "jsonwebtoken";

// const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET!;

// export function withAuth<T extends (...args: any[]) => Promise<NextResponse>>(
//   handler: T,
//   requiredRole?: "admin" | "user"
// ): (...args: Parameters<T>) => Promise<NextResponse> {
//   return async function (...args: Parameters<T>) {
//     const req = args[0] as NextRequest;
//     const accessToken = req.cookies.get("accessToken")?.value;

//     const authHeader = req.headers.get("authorization");
//     const tokenFromHeader = authHeader?.split(" ")[1];

//     const token = accessToken || tokenFromHeader;
//     console.log("token", token);
//     if (!token) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     try {
//       const decoded = jwt.verify(token, ACCESS_TOKEN_SECRET) as {
//         userId: string;
//         role: "user" | "admin";
//       };

//       if (requiredRole && decoded.role !== requiredRole) {
//         return NextResponse.json(
//           { error: `Forbidden: Only ${requiredRole}s can access` },
//           { status: 403 }
//         );
//       }

//       // Nếu muốn, có thể inject user vào headers req
//       req.headers.set("x-user-id", decoded.userId);
//       req.headers.set("x-user-role", decoded.role);

//       return handler(...args);
//     } catch (err) {
//       return NextResponse.json(
//         { error: "Invalid or expired token", err },
//         { status: 401 }
//       );
//     }
//   };
// }

import { getServerSession } from "next-auth";
import { authOptions } from "../authOptions";

export function withAuth(handler: Function, requiredRole: string) {
  return async function (req: NextRequest) {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.user.role !== requiredRole) {
      return NextResponse.json(
        { error: `Forbidden: Only ${requiredRole}s can access` },
        { status: 403 }
      );
    }

    return handler(req);
  };
}
