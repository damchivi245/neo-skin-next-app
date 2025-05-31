import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const ordersByCountry = await prisma.order.groupBy({
      by: ["addressId"],
      _count: { id: true },
      where: {
        address: {
          country: { not: undefined },
        },
      },
    });

    // Lấy thông tin country từ address
    const result = await Promise.all(
      ordersByCountry.map(async (order) => {
        const address = await prisma.address.findUnique({
          where: { id: order.addressId! },
          select: { country: true },
        });

        return {
          country: address?.country || "Unknown",
          totalOrders: order._count.id,
        };
      })
    );
    return NextResponse.json(safeJson(result), {
      status: 200,
    });
  } catch (error) {
    console.error("Error fetching user stats by country:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
