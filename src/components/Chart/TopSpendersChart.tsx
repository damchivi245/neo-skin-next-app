"use client";

import { useStatsQuery } from "@/hooks/useChartQuery";
import ChartRenderer from "./ChartReusable/ChartRenderer";

type DataItem = {
  name: string;
  total: number;
};

export default function TopSpendersChart() {
  const {
    data = [],
    isLoading,
    isError,
  } = useStatsQuery<DataItem[]>(
    "top-spenders",
    "/analytics/top-users-by-spending"
  );

  const labels = data.map((d) => d.name);
  const datasets = [
    {
      label: "Tổng chi tiêu",
      data: data.map((d) => d.total),
      backgroundColor: "#10b981",
    },
  ];

  const options = {
    indexAxis: "y" as const,
    plugins: {
      title: {
        display: true,
        text: "Top Spenders",
        font: { size: 16 },
      },
    },
    maintainAspectRatio: false,
    responsive: true,
  };

  return (
    <div className="w-full p-1 border rounded-xl bg-emerald-500 border-emerald-300 flex flex-col items-center">
      <ChartRenderer
        type="bar"
        labels={labels}
        datasets={datasets}
        options={options}
        isLoading={isLoading}
        isError={isError}
        size="w-full h-56"
      />
    </div>
  );
}
