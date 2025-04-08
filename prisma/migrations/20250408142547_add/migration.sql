/*
  Warnings:

  - You are about to drop the column `productType` on the `Product` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "CartItem" ADD COLUMN     "customization" JSONB;

-- AlterTable
ALTER TABLE "OrderItem" ADD COLUMN     "customization" JSONB;

-- AlterTable
ALTER TABLE "Product" DROP COLUMN "productType",
ADD COLUMN     "brandid" TEXT,
ADD COLUMN     "model3d" TEXT,
ADD COLUMN     "productTypeid" TEXT;

-- CreateTable
CREATE TABLE "Brands" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "imageUrl" TEXT,

    CONSTRAINT "Brands_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductType" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "imageUrl" TEXT,

    CONSTRAINT "ProductType_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_productTypeid_fkey" FOREIGN KEY ("productTypeid") REFERENCES "ProductType"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_brandid_fkey" FOREIGN KEY ("brandid") REFERENCES "Brands"("id") ON DELETE SET NULL ON UPDATE CASCADE;
