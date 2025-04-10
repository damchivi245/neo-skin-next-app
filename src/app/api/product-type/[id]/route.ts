import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { NextRequest, NextResponse } from "next/server";
import { Params } from "@/app/types/query";

import { productTypeService } from "@/app/lib/services/productType.service";
import { withAuth } from "@/app/lib/middlewares/checkRole";
// 📌 PUT: /api/products-type/[id]
const updateProductTypeHandler = async (
  req: NextRequest,
  { params }: Params
) => {
  try {
    const body = await req.json();
    const result = await productTypeService.updateProductType(params.id, body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update data");
  }
};
export const PUT = withAuth(updateProductTypeHandler, "admin");

// 📌 DELETE: /api/products-type/[id]
const deleteProductTypeHandler = async (
  req: NextRequest,
  { params }: Params
) => {
  try {
    const result = await productTypeService.deleteProductType(params.id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
};
export const DELETE = withAuth(deleteProductTypeHandler, "admin");
