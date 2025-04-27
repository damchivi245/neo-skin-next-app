import { NextApiRequest, NextApiResponse } from "next";
import { buffer } from "micro";
import Stripe from "stripe";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const config = {
  api: {
    bodyParser: false,
  },
};

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-03-31.basil",
});

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).end("Method not allowed");
  }

  const buf = await buffer(req);
  const sig = req.headers["stripe-signature"] as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(buf, sig, endpointSecret);
  } catch (err) {
    console.error("Webhook error:", err);
    return res.status(400).send(`Webhook Error: ${(err as Error).message}`);
  }

  // ✅ Nếu đến đây => xác thực webhook thành công
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    // 👉 Ở đây bạn xử lý lưu vào database
    console.log("Thanh toán thành công:", session.id);

    // Ví dụ lưu Order vào DB
    await prisma.order.create({
      data: {
        id: session.id,
        totalAmount: session?.amount_total ?? 0,
        totalDiscount: 0, // Provide a default value or calculate as needed
      },
    });

    console.log("Đã lưu đơn hàng vào database!");
  }

  res.json({ received: true });
}
