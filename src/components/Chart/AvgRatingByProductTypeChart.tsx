/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useStatsQuery } from "@/hooks/useChartQuery";
import ChartRenderer from "./ChartReusable/ChartRenderer";

type DataItem = {
  label: string; // đã được prefix "Type: " hoặc "Brand: "
  avgRating: number;
};

export default function AvgRatingByProductTypeChart() {
  const {
    data: typeDataRaw,
    isLoading: l1,
    isError: e1,
  } = useStatsQuery<any[]>(
    "avg-rating-per-type",
    "/analytics/avg-rating-per-type"
  );
  const {
    data: brandDataRaw,
    isLoading: l2,
    isError: e2,
  } = useStatsQuery<any[]>(
    "avg-rating-per-brand",
    "/analytics/avg-rating-per-brand"
  );

  const isLoading = l1 || l2;
  const isError = e1 || e2;

  const typeData: DataItem[] = (typeDataRaw ?? []).map((d) => ({
    label: ` ${d.productTypeTitle}`,
    avgRating: d.avgRating,
  }));
  const brandData: DataItem[] = (brandDataRaw ?? []).map((d) => ({
    label: ` ${d.BrandsTitle}`,
    avgRating: d.avgRating,
  }));

  const allLabels = Array.from(
    new Set([...typeData, ...brandData].map((d) => d.label))
  );

  const createDataset = (data: DataItem[], label: string, color: string) => ({
    label,
    data: allLabels.map((l) => data.find((d) => d.label === l)?.avgRating ?? 0),
    backgroundColor: `${color}66`,
    borderColor: color,
    pointBackgroundColor: color,
  });

  const datasets = [
    createDataset(typeData, "By Product Type", "#10b981"),
    createDataset(brandData, "By Brand", "#ff6900"),
  ];

  const options = {
    plugins: {
      title: {
        display: true,
        text: "Average Rating (Type and Brand)",
        font: { size: 16 },
      },
    },
    interaction: { mode: "index", intersect: false },
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        min: 0,
        max: 5,
        ticks: { stepSize: 1 },
      },
    },
  };

  return (
    <div className="flex flex-col items-center justify-center w-full p-1 border rounded-xl bg-emerald-500 border-emerald-300">
      <ChartRenderer
        type="radar"
        labels={allLabels}
        isLoading={isLoading}
        isError={isError}
        datasets={datasets}
        options={options}
        size="w-full h-[85vh]"
      />
    </div>
  );
}
