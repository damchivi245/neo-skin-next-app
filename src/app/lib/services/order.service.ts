import { PrismaClient } from "@prisma/client";
import {
  createOrderSchema,
  updateOrderSchema,
} from "../validators/order.schema";
import { ProductQuery } from "@/app/types/query";
import { parseQuery } from "../helpers/parseQuery";
import Stripe from "stripe";
const prisma = new PrismaClient();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-03-31.basil", // hoặc phiên bản bạn đang dùng
});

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
  async createOrderWithStripe(orderId: string) {
    if (!orderId) {
      return new Response("Missing orderId", { status: 400 });
    }

    // Lấy đơn hàng từ DB (giả sử có field totalAmount)
    const order = await prisma.order.findUnique({
      where: { id: orderId },
    });

    if (!order) {
      return new Response("Order not found", { status: 404 });
    }

    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: order.totalAmount * 100, // đơn vị là cent
        currency: "usd",
        metadata: {
          orderId: order.id,
        },
      });

      return new Response(
        JSON.stringify({ clientSecret: paymentIntent.client_secret }),
        {
          status: 200,
        }
      );
    } catch (error) {
      console.error("Stripe Error:", error);
      return new Response("Stripe error", { status: 500 });
    }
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
