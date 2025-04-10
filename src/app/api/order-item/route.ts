import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { NextRequest, NextResponse } from "next/server";
import { orderItemService } from "@/app/lib/services/orderItem.service";

// 📌 GET: /api/order-item
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = Object.fromEntries(searchParams.entries());
    const result = await orderItemService.getAllOrderItems(query);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to get data");
  }
}

// 📌 POST: /api/order-item
async function createOrderItemHandler(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await orderItemService.createOrderItem(body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to create");
  }
}

// 👉 Bọc role cho POST
export const POST = withAuth(createOrderItemHandler, "admin");
