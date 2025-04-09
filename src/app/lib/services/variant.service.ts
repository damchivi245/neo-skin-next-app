import { PrismaClient } from "@prisma/client";
import {
  createVariantSchema,
  updateVariantSchema,
} from "../validators/variant.schema";
import { ProductQuery } from "@/app/types/query";
import { parseQuery } from "../helpers/parseQuery";

const prisma = new PrismaClient();

export const variantService = {
  async createVariant(rawData: unknown) {
    const data = createVariantSchema.parse(rawData);

    const variant = await prisma.variant.create({
      data: {
        variantId: data.variantId,
        VariantTitle: data.VariantTitle,
        sku: data.sku,
        price: data.price,
        discountedPrice: data.discountedPrice,
        grams: data.grams,
        requiresShipping: data.requiresShipping,
        taxable: data.taxable,
        imageUrl: data.imageUrl,
        productId: data.productId,
      },
    });

    return {
      message: `Create variant ${variant.VariantTitle} successfully`,
      data: variant,
    };
  },

  async getAllVariants(query: ProductQuery) {
    const { where, orderBy, skip, take, include } = parseQuery(query);
    const variants = await prisma.variant.findMany({
      where,
      orderBy,
      skip,
      take,
      include: {
        product: true,
        ...include,
      },
    });

    return {
      message:
        variants.length === 0
          ? "Variants list is empty"
          : "Get all variants successfully",
      data: variants,
    };
  },

  async getVariantById(id: string) {
    const variant = await prisma.variant.findUnique({
      where: { id },
      include: {
        product: true,
      },
    });

    return {
      message: `Get variant ${variant?.VariantTitle} successfully`,
      data: variant,
    };
  },

  async updateVariant(id: string, rawData: unknown) {
    const data = updateVariantSchema.partial().parse(rawData);

    const variant = await prisma.variant.update({
      where: { id },
      data,
    });

    return {
      message: `Updated variant ${variant.VariantTitle} completely`,
      data: variant,
    };
  },

  async deleteVariant(id: string) {
    const variant = await prisma.variant.delete({
      where: { id },
    });

    return {
      message: `Deleted variant ${variant.VariantTitle} completely`,
      data: variant,
    };
  },
};
