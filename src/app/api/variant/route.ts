import { safeJson } from "@/app/lib/helpers/safeJson";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { variantService } from "@/app/lib/services/variant.service";
import { NextRequest, NextResponse } from "next/server";

// 📌 GET: /api/variants
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = Object.fromEntries(searchParams.entries());
    const result = await variantService.getAllVariants(query);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to get data");
  }
}

// 📌 POST: /api/variants
async function createVariantHandler(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await variantService.createVariant(body);

    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to create");
  }
}

// Bọc middleware auth check role admin
export const POST = withAuth(createVariantHandler, "admin");
