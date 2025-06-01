import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const avgRatingBrand = await prisma.$queryRaw<
      { BrandsTitle: string; avgRating: number }[]
    >`
      SELECT b."BrandsTitle", AVG(r."rating") AS "avgRating"
      FROM "Review" r
      JOIN "Product" p ON p.id = r."productId"
      JOIN "Brands" b ON b.id = p."brandId"
      GROUP BY b."BrandsTitle"
      ORDER BY "avgRating" DESC
      LIMIT 5;
    `;

    const result = avgRatingBrand.map((item) => ({
      BrandsTitle: item.BrandsTitle,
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
