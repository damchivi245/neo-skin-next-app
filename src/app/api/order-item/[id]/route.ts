import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { orderItemService } from "@/app/lib/services/orderItem.service";
import { Params } from "@/app/types/query";
import { NextRequest, NextResponse } from "next/server";

// 📌 PUT: /api/order-item/[id]
const updateOrderItemHandler = async (req: NextRequest, { params }: Params) => {
  try {
    const body = await req.json();
    const result = await orderItemService.updateOrderItem(params.id, body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update data");
  }
};

// 📌 DELETE: /api/order-item/[id]
const deleteOrderItemHandler = async (_: NextRequest, { params }: Params) => {
  try {
    const result = await orderItemService.deleteOrderItem(params.id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
};

export const PUT = withAuth(updateOrderItemHandler, "admin");
export const DELETE = withAuth(deleteOrderItemHandler, "admin");
