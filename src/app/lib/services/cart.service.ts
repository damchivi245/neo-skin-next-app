import { PrismaClient } from "@prisma/client";
import { createCartSchema, updateCartSchema } from "../validators/cart.schema";
import { ProductQuery } from "@/app/types/query";
import { parseQuery } from "../helpers/parseQuery";

const prisma = new PrismaClient();

export const cartService = {
  async createCart(rawData: unknown) {
    const data = createCartSchema.parse(rawData);

    const cart = await prisma.cart.create({
      data: {
        userId: data.userId ?? "",
        currency: data.currency ?? "USD",
        totalPrice: data.totalPrice,
        totalDiscount: data.totalDiscount,
        itemCount: data.itemCount,
        checkoutAmount: data.checkoutAmount,
        requiresShipping: data.requiresShipping,
      },
    });

    return {
      message: `Create cart successfully`,
      data: cart,
    };
  },

  async getAllCarts(query: ProductQuery) {
    const { where, orderBy, skip, take, include } = parseQuery(query);
    const carts = await prisma.cart.findMany({
      where,
      orderBy,
      skip,
      take,
      include: {
        user: true,
        items: true,
        ...include,
      },
    });

    return {
      message:
        carts.length === 0
          ? "Carts list is empty"
          : "Get all carts successfully",
      data: carts,
    };
  },

  async getCartByUserId(id: string) {
    const user = await prisma.user.findUnique({
      where: { id },
    });
    if (!user) {
      throw Error("User not found");
    }

    const cart = await prisma.cart.findUnique({
      where: { id },
      include: {
        user: true,
        items: {
          include: {
            variant: true,
          },
        },
      },
    });

    return {
      message: `Get cart successfully`,
      data: cart,
    };
  },

  async updateCart(id: string, rawData: unknown) {
    const data = updateCartSchema.partial().parse(rawData);

    const cart = await prisma.cart.update({
      where: { id },
      data,
    });

    return {
      message: `Updated cart successfully`,
      data: cart,
    };
  },

  async deleteCart(id: string) {
    const cart = await prisma.cart.delete({
      where: { id },
    });

    return {
      message: `Deleted cart successfully`,
      data: cart,
    };
  },
};
