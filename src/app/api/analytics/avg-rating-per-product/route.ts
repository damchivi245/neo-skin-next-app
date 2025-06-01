import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const avgRatingType = await prisma.$queryRaw<
      {
        productTitle: string;
        avgRating: number;
      }[]
    >`
    SELECT p."productTitle", AVG(r."rating") AS "avgRating"
    FROM "Review" r
    JOIN "Product" p ON r."productId" = p."id"
    GROUP BY p."productTitle"
    ORDER BY "avgRating" DESC
    LIMIT 5;
  `;
    const result = avgRatingType.map((item) => ({
      productTitle: item.productTitle,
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
