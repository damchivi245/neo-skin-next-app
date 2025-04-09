import { PrismaClient } from "@prisma/client";
import {
  createBrandSchema,
  updateBrandSchema,
} from "../validators/brand.schema";
import { ProductQuery } from "@/app/types/query";
import { parseQuery } from "../helpers/parseQuery";

const prisma = new PrismaClient();

export const brandService = {
  async createBrand(rawData: unknown) {
    const data = createBrandSchema.parse(rawData);

    const brand = await prisma.brands.create({
      data: {
        BrandsTitle: data.BrandsTitle,
        description: data.description,
        imageUrl: data.imageUrl,
      },
    });

    return {
      message: `Create brand ${brand.BrandsTitle} successfully`,
      data: brand,
    };
  },

  async getAllBrands(query: ProductQuery) {
    const { where, orderBy, skip, take, include } = parseQuery(query);
    const brands = await prisma.brands.findMany({
      where,
      orderBy,
      skip,
      take,
      include,
    });

    return {
      message:
        brands.length === 0
          ? "Brands list is empty"
          : "Get all brands successfully",
      data: brands,
    };
  },

  async getBrandById(id: string) {
    const brand = await prisma.brands.findUnique({
      where: { id },
      include: {
        Product: true,
      },
    });

    return {
      message: `Get brand ${brand?.BrandsTitle} successfully`,
      data: brand,
    };
  },

  async updateBrand(id: string, rawData: unknown) {
    const data = updateBrandSchema.partial().parse(rawData);

    const brand = await prisma.brands.update({
      where: { id },
      data,
    });

    return {
      message: `Updated brand ${brand.BrandsTitle} completely`,
      data: brand,
    };
  },

  async deleteBrand(id: string) {
    const brand = await prisma.brands.delete({
      where: { id },
    });

    return {
      message: `Deleted brand ${brand.BrandsTitle} completely`,
      data: brand,
    };
  },
};
