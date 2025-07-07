/* eslint-disable @typescript-eslint/no-explicit-any */
import { PrismaClient } from "@prisma/client";
import {
  createProductSchema,
  updateProductSchema,
} from "../validators/product.schema";
import { ProductQuery } from "@/app/types/query";
import { parseQuery } from "../helpers/parseQuery";

const prisma = new PrismaClient();

export const productService = {
  async createProduct(rawData: unknown) {
    const data = createProductSchema.parse(rawData);

    const existing = await prisma.product.findFirst({
      where: {
        OR: [
          { productId: data.productId },
          { productTitle: data.productTitle },
        ],
      },
    });

    if (existing) {
      throw new Error("Product with this ID or name already exists");
    }

    const handle = data.productTitle.toLowerCase().replace(/\s+/g, "-");

    const product = await prisma.product.create({
      data: {
        productId: data.productId,
        productTitle: data.productTitle,
        description: data.description,
        productTypeId: data.productTypeId,
        brandId: data.brandId,
        vendor: data.vendor,
        handle,
        model3d: data.model3d,
        imageUrl: data.imageUrl,
        variants: {
          create: data.variants.map((v: any) => ({
            variantId: v.variantId,
            VariantTitle: v.VariantTitle,
            sku: v.sku,
            imageUrl: v.imageUrl,
            grams: v.grams,
            price: v.price,
            discountedPrice: v.discountedPrice,
            isCustom: v.isCustom,
            requiresShipping: v.requiresShipping,
            taxable: v.taxable,
          })),
        },
      },
    });

    return {
      message: `Create product ${product.productTitle} successfully`,
      data: product,
    };
  },
  async getAllProducts(query: ProductQuery) {
    const { where, orderBy, skip, take, include } = parseQuery(query);

    const products = await prisma.product.findMany({
      where,
      orderBy: [{ createdAt: "desc" }, ...(orderBy ?? [])],
      skip,
      take,
      include: {
        brand: true,
        productType: true,
        variants: true,

        ...include,
      },
    });

    const totalCount = await prisma.product.count({ where });
    return {
      message:
        products.length === 0
          ? "Products list is empty"
          : "Get all products successfully",
      data: products,
      total: totalCount,
    };
  },

  async getProductById(id: string) {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        brand: true,
        productType: true,
        variants: true,
        Colors: true,
      },
    });

    return product
      ? {
          success: true,
          message: `Get ${product.productTitle} successfully`,
          data: product,
        }
      : { success: false, message: "Product not found", data: null };
  },

  async getProductByHandle(handle: string) {
    const product = await prisma.product.findUnique({
      where: { handle },
      include: {
        brand: true,
        productType: true,
        variants: true,
        Colors: true,
      },
    });

    return product
      ? {
          success: true,
          message: `Get ${product.productTitle} successfully`,
          data: product,
        }
      : { success: false, message: "Product not found", data: null };
  },

  async updateProduct(id: string, rawData: unknown) {
    const data = updateProductSchema.partial().parse(rawData);

    const sanitizedData = Object.fromEntries(
      Object.entries(data).map(([key, value]) => [
        key,
        value === undefined ? null : value,
      ])
    );

    const product = await prisma.product.update({
      where: { id },
      data: sanitizedData,
    });

    return {
      message: `Updated product ${product.productTitle} completely`,
      data: product,
    };
  },

  async deleteProduct(id: string) {
    const product = await prisma.product.delete({
      where: { id },
    });

    return {
      message: `Deleted product ${product.productTitle} completely`,
    };
  },

  async deleteProducts(ids: string[]) {
    const deleted = await prisma.product.deleteMany({
      where: { id: { in: ids } },
    });

    return {
      message: `Deleted ${deleted.count} products completely`,
      count: deleted.count,
    };
  },
};
