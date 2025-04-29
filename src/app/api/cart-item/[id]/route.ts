import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { cartItemService } from "@/app/lib/services/cartItem.service";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { NextRequest, NextResponse } from "next/server";

// Định nghĩa kiểu cho context truyền vào
interface RouteContext {
  params: {
    id: string;
  };
}

// 📌 PUT: /api/cart-item/[id]
const updateCartItemHandler = async (
  req: NextRequest,
  userId: string,
  context: RouteContext
) => {
  try {
    const { id } = await context.params;
    console.log("check id update", id);
    const body = await req.json();
    const { quantity } = body;

    if (typeof quantity !== "number" || quantity <= 0) {
      throw new Error("Invalid quantity");
    }

    const result = await cartItemService.updateCartItemQuantity(id, quantity);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update cart item");
  }
};

// 📌 DELETE: /api/cart-item/[id]
const deleteCartItemHandler = async (
  req: NextRequest,
  userId: string,
  context: { params: { id: string } }
) => {
  try {
    const { id } = await context.params;
    const result = await cartItemService.removeCartItem(id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete cart item");
  }
};
// ✅ Export 2 method
export const PUT = withAuth(updateCartItemHandler, "user");
export const DELETE = withAuth(deleteCartItemHandler, "user");
