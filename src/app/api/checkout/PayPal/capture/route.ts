import { safeJson } from "@/app/lib/helpers/safeJson";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { capturePaypalOrder } from "@/app/lib/paypal";
import { orderService } from "@/app/lib/services/order.service";
import { NextRequest, NextResponse } from "next/server";

const createCaptureHandler = async (req: NextRequest, userId: string) => {
  if (req.method !== "POST") {
    return NextResponse.json(
      { message: "Method Not Allowed" },
      { status: 405 }
    );
  }

  try {
    const body = await req.json();
    const { orderId } = body;

    if (!orderId) {
      return NextResponse.json(
        { message: "Missing orderId or shippingType" },
        { status: 400 }
      );
    }

    // Capture PayPal order
    const captureResult = await capturePaypalOrder(orderId);

    const amount =
      captureResult.purchase_units[0].payments.captures[0].amount.value;
    const currency =
      captureResult.purchase_units[0].payments.captures[0].amount.currency_code;
    const shippingType = captureResult.purchase_units[0].custom_id;
    const shippingInfo = captureResult.purchase_units[0].description;
    const addressId = captureResult.purchase_units[0].invoice_id;
    // Ghi đơn hàng vào DB
    const result = await orderService.createOrderWithPayPal({
      userId: userId,
      totalAmount: parseInt(amount),
      currency,
      paypalOrderId: orderId,
      shippingType,
      shippingInfo,
      addressId,
    });

    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    console.error(error);
    return errorHandler(error, "Fail to create order");
  }
};

export const POST = withAuth(createCaptureHandler, "user");
