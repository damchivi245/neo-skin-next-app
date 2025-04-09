import { PrismaClient } from "@prisma/client";
import {
  createOrderItemSchema,
  updateOrderItemSchema,
} from "../validators/orderItem.schema";
import { ProductQuery } from "@/app/types/query";
import { parseQuery } from "../helpers/parseQuery";

const prisma = new PrismaClient();

export const orderItemService = {
  async createOrderItem(rawData: unknown) {
    const data = createOrderItemSchema.parse(rawData);

    const orderItem = await prisma.orderItem.create({
      data: {
        orderId: data.orderId,
        variantId: data.variantId,
        quantity: data.quantity,
        price: data.price,
        discountedPrice: data.discountedPrice,
        customization: data.customization,
      },
    });

    return {
      message: "Create order item successfully",
      data: orderItem,
    };
  },

  async getAllOrderItems(query: ProductQuery) {
    const { where, orderBy, skip, take, include } = parseQuery(query);
    const items = await prisma.orderItem.findMany({
      where,
      orderBy,
      skip,
      take,
      include: {
        order: true,
        variant: true,
        ...include,
      },
    });

    return {
      message:
        items.length === 0
          ? "Order items list is empty"
          : "Get all order items successfully",
      data: items,
    };
  },

  async getOrderItemById(id: string) {
    const item = await prisma.orderItem.findUnique({
      where: { id },
      include: {
        order: true,
        variant: true,
      },
    });

    return {
      message: "Get order item successfully",
      data: item,
    };
  },

  async updateOrderItem(id: string, rawData: unknown) {
    const data = updateOrderItemSchema.partial().parse(rawData);

    const item = await prisma.orderItem.update({
      where: { id },
      data,
    });

    return {
      message: "Updated order item successfully",
      data: item,
    };
  },

  async deleteOrderItem(id: string) {
    const item = await prisma.orderItem.delete({
      where: { id },
    });

    return {
      message: "Deleted order item successfully",
      data: item,
    };
  },
};
