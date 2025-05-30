import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await prisma.$queryRaw<{ date: string; count: bigint }[]>`
      SELECT DATE("createdAt") as date, COUNT(*) as count
      FROM "Order"
      GROUP BY DATE("createdAt")
      ORDER BY DATE("createdAt") ASC
    `;

    return NextResponse.json(safeJson(data), {
      status: 200,
    });
  } catch (error) {
    console.error("Error fetching orders per day:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
