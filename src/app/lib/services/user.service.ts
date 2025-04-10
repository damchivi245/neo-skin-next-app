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

  getUserById: async (id: string) => {
    return prisma.user.findUnique({
      where: { id },
    });
  },
};
