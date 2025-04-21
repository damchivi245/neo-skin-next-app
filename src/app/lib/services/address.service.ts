import { PrismaClient } from "@prisma/client";
import {
  createAddressSchema,
  updateAddressSchema,
} from "../validators/address.schema";
import { ProductQuery } from "@/app/types/query";
import { parseQuery } from "../helpers/parseQuery";

const prisma = new PrismaClient();

export const addressService = {
  async createAddress(rawData: unknown, userId: string) {
    const data = createAddressSchema.parse(rawData);

    const existUser = await prisma.user.findUnique({
      where: { id: userId },
    });
    if (!existUser) {
      throw new Error("User not found");
    }

    const address = await prisma.address.create({
      data: {
        userId: userId,
        fullName: data.fullName,
        phone: data.phone,
        street: data.street,
        city: data.city,
        state: data.state,
        country: data.country,
        postalCode: data.postalCode,
      },
    });

    return {
      message: "Create address successfully",
      data: address,
    };
  },
  getUserAddresses: async (userId: string) => {
    return prisma.address.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        fullName: true,
        phone: true,
        city: true,
        country: true,
        street: true,
        state: true,
        postalCode: true,
      },
    });
  },
  async getAllAddresses(query: ProductQuery) {
    const { where, orderBy, skip, take, include } = parseQuery(query);
    const addresses = await prisma.address.findMany({
      where,
      orderBy,
      skip,
      take,
      include: {
        user: true,
        orders: true,
        ...include,
      },
    });

    return {
      message:
        addresses.length === 0
          ? "Address list is empty"
          : "Get all addresses successfully",
      data: addresses,
    };
  },

  async updateAddress(id: string, rawData: unknown, userId: string) {
    const data = updateAddressSchema.partial().parse(rawData);
    const existUser = await prisma.user.findUnique({ where: { id: userId } });
    if (!existUser) {
      throw new Error("User not found");
    }
    const address = await prisma.address.update({
      where: { id },
      data,
    });

    return {
      message: "Updated address successfully",
      data: address,
    };
  },

  async deleteAddress(addressId: string, userId: string) {
    const existUser = await prisma.user.findUnique({ where: { id: userId } });
    if (!existUser) {
      throw new Error("User not found");
    }
    const address = await prisma.address.delete({
      where: { id: addressId },
    });

    return {
      message: "Deleted address successfully",
      data: address,
    };
  },
};
