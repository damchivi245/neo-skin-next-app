import { PrismaClient } from "@prisma/client";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient();

const productTypes = ["Laptop", "Phone", "Tablet", "Monitor"];
const brands = ["Apple", "Samsung", "Dell", "HP", "Asus", "Sony", "Lenovo"];
const colors = ["Red", "Blue", "Green", "Black", "White", "Silver", "Gold"];

async function main() {
  // // Tạo dữ liệu người dùng
  // const user = await prisma.user.create({
  //   data: {
  //     name: faker.name.fullName(),
  //     email: faker.internet.email(),
  //     password: faker.internet.password(),
  //   },
  // });

  // console.log(`User created: ${user.name}`);

  // // Tạo địa chỉ cho người dùng
  // const address = await prisma.address.create({
  //   data: {
  //     userId: user.id,
  //     fullName: user.name,
  //     phone: faker.phone.number(),
  //     street: faker.address.streetAddress(),
  //     city: faker.address.city(),
  //     state: faker.address.state(),
  //     country: faker.address.country(),
  //     postalCode: faker.address.zipCode(),
  //   },
  // });

  // console.log(`Address created for user: ${address.fullName}`);

  // Tạo Brand
  for (const BrandsTitle of brands) {
    const existingBrand = await prisma.brands.findUnique({
      where: { BrandsTitle: BrandsTitle },
    });

    if (!existingBrand) {
      await prisma.brands.create({
        data: {
          BrandsTitle: BrandsTitle,
          description: faker.commerce.productDescription(),
          // imageUrl: faker.image.url(),
        },
      });
      console.log(`Brand created: ${BrandsTitle}`);
    } else {
      console.log(`Brand already exists: ${BrandsTitle}`);
    }
  }

  // Tạo ProductType
  for (const productTypeTitle of productTypes) {
    await prisma.productType.create({
      data: {
        ProductTypeTitle: productTypeTitle,
        description: faker.commerce.productDescription(),
        // imageUrl: faker.image.url(),
      },
    });
  }

  // Tạo Products
  const products = [];
  for (let i = 0; i < 100; i++) {
    const productTypeTitle = faker.helpers.arrayElement(productTypes);
    const brandName = faker.helpers.arrayElement(brands);

    const productType = await prisma.productType.findUnique({
      where: { ProductTypeTitle: productTypeTitle },
    });

    const brand = await prisma.brands.findUnique({
      where: { BrandsTitle: brandName },
    });

    const product = await prisma.product.create({
      data: {
        productId: BigInt(faker.number.int({ min: 10000, max: 99999 })),
        productTitle: `${faker.commerce.productAdjective()} ${faker.commerce.product()}`,
        description: faker.commerce.productDescription(),
        productTypeId: productType?.id,
        brandId: brand?.id,
        vendor: faker.company.name(),
        handle: faker.helpers
          .slugify(faker.commerce.productName())
          .toLowerCase(),
        // imageUrl: faker.image.url(),
      },
    });

    products.push(product);
  }

  // Tạo Variants cho Products
  for (const product of products) {
    await prisma.variant.createMany({
      data: [
        {
          variantId: BigInt(faker.number.int({ min: 100000, max: 999999 })),
          VariantTitle: "Variant 1",
          sku: faker.string.uuid(),
          price: faker.number.int({ min: 10000, max: 100000 }),
          discountedPrice: faker.number.int({ min: 5000, max: 90000 }),
          grams: faker.number.int({ min: 1000, max: 5000 }),
          requiresShipping: true,
          taxable: true,
          // imageUrl: faker.image.url(),
          productId: product.id,
        },
        {
          variantId: BigInt(faker.number.int({ min: 100000, max: 999999 })),
          VariantTitle: "Variant 2",
          sku: faker.string.uuid(),
          price: faker.number.int({ min: 10000, max: 100000 }),
          discountedPrice: faker.number.int({ min: 5000, max: 90000 }),
          grams: faker.number.int({ min: 1000, max: 5000 }),
          requiresShipping: true,
          taxable: true,
          // imageUrl: faker.image.url(),
          productId: product.id,
        },
        {
          variantId: BigInt(faker.number.int({ min: 100000, max: 999999 })),
          VariantTitle: "Variant 3",
          sku: faker.string.uuid(),
          price: faker.number.int({ min: 10000, max: 100000 }),
          discountedPrice: faker.number.int({ min: 5000, max: 90000 }),
          grams: faker.number.int({ min: 1000, max: 5000 }),
          requiresShipping: true,
          taxable: true,
          // imageUrl: faker.image.url(),
          productId: product.id,
        },
      ],
    });
  }

  // Tạo Colors cho Products
  for (const product of products) {
    const colorCount = faker.number.int({ min: 1, max: 3 }); // Mỗi sản phẩm có từ 1 đến 3 màu

    for (let i = 0; i < colorCount; i++) {
      const color = faker.helpers.arrayElement(colors);

      await prisma.color.create({
        data: {
          ColorTitle: color,
          color: faker.internet.color(),
          productId: product.id,
        },
      });
    }
  }

  console.log("Seeder completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
