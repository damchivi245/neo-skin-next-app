import { NextResponse } from "next/server";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { reviewService } from "@/app/lib/services/review.service";
import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";

async function getReviewHandler(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get("productId");
    console.log("productId", productId);
    const result = await reviewService.getAllReviews({ productId });

    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to get reviews");
  }
}

async function createReviewHandler(req: Request, userId: string) {
  try {
    const body = await req.json();
    const result = await reviewService.createReview(body, userId);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to create");
  }
}

export const GET = getReviewHandler;
export const POST = withAuth(createReviewHandler, "user");
