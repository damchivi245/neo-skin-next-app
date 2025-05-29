// /app/api/stats/top-products/route.ts
import { prisma } from "@/app/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const data = await prisma.orderItem.groupBy({
    by: ["variantId"],
    _sum: { quantity: true },
    orderBy: { _sum: { quantity: "desc" } },
    take: 5,
  });

  const products = await Promise.all(
    data.map(async ({ variantId, _sum }) => {
      const variant = await prisma.variant.findUnique({
        where: { id: variantId },
        include: { product: true },
      });

      return {
        title: variant?.product.productTitle ?? "Unknown",
        quantity: _sum.quantity ?? 0,
      };
    })
  );

  return NextResponse.json(products);
}
