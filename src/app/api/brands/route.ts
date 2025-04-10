import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { brandService } from "@/app/lib/services/brand.service";
import { NextRequest, NextResponse } from "next/server";
import { withAuth } from "@/app/lib/middlewares/checkRole";

// 📌 GET: /api/brands
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = Object.fromEntries(searchParams.entries());
    const result = await brandService.getAllBrands(query);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to get data");
  }
}

// 📌 POST: /api/brands
const createBrandHandler = async (req: NextRequest) => {
  try {
    const body = await req.json();
    const result = await brandService.createBrand(body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to create");
  }
};

export const POST = withAuth(createBrandHandler, "admin");
