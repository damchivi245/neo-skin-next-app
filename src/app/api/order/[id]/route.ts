import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { orderService } from "@/app/lib/services/order.service";
import { Params } from "@/app/types/query";
import { NextRequest, NextResponse } from "next/server";

// 📌 GET: /api/order/[id]
const getUserOrdersHandler = async (req: NextRequest, userId: string) => {
  try {
    const result = await orderService.getOrderById(userId);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to fetch orders");
  }
};

// 📌 PUT: /api/order/[id]
const updateOrderHandler = async (req: NextRequest, { params }: Params) => {
  try {
    const body = await req.json();
    const result = await orderService.updateOrder(params.id, body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update data");
  }
};

// 📌 DELETE: /api/order/[id]
const deleteOrderHandler = async (_: NextRequest, { params }: Params) => {
  try {
    const result = await orderService.deleteOrder(params.id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
};

export const GET = withAuth(getUserOrdersHandler, "user");
export const PUT = withAuth(updateOrderHandler, "user");
export const DELETE = withAuth(deleteOrderHandler, "user");
