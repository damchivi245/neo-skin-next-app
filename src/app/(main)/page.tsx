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
    <div className="size-full text-gray-800 flex flex-col gap-6">
      <Banner />

      <div className="size-full mx-4 container md:mx-auto space-y-10">
        {/* <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <BrandCarousel brands={brands} />
        </motion.div> */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <BlogList />
        </motion.div>

        <motion.div
          className="flex flex-col items-center justify-start gap-3"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h4 className="text-3xl font-bold uppercase">Popular products</h4>
          <ProductCarousel products={productsData?.data} />
        </motion.div>
      </div>

      <motion.div
        className="flex flex-col gap-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="h-auto md:h-96 overflow-hidden">
          <Image
            width={1200}
            height={1200}
            alt="CORPORATE"
            src="/images/CORPORATE.webp"
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500 ease-in-out"
          />
        </div>

        <div className="flex flex-col gap-4 items-center justify-center">
          <h4 className="text-xl">Corporate Wholesale</h4>
          <p className="font-oxygen text-gray-700 text-center max-w-xl">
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
