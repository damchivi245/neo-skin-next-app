import { PrismaClient } from "@prisma/client";
import {
  createProductSchema,
  updateProductSchema,
} from "../validators/product.schema";

const prisma = new PrismaClient();

export const productService = {
  async createProduct(rawData: unknown) {
    const data = createProductSchema.parse(rawData);

    const product = await prisma.product.create({
      data: {
        productId: data.productId,
        ProductTitle: data.ProductTitle,
        description: data.description,
        productTypeId: data.productTypeId,
        brandId: data.brandId,
        vendor: data.vendor,
        handle: data.handle,
        model3d: data.model3d,
        imageUrl: data.imageUrl,
      },
    });

    return product;
  },

  async getAllProducts() {
    return prisma.product.findMany({
      include: {
        brand: true,
        productType: true,
      },
    });
  },

  async getProductById(id: string) {
    return prisma.product.findUnique({
      where: { id },
      include: {
        brand: true,
        productType: true,
        variants: true,
      },
    });
  },

  async updateProduct(id: string, rawData: unknown) {
    const data = updateProductSchema.partial().parse(rawData);

    return prisma.product.update({
      where: { id },
      data,
    });
  },

  async deleteProduct(id: string) {
    return prisma.product.delete({
      where: { id },
    });
  },
};
