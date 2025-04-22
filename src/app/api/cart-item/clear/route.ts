import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { cartItemService } from "@/app/lib/services/cartItem.service";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { NextRequest, NextResponse } from "next/server";

// 📌 DELETE: /api/cart-item/clear
const clearAllCartItemsHandler = async (req: NextRequest, userId: string) => {
  try {
    const result = await cartItemService.removeAll(userId);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to clear cart items");
  }
};

export const DELETE = withAuth(clearAllCartItemsHandler, "user");
