"use client";

import { useStatsQuery } from "@/hooks/useChartQuery";
import ChartRenderer from "./ChartReusable/ChartRenderer";

type ReviewData = {
  productTitle: string;
  reviewCount: number;
};

type RatingData = {
  productTitle: string;
  avgRating: number;
};

export default function TotalReviewsByProductChart() {
  const {
    data: reviewData,
    isLoading: isLoadingReviews,
    isError: isErrorReviews,
  } = useStatsQuery<ReviewData[]>(
    "total-reviews-product",
    "/analytics/total-reviews-product"
  );

  const {
    data: ratingData,
    isLoading: isLoadingRatings,
    isError: isErrorRatings,
  } = useStatsQuery<RatingData[]>(
    "avg-rating-per-product",
    "/analytics/avg-rating-per-product"
  );

  const isLoading = isLoadingReviews || isLoadingRatings;
  const isError = isErrorReviews || isErrorRatings;

  const labels = reviewData?.map((d) => d.productTitle) ?? [];

  const ratingMap = new Map(
    (ratingData ?? []).map((item) => [item.productTitle, item.avgRating])
  );

  const datasets = [
    {
      label: "Reviews",
      data: reviewData?.map((d) => d.reviewCount) ?? [],
      backgroundColor: "#10b981",
      yAxisID: "y",
      order: 2,
    },
    {
      label: "Average Score",
      data: (reviewData ?? []).map((d) => ratingMap.get(d.productTitle) ?? 0),
      borderColor: "#FF6900",
      backgroundColor: "#FF6900",
      type: "line",
      yAxisID: "y1",
      order: 1,
      tension: 0.3,
      pointStyle: "circle",
      pointRadius: 4,
      fill: false,
    },
  ];

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: "Average Reviews By Product",
        font: { size: 16 },
      },
    },
    interaction: { mode: "index", intersect: false },
    hover: { mode: "nearest", intersect: true },
    scales: {
      y: {
        type: "linear",
        position: "left",
        title: { display: true, text: "Review" },
      },
      y1: {
        type: "linear",
        position: "right",
        min: 0,
        max: 5,
        grid: { drawOnChartArea: false },
        title: { display: true, text: "Average Score" },
      },
    },
  };

  return (
    <div className="w-full p-1 border rounded-xl bg-emerald-500 border-emerald-300 flex flex-col items-center">
      <ChartRenderer
        type="bar"
        labels={labels}
        isLoading={isLoading}
        isError={isError}
        datasets={datasets}
        options={options}
        size="w-full h-54"
      />
    </div>
  );
}
