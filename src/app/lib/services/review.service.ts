/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "../db";
import { reviewSchema } from "../validators/review.schema";

export const reviewService = {
  getAllReviews: async (query: any) => {
    return prisma.review.findMany({
      where: {
        ...(query.productId && { productId: query.productId }), // nếu có query.productId thì thêm điều kiện lọc
      },
      orderBy: { createdAt: "desc" }, // sort mới nhất lên trước
      include: {
        user: {
          select: {
            name: true,
          },
        },
      },
    });
  },

  createReview: async (data: any, userId: string) => {
    const existUser = await prisma.user.findUnique({
      where: { id: userId },
    });
    if (!existUser) {
      throw new Error("User not found");
    }

    const parsed = reviewSchema.parse({ ...data, userId });

    return prisma.review.create({ data: parsed });
  },
  updateReview: async (id: string, data: any) => {
    return prisma.review.update({
      where: { id },
      data,
    });
  },

  deleteReview: async (id: string) => {
    return prisma.review.delete({
      where: { id },
    });
  },

  getReviewById: async (reviewId: string) => {
    return prisma.review.findUnique({
      where: { id: reviewId },
    });
  },
};
