import { safeJson } from "@/app/lib/helpers/safeJson";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { productService } from "@/app/lib/services/product.service";
import { NextRequest, NextResponse } from "next/server";
import { Params } from "@/app/types/query";
import { withAuth } from "@/app/lib/middlewares/checkRole";

// 📌 GET: /api/products/[id]
// export const GET = async (req: NextRequest, { params }: Params) => {
//   try {
//     const result = await productService.getProductById(params.id);
//     return NextResponse.json(safeJson(result), { status: 200 });
//   } catch (error) {
//     return errorHandler(error, "Fail to update data");
//   }
// };

// 📌 GET: /api/products/[handle]
export const GET = async (req: NextRequest) => {
  try {
    const handle = req.nextUrl.pathname.split("/").pop();

    if (!handle) {
      return NextResponse.json(
        { message: "Handle is required" },
        { status: 400 }
      );
    }
    const result = await productService.getProductByHandle(handle);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update data");
  }
};

// 📌 PUT: /api/products/[id]
const updateProductHandler = async (req: NextRequest, { params }: Params) => {
  try {
    const body = await req.json();
    const result = await productService.updateProduct(params.id, body);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to update data");
  }
};
export const PUT = withAuth(updateProductHandler, "admin");

// 📌 DELETE: /api/products/[id]
const deleteProductHandler = async (
  req: NextRequest,
  userId: string,
  context: { params: { id: string } }
) => {
  try {
    const { id } = await context.params;
    const result = await productService.deleteProduct(id);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
};

export const DELETE = withAuth(deleteProductHandler, "admin");
