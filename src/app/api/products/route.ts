import { safeJson } from "@/app/lib/helpers/safeJson";
import { withAuth } from "@/app/lib/middlewares/checkRole";
import { errorHandler } from "@/app/lib/middlewares/errorHandler";
import { productService } from "@/app/lib/services/product.service";
import { NextRequest, NextResponse } from "next/server";

// 📌 GET: /api/products
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = Object.fromEntries(searchParams.entries());
    const result = await productService.getAllProducts(query);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to get data");
  }
}

// 📌 POST: /api/products (Admin Only)
async function createProductHandler(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await productService.createProduct(body);

    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to create");
  }
}

// Bọc middleware auth check role admin
export const POST = withAuth(createProductHandler, "admin");

// 📌 DELETE: /api/products
const deleteProductsHandler = async (req: NextRequest) => {
  try {
    const { ids } = await req.json(); // lấy ids từ body
    if (!Array.isArray(ids) || ids.length === 0) {
      throw new Error("No product IDs provided");
    }
    const result = await productService.deleteProducts(ids);
    return NextResponse.json(safeJson(result), { status: 200 });
  } catch (error) {
    return errorHandler(error, "Fail to delete data");
  }
};

export const DELETE = withAuth(deleteProductsHandler, "admin");
