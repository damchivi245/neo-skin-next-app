import { safeJson } from "@/app/lib/helpers/safeJson";
import { checkRole } from "@/app/lib/middlewares/checkRole";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { productService } from "@/app/lib/services/product.service";
import { NextRequest, NextResponse } from "next/server";

// 📌 GET: /api/products
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = Object.fromEntries(searchParams.entries());
    const result = await productService.getAllProducts(query);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to get data");
  }
}

// 📌 POST: /api/products
export async function POST(req: NextRequest) {
  try {
    const roleCheckResponse = checkRole(req, "admin");
    if (roleCheckResponse) return roleCheckResponse;

    const body = await req.json();
    const result = await productService.createProduct(body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to create");
  }
}
