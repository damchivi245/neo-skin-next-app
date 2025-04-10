import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { NextRequest, NextResponse } from "next/server";
import { orderService } from "@/app/lib/services/order.service";

// 📌 GET: /api/order
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = Object.fromEntries(searchParams.entries());
    const result = await orderService.getAllOrders(query);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to get data");
  }
}

// 📌 POST: /api/order
const createOrderHandler = async (req: NextRequest) => {
  try {
    const body = await req.json();
    const result = await orderService.createOrder(body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to create");
  }
};

export const POST = withAuth(createOrderHandler, "user");
