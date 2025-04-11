"use client";

// import BlogCarousel from "@/components/Blog/blog-carousel";
import BlogList from "@/components/Blog/blog-list";
import Banner from "@/components/Hero/banner";
import Subscribe from "@/components/Hero/subscribe";
import BrandCarousel from "@/components/product/brand-carousel";
import ProductCarousel from "@/components/product/products-carousel";
import { Button } from "@mui/material";
import Image from "next/image";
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

const brands = [
  {
    name: "Game1",
    context: "GTF",
    image: "/images/banner.webp",
  },

  {
    name: "Game1",
    context: "GTF",
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    context: "GTF",
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    context: "GTF",
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    context: "GTF",
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    context: "GTF",
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    context: "GTF",
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    context: "GTF",
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    context: "GTF",
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    context: "GTF",
    image: "/images/banner.webp",
  },
  {
    name: "Game1",
    context: "GTF",
    image: "/images/banner.webp",
  },
];

export default function Home() {
  return (
    <div className="size-full text-gray-800 space-y-3">
      <div>
        <Banner />
      </div>
      <div className="size-full mx-4 container md:mx-auto space-y-3">
        <BrandCarousel brands={brands} />
        <BlogList />
        <ProductCarousel products={products} />
        {/* <BlogCarousel blogs={products} /> */}
      </div>
      <div className="flex flex-col gap-6">
        <div className="h-96 overflow-hidden">
          <Image
            width={1200}
            height={1200}
            alt="CORPORATE"
            src="/images/CORPORATE.webp"
            className="w-full h-auto object-cover hover:scale-115 transition-transform duration-500 ease-in-out"
          />
        </div>
        <div className="flex flex-col gap-4 items-center justify-center">
          <h4 className="text-xl">Corporate Wholesale</h4>
          <p className="font-oxygen text-gray-700 text-center">
            Large wholesale bulk orders available to personalize any device with
            custom cases or decal skins to show off your company’s brand style.
            Use code: CORP50 at checkout on
          </p>
          <Button
            sx={{ fontWeight: "bold", color: "white" }}
            variant="contained"
          >
            LEARN MORE
          </Button>
        </div>

        <div>
          <Subscribe />
        </div>
      </div>
    </div>
  );
}
