import { withAuth } from "@/app/lib/middlewares/checkRole";
import { cartService } from "@/app/lib/services/cart.service";
import { NextRequest, NextResponse } from "next/server";

const asyncCartHandler = async (req: NextRequest) => {
  try {
    const { userId, localCartItems } = await req.json();

    if (!userId || !Array.isArray(localCartItems)) {
      return NextResponse.json({ message: "Invalid input" }, { status: 400 });
    }

    await cartService.syncCartAfterLogin(userId, localCartItems);

    return NextResponse.json(
      { message: "Cart synced successfully" },
      { status: 200 }
    );
  } catch (error) {
    return new NextResponse(`Internal Server Error: ${error}`, {
      status: 500,
    });
  }
};

export const POST = withAuth(asyncCartHandler, "user");
