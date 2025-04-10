import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { NextRequest, NextResponse } from "next/server";
import { Params } from "@/app/types/query";
import { variantService } from "@/app/lib/services/variant.service";
import { withAuth } from "@/app/lib/middlewares/checkRole";

// 📌 PUT: /api/variants/[id]
const updateProductHandler = async (req: NextRequest, { params }: Params) => {
  try {
    const body = await req.json();
    const result = await variantService.updateVariant(params.id, body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update data");
  }
};
export const PUT = withAuth(updateProductHandler, "admin");

// 📌 DELETE: /api/variants/[id]
const deleteProductHandler = async (req: NextRequest, { params }: Params) => {
  try {
    const result = await variantService.deleteVariant(params.id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
};
export const DELETE = withAuth(deleteProductHandler, "admin");
