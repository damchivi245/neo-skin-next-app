// pages/api/checkout/stripe/route.ts
import { NextRequest } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-03-31.basil",
});

export async function POST(req: NextRequest) {
  const { currency, items } = await req.json();

  // Tạo Stripe Checkout session
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: items.map(
      (item: { name: string; amount: number; quantity: number }) => ({
        price_data: {
          currency,
          product_data: {
            name: item.name,
          },
          unit_amount: item.amount * 100,
        },
        quantity: item.quantity,
      })
    ),
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`, // Lưu session_id trong URL
    cancel_url: `${process.env.NEXT_PUBLIC_URL}/cancel`,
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
