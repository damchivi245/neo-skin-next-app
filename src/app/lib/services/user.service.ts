/* eslint-disable @typescript-eslint/no-explicit-any */
import { Prisma } from "@prisma/client";
import prisma from "../db";
import { CartItem } from "@/app/types/dataType";

export const userService = {
  getAllUsers: async (query: any) => {
    return prisma.user.findMany({
      where: {
        ...(query.role && { role: query.role }),
      },
      orderBy: { createdAt: "desc" },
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
      include: {
        addresses: true,
        orders: {
          include: {
            orderItems: {
              include: {
                variant: true,
              },
            },
          },
        },
        cart: {
          include: {
            items: {
              include: {
                variant: true,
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
        include: {
          items: {
            include: {
              variant: true,
            },
          },
        },
      });

      user.cart = newCart;
    }

    return user;
  },

  syncCartAfterLogin: async (userId: string) => {
    // 1. Lấy user + cartItems
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        cart: {
          include: {
            items: true,
          },
        },
      },
    });

    if (!user) {
      throw new Error("User not found");
    }

    const cartItemsInDB = user.cart?.items;

    // 2. Nếu chưa có cart => tạo cart mới
    let cartId = user?.cart?.id;
    if (!cartId) {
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
      cartId = newCart.id;
    }

    // 3. Lấy cart local từ localStorage
    const localCartRaw =
      typeof window !== "undefined" ? localStorage.getItem("cart") : null;
    const localCartItems: CartItem[] = localCartRaw
      ? JSON.parse(localCartRaw)
      : [];

    if (localCartItems.length === 0) return;

    // 4. Gộp cart local + cart trên DB
    const mergedCartItems = [...(cartItemsInDB || [])];

    localCartItems.forEach((localItem) => {
      const existingItem = mergedCartItems.find(
        (item) => item.variantId === localItem.variantId
      );
      if (existingItem) {
        // Nếu variant đã có trong DB → cộng dồn số lượng + tiền
        existingItem.quantity += localItem.quantity;
        existingItem.totalPrice += localItem.totalPrice;
        existingItem.totalDiscount += localItem.totalDiscount;
      } else {
        // Nếu variant chưa có → thêm mới
        mergedCartItems.push({
          ...localItem,
          cartId: cartId!,
          id: "",
          createdAt: new Date(),
          customization: localItem.customization || ({} as Prisma.JsonValue),
        });
      }
    });

    // 5. Xóa hết cartItem cũ, tạo lại mới
    await prisma.cartItem.deleteMany({
      where: { cartId: cartId },
    });

    await prisma.cartItem.createMany({
      data: mergedCartItems.map((item) => ({
        cartId: cartId!,
        variantId: item.variantId,
        quantity: item.quantity,
        totalPrice: item.totalPrice,
        totalDiscount: item.totalDiscount,
        customization: item.customization ?? undefined,
      })),
    });

    // 6. Tính lại tổng cart
    const totalPrice = mergedCartItems.reduce(
      (sum, item) => sum + item.totalPrice,
      0
    );
    const totalDiscount = mergedCartItems.reduce(
      (sum, item) => sum + item.totalDiscount,
      0
    );
    const itemCount = mergedCartItems.reduce(
      (sum, item) => sum + item.quantity,
      0
    );
    const checkoutAmount = totalPrice - totalDiscount;

    await prisma.cart.update({
      where: { id: cartId },
      data: {
        totalPrice,
        totalDiscount,
        itemCount,
        checkoutAmount,
        updatedAt: new Date(),
      },
    });

    // 7. Xóa cart local
    if (typeof window !== "undefined") {
      localStorage.removeItem("cart");
    }
  },
};
