export type APIResponse<T> = {
  message: string;
  data: T;
};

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
  productId: string;
  productTitle: string;
  description?: string;
  brandId?: string;
  dimensions: string;
  productTypeId?: string;

  productType: ProductType;
  brand: Brand;
  vendor?: string;
  handle?: string;
  model3d?: string;
  imageUrl?: string;

  createdAt?: Date;
  Colors: Color[];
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

export type Color = {
  id: string;
  ColorTitle: string;
  color: string;
  productId: string;

  product: Product;
};

export type Variant = {
  id: string;
  variantId: string;
  VariantTitle: string;
  sku: string;
  price: Int;
  isCustom: boolean;
  discountedPrice: Int;
  grams: Int;
  requiresShipping: boolean;
  taxable: boolean;
  imageUrl: string;
  productId?: string;
  product?: Product;
};

export type ProductsData = {
  data: Product[];
  message: string;
};

export type Cart = {
  id: string;
  userId?: string;
  items: CartItem[];
  currency: string;
  totalPrice: number;
  totalDiscount: number;
  itemCount: number;
  checkoutAmount: number;
  requiresShipping: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type CartItem = {
  id: string;
  cartId: string;
  variantId?: string;
  variant: Variant;
  imageUrl?: string;
  quantity: number;
  totalPrice: number;
  totalDiscount: number;
  customization?: Json;
};

export type User = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  password: string;
  image: string;
  addresses: Address[];
  // role: Role;
  // posts: Post[];
  cart: Cart;
  orders: Order[];
};

export type Order = {
  id: string;
  user: User;
  userId: string;
  orderItems: OrderItem[];
  totalAmount: Int;
  totalDiscount: Int;
  status: OrderStatus;
  currency: string;
  shippingInfo: string;
  shippingType?: string;
  paypalOrderId?: string;
  stripePaymentIntentId?: string;

  address: Address;
  addressId: string;
  createdAt: DateTime;
  updatedAt: DateTime;
};

export type OrderItem = {
  id: string;
  order: Order;
  orderId: string;
  variant: Variant;
  variantId: string;
  quantity: Int;
  price: Int;
  discountedPrice: Int;
  customization: Json;
};

export type Review = {
  id: string;
  rating: number;
  comment: string;
  product: Product;
  user: User;
};
