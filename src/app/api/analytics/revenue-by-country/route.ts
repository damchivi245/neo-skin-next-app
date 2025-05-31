import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const revenueByCountry = await prisma.order.groupBy({
      by: ["addressId"],
      _sum: {
        totalAmount: true,
      },
      where: {
        status: { not: "cancelled" }, // bỏ đơn huỷ nếu cần
        addressId: { not: null },
      },
    });

    const result = await Promise.all(
      revenueByCountry.map(async (item) => {
        const address = item.addressId
          ? await prisma.address.findUnique({
              where: { id: item.addressId },
              select: { country: true },
            })
          : null;
        return {
          country: address?.country ?? "Unknown",
          totalAmount: item._sum.totalAmount ?? 0,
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
