import { prisma } from "@/app/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const groupData = await prisma.product.groupBy({
      by: ["productTypeId"],
      _count: { id: true },
      where: {
        productTypeId: { not: null },
      },
    });

    const productTypeIds = groupData.map((item) => item.productTypeId!);

    const brands = await prisma.productType.findMany({
      where: { id: { in: productTypeIds } },
      select: { id: true, ProductTypeTitle: true },
    });

    const merged = groupData.map((item) => {
      const productType = brands.find((b) => b.id === item.productTypeId);
      return {
        productTypeId: item.productTypeId,
        productTypeName: productType?.ProductTypeTitle || "Unknown",
        productCount: item._count.id,
      };
    });

    return NextResponse.json(merged);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
