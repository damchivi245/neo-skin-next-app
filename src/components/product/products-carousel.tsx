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
  console.log("products", products);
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
              className="bg-white space-y-2 rounded-xl overflow-hidden shadow transition duration-300 hover:shadow-lg"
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
                  className="w-full h-72 object-cover transition-transform duration-300"
                />
              </motion.div>
              <div className="text-start space-y-2 px-4 py-2">
                <Box className="space-y-1">
                  <Link
                    href={`/products/${product.handle}`}
                    className="text-lg font-semibold hover:text-emerald-600 transition-colors duration-200"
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
