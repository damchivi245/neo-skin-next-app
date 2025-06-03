import { PrismaClient } from "@prisma/client";
import {
  createOrderSchema,
  updateOrderSchema,
} from "../validators/order.schema";
import { ProductQuery } from "@/app/types/query";
import { parseQuery } from "../helpers/parseQuery";
const prisma = new PrismaClient();

type CreateOrderParams = {
  userId: string;
  totalAmount: number;
  currency: string;
  paypalOrderId?: string;
  shippingType?: string;
  shippingInfo?: string;
  addressId?: string;
};
interface CreateOrderStripePayload {
  userId: string;
  totalAmount: number;
  currency: string;
  stripePaymentIntentId: string;
  shippingType?: string;
  shippingInfo?: string;
  addressId?: string;
}
export const orderService = {
  async createOrderWithPayPal({
    userId,
    totalAmount,
    currency,
    paypalOrderId,
    shippingType,
    shippingInfo,
    addressId,
  }: CreateOrderParams) {
    // Check nếu đã có order với paypalOrderId
    const existingOrder = await prisma.order.findFirst({
      where: { paypalOrderId: paypalOrderId ?? undefined },
    });

    if (existingOrder) {
      return existingOrder; // Nếu có rồi thì trả về luôn
    }

    const cartItems = await prisma.cartItem.findMany({
      where: { cart: { userId: userId } },
    });

    return prisma.order.create({
      data: {
        user: {
          connect: { id: userId },
        },
        totalDiscount: 0,
        totalAmount,
        currency,
        status: "paid",
        paypalOrderId,
        shippingType,
        shippingInfo,
        ...(addressId && { address: { connect: { id: addressId } } }),
        orderItems: {
          create: cartItems.map((item) => ({
            quantity: item.quantity,
            price:
              item.totalDiscount > 0 ? item.totalDiscount : item.totalPrice,
            customization:
              item.customization === null ? undefined : item.customization,
            ...(item.variantId && {
              variant: { connect: { id: item.variantId } },
            }),
          })),
        },
      },
    });
  },

  async createOrder(rawData: unknown) {
    const data = createOrderSchema.parse(rawData);
    const cartItems = await prisma.cartItem.findMany({
      where: { cart: { userId: data.userId } },
    });
    const order = await prisma.order.create({
      data: {
        userId: data.userId,
        totalAmount: data.totalAmount,
        totalDiscount: data.totalDiscount,
        status: data.status,
        currency: data.currency ?? "USD",
        shippingInfo: data.shippingInfo,
        addressId: data.addressId,
        orderItems: {
          create: cartItems.map((item) => ({
            quantity: item.quantity,
            price: item.totalPrice,
            totalDiscount: item.totalDiscount,
            customization:
              item.customization === null ? undefined : item.customization,
            ...(item.variantId && {
              variant: { connect: { id: item.variantId } },
            }),
          })),
        },
      },
    });

    return {
      message: `Create order successfully`,
      data: order,
    };
  },

  async createOrderWithStripe(payload: CreateOrderStripePayload) {
    const existingOrder = await prisma.order.findFirst({
      where: { stripePaymentIntentId: payload.stripePaymentIntentId },
    });

    if (existingOrder) {
      return existingOrder; // Nếu đã tồn tại thì trả về luôn
    }

    const cartItems = await prisma.cartItem.findMany({
      where: { cart: { userId: payload.userId } },
    });

    return prisma.order.create({
      data: {
        user: {
          connect: { id: payload.userId },
        },
        totalAmount: payload.totalAmount,
        totalDiscount: 0,
        currency: payload.currency,
        stripePaymentIntentId: payload.stripePaymentIntentId,
        shippingType: payload.shippingType,
        shippingInfo: payload.shippingInfo,
        ...(payload.addressId && {
          address: {
            connect: { id: payload.addressId },
          },
        }),
        status: "paid",
        orderItems: {
          create: cartItems.map((item) => ({
            quantity: item.quantity,
            price:
              item.totalDiscount > 0 ? item.totalDiscount : item.totalPrice,
            // totalDiscount: item.totalDiscount,
            customization:
              item.customization === null ? undefined : item.customization,
            ...(item.variantId && {
              variant: { connect: { id: item.variantId } },
            }),
          })),
        },
      },
    });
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

  async getOrderById(userId: string) {
    const order = await prisma.order.findMany({
      where: { userId },
      include: {
        orderItems: {
          include: {
            variant: {
              include: {
                product: {
                  include: {
                    brand: true,
                    productType: true,
                  },
                },
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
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
