import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { cartItemService } from "@/app/lib/services/cartItem.service";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { NextRequest, NextResponse } from "next/server";

// 📌 GET: /api/cart-item
const getCartItemsHandler = async (req: NextRequest) => {
  try {
    const { searchParams } = new URL(req.url);
    const query = Object.fromEntries(searchParams.entries());
    const result = await cartItemService.getAllCartItems(query);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to get data");
  }
};

// 📌 POST: /api/cart-item
const createCartItemHandler = async (req: NextRequest) => {
  try {
    const body = await req.json();
    const result = await cartItemService.createCartItem(body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to create");
  }
};

export const GET = withAuth(getCartItemsHandler, "user");
export const POST = withAuth(createCartItemHandler, "user");
