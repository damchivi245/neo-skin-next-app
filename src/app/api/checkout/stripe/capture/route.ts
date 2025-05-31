// src/app/api/checkout/Stripe/capture/route.ts

import { NextRequest } from "next/server";
import { stripe } from "@/app/lib/stripe"; // stripe SDK bạn đã config
import { orderService } from "@/app/lib/services/order.service";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { NextResponse } from "next/server";

const createStripeCaptureHandler = async (req: NextRequest, userId: string) => {
  try {
    const body = await req.json();
    const { sessionId } = body;

    if (!sessionId) {
      return NextResponse.json(
        { message: "Missing Stripe session id" },
        { status: 400 }
      );
    }

    // Lấy thông tin session từ Stripe
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (!session.payment_intent) {
      return NextResponse.json(
        { message: "Payment Intent not found" },
        { status: 404 }
      );
    }

    const paymentIntentId = session.payment_intent as string;

    // Lấy thông tin PaymentIntent
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    const amount = paymentIntent.amount; // Đã ở đơn vị cents
    const currency = paymentIntent.currency;

    // Define shippingType (example: 'standard' or any appropriate value)
    const shippingType = session?.metadata?.shippingType;
    const shippingInfo = session?.metadata?.shippingInfo;
    const addressId = session?.metadata?.addressId;

    // Ghi đơn hàng vào database
    const result = await orderService.createOrderWithStripe({
      userId,
      totalAmount: amount / 100,
      currency,
      stripePaymentIntentId: paymentIntentId,
      shippingType: shippingType ? String(shippingType) : undefined,
      shippingInfo: shippingInfo ? String(shippingInfo) : undefined,
      addressId: addressId ? String(addressId) : undefined,
    });

    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to create order with Stripe");
  }
};

export const POST = withAuth(createStripeCaptureHandler, "user");
