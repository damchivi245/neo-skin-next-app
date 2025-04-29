import { withAuth } from "@/app/lib/middlewares/checkRole";
import { createPayPalOrder } from "@/app/lib/paypal";
import { NextRequest } from "next/server";

const createOrderWithPayPalHandler = async (req: NextRequest) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ message: "Method Not Allowed" }), {
      status: 405,
    });
  }

  try {
    const body = await req.json();
    const { items, currency, shipping, shippingType, shippingInfo } = body;

    const order = await createPayPalOrder(
      items,
      currency,
      shipping,
      shippingType,
      shippingInfo
    );

    return new Response(JSON.stringify({ url: order.approvalUrl }), {
      status: 200,
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ message: "Internal Server Error" }), {
      status: 500,
    });
  }
};

// Bọc lại checkAuth nếu cần (vì App Router không xài withAuth như Page Router)
export const POST = withAuth(createOrderWithPayPalHandler, "user");
