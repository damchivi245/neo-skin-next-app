import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { userService } from "@/app/lib/services/user.service";
import { NextRequest, NextResponse } from "next/server";
import { withAuth } from "@/app/lib/middlewares/checkRole";

// 📌 GET: /api/users
export const GET = withAuth(async (req: NextRequest) => {
  try {
    const { searchParams } = new URL(req.url);
    const query = Object.fromEntries(searchParams.entries());
    const result = await userService.getAllUsers(query);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to get users");
  }
}, "admin");

// 📌 POST: /api/users
export const POST = withAuth(async (req: NextRequest) => {
  try {
    const body = await req.json();
    const result = await userService.createUser(body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to create user");
  }
}, "admin");
