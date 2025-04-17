export type Address = {
  id?: string | undefined;
  fullName?: string | undefined;
  phone: string;
  postalCode: string;
  street: string;
  state: string;
  city: string;
  country: string;
};

export type AddressesData = {
  data: Address[];
  message: string;
};

export type Product = {
  id: string;
  productId: bigint;
  productTitle: string;
  description?: string;
  brandId?: string;

  productTypeId?: string;

  productType: ProductType;
  brand: Brand;
  vendor?: string;
  handle?: string;
  model3d?: string;
  imageUrl?: string;

  variants: Variant[];
};

export type Brand = {
  id: string;
  BrandsTitle: string;
  description: string;
  imageUrl?: string;

  products?: Product[];
};

export type ProductType = {
  id: string;
  ProductTypeTitle: string;
  description: string;
  imageUrl?: string;

  products?: Product[];
};

export type Variant = {
  id: string;
  variantId: bigint;
  VariantTitle: string;
  sku: string;
  price: Int;
  discountedPrice: Int;
  grams: Int;
  requiresShipping: boolean;
  taxable: boolean;
  imageUrl: string;
  product: Product;
};

export type ProductsData = {
  data: Product[];
  message: string;
};
