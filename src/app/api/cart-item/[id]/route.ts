import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { cartItemService } from "@/app/lib/services/cartItem.service";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { Params } from "@/app/types/query";
import { NextRequest, NextResponse } from "next/server";

// 📌 PUT: /api/cart-item/[id]
const updateCartItemHandler = async (
  req: NextRequest,
  userId: string,
  { params }: Params
) => {
  try {
    const body = await req.json();
    const { quantity } = body;

    if (typeof quantity !== "number" || quantity <= 0) {
      throw new Error("Invalid quantity");
    }

    const result = await cartItemService.updateCartItemQuantity(
      params.id,
      quantity
    );
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update cart item");
  }
};

// 📌 DELETE: /api/cart-item/[id]
const deleteCartItemHandler = async (
  _: NextRequest,
  userId: string,
  { params }: Params
) => {
  try {
    const result = await cartItemService.removeCartItem(params.id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete cart item");
  }
};

export const PUT = withAuth(updateCartItemHandler, "user");
export const DELETE = withAuth(deleteCartItemHandler, "user");
