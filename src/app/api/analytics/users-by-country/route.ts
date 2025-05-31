import { prisma } from "@/app/lib/db";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const addresses = await prisma.address.groupBy({
      by: ["country"],
      _count: {
        userId: true,
      },
      where: {
        country: {
          not: undefined,
        },
        user: {
          role: {
            not: "admin",
          },
        },
      },
    });

    const result = addresses.map((item) => ({
      country: item.country || "Unknown",
      totalUsers: item._count.userId,
    }));

    return NextResponse.json(safeJson(result), {
      status: 200,
    });
  } catch (error) {
    console.error("Error fetching user stats by country:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
