"use client";

import { motion } from "framer-motion";
import BlogList from "@/components/Blog/blog-list";
import Banner from "@/components/Hero/banner";
import Subscribe from "@/components/Hero/subscribe";
// import BrandCarousel from "@/components/product/brand-carousel";
import ProductCarousel from "@/components/product/products-carousel";
import { useProductsQuery } from "@/hooks/useProductsQuery";
import { Button } from "@mui/material";
import Image from "next/image";

export default function Home() {
  const { data: productsData } = useProductsQuery({ filter: {} });

  return (
    <div className="flex flex-col gap-6 text-gray-800 size-full">
      <Banner />

      <div className="container mx-4 space-y-6 size-full md:mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <BlogList />
        </motion.div>

        <motion.div
          className=""
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <ProductCarousel
            title="Featured Products"
            subtitle="Discover our most popular device skins"
            products={productsData?.data}
          />
        </motion.div>
      </div>

      <motion.div
        className="flex flex-col gap-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="h-auto overflow-hidden md:h-96">
          <Image
            width={1200}
            height={1200}
            alt="CORPORATE"
            src="/images/CORPORATE.webp"
            className="object-cover w-full h-auto transition-transform duration-500 ease-in-out hover:scale-105"
          />
        </div>

        <div className="flex flex-col items-center justify-center gap-4">
          <h4 className="text-xl">Corporate Wholesale</h4>
          <p className="max-w-xl text-center text-gray-700 font-oxygen">
            Large wholesale bulk orders available to personalize any device with
            custom cases or decal skins to show off your company’s brand style.
            Use code: <strong>CORP50</strong> at checkout.
          </p>
          <Button
            sx={{ fontWeight: "bold", color: "white" }}
            variant="contained"
          >
            LEARN MORE
          </Button>
        </div>

        <Subscribe />
      </motion.div>
    </div>
  );
}
