import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { NextRequest, NextResponse } from "next/server";
import { Params } from "@/app/types/query";

import { productTypeService } from "@/app/lib/services/productType.service";
// 📌 PUT: /api/products-type/[id]
export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const body = await req.json();
    const result = await productTypeService.updateProductType(params.id, body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update data");
  }
}

// 📌 DELETE: /api/products-type/[id]
export async function DELETE(_: NextRequest, { params }: Params) {
  try {
    const result = await productTypeService.deleteProductType(params.id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
}
