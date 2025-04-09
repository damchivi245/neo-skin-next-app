import { PrismaClient } from "@prisma/client";
import {
  createOrderSchema,
  updateOrderSchema,
} from "../validators/order.schema";
import { ProductQuery } from "@/app/types/query";
import { parseQuery } from "../helpers/parseQuery";

const prisma = new PrismaClient();

export const orderService = {
  async createOrder(rawData: unknown) {
    const data = createOrderSchema.parse(rawData);

    const order = await prisma.order.create({
      data: {
        userId: data.userId,
        totalAmount: data.totalAmount,
        totalDiscount: data.totalDiscount,
        status: data.status,
        currency: data.currency ?? "USD",
        shippingInfo: data.shippingInfo,
        addressId: data.addressId,
      },
    });

    return {
      message: `Create order successfully`,
      data: order,
    };
  },

  async getAllOrders(query: ProductQuery) {
    const { where, orderBy, skip, take, include } = parseQuery(query);
    const orders = await prisma.order.findMany({
      where,
      orderBy,
      skip,
      take,
      include: {
        user: true,
        orderItems: {
          include: {
            variant: true,
          },
        },
        address: true,
        ...include,
      },
    });

    return {
      message:
        orders.length === 0
          ? "Orders list is empty"
          : "Get all orders successfully",
      data: orders,
    };
  },

  async getOrderById(id: string) {
    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        user: true,
        orderItems: {
          include: {
            variant: true,
          },
        },
        address: true,
      },
    });

    return {
      message: `Get order successfully`,
      data: order,
    };
  },

  async updateOrder(id: string, rawData: unknown) {
    const data = updateOrderSchema.partial().parse(rawData);

    const order = await prisma.order.update({
      where: { id },
      data,
    });

    return {
      message: `Updated order successfully`,
      data: order,
    };
  },

  async deleteOrder(id: string) {
    const order = await prisma.order.delete({
      where: { id },
    });

    return {
      message: `Deleted order successfully`,
      data: order,
    };
  },
};
