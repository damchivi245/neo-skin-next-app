import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  const usersWithOrders = await prisma.user.count({
    where: { role: "user", orders: { some: {} } },
  });

  const usersWithoutOrders = await prisma.user.count({
    where: { role: "user", orders: { none: {} } },
  });

  return NextResponse.json(
    safeJson({
      hasOrders: usersWithOrders,
      noOrders: usersWithoutOrders,
    })
  );
}
