import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import { Pagination, Scrollbar, A11y, Autoplay } from "swiper/modules";
import Image from "next/image";
import { Divider } from "@mui/material";

type Blog = {
  title: string;
  context: string;
  image: string;
};

type BlogCarouselProps = {
  blogs?: Blog[];
  slidesPerView?: number;
};

const BlogCarousel: React.FC<BlogCarouselProps> = ({
  blogs,
  slidesPerView,
}) => {
  return (
    <div>
      <h4 className=" text-3xl font-bold uppercase">Blog Title</h4>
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
        {blogs?.map((blog, index) => (
          <SwiperSlide key={index}>
            <div className=" bg-white space-y-2">
              <Image
                height={400}
                width={400}
                src={blog.image}
                alt={blog.title}
                className="w-full h-72 object-cover"
              />
              <Divider />
              <div className="text-start space-y-2">
                <h3 className="text-lg font-semibold">{blog.title}</h3>
                <p className="text-gray-500">{blog.context}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BlogCarousel;
