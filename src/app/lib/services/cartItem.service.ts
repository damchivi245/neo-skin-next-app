import { PrismaClient } from "@prisma/client";
import { createCartItemSchema } from "../validators/cartItem.schema";
import { parseQuery } from "../helpers/parseQuery";
import { ProductQuery } from "@/app/types/query";

const prisma = new PrismaClient();

export const cartItemService = {
  async addToCartItem(rawData: unknown) {
    const data = createCartItemSchema.parse(rawData);

    const cart = await prisma.cart.findUnique({
      where: { id: data.cartId },
      include: { items: true },
    });
    if (!cart) throw new Error("Cart not found");

    // Kiểm tra variant nếu KHÔNG phải là custom product
    const isCustom = !!data.customization.type;
    let variant = null;
    if (!isCustom) {
      variant = await prisma.variant.findUnique({
        where: { id: data.variantId },
      });
      if (!variant) throw new Error("Variant not found");
    }

    const existingItem = cart.items.find(
      (item) => item.variantId === data.variantId
    );

    let item;

    if (existingItem) {
      // Cập nhật item đã có
      item = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: existingItem.quantity + data.quantity,
          totalPrice: existingItem.totalPrice + data.totalPrice * data.quantity,
          totalDiscount:
            existingItem.totalDiscount +
            (data.totalDiscount ?? 0) * data.quantity,
          customization: data.customization,
        },
      });
    } else {
      // Tạo mới
      item = await prisma.cartItem.create({
        data: {
          cartId: data.cartId,
          variantId: isCustom ? undefined : data.variantId,
          // variantId: data.variantId,

          quantity: data.quantity,
          totalPrice: data.totalPrice * data.quantity,
          totalDiscount: (data.totalDiscount ?? 0) * data.quantity,
          customization: data.customization,
        },
      });
    }

    // Update lại tổng giỏ hàng
    const allItems = await prisma.cartItem.findMany({
      where: { cartId: data.cartId },
    });

    const newItemCount = allItems.reduce((sum, i) => sum + i.quantity, 0);
    const newTotalPrice = allItems.reduce((sum, i) => sum + i.totalPrice, 0);
    const newTotalDiscount = allItems.reduce(
      (sum, i) => sum + i.totalDiscount,
      0
    );
    const newCheckoutAmount = newTotalPrice - newTotalDiscount;

    await prisma.cart.update({
      where: { id: cart.id },
      data: {
        itemCount: newItemCount,
        totalPrice: newTotalPrice,
        totalDiscount: newTotalDiscount,
        checkoutAmount: newCheckoutAmount,
      },
    });

    return {
      message: "Add to cart successfully",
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

  async removeCartItem(id: string) {
    const item = await prisma.cartItem.findUnique({
      where: { id },
    });
    if (!item) throw new Error("Cart item not found");

    await prisma.cartItem.delete({
      where: { id: item.id },
    });

    // Cập nhật lại Cart sau khi xóa
    const cart = await prisma.cart.findUnique({
      where: { id: item.cartId },
      include: { items: true },
    });

    if (cart) {
      const remainingItems = cart.items.filter((i) => i.id !== id);

      const newItemCount = remainingItems.reduce(
        (sum, i) => sum + i.quantity,
        0
      );
      const newTotalPrice = remainingItems.reduce(
        (sum, i) => sum + i.totalPrice,
        0
      );
      const newTotalDiscount = remainingItems.reduce(
        (sum, i) => sum + i.totalDiscount,
        0
      );
      const newCheckoutAmount = newTotalPrice - newTotalDiscount;

      await prisma.cart.update({
        where: { id: cart.id },
        data: {
          itemCount: newItemCount,
          totalPrice: newTotalPrice,
          totalDiscount: newTotalDiscount,
          checkoutAmount: newCheckoutAmount,
        },
      });
    }

    return { message: "Removed cart item successfully" };
  },

  async updateCartItemQuantity(id: string, quantity: number) {
    const item = await prisma.cartItem.findUnique({
      where: { id },
      include: { variant: true },
    });
    if (!item) throw new Error("Cart item not found");

    const isCustom = !item.variantId;
    let pricePerUnit = 0;

    if (isCustom) {
      pricePerUnit = item.totalPrice / item.quantity;
    } else {
      if (!item.variant) throw new Error("Variant not found");
      pricePerUnit = item.variant.discountedPrice ?? item.variant.price;
    }

    const totalPrice = pricePerUnit * quantity;
    const totalDiscount = isCustom
      ? 0
      : (item.variant?.discountedPrice ?? 0) * quantity;

    await prisma.cartItem.update({
      where: { id },
      data: {
        quantity,
        totalPrice,
        totalDiscount,
      },
    });

    // Cập nhật lại tổng giỏ hàng
    const cart = await prisma.cart.findUnique({
      where: { id: item.cartId },
      include: { items: true },
    });

    if (cart) {
      const updatedItems = cart.items.map((i) =>
        i.id === id ? { ...i, quantity, totalPrice, totalDiscount } : i
      );

      const newItemCount = updatedItems.reduce((sum, i) => sum + i.quantity, 0);
      const newTotalPrice = updatedItems.reduce(
        (sum, i) => sum + i.totalPrice,
        0
      );
      const newTotalDiscount = updatedItems.reduce(
        (sum, i) => sum + i.totalDiscount,
        0
      );
      const newCheckoutAmount = newTotalPrice - newTotalDiscount;

      await prisma.cart.update({
        where: { id: cart.id },
        data: {
          itemCount: newItemCount,
          totalPrice: newTotalPrice,
          totalDiscount: newTotalDiscount,
          checkoutAmount: newCheckoutAmount,
        },
      });
    }

    return { message: "Updated cart item quantity successfully" };
  },
  async removeAll(userId: string) {
    const cart = await prisma.cart.findFirst({
      where: { userId },
      include: { items: true },
    });

    if (!cart) throw new Error("Cart not found");

    // Xóa toàn bộ cartItem
    await prisma.cartItem.deleteMany({
      where: {
        cartId: cart.id,
      },
    });

    // Cập nhật lại Cart rỗng
    await prisma.cart.update({
      where: { id: cart.id },
      data: {
        itemCount: 0,
        totalPrice: 0,
        totalDiscount: 0,
        checkoutAmount: 0,
      },
    });

    return { message: "Cleared all cart items successfully" };
  },
};
