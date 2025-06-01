"use client";

import { useStatsQuery } from "@/hooks/useChartQuery";
import ChartRenderer from "./ChartReusable/ChartRenderer";

type DataItem = {
  rating: number;
  count: number;
};

export default function RatingDistributeChart() {
  const { data, isLoading, isError } = useStatsQuery<DataItem[]>(
    "rating-distribution",
    "/analytics/rating-distribution"
  );

  const ratingMap = new Map<number, number>();
  data?.forEach(({ rating, count }) => ratingMap.set(rating, count));

  const labels = [1, 2, 3, 4, 5].map((r) => `${r} ⭐`);
  const counts = [1, 2, 3, 4, 5].map((r) => ratingMap.get(r) ?? 0);

  const datasets = [
    {
      label: "Rating",
      data: counts,
      backgroundColor: "#facc15", // yellow-400
    },
  ];

  const options = {
    plugins: {
      title: {
        display: true,
        text: "Rating Distribution (1–5 Star)",
        font: { size: 16 },
      },
    },
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div className="flex flex-col items-center w-full p-1 border rounded-xl bg-emerald-500 border-emerald-300">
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
