/* eslint-disable @typescript-eslint/no-explicit-any */
import { Prisma } from "@prisma/client";
import prisma from "../db";

export const userService = {
  getAllUsers: async (query: any) => {
    return prisma.user.findMany({
      where: {
        ...(query.role && { role: query.role }),
      },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
  },

  createUser: async (data: Prisma.UserCreateInput) => {
    return prisma.user.create({ data });
  },

  updateUser: async (id: string, data: Prisma.UserUpdateInput) => {
    return prisma.user.update({
      where: { id },
      data,
    });
  },

  deleteUser: async (id: string) => {
    return prisma.user.delete({
      where: { id },
    });
  },

  getUserById: async (userId: string) => {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        cart: {
          select: {
            id: true,
            itemCount: true,
            checkoutAmount: true,
            totalPrice: true,
            totalDiscount: true,
            currency: true,
            items: {
              select: {
                id: true,
                quantity: true,
                totalPrice: true,
                variant: {
                  select: {
                    id: true,
                    VariantTitle: true,
                    price: true,
                    discountedPrice: true,
                    imageUrl: true,
                    product: {
                      select: {
                        id: true,
                        productTitle: true,
                        handle: true,
                        imageUrl: true,
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!user) return null;

    if (!user.cart) {
      const newCart = await prisma.cart.create({
        data: {
          userId: userId,
          currency: "USD",
          totalPrice: 0,
          totalDiscount: 0,
          itemCount: 0,
          checkoutAmount: 0,
          requiresShipping: false,
        },
      });

      user.cart = {
        ...newCart,
        items: [],
      };
    }

    return user;
  },

  getUserOrders: async (userId: string) => {
    return prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        status: true,
        totalAmount: true,
        createdAt: true,

        orderItems: {
          select: {
            id: true,
            quantity: true,
            price: true,
            variant: {
              select: {
                id: true,
                VariantTitle: true,
                product: {
                  select: {
                    id: true,
                    productTitle: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  },
};
