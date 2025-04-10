import { safeJson } from "@/app/lib/helpers/safeJson";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { productTypeService } from "@/app/lib/services/productType.service";
import { NextRequest, NextResponse } from "next/server";

// 📌 GET: /api/product-type
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = Object.fromEntries(searchParams.entries());
    const result = await productTypeService.getAllProductTypes(query);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to get data");
  }
}

// 📌 POST: /api/product-type
async function createProductTypeHandler(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await productTypeService.createProductType(body);

    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to create");
  }
}

// Bọc middleware auth check role admin
export const POST = withAuth(createProductTypeHandler, "admin");
