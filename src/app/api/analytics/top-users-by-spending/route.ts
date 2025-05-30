// GET /api/charts/top-users-by-spending
import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  const result = await prisma.$queryRaw`
    SELECT
      u.name,
      SUM(o."totalAmount") AS total
    FROM "User" u
    JOIN "Order" o ON u.id = o."userId"
    WHERE u.role != 'admin'
    GROUP BY u.name
    ORDER BY total DESC
    LIMIT 5
  `;
  return NextResponse.json(safeJson(result));
}
