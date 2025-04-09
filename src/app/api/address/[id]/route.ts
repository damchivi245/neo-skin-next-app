import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { NextRequest, NextResponse } from "next/server";
import { Params } from "@/app/types/query";
import { addressService } from "@/app/lib/services/address.service";

// 📌 PUT: /api/address/[id]
export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const body = await req.json();
    const result = await addressService.updateAddress(params.id, body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update data");
  }
}

// 📌 DELETE: /api/address/[id]
export async function DELETE(_: NextRequest, { params }: Params) {
  try {
    const result = await addressService.deleteAddress(params.id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
}
