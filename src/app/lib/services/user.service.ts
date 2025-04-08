import prisma from "../db";

export const createUser = (data: any) => prisma.user.create({ data });
export const getUserByEmail = (email: string) =>
  prisma.user.findUnique({ where: { email } });
export const getAllUsers = () => prisma.user.findMany();
