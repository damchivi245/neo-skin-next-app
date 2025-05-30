import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  const result = await prisma.$queryRaw`
    SELECT
      u.name,
      COUNT(r.id) AS reviews
    FROM "User" u
    JOIN "Review" r ON u.id = r."userId"
    GROUP BY u.name
    ORDER BY reviews DESC
    LIMIT 5
  `;
  return NextResponse.json(safeJson(result));
}
