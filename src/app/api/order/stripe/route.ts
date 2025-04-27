import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { NextRequest, NextResponse } from "next/server";
import { orderService } from "@/app/lib/services/order.service";

// 📌 POST: /api/order

const createOrderStripeHandler = async (req: NextRequest) => {
  try {
    const body = await req.json();
    const { orderId } = body;

    if (!orderId) {
      return new Response("Missing orderId", { status: 400 });
    }

    const result = await orderService.createOrderWithStripe(orderId);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to create");
  }
};

export const POST = withAuth(createOrderStripeHandler, "user");
