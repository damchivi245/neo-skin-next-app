"use client";

import { useStatsQuery } from "@/hooks/useChartQuery";
import ChartRenderer from "./ChartReusable/ChartRenderer";

type DataItem = {
  name: string;
  reviews: number;
};

export default function TopReviewersChart() {
  const { data, isLoading, isError } = useStatsQuery<DataItem[]>(
    "top-reviewers",
    "/analytics/top-reviewers"
  );

  const labels = (data ?? []).map((d) => d.name);
  const datasets = [
    {
      label: "Quantity of Reviews",
      data: (data ?? []).map((d) => d.reviews),
      backgroundColor: "#10b981",
    },
  ];

  const options = {
    plugins: {
      title: {
        display: true,
        text: "Top Reviewers",
        font: { size: 16 },
      },
    },
    layout: {
      padding: 0,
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
        size="w-full h-56"
      />
    </div>
  );
}
