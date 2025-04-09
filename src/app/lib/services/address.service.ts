import { PrismaClient } from "@prisma/client";
import {
  createAddressSchema,
  updateAddressSchema,
} from "../validators/address.schema";
import { ProductQuery } from "@/app/types/query";
import { parseQuery } from "../helpers/parseQuery";

const prisma = new PrismaClient();

export const addressService = {
  async createAddress(rawData: unknown) {
    const data = createAddressSchema.parse(rawData);

    const address = await prisma.address.create({
      data: {
        userId: data.userId,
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

  async getAddressById(id: string) {
    const address = await prisma.address.findUnique({
      where: { id },
      include: {
        user: true,
        orders: true,
      },
    });

    return {
      message: "Get address successfully",
      data: address,
    };
  },

  async updateAddress(id: string, rawData: unknown) {
    const data = updateAddressSchema.partial().parse(rawData);

    const address = await prisma.address.update({
      where: { id },
      data,
    });

    return {
      message: "Updated address successfully",
      data: address,
    };
  },

  async deleteAddress(id: string) {
    const address = await prisma.address.delete({
      where: { id },
    });

    return {
      message: "Deleted address successfully",
      data: address,
    };
  },
};
