import { Review } from "@/app/types/dataType";
import { Swiper, SwiperSlide } from "swiper/react";
import { Scrollbar, A11y, Autoplay } from "swiper/modules";
import { Skeleton } from "@mui/material";

import "swiper/css";
import "swiper/css/navigation";

interface ProductReviewProps {
  data?: Review[];
  isLoading?: boolean;
}

const ProductReview = ({ data, isLoading }: ProductReviewProps) => {
  return (
    <div className="space-y-1">
      <h4>Reviews</h4>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          {[...Array(3)].map((_, idx) => (
            <div key={idx} className="flex gap-2">
              <Skeleton
                variant="rectangular"
                width="100%"
                height={90}
                className="flex-1 rounded-xl"
              />
            </div>
          ))}
        </div>
      ) : data && data.length > 0 ? (
        <Swiper
          pagination={{ clickable: true }}
          scrollbar={{ draggable: true }}
          autoplay={{ delay: 3000 }}
          modules={[Scrollbar, A11y, Autoplay]}
          spaceBetween={5}
          className="!pb-3 overflow-hidden rounded-xl"
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {data.map((review) => (
            <SwiperSlide key={review.id}>
              <div className="h-auto p-3 overflow-hidden border border-gray-300 rounded-xl text-start">
                <div className="flex items-start gap-2 mb-2">
                  <span className="font-bold">{review.user.name}</span>
                  <span className="text-yellow-500">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </span>
                </div>
                <p className="text-sm text-gray-700">{review.comment}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <p className="text-gray-500">No reviews yet.</p>
      )}
    </div>
  );
};

export default ProductReview;
