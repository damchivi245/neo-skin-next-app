// app/api/products/route.ts
import { NextResponse } from "next/server";
import { createProduct } from "@/lib/services/product.service";
import { createProductSchema } from "@/app/lib/validators/schemas/validators";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = createProductSchema.parse(body);

    const product = await createProduct(parsed);
    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
