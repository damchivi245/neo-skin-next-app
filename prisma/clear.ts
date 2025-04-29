import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function clear() {
  // Xóa theo thứ tự tránh lỗi ràng buộc khóa ngoại
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.productType.deleteMany();
  await prisma.brands.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.variant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.color.deleteMany();
  await prisma.post.deleteMany();
  await prisma.user.deleteMany();

  console.log("🧹 Đã xóa toàn bộ dữ liệu!");
}

clear()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
