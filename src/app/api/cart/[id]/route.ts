import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { cartService } from "@/app/lib/services/cart.service";
import { Params } from "@/app/types/query";
import { NextRequest, NextResponse } from "next/server";
import { withAuth } from "@/app/lib/middlewares/checkRole";

// PUT handler
const updateCartHandler = async (req: NextRequest, { params }: Params) => {
  try {
    const body = await req.json();
    const result = await cartService.updateCart(params.id, body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update data");
  }
};

// DELETE handler
const deleteCartHandler = async (_: NextRequest, { params }: Params) => {
  try {
    const result = await cartService.deleteCart(params.id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
};

// Bọc middleware cho user
export const PUT = withAuth(updateCartHandler, "user");
export const DELETE = withAuth(deleteCartHandler, "user");
