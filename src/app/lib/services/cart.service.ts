import { PrismaClient } from "@prisma/client";
import { createCartSchema, updateCartSchema } from "../validators/cart.schema";
import { ProductQuery } from "@/app/types/query";
import { parseQuery } from "../helpers/parseQuery";
import { CartItem } from "@/app/types/dataType";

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
    const cart = await prisma.cart.findFirst({
      where: { userId: id },
      include: {
        user: true,
        items: {
          include: {
            variant: {
              include: {
                product: true,
              },
            },
          },
        },
      },
    });

    if (!cart) {
      throw new Error("Cart not found for this user");
    }

    return {
      message: "Get cart successfully",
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

  syncCartAfterLogin: async (userId: string, localCartItems: CartItem[]) => {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { cart: { include: { items: true } } },
    });
    if (!user) throw new Error("User not found");

    let cartId = user.cart?.id;
    if (!cartId) {
      const newCart = await prisma.cart.create({
        data: {
          userId,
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

    const cartItemsInDB = user.cart?.items || [];
    const mergedCartItems: Omit<CartItem, "id">[] = [];

    for (const localItem of localCartItems) {
      const isCustom = !!localItem.customization.type;

      const existingItem = cartItemsInDB.find((item) => {
        if (isCustom) {
          const localCustomization = localItem.customization as {
            image?: string;
            type?: string;
          };
          const dbCustomization = item.customization as {
            image?: string;
            type?: string;
          };
          return (
            dbCustomization?.image === localCustomization?.image &&
            dbCustomization?.type === localCustomization?.type
          );
        }
        return item.variantId === localItem.variantId;
      });

      if (existingItem) {
        existingItem.quantity += localItem.quantity;
        existingItem.totalPrice += localItem.totalPrice;
        existingItem.totalDiscount += localItem.totalDiscount;
      } else {
        mergedCartItems.push({
          cartId,
          variantId: isCustom ? undefined : localItem.variantId,
          imageUrl: localItem.imageUrl,
          quantity: localItem.quantity,
          totalPrice: localItem.totalPrice,
          totalDiscount: localItem.totalDiscount,
          customization: localItem.customization ?? null,
          variant: localItem.variant,
        });
      }
    }

    // Gộp toàn bộ
    const allItemsToSave = [
      ...cartItemsInDB.map(({ ...rest }) => rest),
      ...mergedCartItems,
    ];

    // Xóa cũ
    await prisma.cartItem.deleteMany({ where: { cartId } });

    for (const item of allItemsToSave) {
      await prisma.cartItem.create({
        data: {
          cartId,
          variantId: item.variantId ?? undefined,
          quantity: item.quantity,
          totalPrice: item.totalPrice,
          totalDiscount: item.totalDiscount,
          customization: item.customization ?? undefined,
        },
      });
    }

    // Cập nhật cart
    const totalPrice = allItemsToSave.reduce(
      (sum, item) => sum + item.totalPrice,
      0
    );
    const totalDiscount = allItemsToSave.reduce(
      (sum, item) => sum + item.totalDiscount,
      0
    );
    const itemCount = allItemsToSave.reduce(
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
      },
    });
  },
};
