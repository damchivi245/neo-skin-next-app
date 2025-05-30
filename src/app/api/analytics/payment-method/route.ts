import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const paypalCount = await prisma.order.count({
      where: {
        paypalOrderId: {
          not: null,
        },
      },
    });

    const stripeCount = await prisma.order.count({
      where: {
        stripePaymentIntentId: {
          not: null,
        },
      },
    });

    const data = {
      paypal: paypalCount,
      stripe: stripeCount,
    };

    return NextResponse.json(safeJson(data), {
      status: 200,
    });
  } catch (error) {
    console.error("Error fetching payment stats:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
