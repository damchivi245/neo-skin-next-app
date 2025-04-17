/* eslint-disable @typescript-eslint/no-explicit-any */
interface ProductFilter {
  brand?: string[]; // Mảng brand title
  productType?: string[]; // Mảng product type title
  productTitle?: string;
}

export function buildProductFilters(filter: ProductFilter) {
  const where: any = {};

  if (filter.brand && filter.brand.length > 0) {
    where.OR = (where.OR || []).concat(
      filter.brand.map((b) => ({
        brand: {
          BrandsTitle: {
            contains: b,
            mode: "insensitive",
          },
        },
      }))
    );
  }

  if (filter.productType && filter.productType.length > 0) {
    where.OR = (where.OR || []).concat(
      filter.productType.map((pt) => ({
        productType: {
          ProductTypeTitle: {
            contains: pt,
            mode: "insensitive",
          },
        },
      }))
    );
  }

  if (filter.productTitle) {
    where.ProductTitle = {
      contains: filter.productTitle,
      mode: "insensitive",
    };
  }

  return where;
}
