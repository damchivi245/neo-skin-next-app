import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Lấy toàn bộ đơn hàng kèm country
    const orders = await prisma.order.findMany({
      include: {
        address: true,
      },
      where: {
        address: {
          country: { not: undefined },
        },
      },
    });

    // Đếm số lượng theo country
    const countByCountry = orders.reduce((acc, order) => {
      const country = order.address?.country || "Unknown";
      acc[country] = (acc[country] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Chuyển thành mảng để trả về
    const result = Object.entries(countByCountry).map(
      ([country, totalOrders]) => ({
        country,
        totalOrders,
      })
    );

    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return new NextResponse(`Internal Server Error: ${error}`, {
      status: 500,
    });
  }
}
