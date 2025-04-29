/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-function-type */
import { NextRequest, NextResponse } from "next/server";

import { getServerSession } from "next-auth";
import { authOptions } from "../authOptions";

// export function withAuth(handler: Function, requiredRole: string) {
//   return async function (req: NextRequest) {
//     const session = await getServerSession(authOptions);

//     if (!session) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     if (session.user.role !== requiredRole) {
//       return NextResponse.json(
//         { error: `Forbidden: Only ${requiredRole}s can access` },
//         { status: 403 }
//       );
//     }

//     return handler(req);
//   };
// }
export function withAuth(handler: Function, requiredRole: string) {
  return async function (req: NextRequest, context: { params: any }) {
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
    const params = (await context.params) || {};
    // Truyền cả req, userId và context
    return handler(req, session.user.id, { params });
  };
}
