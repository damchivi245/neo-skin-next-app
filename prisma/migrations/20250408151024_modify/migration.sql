/*
  Warnings:

  - You are about to drop the column `title` on the `Brands` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `Post` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `ProductType` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `Variant` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[BrandsTitle]` on the table `Brands` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[ProductTypeTitle]` on the table `ProductType` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `BrandsTitle` to the `Brands` table without a default value. This is not possible if the table is not empty.
  - Added the required column `PostTitle` to the `Post` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ProductTitle` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ProductTypeTitle` to the `ProductType` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Brands" DROP COLUMN "title",
ADD COLUMN     "BrandsTitle" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Post" DROP COLUMN "title",
ADD COLUMN     "PostTitle" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Product" DROP COLUMN "title",
ADD COLUMN     "ProductTitle" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "ProductType" DROP COLUMN "title",
ADD COLUMN     "ProductTypeTitle" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Variant" DROP COLUMN "title",
ADD COLUMN     "VariantTitle" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Brands_BrandsTitle_key" ON "Brands"("BrandsTitle");

-- CreateIndex
CREATE UNIQUE INDEX "ProductType_ProductTypeTitle_key" ON "ProductType"("ProductTypeTitle");
