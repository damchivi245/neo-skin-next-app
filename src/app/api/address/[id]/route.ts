import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { addressService } from "@/app/lib/services/address.service";
import { Params } from "@/app/types/query";
import { NextRequest, NextResponse } from "next/server";
import { withAuth } from "@/app/lib/middlewares/checkRole";

// 📌 PUT: /api/address/[id]
const updateAddressHandler = async (
  req: NextRequest,
  userId: string,
  { params }: Params
) => {
  try {
    const body = await req.json();
    const result = await addressService.updateAddress(params.id, body, userId);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update data");
  }
};
export const PUT = withAuth(updateAddressHandler, "user");

// 📌 DELETE: /api/address/[id]
const deleteAddressHandler = async (
  req: NextRequest,
  userId: string,
  { params }: Params
) => {
  console.log("Chekc params", params);
  try {
    const result = await addressService.deleteAddress(params.id, userId);
    return NextResponse.json(result);
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
};
export const DELETE = withAuth(deleteAddressHandler, "user");
