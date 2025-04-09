import { PrismaClient } from "@prisma/client";
import {
  createCartItemSchema,
  updateCartItemSchema,
} from "../validators/cartItem.schema";
import { parseQuery } from "../helpers/parseQuery";
import { ProductQuery } from "@/app/types/query";

const prisma = new PrismaClient();

export const cartItemService = {
  async createCartItem(rawData: unknown) {
    const data = createCartItemSchema.parse(rawData);

    const totalPrice = data.totalPrice * data.quantity;
    const totalDiscount = (data.totalDiscount ?? 0) * data.quantity;

    const item = await prisma.cartItem.create({
      data: {
        cartId: data.cartId,
        variantId: data.variantId,
        quantity: data.quantity,
        totalPrice,
        totalDiscount,
        customization: data.customization,
      },
    });

    return {
      message: "Create cart item successfully",
      data: item,
    };
  },

  async getAllCartItems(query: ProductQuery) {
    const { where, orderBy, skip, take, include } = parseQuery(query);
    const items = await prisma.cartItem.findMany({
      where,
      orderBy,
      skip,
      take,
      include: {
        variant: true,
        cart: true,
        ...include,
      },
    });

    return {
      message:
        items.length === 0
          ? "Cart items empty"
          : "Get all cart items successfully",
      data: items,
    };
  },

  async getCartItemById(id: string) {
    const item = await prisma.cartItem.findUnique({
      where: { id },
      include: {
        variant: true,
        cart: true,
      },
    });

    return {
      message: "Get cart item successfully",
      data: item,
    };
  },

  async updateCartItem(id: string, rawData: unknown) {
    const data = updateCartItemSchema.partial().parse(rawData);

    const item = await prisma.cartItem.update({
      where: { id },
      data,
    });

    return {
      message: "Updated cart item successfully",
      data: item,
    };
  },

  async deleteCartItem(id: string) {
    const item = await prisma.cartItem.delete({
      where: { id },
    });

    return {
      message: "Deleted cart item successfully",
      data: item,
    };
  },
};
