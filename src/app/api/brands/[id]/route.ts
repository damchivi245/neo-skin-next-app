import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { brandService } from "@/app/lib/services/brand.service";
import { Params } from "@/app/types/query";
import { NextRequest, NextResponse } from "next/server";

// 📌 PUT: /api/brands/[id]
export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const body = await req.json();
    const result = await brandService.updateBrand(params.id, body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update data");
  }
}

// 📌 DELETE: /api/brands/[id]
export async function DELETE(_: NextRequest, { params }: Params) {
  try {
    const result = await brandService.deleteBrand(params.id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
}
