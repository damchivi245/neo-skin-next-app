import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { motion } from "framer-motion";

import { Pagination, Scrollbar, A11y, Autoplay } from "swiper/modules";
import Image from "next/image";
import { Product, Variant } from "@/app/types/dataType";
import Link from "next/link";
import { Box } from "@mui/material";
import { formatCurrency } from "@/hooks/formatCurrency";

type ProductCarouselProps = {
  products?: Product[];
  slidesPerView?: number;
};

const ProductCarousel: React.FC<ProductCarouselProps> = ({
  products,
  slidesPerView,
}) => {
  const firstVariant: Variant | undefined = products?.[0]?.variants?.[0];

  return (
    <div className="size-full">
      <Swiper
        loop
        spaceBetween={20}
        slidesPerView={slidesPerView}
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        autoplay={{ delay: 3000 }}
        modules={[Pagination, Scrollbar, A11y, Autoplay]}
        className="!pb-10 overflow-hidden"
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 4 },
        }}
      >
        {products?.map((product, index) => (
          <SwiperSlide key={index}>
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="space-y-2 overflow-hidden transition duration-300 bg-white shadow rounded-xl hover:shadow-lg"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="overflow-hidden"
              >
                <Image
                  height={400}
                  width={400}
                  src={product.imageUrl || "/images/no-image.png"}
                  alt={product.productTitle}
                  className="object-cover w-full transition-transform duration-300 h-72"
                />
              </motion.div>
              <div className="px-4 py-2 space-y-2 text-start">
                <Box className="space-y-1">
                  <Link
                    href={`/products/${product.handle}`}
                    className="text-lg font-semibold transition-colors duration-200 hover:text-emerald-600"
                  >
                    {product.productTitle}
                  </Link>
                  <div className="flex items-center justify-start gap-2">
                    <p className="text-sm text-gray-600 line-through">
                      {formatCurrency(firstVariant?.price || 0, "USD")}
                    </p>
                    <p className="text-sm font-bold text-red-600">
                      {formatCurrency(
                        firstVariant?.discountedPrice || 0,
                        "USD"
                      )}
                    </p>
                  </div>
                </Box>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProductCarousel;
