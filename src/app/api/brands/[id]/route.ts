import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { brandService } from "@/app/lib/services/brand.service";
import { Params } from "@/app/types/query";
import { NextRequest, NextResponse } from "next/server";
import { withAuth } from "@/app/lib/middlewares/checkRole";

// 📌 PUT: /api/brands/[id]
const updateBrandHandler = async (req: NextRequest, { params }: Params) => {
  try {
    const body = await req.json();
    const result = await brandService.updateBrand(params.id, body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update data");
  }
};
export const PUT = withAuth(updateBrandHandler, "admin");

// 📌 DELETE: /api/brands/[id]
const deleteBrandHandler = async (_: NextRequest, { params }: Params) => {
  try {
    const result = await brandService.deleteBrand(params.id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
};
export const DELETE = withAuth(deleteBrandHandler, "admin");
