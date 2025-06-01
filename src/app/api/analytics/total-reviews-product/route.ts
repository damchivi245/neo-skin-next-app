import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const totalProductReview = await prisma.$queryRaw<
      { productTitle: string; reviewCount: number }[]
    >`
      SELECT p."productTitle" , COUNT(r.id) AS "reviewCount"
      FROM "Review" r
      JOIN "Product" p ON p.id = r."productId"
      GROUP BY p."productTitle"
      ORDER BY "reviewCount" DESC
      LIMIT 5;
    `;

    const result = totalProductReview.map((item) => ({
      productTitle: item.productTitle,
      reviewCount: item.reviewCount,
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
