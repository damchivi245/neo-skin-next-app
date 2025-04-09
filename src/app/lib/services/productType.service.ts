import { PrismaClient } from "@prisma/client";
import {
  createProductTypeSchema,
  updateProductTypeSchema,
} from "../validators/productType.schema";
import { ProductQuery } from "@/app/types/query";
import { parseQuery } from "../helpers/parseQuery";

const prisma = new PrismaClient();

export const productTypeService = {
  async createProductType(rawData: unknown) {
    const data = createProductTypeSchema.parse(rawData);

    const productType = await prisma.productType.create({
      data: {
        ProductTypeTitle: data.ProductTypeTitle,
        description: data.description,
        imageUrl: data.imageUrl,
      },
    });

    return {
      message: `Create product type ${productType.ProductTypeTitle} successfully`,
      data: productType,
    };
  },

  async getAllProductTypes(query: ProductQuery) {
    const { where, orderBy, skip, take, include } = parseQuery(query);
    const productTypes = await prisma.productType.findMany({
      where,
      orderBy,
      skip,
      take,
      include,
    });

    return {
      message:
        productTypes.length === 0
          ? "Product types list is empty"
          : "Get all product types successfully",
      data: productTypes,
    };
  },

  async getProductTypeById(id: string) {
    const productType = await prisma.productType.findUnique({
      where: { id },
      include: {
        Product: true,
      },
    });

    return {
      message: `Get product type ${productType?.ProductTypeTitle} successfully`,
      data: productType,
    };
  },

  async updateProductType(id: string, rawData: unknown) {
    const data = updateProductTypeSchema.partial().parse(rawData);

    const productType = await prisma.productType.update({
      where: { id },
      data,
    });

    return {
      message: `Updated product type ${productType.ProductTypeTitle} completely`,
      data: productType,
    };
  },

  async deleteProductType(id: string) {
    const productType = await prisma.productType.delete({
      where: { id },
    });

    return {
      message: `Deleted product type ${productType.ProductTypeTitle} completely`,
      data: productType,
    };
  },
};
