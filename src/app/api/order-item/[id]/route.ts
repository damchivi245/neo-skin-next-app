import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { orderItemService } from "@/app/lib/services/orderItem.service";
import { Params } from "@/app/types/query";
import { NextRequest, NextResponse } from "next/server";

// 📌 PUT: /api/order-item/[id]
export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const body = await req.json();
    const result = await orderItemService.updateOrderItem(params.id, body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update data");
  }
}

// 📌 DELETE: /api/order-item/[id]
export async function DELETE(_: NextRequest, { params }: Params) {
  try {
    const result = await orderItemService.deleteOrderItem(params.id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
}
