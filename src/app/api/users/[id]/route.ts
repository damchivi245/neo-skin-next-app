import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { userService } from "@/app/lib/services/user.service";
import { NextRequest, NextResponse } from "next/server";
import { Params } from "@/app/types/query";
import { withAuth } from "@/app/lib/middlewares/checkRole";

// 📌 GET: /api/users/[id]
export const GET = withAuth(async (req: NextRequest, userId: string) => {
  try {
    const result = await userService.getUserById(userId);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to get users");
  }
}, "user");

// 📌 PUT: /api/users/[id]
const updateUserHandler = async (req: NextRequest, { params }: Params) => {
  try {
    const body = await req.json();
    const result = await userService.updateUser(params.id, body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update user");
  }
};
export const PUT = withAuth(updateUserHandler, "admin");

// 📌 DELETE: /api/users/[id]
const deleteUserHandler = async (_: NextRequest, { params }: Params) => {
  try {
    const result = await userService.deleteUser(params.id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete user");
  }
};
export const DELETE = withAuth(deleteUserHandler, "admin");
