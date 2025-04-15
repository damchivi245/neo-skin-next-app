import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { addressService } from "@/app/lib/services/address.service";
import { NextRequest, NextResponse } from "next/server";
import { withAuth } from "@/app/lib/middlewares/checkRole";

// 📌 GET: /api/address
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = Object.fromEntries(searchParams.entries());
    const result = await addressService.getAllAddresses(query);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to get data");
  }
}

// 📌 POST: /api/address
const createAddressHandler = async (req: NextRequest, userId: string) => {
  try {
    const body = await req.json();

    const result = await addressService.createAddress(body, userId);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to create");
  }
};

export const POST = withAuth(createAddressHandler, "user");
