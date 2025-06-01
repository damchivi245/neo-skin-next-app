// components/ProductReviewChart.tsx
"use client";

import { useStatsQuery } from "@/hooks/useChartQuery";
import { Skeleton } from "@mui/material";
import BarChartReusable from "./ChartReusable/BarChartReusable";

type DataItem = {
  name: string;
  reviewCount: number;
};

export default function BarChartWrapper() {
  const { data, isLoading, isError } = useStatsQuery<DataItem[]>(
    "product-review-count",
    "/analytics/product-review-count"
  );

  if (isLoading) return <Skeleton className="size-full rounded-lg" />;

  if (isError || !data)
    return (
      <div className="text-red-600 border border-red-600 p-4 rounded-lg">
        Loading error. Please try again.
      </div>
    );

  return (
    <div className="p-5 border rounded-lg bg-emerald-50 border-emerald-300 h-96">
      <BarChartReusable
        title="Tổng review theo sản phẩm"
        labels={data.map((d) => d.name)}
        data={data.map((d) => d.reviewCount)}
      />
    </div>
  );
}
