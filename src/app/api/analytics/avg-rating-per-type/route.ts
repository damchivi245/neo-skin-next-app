import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const avgRatingProduct = await prisma.$queryRaw<
      { ProductTypeTitle: string; avgRating: number }[]
    >`
      SELECT pt."ProductTypeTitle" , AVG(r."rating") AS "avgRating"
      FROM "Review" r
      JOIN "Product" p ON p.id = r."productId"
      JOIN "ProductType" pt ON pt.id = p."productTypeId"
      GROUP BY pt."ProductTypeTitle"
      ORDER BY "avgRating" DESC
      LIMIT 5;
  `;
    const result = avgRatingProduct.map((item) => ({
      productTypeTitle: item.ProductTypeTitle,
      avgRating: item.avgRating,
    }));
    return NextResponse.json(safeJson(result), {
      status: 200,
    });
  } catch (error) {
    return new NextResponse(`Internal Server Error: ${error}`, {
      status: 500,
    });
  }
}
