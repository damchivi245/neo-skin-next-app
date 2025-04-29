import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import { Pagination, Scrollbar, A11y, Autoplay } from "swiper/modules";
import Image from "next/image";
import { Product } from "@/app/types/dataType";

type ProductCarouselProps = {
  products?: Product[];
  slidesPerView?: number;
};

const ProductCarousel: React.FC<ProductCarouselProps> = ({
  products,
  slidesPerView,
}) => {
  console.log("products", products);
  return (
    <div className="size-full">
      <h4 className="text-3xl font-bold uppercase">Similar products</h4>
      <Swiper
        loop
        spaceBetween={20}
        slidesPerView={slidesPerView}
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        autoplay={{ delay: 3000 }}
        modules={[Pagination, Scrollbar, A11y, Autoplay]}
        className="!pb-10"
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 4 },
        }}
      >
        {products?.map((product, index) => (
          <SwiperSlide key={index}>
            <div className=" bg-white space-y-2">
              <Image
                height={400}
                width={400}
                src={product.imageUrl || "/images/no-image.png"}
                alt={product.productTitle}
                className="w-full h-72 object-cover"
              />
              <div className="text-start space-y-2 px-4 py-2">
                <h3 className="text-lg font-semibold">
                  {product.productTitle}
                </h3>
                {/* <p className="text-gray-500">{product.variants.}</p> */}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProductCarousel;
