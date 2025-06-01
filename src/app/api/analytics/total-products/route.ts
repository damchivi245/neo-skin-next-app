import { prisma } from "@/app/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const totalProducts = await prisma.product.count();

    return NextResponse.json({ totalProducts }); // trả về object
  } catch (error) {
    return new NextResponse(`Internal Server Error: ${error}`, {
      status: 500,
    });
  }
}
