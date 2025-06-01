import { prisma } from "@/app/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const totalVariant = await prisma.variant.count();

    return NextResponse.json({ totalVariant }); // trả về object
  } catch (error) {
    return new NextResponse(`Internal Server Error: ${error}`, {
      status: 500,
    });
  }
}
