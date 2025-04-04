"use client";

import Banner from "@/components/Hero/banner";
import ProductCarousel from "@/components/product/products-carousel";
export const products = [
  {
    name: "Game",
    price: 1000,
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    price: 10020,
    image: "/images/banner.webp",
  },
  {
    name: "Game",
    price: 1000,
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    price: 10020,
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    price: 10020,
    image: "/images/banner.webp",
  },
  {
    name: "Game",
    price: 1000,
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    price: 10020,
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    price: 10020,
    image: "/images/banner.webp",
  },
  {
    name: "Game",
    price: 1000,
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    price: 10020,
    image: "/images/banner.webp",
  },
];
export default function Home() {
  return (
    <div className="size-full">
      <div>
        <Banner />
      </div>
      <div className="size-full">
        <ProductCarousel products={products} />
      </div>
    </div>
  );
}
