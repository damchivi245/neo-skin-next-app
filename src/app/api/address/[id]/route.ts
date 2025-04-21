import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { addressService } from "@/app/lib/services/address.service";
import { Params } from "@/app/types/query";
import { NextRequest, NextResponse } from "next/server";
import { withAuth } from "@/app/lib/middlewares/checkRole";

// 📌 GET: /api/address/[id]
const getUserAddressesHandler = async (req: NextRequest, userId: string) => {
  try {
    const result = await addressService.getUserAddresses(userId);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to fetch addresses");
  }
};

export const GET = withAuth(getUserAddressesHandler, "user");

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
  try {
    const result = await addressService.deleteAddress(params.id, userId);
    return NextResponse.json(result);
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
};
export const DELETE = withAuth(deleteAddressHandler, "user");
