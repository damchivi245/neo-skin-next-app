import { CartItem, Prisma, PrismaClient } from "@prisma/client";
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

    const cartItemsInDB = user.cart?.items || [];

    // 2. Nếu chưa có cart => tạo cart mới
    let cartId = user.cart?.id;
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

    // 3. Gộp cart local + cart trên DB
    const mergedCartItems = [...cartItemsInDB];

    localCartItems.forEach((localItem) => {
      const existingItem = mergedCartItems.find(
        (item) => item.variantId === localItem.variantId
      );
      if (existingItem) {
        // Nếu variant đã có trong DB → cộng dồn
        existingItem.quantity += localItem.quantity;
        existingItem.totalPrice += localItem.totalPrice;
        existingItem.totalDiscount += localItem.totalDiscount;
      } else {
        // Nếu chưa có → thêm mới
        mergedCartItems.push({
          ...localItem,
          cartId: cartId!,
          id: "", // Prisma sẽ tự tạo ID
          createdAt: new Date(),
          customization: localItem.customization || ({} as Prisma.JsonValue),
        });
      }
    });

    // 4. Xóa hết cartItem cũ, tạo lại mới
    await prisma.cartItem.deleteMany({ where: { cartId } });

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

    // 5. Cập nhật lại tổng cart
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
  },
};
