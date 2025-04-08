import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/scrollbar";

import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";

type Brand = {
  name: string;
  context: string;
  image: string;
};

type BrandCarouselProps = {
  brands?: Brand[];
  slidesPerView?: number;
};

const BrandCarousel: React.FC<BrandCarouselProps> = ({
  brands,
  slidesPerView,
}) => {
  return (
    <Swiper
      loop
      spaceBetween={20}
      slidesPerView={slidesPerView}
      autoplay={{ delay: 3000 }}
      navigation={true}
      modules={[Navigation, Autoplay]}
      breakpoints={{
        640: { slidesPerView: 4 },
        768: { slidesPerView: 5 },
        1024: { slidesPerView: 6 },
        1280: { slidesPerView: 8 },
      }}
    >
      {brands?.map((brand, index) => (
        <SwiperSlide key={index}>
          <div className=" bg-white space-y-2">
            <Image
              height={400}
              width={400}
              src={brand.image}
              alt={brand.name}
              className="size-32 object-cover"
            />
            <div className="text-center space-y-2">
              <h3 className="text-sm font-semibold">{brand.name}</h3>
              <p className="text-gray-500 text-xs">{brand.context}</p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default BrandCarousel;
