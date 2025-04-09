import { NextRequest, NextResponse } from "next/server";

export function checkRole(req: NextRequest, requiredRole: "admin" | "user") {
  const role = req.headers.get("x-user-role");

  if (!role || role !== requiredRole) {
    return NextResponse.json(
      { error: `Forbidden: Only ${requiredRole}s can access` },
      { status: 403 }
    );
  }

  return null;
}
