/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-03-31.basil",
});

export async function POST(req: NextRequest) {
  const { currency, items, shipping, shippingType, shippingInfo, addressId } =
    await req.json();

  // Tạo Stripe Checkout session
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      ...items.map((item: any) => ({
        price_data: {
          currency,
          product_data: {
            name: item.name,
          },
          unit_amount: item.amount * 100,
        },
        quantity: item.quantity,
      })),
      {
        price_data: {
          currency,
          product_data: {
            name: `Shipping (${shippingType})`,
          },
          unit_amount: shipping * 100, // thêm phí ship
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`, // Lưu session_id trong URL
    cancel_url: `${process.env.NEXT_PUBLIC_URL}/payment/cancel`,
    metadata: {
      shippingType,
      shippingInfo,
      addressId,
    },
  });

  // Trả về sessionId và URL để client redirect đến checkout
  return new Response(
    JSON.stringify({
      url: session.url,
      sessionId: session.id, // Trả về sessionId để client có thể dùng cho việc xác nhận thanh toán
    }),
    {
      headers: { "Content-Type": "application/json" },
    }
  );
}
