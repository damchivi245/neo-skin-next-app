import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  const result = await prisma.$queryRaw`
    SELECT
      TO_CHAR("createdAt", 'YYYY-MM') AS month,
      COUNT(*) AS count
    FROM "User"
    GROUP BY month
    ORDER BY month
  `;
  return NextResponse.json(safeJson(result));
}
