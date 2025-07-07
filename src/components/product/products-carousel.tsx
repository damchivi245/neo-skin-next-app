import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { motion } from "framer-motion";

import { Pagination, Scrollbar, A11y, Autoplay } from "swiper/modules";
import Image from "next/image";
import { Product } from "@/app/types/dataType";
import Link from "next/link";
import { Button } from "@mui/material";
import { formatCurrency } from "@/hooks/formatCurrency";
import { ShieldCheckIcon } from "lucide-react";

type ProductCarouselProps = {
  products?: Product[];
  slidesPerView?: number;
  title?: string;
  subtitle?: string;
};

const ProductCarousel: React.FC<ProductCarouselProps> = ({
  products = [],
  title,
  subtitle,
}) => {
  return (
    <section className="relative px-4 py-2 overflow-hidden ">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute w-64 h-64 rounded-full top-10 left-20 bg-cyan-500/10 blur-3xl" />
        <div className="absolute rounded-full bottom-10 right-20 w-80 h-80 bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-4 text-center"
        >
          <h2 className="text-3xl font-bold text-transparent md:text-5xl bg-clip-text bg-gradient-to-r from-zinc-800 via-cyan-600 to-emerald-600">
            {title}
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-zinc-600">{subtitle}</p>
        </motion.div>

        {/* Product Carousel */}
        <div className="w-auto p-1 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Swiper
              loop
              spaceBetween={24}
              slidesPerView={1}
              pagination={{
                clickable: true,
                bulletClass: "swiper-pagination-bullet !bg-zinc-300",
                bulletActiveClass:
                  "swiper-pagination-bullet-active !bg-gradient-to-r !from-cyan-500 !to-emerald-500",
              }}
              scrollbar={{ draggable: true }}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              modules={[Pagination, Scrollbar, A11y, Autoplay]}
              className="!pb-10 overflow-visible w-full"
              breakpoints={{
                0: { slidesPerView: 1, spaceBetween: 12 },
                640: { slidesPerView: 2, spaceBetween: 16 },
                768: { slidesPerView: 3, spaceBetween: 20 },
                1024: { slidesPerView: 4, spaceBetween: 24 },
              }}
            >
              {products.map((product, index) => {
                const firstVariant = product.variants?.[0];

                return (
                  <SwiperSlide key={product.id || index}>
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -8 }}
                      className="relative overflow-hidden transition-all duration-500 bg-white border shadow-lg group rounded-2xl hover:shadow-2xl border-zinc-200/50"
                    >
                      {/* Product Image Container */}
                      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-zinc-50 to-zinc-100">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                          className="w-full h-full"
                        >
                          <Image
                            height={400}
                            width={400}
                            src={product.imageUrl || "/images/no-image.png"}
                            alt={product.productTitle}
                            className="object-cover w-full h-full"
                          />
                        </motion.div>

                        {/* Protection Badge */}
                        <div className="absolute top-3 right-3">
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            whileInView={{ scale: 1, rotate: 0 }}
                            transition={{
                              duration: 0.6,
                              delay: index * 0.1 + 0.3,
                            }}
                            viewport={{ once: true }}
                            className="flex items-center justify-center w-10 h-10 rounded-full shadow-lg bg-white/90 backdrop-blur-sm"
                          >
                            <ShieldCheckIcon className="w-5 h-5 text-emerald-600" />
                          </motion.div>
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="flex flex-col items-start justify-start gap-2 p-3">
                        {/* Title */}
                        <Link
                          href={`/products/${product.handle}`}
                          className="block"
                        >
                          <h3 className="text-lg font-bold transition-all duration-300 text-zinc-800 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-600 group-hover:to-emerald-600 line-clamp-2">
                            {product.productTitle}
                          </h3>
                        </Link>
                        {/* Category */}
                        {product.productType.ProductTypeTitle && (
                          <span className="text-xs font-semibold tracking-wider uppercase text-cyan-600">
                            {product.productType.ProductTypeTitle}
                          </span>
                        )}
                        {/* Pricing */}
                        <div className="flex items-center justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center gap-3">
                              {firstVariant?.discountedPrice !==
                                firstVariant?.price && (
                                <span className="text-sm line-through text-zinc-500">
                                  {formatCurrency(
                                    firstVariant?.price || 0,
                                    "USD"
                                  )}
                                </span>
                              )}
                              <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-emerald-600">
                                {formatCurrency(
                                  firstVariant?.discountedPrice ||
                                    firstVariant?.price ||
                                    0,
                                  "USD"
                                )}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Glow Effect */}
                      <div className="absolute inset-0 transition-opacity duration-500 opacity-0 bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 group-hover:opacity-100 blur-xl -z-10" />
                    </motion.div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </motion.div>
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link href={"/products"}>
            <Button
              variant="outlined"
              size="large"
              className="px-8 py-3 font-semibold transition-all duration-300 border-2 rounded-full border-zinc-300 hover:border-cyan-500 text-zinc-700 hover:text-cyan-600 backdrop-blur-sm bg-white/50 hover:bg-white/80"
            >
              View All Products
              <motion.div
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                className="ml-2"
              >
                →
              </motion.div>
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductCarousel;
