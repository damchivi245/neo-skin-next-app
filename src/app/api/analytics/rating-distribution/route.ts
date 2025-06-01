import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const quantityRatingByStar = await prisma.review.groupBy({
      by: ["rating"],
      _count: { id: true },
    });

    const result = quantityRatingByStar.map((item) => ({
      rating: item.rating,
      count: item._count.id,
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
