import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { productService } from "@/app/lib/services/product.service";
import { NextRequest, NextResponse } from "next/server";
import { Params } from "@/app/types/query";
import { checkRole } from "@/app/lib/middlewares/checkRole";

// 📌 PUT: /api/products/[id]
export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const roleCheckResponse = checkRole(req, "admin");
    if (roleCheckResponse) return roleCheckResponse;

    const body = await req.json();
    const result = await productService.updateProduct(params.id, body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update data");
  }
}

// 📌 DELETE: /api/products/[id]
export async function DELETE(req: NextRequest, { params }: Params) {
  try {
    const roleCheckResponse = checkRole(req, "admin");
    if (roleCheckResponse) return roleCheckResponse;

    const result = await productService.deleteProduct(params.id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
}
