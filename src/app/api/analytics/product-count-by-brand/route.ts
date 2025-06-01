import { prisma } from "@/app/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const groupData = await prisma.product.groupBy({
      by: ["brandId"],
      _count: { id: true },
      where: {
        brandId: { not: null },
      },
    });

    const brandIds = groupData.map((item) => item.brandId!);

    const brands = await prisma.brands.findMany({
      where: { id: { in: brandIds } },
      select: { id: true, BrandsTitle: true },
    });

    const merged = groupData.map((item) => {
      const brand = brands.find((b) => b.id === item.brandId);
      return {
        brandId: item.brandId,
        brandName: brand?.BrandsTitle || "Unknown",
        productCount: item._count.id,
      };
    });

    return NextResponse.json(merged);
  } catch (error) {
    return new NextResponse(`Internal Server Error: ${error}`, {
      status: 500,
    });
  }
}
