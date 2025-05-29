import { prisma } from "@/app/lib/db";
import { startOfWeek } from "date-fns";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const range = searchParams.get("range") || "day"; // day | week | month

  let groupByFormat: "day" | "week" | "month" = "day";

  switch (range) {
    case "week":
      groupByFormat = "week";
      break;
    case "month":
      groupByFormat = "month";
      break;
    default:
      groupByFormat = "day";
  }

  const now = new Date();

  const orders = await prisma.order.findMany({
    where: {
      createdAt: {
        lte: now,
      },
      status: {
        in: ["paid", "shipped", "completed"],
      },
    },
    select: {
      createdAt: true,
      totalAmount: true,
    },
  });

  const grouped: Record<string, number> = {};

  for (const order of orders) {
    let key = "";

    if (groupByFormat === "day") {
      key = order.createdAt.toISOString().slice(0, 10); // yyyy-mm-dd
    } else if (groupByFormat === "week") {
      const start = startOfWeek(order.createdAt).toISOString().slice(0, 10);
      key = `Week of ${start}`;
    } else if (groupByFormat === "month") {
      const d = order.createdAt;
      key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; // yyyy-mm
    }

    grouped[key] = (grouped[key] || 0) + order.totalAmount;
  }

  // Convert to array for Chart.js
  const result = Object.entries(grouped)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([label, value]) => ({ label, value }));

  return NextResponse.json(result);
}
